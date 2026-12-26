"""Build the offline Make installation checker. Python 3.10+ standard library."""
from pathlib import Path
import base64, json, hashlib, sys, re, zlib, struct
HERE = Path(__file__).resolve().parent
MAKE = HERE.parent
def load():
    return json.loads((HERE/'profiles.json').read_text('utf8'))
def digest(b):
    return hashlib.sha256(b).hexdigest()
def canonical(value):
    return json.dumps(value,ensure_ascii=False,separators=(',',':'),sort_keys=True).encode()
def gz(data):
    # Fixed header. Include the hash of the uncompressed original separately.
    stream=zlib.compressobj(9,zlib.DEFLATED,-15)
    return b'\x1f\x8b\x08\x00\0\0\0\0\x02\xff'+stream.compress(data)+stream.flush()+struct.pack('<II',zlib.crc32(data),len(data))
def modules(flow):
    for item in flow:
        yield item
        for route in item.get('routes',[]): yield from modules(route['flow'])
        yield from modules(item.get('onerror',[]))
def validate(entry, original, profiles):
    if digest(original)!=entry['sha256']: raise ValueError('Unapproved source '+entry['file'])
    doc=json.loads(original)
    if canonical(doc['metadata']['scenario'])!=canonical(profiles[entry['profile']]['expected']): raise ValueError('Profile drift')
    nodes=list(modules(doc['flow']))
    if not nodes or len(nodes)!=entry['modules']: raise ValueError('Modules changed')
    if entry['profile']=='protected':
        setup=json.loads(nodes[0]['mapper']['json'])
        if ('HOLD' not in setup.values() and setup.get('enable') is not False) or setup.get('allowNewJobs') or setup.get('action','HOLD')!='HOLD':
            raise ValueError('Spending enabled')
        if not all(token in original for token in (b'integration-stable',b'bf1',b'buildId',b'buildNumber')):
            raise ValueError('Admission missing')
    for node in nodes:
        if set(node.get('parameters',{})).intersection(('apiKeyAccount','oAuthAccount','__IMTCONN__','account','connection','__IMTKEY__','datastore','type','hook','webhook')):
            raise ValueError('Connected export')
    return doc
def build():
    db=load()
    # Drive generation policy is included for customers who download only that folder.
    mirror=MAKE/'customer-automations/drive-delivery/make-bases/installation.profile'
    content=json.dumps({'version':db['version'],'expected':db['profiles']['protected']['expected']},sort_keys=True,indent=2)+'\n'
    if '--check' in sys.argv:
        if mirror.read_text('utf8')!=content: raise ValueError('Drive settings out of date')
    else:
        mirror.write_text(content,encoding='utf8',newline='\n')
    for file in mirror.parent.glob('*.json'):
        if file.name=='pins.json': continue
        for doc in json.loads(file.read_bytes()).values():
            if canonical(doc['metadata']['scenario'])!=canonical(db['profiles']['protected']['expected']):
                raise ValueError('Base profile drift '+file.name)
    blobs={}
    accepted={}
    seen={}
    slots=set()
    products=set()
    for entry in db['editions']:
        path=(MAKE/entry['file']).resolve()
        if not path.is_relative_to(MAKE) or path.suffix!='.json': raise ValueError('Bad path')
        raw=path.read_bytes().replace(b'\r\n',b'\n')
        doc=validate(entry,raw,db['profiles'])
        uid=entry['sha256']
        identity=(entry['key'],entry['profile'],entry.get('cap'),entry['version'])
        if seen.setdefault(uid,identity)!=identity:
            raise ValueError('Conflicting product or price for identical files')
        if entry['edition']=='gallery':
            if not entry.get('slot') or entry['slot'] in slots or entry['key'] in products:
                raise ValueError('Starter must identify a unique template and product')
            slots.add(entry['slot'])
            products.add(entry['key'])
        entry['source']=digest(canonical(doc))
        for fp in {entry['source'],entry.get('reopened')} - {None}:
            if accepted.setdefault(fp,uid)!=uid: raise ValueError('Ambiguous edition')
        if entry['edition']=='gallery':
            blobs[uid]=base64.b64encode(gz(raw)).decode()
    def js(o):
        return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
    script="\'use strict\';\nconst catalog="+js(db)+", originals="+js(blobs)+";\n"+(HERE/'checker.js').read_text('utf8')
    if '</script' in script.lower(): raise ValueError('Unsafe source')
    h=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
    html=(HERE/'page.html').read_text('utf8').replace('SCRIPT_DIGEST',h).replace('INSTALLATION_CODE',script)
    out=MAKE/'check-installation.html'
    if '--check' in sys.argv:
        if out.read_text('utf8')!=html: raise ValueError('Regenerate checker')
    else:
        out.write_bytes(html.encode())
    print(len(accepted),'references,',len(blobs),'built-in starters')
if __name__=='__main__': build()
