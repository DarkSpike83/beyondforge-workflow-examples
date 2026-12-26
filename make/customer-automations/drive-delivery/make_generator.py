"""Compile Make v4 graphs. Keep platform credentials in Make's keychain."""
import copy
import hashlib
import json
from pathlib import Path
import re
HERE=Path(__file__).resolve().parent
SOURCE_CALLS={'pdf':{35,51},'html':{35,51},'json':{35,51},'supplier':{3},'migration':{3},'merchant':{51},'rss':{53}}
PRODUCTS={'supplier':'supplier-catalog-reconciliation','migration':'migration-redirect-audit','pdf':'pdf-text-pages','html':'html-markdown-batch','json':'json-csv-export','rss':'rss-revision-ledger','merchant':'merchant-feed-preflight','albo':'albo-gestori-ambientali','rui':'rui-ivass-insurance-intermediaries','image':'product-image-handoff'}
def walk(x):
    if isinstance(x,list):
        for v in x:yield from walk(v)
    elif isinstance(x,dict):
        if isinstance(x.get('module'),str) and isinstance(x.get('id'),int):yield x
        for v in x.values():yield from walk(v)
def get_method(k,m):
    p=m.get('mapper') or {};url=str(p.get('url',''))
    if url.startswith(('https://api.dropboxapi.com/2/files/','https://content.dropboxapi.com/2/files/')):return url.rsplit('/',1)[1]
    if m['id'] in SOURCE_CALLS.get(k,set()) and url=='__FEED__':return 'download'
    return None
def Make_http(identifier,name,url,method='get',oauth=True):
    return {'id':identifier,'module':'http:MakeRequest','version':4,'parameters':{'authenticationType':'oAuth' if oauth else 'noAuth','tlsType':''},'mapper':{'method':method,'url':url,'parseResponse':True,'stopOnHttpError':True,'timeout':'30','allowRedirects':False,'shareCookies':False,'requestCompressedContent':True},'metadata':{'designer':{'name':name}}}
def routes(o):
    if isinstance(o,list):
        if any(isinstance(i,dict) and 'module' in i for i in o):yield o
        for a in list(o):yield from routes(a)
    elif isinstance(o,dict):
        for v in list(o.values()):yield from routes(v)
def generate(actor,source,dest,profiles):
    graphs=_configured(actor,source,dest,profiles)
    if actor in {'supplier','migration','rss','pdf','html','json'}:
        policy=json.loads((HERE/'make-bases'/'installation.profile').read_bytes())['expected']
        for doc in graphs.values():
            if json.dumps(doc['metadata']['scenario'],sort_keys=True)!=json.dumps(policy,sort_keys=True):
                raise ValueError('Unexpected scenario settings. Keep the installation inactive.')
    return graphs
def _configured(actor,source,dest,profiles):
    six={'supplier','migration','rss','pdf','html','json'}
    if actor not in six or dest!='google':
        return _generate(actor,source,dest,profiles)
    from drive_delivery import compile_operation
    graphs=_generate(actor,source,'dropbox',profiles)
    def translate(seq):
        tail=[]
        for module in reversed(seq):
            for route in module.get('routes',[]):
                route['flow']=translate(route['flow'])
            if 'onerror' in module:module['onerror']=translate(module['onerror'])
            action=get_method(actor,module)
            if action and module['id'] not in SOURCE_CALLS[actor]:
                tail,_=compile_operation(actor,module,action,tail,profiles.get('googleOutputFolderId',''))
            else:tail.insert(0,module)
        return tail
    for graph in graphs.values():
        graph['flow']=translate(graph['flow'])
        graph['name']=graph['name'].removesuffix(' to dropbox')+' to google'
        graph['metadata']['scenario']['confidential']=True
    return graphs

