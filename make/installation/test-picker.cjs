// Run with Node 20+ from any directory. No browser, network or credentials required.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'), crypto=require('node:crypto'),z=require('node:zlib');
const dir=process.argv[2]||path.resolve(__dirname,'..');
const before=process.argv.includes('--observe-only');
const text=f=>fs.readFileSync(path.join(dir,f),'utf8').replace(/\r\n/g,'\n');
const html=text('check-installation.html'), src=html.split('<script>')[1].split('</script>')[0];
assert(html.includes('sha256-'+crypto.createHash('sha256').update(src).digest('base64')));
const elt=()=>({value:'',files:[],hidden:false,disabled:false,textContent:'',className:'',appendChild(){},replaceChildren(){},add(){},focus(){},click(){},remove(){}});
const bytes=s=>new TextEncoder().encode(s);
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
async function run(extra){
 const nodes={},on={},files=[];
 for(const m of html.matchAll(/<\w+ [^<>]*?id="([\w-]+)"[^<>]*?>/g))nodes[m[1]]={...elt(),hidden:m[0].includes(' hidden'),disabled:m[0].includes(' disabled')};
 const $=k=>{assert(nodes[k],k);return nodes[k]};
 const context={TextDecoder,TextEncoder,Blob,Response,DecompressionStream,atob,crypto:crypto.webcrypto,
  window:{addEventListener:(k,fn)=>on[k]=fn},Option:class{},setTimeout(){},
  URL:{createObjectURL:b=>{files.push(b);return 'blob:local'}},document:{getElementById:$,createElement:elt,body:elt()}};
 // Add a new reference only in this test's isolated VM.
 const enriched=src.replace('let ticket=0;', 'let ticket=0;\n'+(extra?'catalog.editions.push(extra);originals[extra.sha256]=compressed;':''));
 if(extra){
  const first=JSON.parse(text('installation/profiles.json')).editions.find(r=>r.edition==='gallery');
  const doc=JSON.parse(text(first.file));doc.name='Offline synthetic future installation';
  const raw=Buffer.from(JSON.stringify(doc));
  const order=x=>Array.isArray(x)?x.map(order):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,order(x[k])])):x;
  context.extra={...first,key:'next-local',slot:'00000',title:doc.name,sha256:hash(raw),source:hash(JSON.stringify(order(doc))),reopened:null};
  context.compressed=z.gzipSync(raw).toString('base64');
 }
 const {choices,catalog,starter,review}=vm.runInNewContext(enriched+'\n;({choices,catalog,starter,review})',context);
 const select=i=>{$('pick').value=String(i);$('pick').onchange()};
 const load=raw=>{const f=typeof raw==='string'?new Blob([raw]):raw;$('source').files=[f];return $('source').onchange({target:$('source')})};
 const type=()=>$('panel').className,live=()=>!$('repair').hidden&&!$('repair').disabled&&!!$('repair').onclick;
 const warning=()=>type()==='mismatch'&&!live()&&$('list').hidden&&!$('result').textContent.includes('Ready to configure');
 const idle=()=>type()===''&&!live()&&!$('product').textContent&&!$('price').textContent&&$('list').hidden;
 const count={products:choices.length,pairs:choices.length*(choices.length-1),valid:0,wrongReady:0,wrongRepair:0,stale:0,blockedValid:0,blockedRepair:0,invalidated:0,automatic:0,editions:0,sameProductMismatch:0};
 for(const [i,entry] of choices.entries()){
  const raw=new TextDecoder().decode(await starter(entry)),doc=JSON.parse(raw);
  if(entry.key==='image'&&!before){
   assert.equal(entry.revision,'receipt-2');assert.equal(entry.distribution,'direct');
   const original=JSON.parse(raw);
   const receipt=original.flow.find(n=>n.id===106).routes.find(r=>r.flow.at(-1).id===115).flow;
   assert.deepEqual(receipt.map(n=>n.id),[110,111,112,113,114,116,115]);
   assert.equal(receipt.at(-2).mapper.method,'get');
   assert.equal(receipt.at(-1).filter.conditions.length,2);
   for(const mutate of [
    r=>r.splice(-2,1),r=>r.at(-2).mapper.method='post',
    r=>r.at(-2).filter.conditions[0].pop(),r=>r.at(-1).filter.conditions[1].pop()
   ]){
    const altered=structuredClone(receipt);mutate(altered);
    const broken=structuredClone(original);
    broken.flow.find(n=>n.id===106).routes.find(r=>r.flow.at(-1).id===115).flow=altered;
    const result=await review(JSON.stringify(broken));
    assert.equal(result.status,'stop');assert(!result.corrected)
   }
  }
  Object.assign(doc.metadata.scenario,catalog.profiles.protected.repairFrom);
  const damaged=JSON.stringify(doc);
  select(i);await load(raw);assert.equal(type(),'pass');count.valid++;
  select('');await load(damaged);assert(live());count.automatic++;
  for(const [j,other] of choices.entries()){
   if(i===j)continue;
   select(j);await load(raw);if(type()==='pass')count.wrongReady++;
   if(warning())count.blockedValid++;
   if(!before){
    assert(warning());assert.equal($('pick').value,String(j));
    for(const title of [entry.title,other.title])assert($('result').textContent.includes(title));
    assert(!$('confirm').hidden&&!$('confirm').disabled);await $('confirm').onclick();
    assert.equal(type(),'pass');assert.equal($('pick').value,String(i));
   }
   select(j);await load(damaged);if(live())count.wrongRepair++;
   if(warning())count.blockedRepair++;
   if(!before){assert(warning());const oldConfirm=$('confirm').onclick;select(i);await oldConfirm();assert(idle())}
   select(i);await load(damaged);assert(live());const old=$('repair').onclick;
   select(j);if(!idle())count.stale++;else count.invalidated++;
   if(!before){assert(idle());assert($('repair').disabled);old();assert(!files.length)}
  }
  if(!before){
   select(i);await load(damaged);const cb=$('repair').onclick;
   select('');cb();assert(idle());assert(!files.length);
   for(const action of ['switch','rapid','clear','cancel','replace','hide']){
    select(i);let release;const wait=new Promise(r=>release=r);
    const pending=load({size:raw.length,arrayBuffer:()=>wait});
    if(action==='hide')on.pagehide();
    if(action==='cancel'){$('source').files=[];await $('source').onchange({target:$('source')})}
    if(action==='switch')select((i+1)%choices.length);
    if(action==='rapid'){select('');select(i);select('');select(i)}
    if(action==='clear')$('clear').onclick();
    if(action==='replace')await load('{}');
    release(bytes(damaged));await pending;
    if(action==='replace')assert.equal(type(),'stop');else assert(idle());
   }
   const pending=$('original').onclick();select('');select(i);await pending;assert(!files.length);
   select('');await load(raw);assert.equal(type(),'pass');select(i);assert(idle());
   for(const prop of [{account:'test-only'}, {__IMTCONN__:1},{customer:'synthetic'}]){
    const x=JSON.parse(raw);x.flow[0].parameters={...x.flow[0].parameters,...prop};
    await load(JSON.stringify(x));assert.equal(type(),'stop');assert(!live())
   }
  }
 }
 if(!before){
  for(const entry of catalog.editions){
   if(entry.key==='next-local')continue;
   const raw=text(entry.file);select('');await load(raw);assert.equal(type(),'pass',entry.file);count.editions++;
   const i=choices.findIndex(r=>r.key===entry.key);
   if(i<0||choices[i].sha256===entry.sha256)continue;
   select(i);await load(raw);assert(warning(),entry.file);count.sameProductMismatch++;
   await $('confirm').onclick();assert.equal(type(),'pass');assert.equal($('pick').value,'');
   const doc=JSON.parse(raw);Object.assign(doc.metadata.scenario,catalog.profiles.protected.repairFrom);
   select(i);await load(JSON.stringify(doc));assert(warning()||type()==='stop');assert(!live())
  }
  assert.equal(count.blockedValid,count.pairs);assert.equal(count.blockedRepair,count.pairs);assert.equal(count.invalidated,count.pairs);
  for(const key of ['wrongReady','wrongRepair','stale'])assert.equal(count[key],0)
 }
 console.log(JSON.stringify({syntheticExtension:extra,html:hash(html),...count}))
}
(async()=>{await run(false);if(!before)await run(true)})().catch(err=>{console.error(err);process.exitCode=1});
