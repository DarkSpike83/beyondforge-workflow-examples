const $=id=>document.getElementById(id);
const today=()=>new Date().toISOString().slice(0,10);
const money=n=>'$'+n.toFixed(2);
const filePick=(id,title,ext)=>'<label>'+title+'<input autocomplete="off" type="file" id="'+id+'" accept="'+ext+'"></label>';
const tick=(id,s)=>'<label class="tick"><input id="'+id+'" type="checkbox" autocomplete="off">'+s+'</label>';
const field=(id,s,hint='',extra='')=>'<label>'+s+'<input type="text" required id="'+id+'" autocomplete="off" spellcheck="false" placeholder="'+hint+'" '+extra+'></label>';
const external=(href,s,cta=false)=>'<a target="_blank" rel="noopener noreferrer" '+(cta?'class="cta" ':'')+'href="'+href+'">'+s+' ↗</a>';
const page=path=>base+'/blob/main/'+path;
const digestError=e=>e instanceof TypeError||e instanceof RangeError?'Check the file format and required fields against the example. Use a current desktop browser.':e.message;
const put=(id,msg,cls='')=>{let e=$(id);e.textContent=msg;e.className=cls};
function saveAs(filename,data){
 const b=data instanceof Blob?data:new Blob([data],{type:'application/octet-stream'});
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=filename;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function copyBtn(label,value,el){
 const btn=document.createElement('button');btn.className='line';btn.textContent=label;
 btn.onclick=async()=>{try{await navigator.clipboard.writeText(value);btn.textContent='Copied · '+label}
 catch{let box=document.createElement('textarea');box.readOnly=true;box.value=value;box.setAttribute('aria-label',label);el.append(box);box.select();btn.textContent='Copy selection manually'}};el.append(btn);
}
function secureId(n=16){return Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('')}
function listing(){
 $('detail').hidden=true;$('home').hidden=false;put('state','Local only','badge');
 let category='All';
 function filter(){
  let q=$('query').value.toLowerCase().trim(),keys=Object.keys(DB).filter(k=>{
   const d=DB[k];return (category==='All'||category==='Make pilots'&&catalog[k]||category==='n8n'&&d.n8n&&!['rui','albo'].includes(k)||category==='Scheduled web checks'&&['merchant','knowledge','price'].includes(k))&&[d.title,d.job,d.need,d.direct,d.pilot].join(' ').toLowerCase().includes(q);
  });
  put('found',keys.length?keys.length+' matching products':'No match. Choose All or try a shorter term.');
  $('grid').innerHTML=keys.map(k=>{const d=DB[k];return '<article class="card"><span class="label">'+d.cadence+'</span><h2>'+d.need+'</h2><p>'+d.job+'</p><p><strong>'+d.price+'</strong></p><button id="pick-'+k+'">'+d.title+' →</button></article>'}).join('');
  for(let k of keys)$('pick-'+k).onclick=()=>openProduct(k);
  for(let b of $('categories').children){b.className=b.textContent===category?'':'line';b.setAttribute('aria-pressed',String(!b.className))}
 }
 $('categories').replaceChildren();for(let x of ['All','Make pilots','Scheduled web checks','n8n']){
  let b=document.createElement('button');b.textContent=x;b.onclick=()=>{category=x;filter()};$('categories').append(b);
 }
 $('query').oninput=filter;filter();scrollTo(0,0);
}
function resources(k,doc){
 const groups={};for(const m of all(doc.flow)){
  const auth=m.parameters?.authenticationType;
  let group=m.module.startsWith('datastore:')?'Make Data Store':m.module==='json:CreateJSON'?'JSON structure':m.module==='http:MakeRequest'?({apiKeyConnection:'Apify · secure API key',oAuth:'Dropbox · private OAuth'})[auth]||'Keep anonymous':null;
  if(group)(groups[group]??=[]).push(m.id);
 }
 return Object.entries(groups).map(([g,ids])=>'<p><b>'+g+'</b><br>'+ids.join(' · ')+'</p>').join('');
}
let generation=0,clearActive=()=>{};
async function openProduct(k){
 clearActive();const gid=++generation,d=DB[k],c=catalog[k];
 $('detail').hidden=false;$('home').hidden=true;$('back').hidden=!!key;$('notice').hidden=true;
 $('back').onclick=()=>{generation++;clearActive();$('parts').replaceChildren();listing()};
 $('parts').replaceChildren();$('progress').replaceChildren();put('state',c?'HOLD · offline':'Local only','badge');
 $('hero').innerHTML='<span class="label">'+d.title+' · Tested baseline '+d.version+'</span><h1 tabindex="-1" id="heading">'+d.need+'</h1><p>'+d.job+'</p><div class="row">'+external(d.url,'Start on Apify',true)+(c?'<button id="jump" class="line">Set up Make ↓</button>':external(page(d.make),d.status))+(d.n8n?external(page(d.n8n),['rui','albo'].includes(k)?'n8n · hold':'n8n'):'')+external(page('start/REPEAT.md'),'API & schedules')+'</div><div class="info"><strong>'+d.price+'</strong> · USD, plus applicable platform costs. '+d.direct+'</div><small>'+d.repeat+' Check plan and limits before starting. Links open online only on request.</small>';
 if(!key)$('heading').focus();scrollTo(0,0);if(!c)return;
 try{
  const source=await verifiedFile(k,bytes(packs[k].source));if(generation!==gid)return;
  setup(k,c,d,source,gid);
 }catch(e){$('notice').hidden=false;put('notice','Setup stopped. Extract a fresh kit from the official repository. '+digestError(e))}
}
function setup(k,c,d,source,gid){
 const shop=k==='merchant',pair=['supplier','migration'].includes(k),pages=['price','knowledge'].includes(k),stock=['quality','duplicate','phone'].includes(k);
 const needsTask=c.module===1,files=packs[k].files;
 let stream='bf'+secureId(6),install=secureId(),rev=0,blank=false,bound=false,actual=null,prepared=null,preparedDay='',target=null,expected=null,authVerified=false,restored=false,stage=0;
 const name=()=>pair?d.sample:stream+'-'+(stock&&k!=='phone'?'stock.csv':d.sample);
 const text=id=>$(id)?.value.trim()||'';
 const box=(n,title,html)=>'<section id="step'+n+'" class="box" '+(n>1?'hidden':'')+'><span class="label">Make pilot · '+n+' / 5</span><h2 tabindex="-1" id="h'+n+'">'+title+'</h2>'+html+'</section>';
 function show(n,jump=false){
  stage=n;for(let i=1;i<=5;i++)$('step'+i).hidden=i>n;
  $('progress').innerHTML=['Prepare','Budget','Install','Verify','Repeat'].map((s,i)=>'<span class="'+(i+1===n?'live':i<n?'done':'')+'">'+(i+1)+' '+s+'</span>').join('');
  if(jump){$('h'+n).focus();$('step'+n).scrollIntoView()}
 }
 const labels=k==='supplier'?['Previous price list','New price list']:['Redirect map','Latest crawl','Earlier crawl · optional'];
 const example=k==='price'?'https://shop.example.org/p/1 | A1 | USD | 89.00':'https://shop.example.org/help/article';
 const fileHelp={
 light:'Select a compact CI export with current measurements or a single Lighthouse report. Include comparable previous results where appropriate.',
 green:'Use complete, authorized snapshots in date order. The sample shows a board identifier, job IDs, locations, absolute links and meta.total.',
 bulk:'Use a manifest or CSV with id,url. The sample domain is only a placeholder. Confirm rights on your real host. No signed links.',
 play:'Use your sanitized export, or CSV with key,version,stars,updated,answered. Keep pseudonymous keys and millisecond dates. No review text.',
 webp:'Select one original static PNG. Targets 240 and 480 px. Check sizes before using. No upscaling.',
 ocr:'Check a clear PNG here. Multiple scans? Open Apify above for a single eligible batch instead.',
 merchant:'Optional check of a local feed copy. Confirm the live XML independently. Older ten-offer examples are a separate route.'
 };
 const sampleBox='<div class="row" id="samples"></div><small>Examples are synthetic. Processing a sample in paid mode may incur the full fee.</small>';
 let inputs=pages?'<label>Pages * · '+(k==='price'?'paste URL, SKU, currency and target from four spreadsheet columns (tabs or |)':'one URL per line')+'<textarea id="pages" autocomplete="off" spellcheck="false" required></textarea></label><small>Format only · '+example+'. Use your own authorized URLs. Do not paste credentials.</small>':
 pair?'<p>Upload UTF-8 CSV or TSV. Use one header, no grouped amounts or embedded line breaks. Review every field. For existing JSON integrations use the classic path.</p>'+labels.map((l,i)=>'<div>'+filePick('part'+i,l+(i===2?'':' *'),'.csv,.tsv')+'<div id="map'+i+'" class="map"></div><small id="count'+i+'"></small></div>').join('')+tick('order',k==='supplier'?'I checked dates, decimal marks, currency, pack and unit on both sides. Prices have no thousands separators.':'I supplied the map and real crawl observations, including the final responses.'):
 '<p>'+(fileHelp[k]||'Choose your CSV. Use UTF-8, no quotes. Line endings will be normalized.')+'</p>'+
 (k==='bulk'?field('host','Authorized hostname *','assets.yoursite.com'):'')+
 filePick('part0',shop?'Local XML · optional':'Select one source file *',shop?'.xml':stock?'.csv':['play','bulk'].includes(k)?'.csv,.json':'.'+d.sample.split('.').at(-1))+
 (k==='play'?field('app','Android package · CSV only','com.example.reader'):'')+
 (['bulk','green','play'].includes(k)?tick('fileRights','I have permission to process this source.'): '')+
 (stock?'<small>'+ (k==='phone'?'Example · C01,+12025550144. Invalid · C01,unknown.':'Header sku,qty · valid 001,12 · invalid 001,2.4. Use negative integers for checks where appropriate.')+'</small>':'');
 const held='<details><summary>Returning to this installation?</summary><p>Choose your original private HOLD download from this kit. Use the same ledger and source. No consent is restored. For a bound job stop scheduling first. Use the saved empty export as reference and compare a bound HOLD export from the same paused scenario. Do not start a new installation for recovery. For a legacy installation use its matching setup file.</p>'+filePick('restore','Original HOLD only','.json')+'<output id="restored" role="status"></output></details>';
 const priceText=k==='merchant'?'The ceiling includes a rounding margin. The charge starts even on an empty result.':'One paid result may cost the full amount even if unchanged.';
 $('parts').innerHTML=box(1,'Prepare one installation',
 '<p><b>What you need</b> · Paid Apify, Make'+(shop?' and an authorized XML feed':', a private Dropbox App Folder')+(pair?' and one isolated folder ledger.':' and a separate Make Data Store.')+' '+(needsTask?'An unscheduled private Task verifies the owner.':'')+'</p>'+
 '<div class="warn">Controlled pilot · Independent paid delivery is not yet verified. Keep scheduling off. Use one installation per source. Never paste passwords, API keys or private access URLs here.</div>'+held+
 '<p class="sub">* Required · In Apify Console switch to the account that will pay. Find its user or organization ID in Settings. Copy the ID, not the name.</p>'+
 field('owner','Apify owner ID *','17 letters and digits')+
 (needsTask?'<p>On this Actor save a private Task in the same account with no schedule. Open the saved Task, copy its 17-character ID from the Console URL and the URL name from its settings. Keep the Task private. The workflow launches the Actor separately.</p><div class="pair">'+field('tid','Private Task ID *','17 letters and digits')+field('slug','Task URL name *','shop-check')+'</div>':'')+
 (shop?field('feed','Direct public XML feed *','https://shop.example.org/feed.xml'):'')+
 '<p id="identity" class="info"></p><hr><h3>Prepare the source</h3><p>'+d.pilot+'</p>'+sampleBox+inputs+
 '<output id="valid" role="status"></output><button id="prepare">Review my budget →</button>')+
 box(2,'Check your maximum spend','<div class="pair"><label>Last permitted UTC day *<input required type="date" id="until"></label><label>Installations in estimate *<input type="number" value="1" min="1" max="1000" required id="copies"></label></div><div id="estimate" role="status"></div><p>'+priceText+' One start per UTC day per installation for up to 31 inclusive days. Estimates for copies do not impose an aggregate limit. For a first job keep today. Make operations, plans, file storage, platform costs, taxes and upstream services are extra. Check all balances.</p><output id="summary"></output><div class="row"><button id="hold">Download private HOLD</button><button class="line" id="data">Save prepared input</button></div><small>Do not share these files. Keep this page open. Save both exported HOLD copies with the private download. A download never updates Make.</small>')+
 box(3,'Import with scheduling off','<p>In a new inactive Make scenario, choose Import blueprint and select your HOLD file. Save, reopen and export. Only missing resource warnings are expected. Check this clean copy here before adding accounts.</p>'+filePick('empty','Unconnected export *','.json')+'<output id="emptyResult" role="status"></output><div id="bind" hidden>'+
 '<p><b>Use the exact HOLD file from this setup.</b> Keep your choices unchanged for both export checks. If the blank check fails, keep it off and reimport the original into a new inactive scenario. For a connected copy check the options in place and preserve the ledger. Do not repair a personalized file with the gallery tool.</p><h3>Connect your own resources in Make</h3><p>Use a restricted Apify API key in Make’s protected HTTP connection for api.apify.com only. Set the Authorization header with the Bearer prefix once. Grant Read and Run on this Actor and access to its runs’ default private stores'+(needsTask?', plus Read for this one identity Task':'')+'. Never use full account access. Test anonymous denial for dataset, key-value store and queue with non-sensitive data. Leave anonymous probes empty.</p>'+
 (shop?'':'<p>Use one protected Dropbox OAuth connection for the indicated Dropbox API hosts. Limit it to App Folder metadata and file read/write. Avoid shares. Finish uploading the entire prepared file to the root, without a duplicate suffix.</p>')+
 (pair?'<p>Keep this App Folder isolated. It holds claims, bindings, reports and receipts. Stage one job at a time.</p>':'<p>Create a dedicated Make Data Store. Add text fields <b>decision, operationKey, runRef</b> and number fields <b>expected, delivered, flagged</b>. Bind it to every record module. Check available space and keep a private backup.</p>')+
 (shop?'<h3>Generate four JSON structures</h3><p>In the indicated Create JSON module choose Add, Generate, paste its sample and save. Use structure 4 again for 8. IDs and prices are text. Keep counters numeric. Preserve the XML namespace and mappings.</p><div id="structures" class="row"></div>':'')+
 '<details open><summary>Connect these modules · numbers on the canvas</summary>'+resources(k,source)+'</details><small>Required options · confidential, sequential and autoCommit on. maxErrors and roundtrips 1. autoCommitTriggerLast, dataloss, dlq and freshVariables off. Disable retries and automatic restart. Check scheduling separately.</small>'+
 filePick('connected','Save, reopen and export after binding *','.json')+'<output id="boundResult" role="status"></output></div>')+
 box(4,'Authorize one action','<div class="warn" id="amount"></div><label>Action<select id="action"><option>HOLD</option><option>START</option><option>RECOVER</option></select></label><p id="mode"></p>'+
 tick('rights','I verified ownership, source rights, restricted credentials, privacy, structures, the same ledger and disabled schedule.')+
 tick('plan','I checked the paid plan, approved release, price, remaining credits, daily limit and recovery steps.')+
 tick('accept','I authorize the selected action and displayed charges, including service costs. I understand the pilot limits.')+
 '<div class="row"><button id="makeBlock">Prepare settings</button></div><output id="warning" role="status"></output><div id="block" hidden><div id="copy" class="row"></div><p>Replace only the JSON string in the first Parse JSON module ('+c.module+'). Save and re-export. Keep the mapping and connections intact. Never share settings.</p>'+filePick('final','Final export *','.json')+'<output id="finalResult" role="status"></output></div>')+
 box(5,'Verify a result before repeating','<p id="launch"></p><p>'+d.job+' Check the expected counts, original run, exact charges, stored files and receipt. A green execution alone is insufficient.</p><p>'+d.repeat+'</p><p>Pause scheduling before changes. Confirm delivery and ledger closure first. For repeat work choose a deliberate UTC end date and verify exports again. In Make use the schedule control on that same scenario. Choose one suitable time per UTC day, confirm the timezone, and enable only after testing. Switch it off when done. A file check can use credits even when skipped. Maintain one worker. Never clear a reservation or reissue a lost request. With a bound run, return to the same HOLD settings, same inputs and ledger. Choose RECOVER above. For an unknown start stop and reconcile manually.</p>');

 const tables=[], selections=[], dec=[];
 const recovery=external(page('make/paid-pilots/RECOVERY.md'),'Stop & recover');
 $('hero').insertAdjacentHTML('beforeend','<small>'+external(page('start/guides/'+k+'.md'),'Full guide')+' · '+recovery+'</small>');
 $('jump').onclick=()=>{$('h1').focus();$('step1').scrollIntoView()};
 function identity(){put('identity',shop?'Store ID · '+install+' · Keep this HOLD download for this store.':pair?'One isolated App Folder per installation. Do not mix suppliers or sites.':'Your stream · '+stream+(pages?'':' · Staged input /'+name()),'info')}
 identity();
 for(const [f,v] of Object.entries(files)){
  if(shop&&f.startsWith('modul'))copyBtn('Module '+f.slice(7,-5).replace('-',' + '),decode(bytes(v)),$('structures'));
  else{let b=document.createElement('button');b.className='line';b.textContent='Sample · '+f;b.onclick=()=>saveAs(f,bytes(v));$('samples').append(b)}
 }
 if(k==='supplier'||k==='migration')$('samples').insertAdjacentHTML('afterend','<small>Try the two CSV files above as inputs. The JSON is a reference for the expected output format.</small>');
 if(pages)$('samples').parentElement.querySelector('#samples + small').hidden=true;
 const examples=k==='supplier'?['sku;price;currency;stock;unit;packSize\n00017;2.50;EUR;30;pc;1','sku;price;currency;stock;unit;packSize\n00017;2.65;EUR;8;pc;1']:['source,expected\nhttps://old.example/help,https://new.example/help','url,status,location\nhttps://old.example/help,301,https://new.example/help\nhttps://new.example/help,200,'];
 if(pair)examples.forEach((v,i)=>{let b=document.createElement('button');b.className='line';b.textContent=labels[i]+' · CSV';b.onclick=()=>saveAs(k+'-'+(i+1)+'.csv',v);$('samples').append(b)});
 function setDates(){
  const s=$('until');s.min=today();s.max=new Date((isoDay(today())+30)*86400000).toISOString().slice(0,10);s.value=s.min;
 }
 setDates();
 function clearConsent(){
  authVerified=false;target=null;$('block').hidden=true;$('copy').replaceChildren();$('final').value='';
  put('warning','');put('finalResult','');put('state','HOLD · offline','badge');put('launch','');
  if(stage===5)show(4);
 }
 function revoke(){clearConsent();for(let x of ['plan','rights','accept'])$(x).checked=false}
 function invalidate(level=1){
  rev++;revoke();bound=false;blank=false;actual=null;expected=null;
  $('bind').hidden=true;$('empty').value='';$('connected').value='';$('action').value='HOLD';
  put('boundResult','');put('emptyResult','');if(level===1){prepared=null;preparedDay='';put('valid','')}
  show(level)
 }
 clearActive=()=>{invalidate();$('parts').replaceChildren();clearActive=()=>{}};
 function values(){
  const p=text('pages').replaceAll('\t','|');
  const h=pages?p.split(/[|\r\n]/)[0].trim().match(/^https:\/\/([^/]+)\//)?.[1]:text('host');
  if(pages||shop||k==='bulk'){
   const raw=pages?p:shop?text('feed'):h;
   check(!/(^|[/.])example\.(org|com|net)(\/|$)|apify_api_|ghp_|\/(?:access_token|secret|password)\//i.test(raw),'Replace placeholders with an authorized URL. Never include a secret.');
  }
  return {owner:text('owner'),slug:text('slug'),tid:text('tid'),install,stream,feed:text('feed'),host:h,pages:p,action:'HOLD',until:text('until'),copies:text('copies')};
 }
 function valid(){const v=values();makeSettings(k,v,today());forecast(k,v,today());return v}
 function current(){check(prepared&&today()===preparedDay,'UTC day changed or setup incomplete. Review dates and prepare again.');return valid()}
 function resume(doc){
  const q=parseObject(all(doc.flow).find(m=>m.id===c.module).mapper.json);
  check(q.action==='HOLD','Use the original inactive file. Do not upload START settings.');
  const v={owner:needsTask&&!shop?q.ownerId:q.owner,tid:shop?q.taskId:q.privateTaskId,slug:shop?q.taskName:q.privateTaskName,stream:q.stream,feed:q.feedUrl,install:q.source,host:pages?q.site:q.host,until:today(),copies:'1',action:'HOLD'};
  if(pages)v.pages=JSON.parse(atob(q.pages64)).map(x=>k==='price'?[x.url,x.sku,x.currency,x.expectedPrice].join('|'):x.url).join('\n');
  check(checkExport(mkBlueprint(k,v,today(),source),doc)===0,'Choose your unconnected HOLD download.');
  for(let id of ['owner','tid','slug','feed','host','pages'])if($(id))$(id).value=v[id];
  if(shop)install=v.install;if(!needsTask)stream=v.stream;
  setDates();identity();values();for(let id of ['owner','tid','slug','feed','host','pages'])if($(id))$(id).readOnly=true;restored=true;
 }
 async function fileDoc(f){check(f&&f.size<8000000,'Select one Make export under 8 MB.');return parseObject(decode(await f.arrayBuffer()))}
 $('restore').onchange=async e=>{
  invalidate();const r=rev;restored=false;
  try{const doc=await fileDoc(e.target.files[0]);if(r!==rev)return;
   resume(doc);put('restored','Original identity restored. Recheck source files. Use the same ledger. No paid consent loaded.','ok')
  }catch(err){if(r===rev){put('restored',digestError(err),'err');$('prepare').disabled=true}}
  if(restored)$('prepare').disabled=false;
 };
 function updateMapping(i,tab){
  let fields=k==='supplier'?['sku','price','currency','stock','unit','packSize']:i===0?['source','expected']:['url','status','location'];
  let wrap=$('map'+i);wrap.replaceChildren();tables[i]=tab;
  let selects=fields.map(f=>{
   let l=document.createElement('label');l.textContent=f+(['unit','packSize','location'].includes(f)?'':' *');
   let m=document.createElement('select');m.add(new Option(['unit','packSize','location'].includes(f)?'Omit':'Choose…','-1'));
   const g=guesses(tab.head,f);
   if(g.length>1)m.add(new Option('Choose between matches…','-2'));
   tab.head.forEach((h,j)=>m.add(new Option((g.length>1&&g.includes(j)?'• ':'')+h,''+j)));
   m.value=g.length===1?String(g[0]):g.length>1?'-2':'-1';l.append(m);wrap.append(l);return m
  });
  selections[i]=()=>mapped(tab,fields,selects.map(x=>+x.value));
  if(k==='supplier'){let l=document.createElement('label');l.textContent='Decimal mark';
   let el=document.createElement('select');el.add(new Option('Point · 12.50','.'));el.add(new Option('Comma · 12,50',','));
   if(Number(selects[1].value)>=0&&tab.rows.some(r=>r[+selects[1].value].includes(',')))el.value=',';
   dec[i]=el;l.append(el);wrap.append(l)}
  const summary=$('count'+i);summary.setAttribute('role','status');
  function explain(){
   const messages=[tab.rows.length+' rows · Check the suggested columns before continuing.'];
   const advice={unit:'Unit omitted. Differences such as kg versus g will be lost.',packSize:'Pack size omitted. Changes in pieces per pack will be lost.',location:'Location omitted. Redirect destinations cannot be checked from this column.'};
   selects.forEach((m,j)=>{
    const f=fields[j],multiple=m.value==='-2';
    m.setAttribute('aria-invalid',String(multiple));
    if(multiple)messages.push('Several columns match '+f+'. Choose the right column marked • or map another one.');
    if(m.value==='-1'&&advice[f])messages.push(advice[f]);
   });
   put('count'+i,messages.join(' '),messages.length>1?'warn':'');
  }
  wrap.oninput=explain;explain();
 }
 if(pair)labels.forEach((_,i)=>$('part'+i).onchange=async e=>{
  const file=e.target.files[0];tables[i]=selections[i]=dec[i]=null;$('map'+i).replaceChildren();put('count'+i,'');
  if(!file)return;
  try{check(file.size<=4194304,'Select a file up to 4 MiB.');let raw=decode(await file.arrayBuffer());if(e.target.files[0]===file&&generation===gid)updateMapping(i,table(raw,k==='supplier'||!i?5000:20000))}
  catch(err){if(e.target.files[0]===file&&generation===gid)put('count'+i,digestError(err),'err')}
 });
 async function prepare(v){
  if(pages)return {note:v.pages.split(/\r?\n/).length+' authorized pages · '+v.host};
  if(pair){
   check(selections[0]&&selections[1]&&(!$( 'part2')?.files.length||selections[2]),'Select complete files and wait for each column list.');
   check($('order').checked,'Confirm the sources and mapping first.');
   return {file:pairInput(k,selections.map(fn=>fn?.()),dec.map(x=>x?.value)),note:tables.filter(Boolean).map(t=>t.rows.length+' rows').join(' / ')};
  }
  const f=$('part0').files[0];if(shop&&!f)return {note:'URL only. Confirm the XML limits before starting.'};
  check(f,'Select your source file.');const max=shop?3999999:k==='ocr'?1700000:k==='webp'?2000000:120000;
  check(f.size>0&&f.size<=max,'Choose a non-empty source up to '+max.toLocaleString('en-US')+' bytes. Try direct Apify for larger eligible batches.');
  let buf=await f.arrayBuffer();
  if(shop)return {note:feed(decode(buf))};
  if(k==='ocr'||k==='webp')return {file:f,note:await png(f,buf)};
  let raw=decode(buf),file;
  if(stock)file=smallCSV(k,raw);
  else{
   if($('fileRights'))check($('fileRights').checked,'Confirm that you control this source.');
   let o;
   if(['bulk','play'].includes(k)&&/\.csv$/i.test(f.name)){
    const {head,rows}=table(raw,k==='bulk'?50:20000);
    check(head.join(',')===(k==='bulk'?'id,url':'key,version,stars,updated,answered'),'Copy the exact header shown above.');
    if(k==='bulk')o={site:v.host,rightsConfirmed:true,files:rows.map(([id,url])=>({id,url}))};
    else o={package:text('app'),rightsConfirmed:true,current:rows.map(([key,version,stars,updated,answered])=>{
     check(/^[1-5]$/.test(stars)&&/^[0-9]{12,13}$/.test(updated)&&['true','false'].includes(answered),'Check stars, millisecond dates and true or false.');return {key,version,stars:+stars,updated:+updated,answered:answered==='true'}
    })};
   }else{o=parseObject(raw);if(k==='light'&&o.lighthouseVersion)o={current:[o]}}
   file=objectFile(k,o,today(),v.host);
  }
  check(sizeOf(file)<=max,'Prepared file too large. Use direct Apify if eligible.');return {file,note:sizeOf(file)+' bytes prepared'};
 }
 function budget(){
  try{
   const v=current(),b=forecast(k,v,today()),estimate=n=>money(Math.round(100*c.cap)*b.count*n/100);
   $('estimate').innerHTML='<div class="stats"><div>Per job<b>'+money(c.cap)+'</b></div><div>7 daily checks × '+b.count+'<b>'+estimate(7)+'</b></div><div>31 days × '+b.count+'<b>'+estimate(31)+'</b></div></div><p class="info"><strong>'+money(b.total)+' USD in the chosen window</strong> · '+b.daysOpen+' days × '+b.count+' installations · up to '+(b.count*b.daysOpen)+' starts. Each kit configures one copy only.</p>';
   $('step3').querySelector('p').textContent=restored?'Use the saved empty export and your original bound HOLD export. Keep the same scenario, ledger and connections. Disable the schedule. Never reimport to recover. Stop on unknown starts.':'In a new inactive Make scenario, choose Import blueprint and select your HOLD file. Save, reopen and export. Only missing resource warnings are expected. Check this clean copy here before adding accounts.';
   put('summary',d.title+' · Tested baseline '+d.version+' · owner '+v.owner+'\n'+(shop?v.feed:pages?v.host:'App Folder /'+name())+' · '+prepared.note+'\n'+today()+' through '+v.until+' UTC · format checks only. Check actual availability and limits in your account.','info');
   $('hold').disabled=false;$('data').hidden=!prepared.file;
  }catch(err){put('estimate',digestError(err),'err');$('hold').disabled=true;$('data').hidden=true}
 }
 $('step1').oninput=e=>{
  invalidate();if($('order')&&e.target.id!=='order')$('order').checked=false;
  if(e.target.type!=='file'&&e.target.type!=='checkbox'&&!pair||['owner','tid','slug','feed'].includes(e.target.id)){
   try{valid();put('valid','Identifier formats accepted. Confirm actual ownership in Apify.','ok')}catch(err){put('valid',digestError(err),'err')}
  }
 };
 $('prepare').onclick=async()=>{
  invalidate();setDates();$('copies').value='1';const r=rev;put('valid','Reading the source…','info');
  try{
   let v=valid(),result=await prepare(v);if(r!==rev)return;
   prepared=result;put('valid','Format checks complete. Confirm rights and real source in your account.','ok');preparedDay=today();show(2,true);budget()
  }catch(err){if(r===rev)put('valid',digestError(err),'err')}
 };
 $('step2').oninput=()=>{invalidate(2);budget()};
 $('data').onclick=()=>{if(prepared?.file)saveAs(name(),prepared.file)};
 $('hold').onclick=()=>{
  try{let v=current();invalidate(2);expected=mkBlueprint(k,v,today(),source);
   saveAs(k+'-HOLD.json',JSON.stringify(expected,null,2));show(3,true)}
  catch(e){put('estimate',digestError(e),'err')}
 };

 function bindings(doc){
  return JSON.stringify(all(doc.flow).map(m=>{const p=m.parameters||{};return [m.id,p.apiKeyAccount,p.oAuthAccount,p.datastore,p.type]}))
 }
 function mode(){
  const m=text('action');let v=current(),b=forecast(k,v,today());
  put('amount',m==='RECOVER'?'RECOVER · No new start. Original charges and service credits still apply.':m==='START'?'START can spend up to '+money(c.cap)+' per UTC day for this installation, '+money(b.total)+' for the estimated group through '+v.until+' UTC. Service costs extra.':'HOLD · New starts disabled. The live scenario changes only after you update Make.');
  $('amount').className='warn';
  put('mode',m==='START'?'Proceed only for new work. Never use this for an existing or uncertain claim.':m==='RECOVER'?'Only with a known, bound run. Keep the same source, run account, stream and ledger. If the run is uncertain, stop and inspect your account.':'Keep inactive until all checks pass. To pause, switch scheduling off in Make first.');
  $('makeBlock').disabled=m!=='HOLD'&&!['rights','plan','accept'].every(x=>$(x).checked);
  for(let id of ['rights','plan','accept'])$(id).parentElement.hidden=m==='HOLD';
 }
 for(let input of ['empty','connected','final']){
  $(input).onchange=async e=>{
   const r=++rev,where={empty:'emptyResult',connected:'boundResult',final:'finalResult'}[input];
   const f=e.target.files[0];authVerified=false;
   if(input!=='final'){
    revoke();show(3);bound=false;actual=null;$('action').value='HOLD';
    if(input==='empty'){blank=false;$('bind').hidden=true;$('connected').value='';put('boundResult','')}
   }else{show(4);put('state','Not verified','badge')}
   put(where,'Checking…');
   try{
    current();let candidate=await fileDoc(f);if(r!==rev)return;
    const matched=checkExport(input==='final'?target:expected,candidate);
    check(all(candidate.flow).length===c.modules,'Incorrect module count.');
    if(input==='empty'){
     check(matched===0,'Choose the untouched export before connecting services.');blank=true;$('bind').hidden=false;
    }else if(input==='connected'){
     check(blank&&matched>0,'Bind all required resources in Make first.');bound=true;actual=bindings(candidate);show(4);mode();
    }else{
     check(bound&&matched>0&&actual===bindings(candidate),'Connections changed. Stop and recheck the same resources.');
     const m=text('action');authVerified=true;show(5);
     put('launch',m==='HOLD'?'HOLD matches. Leave scheduling off.':m==='RECOVER'?'RECOVER matches. With the original bound run, use Run once to reconcile that result. Never restart it.':'START settings match. Check schedule off and the UTC window again, then use Run once in Make for one new job.');
     put('state',m+' · file verified','badge');
    }
    put(where,c.modules+' modules, filters and 9 options match. '+matched+' bindings. Confirm service identities and schedule in Make.','ok')
   }catch(err){if(r===rev)put(where,digestError(err),'err')}
  };
 }
 $('step4').oninput=e=>{
  if(e.target.type==='file')return;
  rev++;if(e.target.id==='action')revoke();else clearConsent();
  try{mode()}catch(err){invalidate();put('valid',digestError(err),'err')}
 };
 $('makeBlock').onclick=()=>{
  rev++;clearConsent();
  try{
   check(bound&&blank,'Verify both exports first.');
   const v={...current(),action:text('action'),plan:$('plan').checked,rights:$('rights').checked,accept:$('accept').checked};
   target=mkBlueprint(k,v,today(),source);const value=all(target.flow).find(m=>m.id===c.module).mapper.json;
   $('block').hidden=false;copyBtn('Copy '+v.action+' settings for '+c.module,value,$('copy'));
   put('state',v.action+' · prepared','badge');put('warning',v.action==='START'?'This settings block enables spending in Make. Verify before running.':'Settings prepared locally. No run started.','warn');
  }catch(err){put('warning',digestError(err),'err')}
 };
 document.onvisibilitychange=()=>{if(preparedDay&&today()!==preparedDay&&gid===generation){invalidate();put('valid','The UTC date changed. Confirm the current day again.','warn')}};
 if(shop)$('structures').insertAdjacentHTML('beforebegin','<small>402, 56, 4 and 22 · Copy only the matching structure sample below.</small>');
 show(1);$('action').value='HOLD';revoke();
}
$('italian').href=page('start/ITALIANO.md');
function init(){if(key)openProduct(key);else listing()}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
init();
