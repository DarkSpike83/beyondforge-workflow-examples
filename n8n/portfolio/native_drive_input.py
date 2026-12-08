"""Generate an inactive native n8n workflow bound to a private Google Drive text source."""
import argparse
import hashlib
import json
import re
import uuid
from pathlib import Path

BASE = Path(__file__).resolve().parent / 'workflows'
ACTORS = ('merchant', 'supplier', 'migration', 'rss', 'albo', 'rui')
IDENTIFIER = re.compile(r'[A-Za-z0-9_-]{10,180}\Z')
MIME = 'application/vnd.google-apps.'
FIELDS = 'id,parents,shared,trashed,mimeType,headRevisionId,version,sha256Checksum,size'

def uid(name):
    return str(uuid.uuid5(uuid.NAMESPACE_URL, 'beyondforge/native-drive-input/' + name))

def edges(name):
    return {'main': [[{'node': name, 'index': 0, 'type': 'main'}]]}

def request(name, url, binary=False):
    options = {'timeout': 30000, 'redirect': {'redirect': {'followRedirects': False}}}
    params = {'url': url, 'authentication': 'predefinedCredentialType', 'nodeCredentialType': 'googleDriveOAuth2Api', 'options': options}
    if binary:
        params.update(sendHeaders=True, headerParameters={'parameters':[{'name':'Range','value':'bytes=0-2499999'}]})
        options['response'] = {'response': {'responseFormat':'file','outputPropertyName':'data'}}
    return {'id':uid(name),'name':name,'type':'n8n-nodes-base.httpRequest','typeVersion':4.2,'parameters':params}

def code(name, js):
    return {'id':uid(name),'name':name,'type':'n8n-nodes-base.code','typeVersion':2,'parameters':{'jsCode':js}}

def input_nodes(folder, file, name, italian=False):
    if not all(isinstance(v,str) and IDENTIFIER.fullmatch(v) for v in (folder,file)) or folder == file:
        raise ValueError('Enter distinct Google Drive file and parent folder IDs')
    url = 'https://www.googleapis.com/drive/v3/files/' + file
    meta = url + '?fields=' + FIELDS
    labels = ['Controlla metadati','Verifica origine','Leggi byte','Verifica contenuto','Ricontrolla revisione'] if italian else ['Check file metadata','Verify private origin','Read file bytes','Verify file content','Recheck revision']
    first, guard, media, verify, reread = [name+' · '+label for label in labels]
    return [
        request(first,meta),
        code(guard,'''const f=$json;
if(f.id!==FILE || f.shared!==false || f.trashed!==false || f.parents?.length!==1 || f.parents[0]!==FOLDER ||
   !f.headRevisionId || !f.version || !f.mimeType || f.mimeType.startsWith("application/vnd.google-apps.") ||
   !/^[0-9a-f]{64}$/.test(f.sha256Checksum) || !/^[1-9][0-9]*$/.test(String(f.size)) || Number(f.size)>2500000)
  throw Error("Unexpected source, sharing, revision or size");
return [{json:f}];'''.replace('FILE',json.dumps(file)).replace('FOLDER',json.dumps(folder))),
        request(media,url+'?alt=media',True),
        code(verify,'''const buf=await this.helpers.getBinaryDataBuffer(0,'data'), f=$(GUARD).first().json;
if (buf.length!==Number(f.size) || require('crypto').createHash('sha256').update(buf).digest('hex')!==f.sha256Checksum)
  throw Error('Source bytes changed during acquisition');
const body=buf.toString('utf8');
if (!Buffer.from(body,'utf8').equals(buf)) throw Error('Expected UTF-8 input');
return [{json:{body}}];'''.replace('GUARD',json.dumps(guard))),
        request(reread,meta),
        code(name,'''const a=$(GUARD).first().json,b=$json;
for(const key of ['id','headRevisionId','version','sha256Checksum','size','shared','trashed','mimeType','parents'])
  if(JSON.stringify(a[key])!==JSON.stringify(b[key]))throw Error('Source changed before commit');
return [{json:{statusCode:200,body:$(VERIFY).first().json.body}}];'''.replace('GUARD',json.dumps(guard)).replace('VERIFY',json.dumps(verify)))
    ]