def _generate(actor,source,dest,profiles):
    if actor=='image':
        raise ValueError('Product Image is restricted to the separate private simulation')
    g=json.loads((HERE/'make-bases'/(actor+'.json')).read_bytes())
    if actor in ('albo','rui') and source!='registry':raise ValueError('This Make register workflow takes the authorized company list from its configured private register')
    if dest=='table' and actor!='merchant':raise ValueError('Table is specific to Merchant')
    if source=='https' and actor not in ('merchant','rss'):raise ValueError('Use an authorized file source for this particular Make export')
    if source=='registry' and actor not in ('albo','rui'):raise ValueError('Registry input applies only to Albo and RUI')
    native_google=source=='google' and actor in ('merchant','rss','supplier','migration')
    if native_google:
        file_id=profiles.get('googleFileId','');folder=profiles.get('googleFolderId','')
        if not all(re.fullmatch(r'[A-Za-z0-9_-]{10,180}',v) for v in (file_id,folder)):raise ValueError('Select the private Drive file and its parent folder')
    for flowname, graph in g.items():
        if actor in ('albo','rui') and dest=='google' and flowname=='lettore':
            from make_drive_modules import register_output
            delivery=next(seq for seq in routes(graph) if any(m.get('id')==101 for m in seq))
            register_output(delivery,actor,profiles.get('googleOutputFolderId',''))
        if source=='google' and actor in ('pdf','html','json'):
            from make_drive_modules import binary_source
            binary_source(graph,profiles.get('googleFolderId',''),walk)
        mods=list(walk(graph))
        for m in mods:
            op=get_method(actor,m)
            if not op:continue
            incoming=m['id'] in SOURCE_CALLS.get(actor,set())
            service=source if incoming else dest
            if service in ('dropbox','https'):
                if incoming and m['mapper']['url']=='__FEED__' and service=='dropbox':
                    m['parameters']={'authenticationType':'oAuth','tlsType':''}
                    m['mapper'].update(url='https://content.dropboxapi.com/2/files/download',method='post',headers=[{'name':'Dropbox-API-Arg','value':'{"path":"/sources/feed.xml"}'}])
                continue
            if native_google and incoming:
                from make_drive_modules import bind_feed
                line=next(seq for seq in routes(graph) if any(x is m for x in seq))
                bind_feed(line,m,folder,file_id)
                continue
            if incoming and source in ('onedrive','outlook') and actor in ('rss','merchant','supplier','migration'):
                from make_graph_input import onedrive,outlook
                line=next(seq for seq in routes(graph) if any(x is m for x in seq))
                (onedrive if source=='onedrive' else outlook)(line,m,profiles)
                graph['metadata']['scenario']['confidential']=True
                continue
            raise ValueError(f'No portable native {service} implementation for {actor} {op}')
        if actor=='merchant' and dest!='table':
            line,m=next((seq,m) for seq in routes(graph) for m in seq if m.get('module')=='datastore:AddRecord' and m.get('id')==24)
            if dest=='google':
                from make_drive_modules import merchant_output
                merchant_output(line,m,profiles.get('googleOutputFolderId',''))
                graph['name']+=' | '+source+' to '+dest
                continue
            if dest=='dropbox':
                up=Make_http(20024,'Deliver verified Merchant report','https://content.dropboxapi.com/2/files/upload','post')
                rd=Make_http(20025,'Verify Merchant report bytes','https://content.dropboxapi.com/2/files/download','post')
                arg='Dropbox-API-Arg'
            else:
                raise ValueError('Choose a supported Merchant destination')
            name='/merchant-{{get(split(5.runRef; "~"); 1)}}.json'
            if 'filter' in m:up['filter']=copy.deepcopy(m['filter'])
            up['mapper'].update(headers=[{'name':arg,'value':json.dumps({'path':name,'mode':'add','autorename':False,'strict_conflict':True})}],contentType='custom',contentTypeValue='application/octet-stream',rawBodyContent='{{22.json}}',stopOnHttpError=False)
            rd['filter']={'name':'New delivery or immutable conflict','conditions':[[{'a':'{{20024.statusCode}}','o':'number:equal','b':v}] for v in (200,409)]}
            rd['mapper'].update(headers=[{'name':arg,'value':json.dumps({'path':name})}],parseResponse=False)
            m['filter']={'name':'Verified delivered report','conditions':[[{'a':'{{sha256(20025.data)}}','o':'text:equal','b':'{{sha256(22.json)}}'}]]}
            idx=line.index(m);line[idx:idx]=[up,rd]
        if source in ('google','onedrive','outlook') and actor in ('supplier','migration'):
            binding=hashlib.sha256(json.dumps([source,profiles],sort_keys=True).encode()).hexdigest()[:16]
            def bind_path(x):
                if isinstance(x,str):return x.replace('/bf-'+PRODUCTS[actor]+'-', '/bf-'+PRODUCTS[actor]+'-'+binding+'-')
                if isinstance(x,dict):return {k:bind_path(v) for k,v in x.items()}
                if isinstance(x,list):return [bind_path(v) for v in x]
                return x
            graph['flow']=bind_path(graph['flow'])
        graph['name']+=' | '+source+' to '+dest
    return g
