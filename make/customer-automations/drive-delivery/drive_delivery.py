"""Compile immutable private file operations into native Make modules.

The same compiler is used for the live QA transport and for the six products.
The store's unique key decides who may upload. An uncertain upload only
reconciles an existing file. A billable-start reservation is never replayed.
"""
import copy
import re
from urllib.parse import urlencode
from make_drive_modules import api_read, check, conditions, download, upload

def expr(value):
    return '{{'+value+'}}'

def field(number, name):
    return expr(str(number)+'.'+name)

def variable(number, name, value):
    return {'id':number,'module':'util:SetVariable2','version':1,'parameters':{},
            'mapper':{'scope':'roundtrip','name':name,'value':value},
            'metadata':{'designer':{'name':name}}}

def record(number,kind,title,mapper):
    return {'id':number,'module':'datastore:'+kind,'version':1,'parameters':{},
            'mapper':mapper,'metadata':{'designer':{'name':title}}}

def apply_filter(module,title,*rules):
    module['filter']=conditions(title,*rules)
    return module

def file_field(i,key):
    return f'get({i}.body.files; "1.{key}")'

def private_files(i,folder,name):
    # name consists of a known prefix, a SHA-256 and a fixed extension.
    q=f"'{folder}' in parents and name = 'BFNAME' and trashed = false"
    mod=api_read(i,'Find the exact private artifact','/v3/files',{
        'q':q,'pageSize':2,'fields':'nextPageToken,incompleteSearch,files(id,name,parents,shared,size,sha256Checksum,headRevisionId)'})
    mod['mapper']['url']=mod['mapper']['url'].replace('BFNAME',name)
    return mod

def complete(i):
    return [check(field(i,'body.nextPageToken'),'notexist'),
            check(field(i,'body.incompleteSearch'),'boolean:equal',False)]

def one(i,folder):
    return complete(i)+[check(expr(f'length({i}.body.files)'),'number:equal',1),
        check(expr(file_field(i,'shared')),'boolean:equal',False),
        check(expr('contains('+file_field(i,'parents')+'; "'+folder+'")'),'boolean:equal',True),
        check(expr('length('+file_field(i,'sha256Checksum')+')'),'number:equal',64),
        check(expr(file_field(i,'headRevisionId')),'exist'),
        check(expr(file_field(i,'size')),'number:lessorequal',4194304)]

def replace_refs(value,mapping):
    if isinstance(value,list):return [replace_refs(v,mapping) for v in value]
    if isinstance(value,dict):return {k:replace_refs(v,mapping) for k,v in value.items()}
    if not isinstance(value,str):return value
    pattern=r'(?<![A-Za-z0-9_.])('+'|'.join(map(re.escape,sorted(mapping,key=len,reverse=True)))+r')(?![A-Za-z0-9_.])'
    return re.sub(pattern,lambda m:mapping[m[1]],value)