def generate(actor, folder, file, map_file=None, base=BASE):
    if actor not in ACTORS or (actor=='migration')!=bool(map_file) or (map_file and file==map_file):
        raise ValueError('Migration needs a separate redirect-map file; other products use one file')
    w=json.loads((base/(actor+'.json')).read_bytes())
    it=actor in ('albo','rui')
    original='Get authorized XML without credentials' if actor=='merchant' else 'Leggi elenco societario' if it else 'Check source'
    locations=[(original,file)]+([('Read redirect map',map_file)] if map_file else [])
    nodes={n['name']:n for n in w['nodes']}
    binding=hashlib.sha256(json.dumps([folder,file,map_file]).encode()).hexdigest()
    if actor=='merchant':
        config=nodes['Set up this catalog']['parameters']['assignments']['assignments']
        next(f for f in config if f['name']=='feed')['value']='https://drive.google.com/file/d/'+file
        validator=nodes['Validate catalog setup']['parameters']
        validator['jsCode']=validator['jsCode'].replace('[c.owner,c.taskId,c.feed,c.scope]','[c.owner,c.taskId,c.feed,c.scope,'+json.dumps(binding)+']')
    else:
        settings=nodes['Impostazioni cliente' if it else 'Customer settings']['parameters']
        cfg=json.loads(settings['jsonOutput'])
        cfg['url']='https://drive.google.com/file/d/'+file
        if map_file:cfg['mapUrl']='https://drive.google.com/file/d/'+map_file
        settings['jsonOutput']=json.dumps(cfg,ensure_ascii=False,indent=2)
        validate=nodes['Configurazione' if it else 'Read settings']['parameters']
        anchor='c.binding=hash(canonical([k,c.owner,'
        if anchor not in validate['jsCode']:raise ValueError('Unexpected workflow baseline')
        validate['jsCode']=validate['jsCode'].replace(anchor,'c.binding=hash(canonical(['+json.dumps(binding)+',k,c.owner,')
    for row,(name,resource) in enumerate(locations):
        chain=input_nodes(folder,resource,name,it)
        for branches in w['connections'].values():
            for branch in branches.get('main',[]):
                for edge in branch:
                    if edge['node']==name:edge['node']=chain[0]['name']
        prior=nodes[name]
        # Preserve the final node name and ID. Downstream expressions may reference it directly.
        chain[-1]['id']=prior['id']
        y=3300+row*440
        for col,node in enumerate(chain):
            node['position']=[col*245,y]
        for a,b in zip(chain,chain[1:]):w['connections'][a['name']]=edges(b['name'])
        w['nodes'].remove(prior)
        w['nodes'].extend(chain)
        note='Fonte privata Google Drive' if it else 'Private Google Drive source'
        label=note+' · '+name
        w['nodes'].append({'id':uid(label),'name':label,'type':'n8n-nodes-base.stickyNote','typeVersion':1,
            'position':[-65,y-160],'parameters':{'color':7,'width':1550,'height':350,
            'content':'## '+note+'\n'+('Seleziona la tua credenziale Google Drive nei tre nodi HTTP di questo gruppo. Cartella e file sono fissati nel configuratore. Una modifica durante la lettura interrompe il lavoro prima della prenotazione.' if it else 'Select your Google Drive credential in the three HTTP nodes in this group. The installer binds one file to its private folder. A revision change stops processing before a new reservation.')}})
    if actor=='merchant':
        for n in w['nodes']:
            if n['type'].endswith('.stickyNote'):
                n['parameters']['content']=n['parameters']['content'].replace('shop-owned HTTPS XML feed','configured private Drive XML source').replace('Get authorized XML without credentials','Read the configured private Drive XML')
    w['active']=False
    w['name']+=' | Google Drive'
    return w

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('actor',choices=ACTORS)
    parser.add_argument('--folder',required=True)
    parser.add_argument('--file',required=True)
    parser.add_argument('--map-file')
    parser.add_argument('--output',type=Path,required=True)
    args=parser.parse_args()
    result=generate(args.actor,args.folder,args.file,args.map_file)
    with args.output.open('x',encoding='utf-8') as out:out.write(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
