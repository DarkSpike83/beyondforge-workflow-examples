"""Generate a local installer with separate importable downloads for each Make role."""
import hashlib
import json
from pathlib import Path
from make_generator import generate, PRODUCTS

BASE = Path(__file__).resolve().parent/'make-bases'

def build(actor, source, destination, profiles):
    if actor in ('supplier','migration'):
        allowed = source in ('dropbox','google','onedrive','outlook') and destination in ('dropbox','google')
    elif actor in ('albo','rui'):
        allowed = source == 'registry' and destination in ('dropbox','google')
    elif actor in ('merchant','rss'):
        allowed = source in ('https','dropbox','google','onedrive','outlook') and (
            destination in ('dropbox','google') or (actor == 'merchant' and destination == 'table'))
    else:
        allowed = actor in ('pdf','html','json') and source in ('google','dropbox') and destination in ('dropbox','google')
    if not allowed:
        raise ValueError('This route does not yet have a complete portable Make installer')
    if source=='google' and actor in ('merchant','rss') and not all(profiles.get(key) for key in ('googleFileId','googleFolderId')):
        raise ValueError('Set googleFileId and googleFolderId for your own private input')
    graphs=generate(actor,source,destination,profiles)
    if '/bf-files/' in json.dumps(graphs):raise ValueError('Incomplete transfer integration')
    slug=PRODUCTS[actor]
    if actor in ('supplier','migration'):
        page=(BASE/'professional-shell.html').read_text(encoding='utf-8')
        page=page.replace('Paste the generated JSON into the first Make module. Enter identifiers only.',
                          'Enter your identifiers once, then import the downloaded blueprint into a new Make scenario. Select your own connections in Make.')
        page=page.replace('Generate installation settings','Download configured Make blueprint')
        # The template retains its original price acknowledgement and installation controls.
        insert="""<script>
const productSlug=__SLUG__, templateGraph=__GRAPH__,productSelect=document.getElementById('product');
for (const option of Array.from(productSelect.options)) if(option.value!==productSlug)option.remove();
const priorSubmit=el('settings').onsubmit;
el('settings').onsubmit=e=>{
  priorSubmit(e);
  const config=JSON.parse(el('result').value);
  const graph=structuredClone(templateGraph);
  graph.flow[0].mapper.json=JSON.stringify(config);
  const url=URL.createObjectURL(new Blob([JSON.stringify(graph,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download=productSlug+'.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};</script>"""
        insert=insert.replace('__SLUG__',json.dumps(slug)).replace('__GRAPH__',safe_json(graphs['workflow']))
        return page.replace('</html>',insert+'</html>')
    pin=json.loads((BASE/'pins.json').read_bytes())[slug]
    page=(BASE/'installer-shell.html').read_text(encoding='utf-8')
    installation_context = []
    if source in ('google','dropbox','onedrive','outlook') and actor in ('merchant','rss'):
        # Include the private binding in the journal's installation identity without fetching it in the browser.
        identity = [actor,source,destination]
        if source=='google':identity.extend([profiles['googleFolderId'],profiles['googleFileId']])
        elif source=='dropbox':identity.append('/sources/feed.xml')
        else:identity.extend([profiles[k] for k in sorted(profiles)])
        fingerprint=hashlib.sha256(json.dumps(identity,separators=(',',':')).encode()).hexdigest()
        start=page.index('    if(feedProduct(slug)){')
        end=page.index('    if(slug.startsWith("json-"))',start)
        page=(page[:start]+page[end:]).replace('!feedProduct(s)','true')
        installation_context.append(fingerprint)
        # The URL in the legacy settings is an identity label; each network request uses the selected provider.
        label={'google':'https://drive.google.com/file/d/'+profiles.get('googleFileId','')+'/view',
               'dropbox':'https://content.dropboxapi.com/2/files/download',
               'outlook':'https://graph.microsoft.com/v1.0/me/mailFolders',
               'onedrive':'https://graph.microsoft.com/v1.0/drives'}[source]
        page=page.replace('let url="";','let url='+json.dumps(label)+';')
    if destination=='google':
        folder=profiles.get('googleOutputFolderId','')
        installation_context.append('|drive-output|'+folder)
    if source=='google' and actor in ('pdf','html','json'):
        installation_context.append('|drive-input|'+profiles['googleFolderId'])
    if installation_context:
        page=page.replace('__INSTALL__:inst','__INSTALL__:(await publicDigest(inst+'+json.dumps(''.join(installation_context))+')).slice(0,32)')
    pin['graphs']=graphs
    return page.replace('__CATALOGUE__',safe_json({slug:pin}))

def safe_json(value):
    return json.dumps(value,ensure_ascii=True,separators=(',',':')).replace('<','\\u003c')
