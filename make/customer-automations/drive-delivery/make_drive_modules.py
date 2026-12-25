"""Native Make v4 Google Drive modules. The importing customer selects the connection."""
import re
import copy
from pathlib import PurePath
from urllib.parse import urlencode


def _module(number, action, label, mapper):
    return {"id": number, "module": "google-drive:" + action, "version": 4,
            "parameters": {}, "mapper": mapper,
            "metadata": {"designer": {"name": label}}}


def download(number, label, file_id):
    return _module(number, "getAFile", label, {"select": "map", "file": file_id})


def upload(number, label, folder_id, filename, data):
    if not re.fullmatch(r"[a-zA-Z0-9_-]{10,180}", folder_id):
        raise ValueError("Select a private Google Drive folder by ID")
    if PurePath(filename).name != filename or any(c in filename for c in "/\\\0"):
        raise ValueError("Expected a filename within the selected folder")
    # Supplying both title and filename makes the native module append the extension twice.
    return _module(number, "uploadAFile", label, {
        "select": "value", "destination": "drive", "folderId": "/" + folder_id,
        "filename": filename, "data": data, "convert": False})

def api_read(number, label, path, query):
    return _module(number,"makeApiCall",label,{
        "url":path+"?"+urlencode(query), "method":"GET",
        "headers":[{"key":"Content-Type","value":"application/json"}]})

def check(a, op, b=None):
    return {"a":a,"o":op,**({"b":b} if b is not None else {})}

def conditions(name,*checks):
    return {"name":name,"conditions":[list(checks)]}

def bind_feed(flow, module, folder, file):
    n=module["id"];probe=20000+n
    meta=api_read(probe,"Verify Google file and private parent","/v3/files/"+file,
                  {"fields":"id,parents,trashed,size,sha256Checksum"})
    if "filter" in module:meta["filter"]=module.pop("filter")
    ref=str(probe)+".body."
    binary=download(n,"Download the bound Google file",file)
    binary["filter"]=conditions("Require the selected input and folder",
        check("{{"+ref+"id}}","text:equal",file),
        check("{{contains("+ref+'parents; "'+folder+'")}}',"boolean:equal",True),
        check("{{"+ref+"trashed}}","boolean:equal",False),
        check("{{"+ref+"size}}","number:lessorequal",3000000),
        check("{{length("+ref+"sha256Checksum)}}","number:equal",64))
    idx=flow.index(module);flow[idx:idx+1]=[meta,binary]
    consumer=flow[idx+2]
    for group in consumer.setdefault("filter",conditions("Verify source bytes"))["conditions"]:
        group[:]=[c for c in group if c.get("a")!="{{"+str(n)+".statusCode}}"]
        group.append(check("{{sha256("+str(n)+".data)}}","text:equal","{{"+ref+"sha256Checksum}}"))

