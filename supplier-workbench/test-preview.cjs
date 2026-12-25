// Run node supplier-workbench/test-preview.cjs from the repository. No network or dependencies.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const run=(file)=>{
 const html=fs.readFileSync(path.resolve(__dirname,file),'utf8');
 assert.match(html,/default-src 'none'/);
 assert.doesNotMatch(html,/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|innerHTML|<form|<iframe|eval\(/i);
 const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
 const env={TextEncoder,TextDecoder,btoa};
 vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],env);
 return env;
};
const s=run('own-data-preview.html'),f=run('../file-prep/START.html');
const checks=[];
function ok(name,a){assert.ok(a,name);checks.push(name)}
function reject(name,fn){assert.throws(fn,undefined,name);checks.push(name)}
const m={sku:'0',stock:'1',price:'2',currency:'3',unit:'',packSize:''};
const read=(a,decimal='.')=>s.clean(s.detect('sku;stock;price;currency\n'+a),m,decimal);
for(const delimiter of [',',';','|','\t']){
 const rows=s.detect(['SKU','Qty','Unit cost','CCY'].join(delimiter)+'\r\n'+['"a""b"','0','0.1001','EUR'].join(delimiter));
 ok('quoted '+JSON.stringify(delimiter),rows.delim===delimiter&&rows.data[0][0]==='a"b'&&s.options(rows.header,'stock')[0]===1);
}
ok('Italian unit and pack size',s.options(['Unità di misura','Confezione'],'unit')[0]===0&&s.options(['Unità di misura','Confezione'],'packSize')[0]===1);
ok('ambiguous units',s.options(['Unità di misura','UOM','Unit2','Unit%'],'unit').length===2);
ok('ambiguous headers',s.options(['Cost','Unit Price','Availability'],'price').length===2);
ok('accented headers',s.options(['Quantità'],'stock')[0]===0);
const b=read('001;3;10,1111;eur\n002;1;9;EUR',','),i=read('001;0;12.99;EUR\n002;1;9;EUR');
ok('money precision and leading zeros',b.rows[0].price==='10.1111'&&b.rows[0].sku==='001'&&b.rows[0].currency==='EUR');
ok('duplicate count',read('A;1;1;EUR\nA;1;1.0;EUR').duplicates===1);
for(const line of [';1;1;EUR',' 001;2;3;EUR','X;-1;1;EUR','A;1;1.12345;EUR','A;1;10;€','A;1;10;EUR\nA;2;10;EUR','A;1;1,20;EUR','A;2;3','A;1;3;"EUR'])reject('bad row '+line,()=>read(line));
reject('missing column',()=>s.clean(s.detect('sku,qty,price,ccy\n001,1,1,EUR'),{...m,stock:''},'.'));
reject('reused column',()=>s.clean(s.detect('sku,qty,price,ccy\n001,1,1,EUR'),{...m,stock:'0'},'.'));
const full=Array.from({length:5000},(_,i)=>i+';1;3;USD').join('\n');
ok('5000 records',read(full).rows.length===5000);
reject('5001 records',()=>read(full+'\nA;1;3;USD'));
reject('4 MiB limit',()=>s.payloadFor([{rows:['a'.repeat(4194304)]},i],'0'));
reject('tolerance',()=>s.payloadFor([b,i],'100.01'));
const supplier=s.payloadFor([b,i],'0');
ok('no demo fields',!('demoCase' in supplier)&&!('billDemoReport' in supplier));
ok('base64 chunks',f.base64(Buffer.alloc(65000,17))===Buffer.alloc(65000,17).toString('base64'));
for(const widths of ['23','2561','120,100','200,200','99,122,123,124,125'])reject('width '+widths,()=>f.sizes(widths));
for(const pages of ['0','1,2,3,4','2,2','1.1','1001'])reject('page '+pages,()=>f.pageOptions(pages,false));
reject('disguised PDF',()=>f.checkFile(Buffer.alloc(100),'pdf',false));
reject('PDF free size',()=>f.checkFile(Buffer.alloc(120001),'pdf',false));
reject('image size',()=>f.checkFile(Buffer.alloc(3000001),'ocr',true));
reject('bad signature',()=>f.dimensions(Buffer.from('not a jpeg')));
reject('blank page',()=>f.quality([255,255,255,255],800,800));
ok('contrast warning',f.quality([255,255,255,255,210,210,210,255],800,800).includes('contrast'));
ok('small scan warning',f.quality([255,255,255,255,0,0,0,255],500,500).includes('Small'));
for(const [task,n] of [['ocr',30],['webp',24],['pdf',12]]){
 for(const pro of [true,false]){
  const count=pro?n:1,items=Array.from({length:count},(_,i)=>({id:String(i)}));
  const packet=f.pack(task,pro,items,task==='pdf'?'1':'320');
  ok(task+' mode '+pro,task==='pdf'?packet.documents.length===count:packet.acceptCharge===pro&&packet.mode===(pro?'professional':'preview')&&packet.data.rightsConfirmed);
  reject(task+' over count '+pro,()=>f.pack(task,pro,items.concat({}),'320'));
 }
}
reject('image envelope',()=>f.pack('ocr',false,[{base64:'0'.repeat(2500000)}],''));
reject('PDF envelope',()=>f.pack('pdf',true,[{pdfBase64:'0'.repeat(4000000)}],''));
const results={checks};
if(process.argv[2]){
 const readFile=file=>fs.readFileSync(path.join(process.argv[2],file));
 const img=readFile('invoice.png'),photo=readFile('photo.jpg'),pdf=readFile('page.pdf');
 f.checkFile(pdf,'pdf',false);
 ok('PNG & JPEG',f.shape(img,0).w===1000&&f.shape(photo,0).type==='image/jpeg');
 reject('45 MP',()=>f.shape(img,45000000));
 const changed=Buffer.from(img);changed.writeUInt32BE(6001,16);reject('side',()=>f.shape(changed,0));
 changed.writeUInt32BE(4000,16);changed.writeUInt32BE(4000,20);reject('9 MP',()=>f.shape(changed,0));
 const image=x=>({id:'image-01',base64:f.base64(x)});
 results.payloads={supplier,ocr:f.pack('ocr',false,[image(img)],''),webp:f.pack('webp',true,[image(photo)],'100,320'),pdf:f.pack('pdf',false,[{id:'pdf-01',pdfBase64:f.base64(pdf)}],'1')};
}
console.log(JSON.stringify(results));
