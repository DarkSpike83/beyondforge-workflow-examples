// Static input is approved in profiles.json. Never trust a label or module count alone.
const labels={confidential:'Keep data confidential',sequential:'Process data in order',maxErrors:'Errors before deactivation',autoCommit:'Commit after each module',autoCommitTriggerLast:'Commit trigger last',dlq:'Store incomplete executions',dataloss:'Allow data loss',roundtrips:'Cycles',freshVariables:'Fresh variables'};
function canon(x,legacy=false,depth=0){
 if(depth>70)throw Error();
 if(Array.isArray(x))return x.map(v=>canon(v,legacy,depth+1));
 if(x===null||typeof x!=='object')return x;
 const mod=legacy&&Object.hasOwn(x,'module')&&Object.hasOwn(x,'id');
 return Object.fromEntries(Object.keys(x).sort().filter(k=>!(mod&&(k==='metadata'||(x.module==='builtin:BasicRouter'&&k==='mapper'&&(x[k]===null||Object.keys(x[k]).length===0))))).map(k=>[k,canon(x[k],legacy,depth+1)]))
}
const encoded=x=>new TextEncoder().encode(x);
async function hash(bytes){
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
}
const digest=(v,old=false)=>hash(encoded(JSON.stringify(canon(v,old))));
function parseStrict(raw){
 if(!raw||raw.length>3000000)throw Error();
 const doc=JSON.parse(raw);
 // One key token for each property. Reject duplicate names (even with escaped keys)
 // and lossy number conversions. Preserve the customer's bytes on repair.
 const kv=/"(?:[^"\\]|\\.)*"(\s*:)?|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
 let count=0;
 for(const t of raw.matchAll(kv)){
  if(t[1])count++;
  else if(t[0][0]!=='"' && String(Number(t[0]))!==t[0])throw Error();
 }
 JSON.stringify(doc,(k,v)=>{if(v&&typeof v==='object'&&!Array.isArray(v))count-=Object.keys(v).length;return v});
 if(count!==0)throw Error();
 return doc
}
const deny='Do not activate this copy. Import the verified original in an empty inactive scenario. For a custom file use its own installer with the same settings. For an existing installation use the in-place guide.';
async function assess(doc){
 const flags=doc?.metadata?.scenario;
 if(!flags||Array.isArray(flags)||!Array.isArray(doc?.flow)||!doc.flow.length)return {status:'stop',message:deny};
 const target=catalog.profiles.protected;
 const copy=JSON.parse(JSON.stringify(doc));
 const options=copy.metadata.scenario;
 const different=[];
 let editable=true;
 for(const [k,v] of Object.entries(target.expected)){
  if(options[k]===v)continue;
  if(!Object.hasOwn(target.repairFrom,k)||options[k]!==target.repairFrom[k])editable=false;
  different.push(k);
  options[k]=v;
 }
 const safeKey=await digest(copy);
 const exactKey=different.length?await digest(doc):safeKey;
 const refs=catalog.editions.filter(r=>{
  const id=r.profile==='protected'?safeKey:exactKey;
  return id===r.source||id===r.reopened
 });
 const ref=refs[0];
 if(!ref||new Set(refs.map(v=>v.sha256)).size!==1){
  const flowHash=await digest(doc.flow,true);
  const legacy=Object.hasOwn(catalog.previous,flowHash);
  if(legacy&&catalog.previous[flowHash].startsWith('Product Image Handoff (42 modules,')){
   return {status:'stop',message:'Earlier Product Image receipt check. For a new installation, choose Product Image Handoff above and import the updated original in an empty inactive scenario. For a connected copy keep your ledger, binding, files and receipts. Check the recovery guide before any change. Never restart an existing job.'}
  }
  return {status:'stop',message:(legacy?'Historical edition. Keep your original ledger and receipts. ':'Unknown or changed file. ')+deny}
 }
 const policy=catalog.profiles[ref.profile], expected=policy.expected;
 const diff=Object.keys(expected).filter(k=>flags[k]!==expected[k]);
 if(diff.length&&(!editable||ref.profile!=='protected'||!different.length))return {status:'stop',message:deny};
 const mode=ref.revision==='receipt-2'?'Updated receipt check · '+(ref.slot?'starter '+ref.slot:'direct file'):ref.edition==='pilot'?'Paid pilot · opt-in only':ref.edition==='receipt'?'Receipt only · no Actor start':ref.slot?'Make template '+ref.slot:'Direct file';
 const title=ref.title+' · '+ref.version+' reference · '+mode;
 const cost=ref.cap?'Apify event ceiling $'+ref.cap.toFixed(2)+' per start. This is not a total quote. Make credits and platform costs can apply.':'Make credits can apply.';
 return {status:diff.length?'repair':'pass',ref,expected,diff,title,cost,message:diff.length?
 'Settings need repair. Keep this copy off. '+diff.map(k=>labels[k]+' ('+k+')').join(', '):
 'Ready to configure. Keep scheduling off. Check again after saving. Confirm your own connections, costs and first result before scheduling.'}
}
async function inspect(data){
 const r=await assess(data);return [r.status==='pass'?'pass':'stop',[r.title,r.message].filter(Boolean).join('\n')]
}
async function review(raw){
 const doc=parseStrict(raw),a=await assess(doc);
 if(a.status!=='repair')return a;
 // Only literal values in metadata.scenario may change. Locate those values structurally.
 const changes=[];
 function scan(i,path){
  const skip=()=>{while(/\s/.test(raw[i]||''))i++};
  const token=()=>{const t=/"(?:[^"\\]|\\.)*"|[^\s,\]}:]+/y;t.lastIndex=i;const m=t.exec(raw);if(!m)throw Error();i=t.lastIndex;return m[0]};
  skip();
  const c=raw[i];
  if(c!=='{'&&c!=='['){
   const start=i;token();
   if(path.length===3&&path[0]==='metadata'&&path[1]==='scenario'&&a.diff.includes(path[2]))
    changes.push([start,i,String(a.expected[path[2]])]);
   return i
  }
  i++;skip();
  while(raw[i]!=='}'&&raw[i]!==']'){
   let k=null;if(c==='{'){k=JSON.parse(token());skip();if(raw[i++]!==':')throw Error()}
   i=scan(i,[...path,k]);skip();if(raw[i]===','){i++;skip()}
  }
  return i+1
 }
 scan(0,[]);
 if(changes.length!==a.diff.length)throw Error();
 let bytes=raw;
 for(const [l,r,v] of changes.reverse())bytes=bytes.slice(0,l)+v+bytes.slice(r);
 const verified=await assess(parseStrict(bytes));
 if(verified.status!=='pass'||verified.ref.sha256!==a.ref.sha256)throw Error();
 return {...a,corrected:bytes}
}
async function starter(ref){
 const b=Uint8Array.from(atob(originals[ref.sha256]),c=>c.charCodeAt(0));
 const bytes=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 if(await hash(bytes)!==ref.sha256)throw Error();
 const result=await assess(parseStrict(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));
 if(result.status!=='pass'||result.ref.sha256!==ref.sha256)throw Error();
 return bytes
}
let ticket=0;
const el=id=>document.getElementById(id);
function download(name,data){
 const url=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download='BeyondForge-'+name+'.json';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),4000)
}
const choices=catalog.editions.filter(r=>r.edition==='gallery').sort((a,b)=>a.title.localeCompare(b.title));
for(const [i,r] of choices.entries())el('pick').add(new Option(r.title+' · '+r.slot,i));
function updateChoice(){
 const r=choices[el('pick').value];el('original').disabled=!r;
 el('cap').textContent=r?(r.revision==='receipt-2'?'Use the updated 43-module download here. Confirming an existing receipt uses one more Make operation to verify the original run. ':'')+'Tested reference '+r.version+' · $'+r.cap.toFixed(2)+' event cap per start. '+(['supplier','migration'].includes(r.key)?'Professional report. ':'Check your mode and limits. ')+'Make credits and platform costs can apply.':'';
 el('notice').textContent=''
}
function change(){reset();updateChoice()}
el('pick').onchange=change;change();
el('original').onclick=async()=>{
 const id=ticket,r=choices[el('pick').value];if(!r)return;
 try{const b=await starter(r);if(id!==ticket||r!==choices[el('pick').value])return;download(r.key+'-original',b);el('notice').textContent='Original ready. Import in a new inactive scenario. Use the export check below.'}
 catch{if(id===ticket)el('notice').textContent='Could not verify the download. Use a current desktop browser. Do not activate.'}
};
function clear(){
 ticket++;
 for(const name of ['repair','confirm']){
  const btn=el(name);btn.hidden=true;btn.disabled=true;btn.onclick=null
 }
 el('confirm').textContent='';el('rows').replaceChildren();el('list').hidden=true;
 for(const k of ['product','result','price'])el(k).textContent='';
 el('panel').className=''
}
function reset(){
 el('source').value='';el('notice').textContent='';clear()
}
async function check(f){
 clear();el('notice').textContent='';
 if(!f)return;
 const id=ticket,selection=el('pick').value,selected=choices[selection];
 const current=()=>id===ticket&&selection===el('pick').value&&el('source').files[0]===f;
 el('result').textContent='Checking locally…';
 try{
  if(f.size>3000000)throw Error();
  const a=await review(new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(await f.arrayBuffer()));
  if(!current())return;
  // Only an exact edition can satisfy an explicit choice. Equivalent aliases
  // have the same source hash, product and protected settings.
  if(a.status!=='stop'&&selected&&
     (a.ref.key!==selected.key||a.ref.sha256!==selected.sha256||a.ref.profile!==selected.profile)){
   const index=choices.findIndex(r=>r.key===a.ref.key&&r.sha256===a.ref.sha256&&r.profile===a.ref.profile);
   const btn=el('confirm');
   el('panel').className='mismatch';
   el('product').textContent='Different product or edition';
   el('result').textContent='You selected '+selected.title+' (Make template '+selected.slot+
    '), but this file belongs to '+a.title+'. Choose the matching file above or confirm a new check.'+
    (index<0?' This edition is outside the starter list. Confirming clears your selection.':'')+
    ' Nothing will be connected, run or charged.';
   btn.textContent='Check this file as '+a.title;
   btn.disabled=false;btn.hidden=false;
   btn.onclick=()=>{
    if(!current())return;
    el('pick').value=index<0?'':String(index);
    updateChoice();
    return check(f)
   };
   return
  }
  el('product').textContent=a.title||'';el('price').textContent=a.cost||'';el('result').textContent=a.message;el('panel').className=a.status;
  if(a.status==='stop')return;
  el('list').hidden=false;
  for(const [k,v] of Object.entries(a.expected)){
   const row=document.createElement('tr');
   for(const s of [labels[k],a.diff.includes(k)?'Repair → '+v:'OK · '+v]){
    const cell=document.createElement('td');cell.textContent=s;row.appendChild(cell)
   }
   if(a.diff.includes(k))row.className='attention';el('rows').appendChild(row)
  }
  if(a.corrected){
   el('repair').disabled=false;el('repair').hidden=false;
   el('repair').onclick=()=>{if(current()){download(a.ref.key+'-'+a.ref.edition+'-corrected',a.corrected);el('result').textContent='Corrected copy ready. Keep the original off. Import the new file into an empty inactive scenario. Save, reopen, export and check again here.'}}
  }
 }catch{if(current()){clear();el('panel').className='stop';el('result').textContent='Cannot verify. Choose a valid unconnected Make JSON export under 3 MB. Do not activate this copy.'}}
};
el('source').onchange=e=>check(e.target.files[0]);
el('source').oncancel=reset;
el('clear').onclick=()=>{reset();el('source').focus()};
window.addEventListener('pagehide',reset);