def compile_operation(actor,module,operation,tail,folder):
    """Return a replacement for one existing operation and its same-route tail."""
    if not re.fullmatch(r'[A-Za-z0-9_-]{10,180}',folder):raise ValueError('Private output folder ID required')
    n=module['id'];base=30000+20*n
    def i(offset):return base+offset
    mapper=module['mapper']
    if operation=='get_metadata':raw=mapper['jsonStringBodyContent']
    else:raw=next(h['value'] for h in mapper['headers'] if h['name']=='Dropbox-API-Arg')
    # Make expressions may themselves contain unescaped quotes inside JSON.
    path=re.fullmatch(r'\{\s*"path"\s*:\s*"(.*?)"\s*(?:,.*)?\}',raw,re.S)[1]
    revision=path.startswith('rev:')
    ext=path.rsplit('.',1)[-1] if not revision else ''
    if not revision and (not path.startswith('/') or not re.fullmatch(r'[A-Za-z]{2,6}',ext)):
        raise ValueError(f'Unsupported virtual file key in module {n}')
    logical=variable(i(0),'logicalKey',path[4:] if revision else path)
    if module.get('filter'):logical['filter']=copy.deepcopy(module['filter'])
    first=[logical]
    parent=api_read(i(1),'Require the private destination folder','/v3/files/'+folder,{'fields':'id,shared,trashed,mimeType'})
    if revision:
        # A receipt is data. Refuse an unexpected name before interpolating it into q.
        original=field(i(0),'logicalKey')
        apply_filter(parent,'Only internally issued revision references',
            check(original,'text:pattern',r'^bf-[a-z]+-[0-9a-f]{64}\.[a-z]+:[A-Za-z0-9_-]+$'))
    first.append(parent)
    name=expr(f'first(split({i(0)}.logicalKey; ":"))') if revision else 'bf-'+actor+'-'+expr(f'sha256({i(0)}.logicalKey)')+'.'+ext
    probe=private_files(i(2),folder,name)
    apply_filter(probe,'Require the verified private parent',
        check(field(i(1),'body.id'),'text:equal',folder),check(field(i(1),'body.shared'),'boolean:equal',False),
        check(field(i(1),'body.trashed'),'boolean:equal',False),
        check(field(i(1),'body.mimeType'),'text:equal','application/vnd.google-apps.folder'))
    first.append(probe)
    mapping={}
    if operation=='get_metadata':
        status=variable(n,'presence',expr(f'if(length({i(2)}.body.files) = 0; 409; 200)'))
        apply_filter(status,'Distinguish a missing name from an incomplete search',*complete(i(2)),check(expr(f'length({i(2)}.body.files)'),'number:lessorequal',1))
        mapping={str(n)+'.statusCode':f'{n}.presence',str(n)+'.data.error_summary':f'if({n}.presence = 409; "path/not_found"; "present")'}
        return first+[status]+replace_refs(tail,mapping),mapping
    if operation=='download':
        fetch=download(n,'Read the bound Google file',expr(file_field(i(2),'id')))
        rules=one(i(2),folder)
        if revision:rules.append(check(expr(file_field(i(2),'headRevisionId')),'text:equal',expr(f'last(split({i(0)}.logicalKey; ":"))')))
        apply_filter(fetch,'Require a single authorized revision',*rules)
        verify=private_files(i(3),folder,name)
        apply_filter(verify,'Check the acquired bytes',check(expr(f'sha256({n}.data)'),'text:equal',expr(file_field(i(2),'sha256Checksum'))))
        ok=variable(i(4),'verifiedStatus',200)
        apply_filter(ok,'Require unchanged identity and content',*one(i(3),folder),
            *[check(expr(file_field(i(3),k)),'text:equal',expr(file_field(i(2),k))) for k in ('id','headRevisionId','sha256Checksum')])
        mapping={str(n)+'.statusCode':f'{i(4)}.verifiedStatus'}
        return first+[fetch,verify,ok]+replace_refs(tail,mapping),mapping
    if operation!='upload':raise ValueError(operation)
    body=variable(i(3),'artifact',mapper['rawBodyContent'])
    apply_filter(body,'Require an unambiguous bounded search',*complete(i(2)),check(expr(f'length({i(2)}.body.files)'),'number:lessorequal',1))
    first.append(body)
    key='bf26e:drive:'+folder+':'+name
    claim=record(i(4),'ExistRecord','Read the upload reservation',{'key':key})
    apply_filter(claim,'Bound single-block artifact',check(expr(f'length(toBinary({i(3)}.artifact))'),'number:lessorequal',4194304))
    first.append(claim)
    digest=expr(f'sha256(toBinary({i(3)}.artifact))')
    reserve=record(i(5),'AddRecord','Atomically reserve the private key',{'key':key,'overwrite':False,'data':{'operationKey':digest,'decision':'UPLOAD_RESERVED'}})
    apply_filter(reserve,'One writer and no previous file',check(field(i(4),'exist'),'boolean:equal',False),check(expr(f'length({i(2)}.body.files)'),'number:equal',0))
    write=upload(i(6),'Upload the reserved bytes',folder,name,expr(f'toBinary({i(3)}.artifact)'))
    binding=record(i(7),'GetRecord','Recover the original content reservation',{'key':key,'returnWrapped':False})
    found=private_files(i(8),folder,name)
    apply_filter(found,'Require the same intended content',check(field(i(7),'operationKey'),'text:equal',digest))
    fetch=download(i(9),'Read back the committed bytes',expr(file_field(i(8),'id')))
    apply_filter(fetch,'Require a single matching artifact',*one(i(8),folder),check(expr(file_field(i(8),'sha256Checksum')),'text:equal',digest))
    after=private_files(i(10),folder,name)
    apply_filter(after,'Compare complete bytes',check(expr(f'base64({i(9)}.data)'),'text:equal',expr(f'base64(toBinary({i(3)}.artifact))')))
    ok=variable(n,'verifiedStatus',200)
    apply_filter(ok,'Require stable readback',*one(i(10),folder),*[check(expr(file_field(i(10),k)),'text:equal',expr(file_field(i(8),k))) for k in ('id','headRevisionId','sha256Checksum')])
    rev=variable(i(11),'revision',name+':'+expr(file_field(i(10),'headRevisionId')))
    mapping={f'{n}.statusCode':f'{n}.verifiedStatus',f'{n}.data.rev':f'{i(11)}.revision',
        f'{n}.data.path_lower':f'{i(0)}.logicalKey',f'{n}.data.size':file_field(i(10),'size'),
        f'{n}.data.content_hash':f'if(length({i(9)}.data) = 0; sha256(emptystring); sha256(toBinary(sha256({i(9)}.data); "hex")))'}
    readback=[binding,found,fetch,after,ok,rev]+replace_refs(tail,mapping)
    if actor in ('supplier','migration') and n==10:
        # Only the single owner of the NEW claim may continue to a paid POST.
        return first+[reserve,write]+readback,mapping
    router={'id':i(12),'module':'builtin:BasicRouter','version':1,'mapper':{},
            'routes':[{'flow':[reserve,write]},{'flow':readback}]}
    return first+[router],mapping