def binary_source(graph, folder, walk):
    """Translate the existing bounded Dropbox discovery and revision reads to Drive."""
    if not re.fullmatch(r"[a-zA-Z0-9_-]{10,180}",folder):
        raise ValueError("Select the customer's private Drive input folder")
    modules={m['id']:m for m in walk(graph)}
    listing=modules[35];original_filter=listing["filter"]
    listing.clear();listing.update(api_read(35,"List the authorized Drive input folder","/v3/files",{
        "q":"'"+folder+"' in parents and trashed = false","pageSize":21,
        "fields":"incompleteSearch,nextPageToken,files(id,name,modifiedTime,size,sha256Checksum,parents,mimeType)"}))
    listing["filter"]=original_filter
    feed=modules[2];feed["mapper"]={"array":"{{35.body.files}}"}
    feed["filter"]=conditions("Only a complete bounded folder",
        check("{{35.body.nextPageToken}}","notexist"),
        check("{{35.body.incompleteSearch}}","boolean:equal",False),
        check("{{length(35.body.files)}}","number:lessorequal",20))
    marker=modules[940]
    for key,value in marker["mapper"].items():
        if isinstance(value,str):
            marker["mapper"][key]=value.replace("2.rev","2.sha256Checksum").replace("2.server_modified","2.modifiedTime")
    for group in marker["filter"]["conditions"]:
        for c in group:
            for side in ('a','b'):
                if isinstance(c.get(side),str):
                    c[side]=c[side].replace("2.content_hash","2.sha256Checksum").replace("2.rev","2.sha256Checksum")
        group.extend([check("{{length(2.sha256Checksum)}}","number:equal",64),
                      check('{{contains(2.parents; "'+folder+'")}}',"boolean:equal",True)])
    transfer=modules[51];original_filter=transfer["filter"];transfer.clear()
    transfer.update(download(51,"Download this discovered Drive file","{{2.id}}"))
    transfer["filter"]=original_filter
    for m in modules.values():
        for group in (m.get("filter") or {}).get("conditions",[]):
            if not any(c.get("b")=="{{2.content_hash}}" for c in group):continue
            group[:]=[c for c in group if c.get("a")!="{{51.statusCode}}"]
            for c in group:
                if c.get("b")=="{{2.content_hash}}":
                    c.update(check("{{sha256(51.data)}}","text:equal","{{2.sha256Checksum}}"))

def immutable_report(flow, done, folder, *, body, run, prefix, extension, reservation_key, entry_filter=None, private=False):
    if not re.fullmatch(r"[a-zA-Z0-9_-]{10,180}",folder):
        raise ValueError("Select the customer's private Drive output folder")
    idx=flow.index(done)
    name=prefix+"-{{"+run+"}}."+extension
    key=reservation_key+":gdrive:"+folder
    digest="{{sha256("+body+")}}"
    run_ref="{{"+run+"}}"
    def journal(num,kind,title,mapper):
        return {"id":num,"module":kind,"version":1,"parameters":{},"mapper":mapper,
                "metadata":{"designer":{"name":title}}}
    def search(num):
        query="'"+folder+"' in parents and name = '"+prefix+"-RUNREF."+extension+"' and trashed = false"
        m=api_read(num,"Locate the exact private delivery","/v3/files",{
            "q":query,"fields":"incompleteSearch,nextPageToken,files(id,name,parents,size,sha256Checksum"+(",headRevisionId,shared" if private else "")+")",
            "pageSize":"2"})
        m["mapper"]["url"]=m["mapper"]["url"].replace("RUNREF",run_ref)
        return m
    pre=search(20100)
    if entry_filter:pre["filter"]=copy.deepcopy(entry_filter)
    exists=journal(20101,"datastore:ExistRecord","Has this file delivery been reserved?",{"key":key})
    reserve=journal(20102,"datastore:AddRecord","Reserve exactly one upload",{
        "key":key,"overwrite":False,"data":{"operationKey":digest,"runRef":run_ref,
                                            "decision":"UPLOAD_RESERVED"}})
    reserve["filter"]=conditions("New job and vacant destination",
        check("{{20101.exist}}","boolean:equal",False),check("{{20100.body.nextPageToken}}","notexist"),
        check("{{20100.body.incompleteSearch}}","boolean:equal",False),
        check("{{length(20100.body.files)}}","number:equal",0))
    reserve["onerror"]=[journal(20103,"builtin:Commit","Retain the original reservation",{})]
    write=upload(20104,"Deliver the bound report once",folder,name,"{{toBinary("+body+")}}")
    read_claim=journal(20105,"datastore:GetRecord","Read and verify the original upload reservation",{"key":key,"returnWrapped":False})
    found=search(20106);found["filter"]=conditions("Same run and same intended report",
        check("{{20105.runRef}}","text:equal",run_ref),
        check("{{20105.operationKey}}","text:equal",digest))
    read=download(20107,"Read back the sole matching file","{{get(20106.body.files; \"1.id\")}}")
    read["filter"]=conditions("Exact single file in the selected folder",
        check("{{20106.body.nextPageToken}}","notexist"),
        check("{{20106.body.incompleteSearch}}","boolean:equal",False),
        check("{{length(20106.body.files)}}","number:equal",1),
        check('{{get(20106.body.files; "1.sha256Checksum")}}',"text:equal",digest))
    if private:
        read["filter"]["conditions"][0].extend([
            check('{{get(20106.body.files; "1.shared")}}',"boolean:equal",False),
            check('{{get(20106.body.files; "1.headRevisionId")}}',"exist")])
    done["filter"]=conditions("Require byte-for-byte readback before marking the job complete",
                              check("{{base64(20107.data)}}","text:equal","{{base64(toBinary("+body+"))}}"))
    router=journal(20108,"builtin:BasicRouter","Create once, then reconcile the verified delivery",{})
    router["routes"]=[{"flow":[reserve,write]},{"flow":[read_claim,found,read]+flow[idx:]}]
    flow[idx:]=[pre,exists,router]

