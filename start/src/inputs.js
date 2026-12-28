// File preparation only. No fetching, business decisions or paid results.
const utf8=new TextEncoder(), sizeOf=s=>utf8.encode(s).length;
const bytes=b64=>Uint8Array.from(atob(b64),x=>x.charCodeAt(0));
const decode=buf=>new TextDecoder('utf-8',{fatal:true}).decode(buf);
const check=requireOK, unique=a=>new Set(a).size===a.length;
const list=(a,min,max)=>Array.isArray(a)&&a.length>=min&&a.length<=max;
const exact=(x,allowed)=>x&&Object.getPrototypeOf(x)===Object.prototype&&Object.keys(x).every(a=>allowed.split(' ').includes(a));
const num=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
function parseObject(s){
 // Reject duplicate properties (including escaped aliases) before conversion.
 let frames=[];
 for(const a of s.matchAll(/"(?:\\.|[^"\\])*"\s*:?|[{}\[\]]/g)){
  let t=a[0]; if(t==='{'||t==='[')frames.push(new Set());
  else if(t==='}'||t===']')frames.pop();
  else if(t.endsWith(':')){
   let k=JSON.parse(t.slice(0,-1)),keys=frames.at(-1);
   check(keys&&!keys.has(k)&&!['__proto__','constructor','prototype'].includes(k),'Remove repeated or unsafe field names.');keys.add(k);
  }
  check(frames.length<100,'This file is nested too deeply.');
 }
 let v;try{v=JSON.parse(s)}catch{throw Error('Use an unmodified JSON export. Check quotes, commas and file type.')}
 check(v&&typeof v==='object'&&!Array.isArray(v),'Choose the complete object file.');return v;
}
function table(raw,max){
 let lines=raw.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').replace(/\n$/,'').split('\n');
 check(lines.length>1&&lines.length<=max+1,'Include one header and 1–'+max.toLocaleString('en-US')+' data rows.');
 let choices=[',',';','\t'].filter(d=>lines[0].includes(d));
 check(choices.length===1,'Choose a CSV or TSV with a single delimiter in its header.');
 let d=choices[0];
 function split(s){
  const a=[];let cell='',mode=0;
  for(let i=0;i<s.length;i++){
   let c=s[i];
   if(mode===1){
    if(c!=='"')cell+=c;else if(s[i+1]==='"'){cell+='"';i++}else mode=2;
   }else if(c===d){a.push(cell);cell='';mode=0}
   else if(c==='"'&&!cell&&!mode)mode=1;
   else{check(!mode&&c!=='"','Fix unmatched quotes or embedded line breaks.');cell+=c}
   check(a.length<150,'Export just the relevant columns.');
  }
  check(mode!==1,'Close quoted cells on one line.');return [...a,cell];
 }
 let head=split(lines.shift()).map(x=>x.trim());
 check(head.every(x=>x&&x.length<=120)&&unique(head.map(x=>x.toLowerCase())),'Use a unique, short name for each column.');
 let rows=lines.map((x,i)=>{let cells=split(x);check(cells.length===head.length,'Check the number of cells on line '+(i+2)+'.');return cells});
 return {head,rows};
}
const aliases={sku:'sku|id|itemcode|productcode|code|codice|codicearticolo',price:'price|prezzo|unitprice|prezzounitario',currency:'currency|valuta|iso',stock:'stock|quantity|qty|giacenza|available|disponibilita',unit:'unit|unita|unita di misura|uom',packSize:'packsize|pack|confezione|pezzi',source:'source|oldurl|from|origine',expected:'expected|newurl|target|destinazione',url:'url|address|indirizzo',status:'status|statuscode|httpstatus|stato',location:'location|redirecturl|redirectto'};
function aliasKey(s){
 // Ignore accents and common word separators. Keep numbers and symbols significant.
 return s.trim().normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[\s._\/\u2010-\u2013-]+/g,'');
}
function guesses(head,f){
 const accepted=new Set(aliases[f].split('|').map(aliasKey));
 return head.flatMap((h,i)=>accepted.has(aliasKey(h))?[i]:[]);
}
function mapped(t,fields,idx){
 check(idx.length===fields.length&&idx.every(n=>Number.isInteger(n)&&n>=-1&&n<t.head.length),'Choose one of the matching columns for each highlighted field.');
 let chosen=idx.filter(n=>n>=0);check(unique(chosen),'Use a different column for each field.');
 fields.forEach((f,i)=>check(idx[i]>=0||['unit','packSize','location'].includes(f),'Choose the column for '+f+'.'));
 return t.rows.map(c=>Object.fromEntries(fields.flatMap((f,i)=>idx[i]<0?[]:[[f,c[idx[i]]]])));
}
function supplier(rows,decimal){
 return rows.map(({sku,price,currency,stock,unit,packSize},i)=>{
  let where=' in row '+(i+2)+'.';
  check(sku.trim()===sku&&sku.length>=1&&sku.length<=128&&!/[\x00-\x1f\x7f]/.test(sku),'Check the SKU'+where);
  check((decimal===','?/^\d{1,12}(,\d{1,4})?$/:/^\d{1,12}(\.\d{1,4})?$/).test(price),'Set the correct decimal mark and remove grouping or symbols'+where);
  check(/^[A-Z]{3}$/.test(currency),'Use a three-letter uppercase currency'+where);
  check(/^\d{1,12}$/.test(stock),'Enter whole non-negative stock'+where);
  if(unit!==undefined)check(/^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(unit),'Check the unit'+where);
  if(packSize!==undefined)check(/^[1-9]\d{0,5}$/.test(packSize),'Check the positive pack size'+where);
  return {sku,price:price.replace(',','.'),currency,stock:+stock,unit,packSize:packSize===undefined?undefined:+packSize};
 });
}
function httpURL(v){
 if(typeof v!=='string'||!/^https?:\/\/[^\s#\\]+$/.test(v)||v.length>2048)return false;
 try{const u=new URL(v);return !u.username&&!u.password&&!u.search&&u.hostname.includes('.')&&!/(?:^|\.)(?:localhost|local|internal|onion|lan)$/.test(u.hostname)&&!/^\d+\./.test(u.hostname)}catch{return false}
}
function audit(rows,isMap){
 const output=rows.map((r,i)=>{
  let err='Check row '+(i+2)+'. Use full URLs without secrets, query strings or fragments.';
  if(isMap){check(httpURL(r.source)&&httpURL(r.expected),err);return r}
  check(httpURL(r.url)&&/^[1-5]\d\d$/.test(r.status),err+' Supply a three-digit response code.');
  let status=+r.status,redirect=[301,302,303,307,308].includes(status);
  if(redirect)check(httpURL(r.location),err+' Provide an absolute redirect destination.');
  else check(!r.location,'Check unexpected redirect location in row '+(i+2)+'.');
  return {url:r.url,status,...(redirect?{location:r.location}:{})};
 });
 check(unique(output.map(r=>r.source||r.url)),'Check repeated URLs within this file.');
 return {rows:output};
}
function pairInput(k,sets,decimals){
 let result;
 if(k==='supplier'){
  let [a,b]=sets.map((x,i)=>supplier(x,decimals[i]));
  check(JSON.stringify(a)!==JSON.stringify(b),'Lists are identical. Confirm dates and check the new revision first.');
  check(['packSize','unit'].every(f=>(a[0][f]===undefined)===(b[0][f]===undefined)),'Match unit and pack size on both lists. If one file is missing a field, check the source before omitting it from both.');
  result={baseline:{rows:a},incoming:{rows:b}};
 }else result={redirectMap:audit(sets[0],true),observations:audit(sets[1]),...(sets[2]?{previousObservations:audit(sets[2])}:{})};
 // BEGIN optional migration coverage
 if(k==='migration'){
  // Match the supplied HTTP evidence. Keep the original escaped path even
  // when a browser would collapse dot segments or change percent encoding.
  function key(raw){
   const parts=/^(https?):\/\/([a-z0-9.-]+)(?::([0-9]+))?([^?]*)\??$/i.exec(raw);
   const msg='Use a full public HTTP or HTTPS address, a valid port and a percent-encoded ASCII path.';
   check(parts&&/^[\x21-\x7e]+$/.test(raw)&&!/%(?![0-9a-f]{2})|[<>"{}|^\x60]/i.test(raw),msg);
   const [,scheme,host,port,path]=parts;
   check(host.length<=253&&host.split('.').every(x=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(x)),msg);
   check((!port||(+port>=1&&+port<=65535))&&(!path||path.startsWith('/')),msg);
   const authority=host.toLowerCase()+(port&&+port!==(scheme==='http'?80:443)?':'+Number(port):'');
   const id=scheme+'://'+authority+(path||'/');
   check(id.length<=2048,msg);
   return id;
  }
  check(list(result.redirectMap.rows,1,5000),'Use between 1 and 5,000 map rows.');
  const agreed=new Map();
  for(const entry of result.redirectMap.rows){
   const id=key(entry.source),dest=key(entry.expected);
   check(!agreed.has(id)||agreed.get(id)===dest,'Two map rows disagree about the destination. Check the original map.');
   agreed.set(id,dest);
  }
  function checkCaptureCoverage(capture,label){
   check(list(capture.rows,1,20000),label+' needs between 1 and 20,000 observations.');
   const byKey=new Map();
   for(const [i,row] of capture.rows.entries()){
    check(row.status>=200&&(row.status<300||row.status>=400||row.location),
          label+' row '+(i+2)+' needs a final response or a 301, 302, 303, 307 or 308 with Location.');
    const id=key(row.url),last=byKey.get(id),next=row.location&&key(row.location);
    check(!last||(last.status===row.status&&last.next===next),
          label+' has conflicting entries for one URL. Check the exported responses.');
    byKey.set(id,{status:row.status,next});
   }
   result.redirectMap.rows.forEach(({source},i)=>{
    let id=key(source);
    const seen=new Set();
    while(!seen.has(id)){
     const row=byKey.get(id);
     check(row,label+' is missing '+(seen.size?'a response after a redirect':'the source response')+
           ' for map row '+(i+2)+'. Export every hop and the final response, including HTTP errors.');
     if(!row.next)return;
     check(seen.size<20,label+' exceeds 20 redirects for map row '+(i+2)+'. Review the exported chain.');
     seen.add(id);
     id=row.next;
    }
    // A closed loop is a complete observation. The audit reports the loop.
   });
  }
  checkCaptureCoverage(result.observations,'Latest crawl');
  if(result.previousObservations)checkCaptureCoverage(result.previousObservations,'Earlier crawl');
 }
 // END optional migration coverage
 const file=JSON.stringify(result);check(sizeOf(file)+2048<=4194304,'Split upstream into smaller coherent batches or check the direct Actor limit. Leave room for options.');return file;
}
function smallCSV(k,text){
 const n=k==='phone',head=n?'id,phone':'sku,qty',rows=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').replace(/\n$/,'').split('\n');
 check(rows.shift()===head&&list(rows,1,1000),'Use the header '+head+' and 1–1,000 records.');
 rows.forEach((r,i)=>check(n?/^[A-Za-z0-9][A-Za-z0-9_.-]{0,38},[+() 0-9.xX-]{3,48}$/.test(r)&&/\d/.test(r.split(',')[1]):/^[A-Za-z0-9][A-Za-z0-9_.-]{0,47},-?\d{1,9}$/.test(r),'Check line '+(i+2)+'. Use the two plain columns shown in the sample.'));
 return [head,...rows].join('\n')+'\n';
}
async function png(file,buf){
 let v=new DataView(buf);
 check(buf.byteLength>=33&&v.getUint32(0)===0x89504e47&&v.getUint32(4)===0x0d0a1a0a&&v.getUint32(12)===0x49484452,'Choose an original PNG, without renaming another format.');
 let w=v.getUint32(16),h=v.getUint32(20);
 check(w>=48&&h>=48&&w<=6000&&h<=6000&&w*h<=9000000,'Choose an image with sides from 48 to 6,000 pixels, up to 9 megapixels.');
 let end=false;
 for(let a=8;a+12<=buf.byteLength;){
  const type=v.getUint32(a+4);check(type!==0x6163544c,'Animated PNG is unsupported.');
  a+=v.getUint32(a)+12;
  if(type===0x49454e44){end=a===buf.byteLength;break}
 }
 check(end,'Use the complete original PNG.');
 const bitmap=await createImageBitmap(file);bitmap.close();
 return w+' × '+h+' px';
}
function feed(text){
 check(!/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(text),'Use plain RSS XML without external definitions.');
 let doc=new DOMParser().parseFromString(text,'application/xml'),items=[...doc.querySelectorAll('rss > channel > item')];
 check(!doc.querySelector('parsererror')&&list(items,1,1000),'Use a complete Google RSS XML feed with 1–1,000 offers.');
 let ids=items.map(x=>x.getElementsByTagNameNS('http://base.google.com/ns/1.0','id')[0]?.textContent.trim());
 check(ids.every(Boolean)&&unique(ids),'Use one unique Google ID per offer.');
 return items.length+' local offers. Confirm the same feed is served at your URL and the serialized input stays below 4 MB.';
}
function objectFile(k,v,today,site){
 if(k==='green'){
  check(exact(v,'board snapshots rightsConfirmed demo')&&v.rightsConfirmed===true&&/^[a-zA-Z0-9_-]{1,80}$/.test(v.board||'')&&list(v.snapshots,2,31)&&(!('demo'in v)||v.demo===false),'Use a board identifier, 2–31 complete snapshots, rightsConfirmed true and demo off.');
  let day='';
  for(let f of v.snapshots){
   check(f.date>day&&f.date<=today&&Number.isInteger(isoDay(f.date))&&list(f.jobs,0,2500)&&f.jobs.length===f.meta?.total,'Check increasing UTC days, job counts and meta.total.');
   check(f.jobs.every(j=>Number.isSafeInteger(j.id)&&j.id>0&&typeof j.title==='string'&&j.title.trim()&&httpURL(j.absolute_url)&&j.absolute_url.startsWith('https://')&&typeof j.location?.name==='string')&&unique(f.jobs.map(x=>x.id)),'Check job IDs, titles, locations and absolute HTTPS links.');day=f.date;
  }
 }else if(k==='bulk'){
  check(exact(v,'site rightsConfirmed files previous sample changesOnly')&&v.site===site&&v.rightsConfirmed===true&&(!('sample'in v)||v.sample===false)&&(!('changesOnly'in v)||typeof v.changesOnly==='boolean')&&list(v.files,1,50),'Use your one authorized host, 1–50 files, no demo flag and confirmed rights.');
  check(unique(v.files.map(r=>r.id))&&unique(v.files.map(r=>r.url)),'Remove duplicate file IDs and URLs.');
  for(let f of v.files) check(exact(f,'id url expectedSha256')&&/^[a-z][a-z0-9_-]{0,39}$/.test(f.id||'')&&!/^(con|prn|aux|nul|com\d|lpt\d)$/.test(f.id)&&cleanURL(f.url,site)&&(!('expectedSha256'in f)||/^[a-f0-9]{64}$/.test(f.expectedSha256)),'Check each lowercase file ID, direct URL and optional SHA-256.');
  if('previous'in v)check(v.previous?.items&&unique(Object.keys(v.previous.items))&&JSON.stringify(Object.keys(v.previous.items).sort())===JSON.stringify(v.files.map(r=>r.id).sort()),'Use a matching original inventory. The Actor checks its integrity.');
 }else if(k==='play'){
  check(exact(v,'package rightsConfirmed current previous minCount alertPoints focus reference partial')&&v.rightsConfirmed===true&&/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*){1,12}$/.test(v.package||'')&&v.package.length<=160&&list(v.current,1,20000)&&num(v.minCount??20,5,20000)&&num(v.alertPoints??10,1,100),'Check your app package, rights, thresholds and current reviews.');
  if('previous'in v)check(v.previous?.package===v.package&&v.previous?.schema===1&&v.previous.rows&&/^[a-f0-9]{64}$/.test(v.previous.sha256),'Use the original baseline for this app.');
  check(v.current.every(r=>exact(r,'key version stars answered updated')&&typeof r.key==='string'&&/^[a-f0-9]{32}$/.test(r.key)&&typeof r.version==='string'&&/^[A-Za-z0-9][A-Za-z0-9.+_-]{0,47}$/.test(r.version)&&num(r.stars,1,5)&&typeof r.answered==='boolean'&&num(r.updated,946684800000,4102444799999)),'Use a 32-character lowercase hex key, version, 1–5 stars, answered true/false and a millisecond timestamp. Remove text and names.');
 }else{
  check(exact(v,'current previous budgets regressionPercent')&&v.current,'Choose your CI report export. Include current measurements.');
  const major=new Set();
  for(let a of [v.current,...('previous'in v?[v.previous]:[])]){
   check(list(a,1,150),'Provide 1–150 measurements per period.');let pairs=new Set();
   for(let r of a){
    let device=r.configSettings?.formFactor,score=r.categories?.performance?.score;
    check(/^\d+\.\d+\.\d+/.test(r.lighthouseVersion||'')&&httpURL(r.requestedUrl)&&httpURL(r.finalUrl)&&['mobile','desktop'].includes(device)&&Number.isFinite(Date.parse(r.fetchTime))&&Number.isFinite(score)&&score>=0&&score<=1&&['largest-contentful-paint','total-blocking-time','cumulative-layout-shift','total-byte-weight'].every(a=>Number.isFinite(r.audits?.[a]?.numericValue)),'Check Lighthouse version, URLs, date, device, performance score and four audits as in the sample.');
    pairs.add(r.requestedUrl+'|'+device);major.add(r.lighthouseVersion.split('.')[0]);
   }
   check(pairs.size<=50&&major.size===1,'Use up to 50 page/device pairs and one major Lighthouse version.');
  }
 }
 return JSON.stringify(v);
}