def merchant_output(flow, done, folder):
    immutable_report(flow,done,folder,body="22.json",run='get(split(5.runRef; "~"); 1)',prefix="merchant",
                     extension="json",reservation_key=done["mapper"]["key"],entry_filter=done["filter"])

def register_output(flow, actor, folder):
    """Keep the original reader's identity, privacy, billing and terminal receipt checks."""
    identifiers=[m["id"] for m in flow]
    start=identifiers.index(101)
    if identifiers[start:start+6]!=[101,111,102,117,720,721]:
        raise ValueError("Unexpected register reader topology")
    ledger=flow[start+4]
    # Read the revision list by ID after downloading the bytes. A metadata-only
    # Drive version increment is distinct from a new content revision.
    file_id='get(20106.body.files; "1.id")'
    head='get(20106.body.files; "1.headRevisionId")'
    revisions=api_read(20109,"Verifica le revisioni del rapporto",
        "/v3/files/{{"+file_id+"}}/revisions",{"fields":"nextPageToken,revisions(id,size,md5Checksum)","pageSize":3})
    def revision(index,field):
        return '{{get(20109.body.revisions; "'+str(index)+'.'+field+'")}}'
    def exact_report(index):
        return [check("{{20109.body.nextPageToken}}","notexist"),
                check("{{length(20109.body.revisions)}}","number:equal",index),
                check(revision(index,'id'),"text:equal","{{"+head+"}}"),
                check(revision(index,'size'),"number:equal",'{{get(20106.body.files; "1.size")}}')]
    # Make's native uploader can create an empty first revision. Only the exact
    # empty MD5 and zero bytes qualify; any other predecessor needs review.
    ledger["filter"]={"name":"Richiedi una sola revisione contenente il rapporto","conditions":[exact_report(1),
        exact_report(2)+[check(revision(1,'size'),"number:equal",0),
                         check(revision(1,'md5Checksum'),"text:equal","d41d8cd98f00b204e9800998ecf8427e")]]}
    def replace_references(value):
        if isinstance(value,list):return [replace_references(v) for v in value]
        if isinstance(value,dict):return {k:replace_references(v) for k,v in value.items()}
        if isinstance(value,str):
            return value.replace("{{111.data.id}}","{{"+file_id+"}}").replace("{{111.data.rev}}","{{"+head+"}}")
        return value
    flow[start:]=[revisions]+replace_references(flow[start+4:])
    immutable_report(flow,revisions,folder,body="5.report",run="907.runRef",prefix=actor,
                     extension="txt",reservation_key=ledger["mapper"]["key"],private=True)
    parent=api_read(20110,'Controlla la cartella privata prima della consegna','/v3/files/'+folder,
                    {'fields':'id,mimeType,shared,trashed'})
    flow[start]['filter']=conditions('Verifica la cartella societaria prima della prenotazione',
        check('{{20110.body.id}}','text:equal',folder),
        check('{{20110.body.mimeType}}','text:equal','application/vnd.google-apps.folder'),
        check('{{20110.body.shared}}','boolean:equal',False),check('{{20110.body.trashed}}','boolean:equal',False))
    flow.insert(start,parent)
