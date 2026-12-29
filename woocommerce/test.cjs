// Run with Node.js 20+ from any folder. Uses only synthetic data.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8').replace(/\r\n/g,'\n');
const html = read('START.html');
const blocks = [...html.matchAll(/<script id="([^"]+)">([\s\S]*?)<\/script>/g)];
assert.equal(blocks.length,2);
for (const [,name,source] of blocks) {
  assert(html.includes("'sha256-"+createHash('sha256').update(source).digest('base64')+"'"), name+' script hash');
}
assert(!/\b(?:fetch|eval|sendBeacon|XMLHttpRequest|localStorage|sessionStorage|innerHTML|postMessage|indexedDB|WebSocket)\b/.test(html));
assert(html.includes("connect-src 'none'"));
const api = vm.runInNewContext(blocks[0][2]+blocks[1][2].split('const el =')[0]+'\n;({Woo,sample,sampleLinks,sampleAudit})',{TextEncoder,URL});
const {Woo,sample,sampleLinks,sampleAudit}=api;
for (const [file,data] of [['products.csv',sample],['pages.csv',sampleLinks],['audit.json',sampleAudit]]) {
  assert.equal(read(file).trim(),data);
}
const items=Woo.products(sample);
const links=Woo.links(sampleLinks);
const prep=(rows=items,map=links,currency='USD',plan='free')=>Woo.prepare(rows,map,currency,plan);
const b=prep();
assert.equal(b.cost,'0.00185');
assert.equal(Buffer.byteLength(b.json),b.bytes);
assert.equal(b.host,'https://shop.example');
assert.equal(b.offers[0].gtin,'00012345600012');
assert.equal(b.offers[0].link,'https://shop.example/product/copper-lamp/');
assert.equal(b.offers[0].image_link,'https://shop.example/images/copper.jpg');
assert.equal(b.offers[0].description,'Adjustable "reading" lamp.');
assert.equal(b.offers[1].description,'Adjustable reading light.');
assert.equal(b.offers[0].sale_price,'35.00 USD');
assert.equal(b.offers[0].price,'30.00 USD');
assert.equal(JSON.parse(b.json).authorizedFetch,false);
assert.equal(JSON.parse(b.json).maxResults,2);
assert(!b.json.includes('DESK-LAMP'));
assert.equal(Woo.template(items),'ID,link\r\n1401,\r\n1402,\r\n');
assert.equal(prep(Woo.products('\uFEFF'+sample.replaceAll('\n','\r\n'))).json,b.json);
assert.equal(prep(items,Woo.links(sampleLinks.replace('\n1402','\ngla_1402'))).json,b.json);
assert.equal(prep(Woo.products(sample.replace('Adjustable reading light.','"Adjustable\nreading light."'))).json,b.json);
assert.equal(prep(Woo.products(sample.replace(',,1,30',',,backorder,30'))).offers[0].availability,'backorder');
assert.equal(prep(Woo.products(sample.replace(',,1,30',',,0,30'))).offers[0].availability,'out_of_stock');
assert.equal(prep(Woo.products(sample.replace('35.00,30.00',',30.00'))).offers[0].sale_price,undefined);
assert.equal(prep(Woo.products(sample.replace('copper-side.jpg",,,0','copper-side.jpg",,https://external.example/item,0')),new Map()).missing,2);
assert.equal(prep(items,new Map()).json,'');
assert.equal(prep(items,links,'').json,'');
assert.equal(prep(items,Woo.links(sampleLinks+'\n42,https://shop.example/bad/')).json,'');
assert.equal(prep(items,Woo.links(sampleLinks.replace('shop.example','other.example'))).json,'');
assert.throws(()=>Woo.links(sampleLinks+'\ngla_1401,https://shop.example/'));
assert.throws(()=>Woo.links('sku,link\n1401,https://shop.example/'));
assert.throws(()=>prep([{...items[0],link:'https://shop.example/old/'}]));
for (const bad of ['http://shop.example','https://person:secret@shop.example/','https://shop.example/?x=secret','https://shop.example/#secret',
  'https://127.0.0.1/','https://shop.internal','file:///test','javascript:void(0)','not a URL']) {
  assert.throws(()=>Woo.links('id,link\n1401,'+bad));
}
for (const bad of ['','not a csv','wrong\ncolumn',sample+'"',sample+'\n1,2', sample.replace('ID,Type','ID,id'),
  sample.replace('\n1402','\n1401'),sample.replace('simple','variation'),sample.replace('1,0,visible','0,0,visible'),
  sample.replace('visible','hidden'),sample.replace(',,,taxable',',2026-03-01,,taxable'),sample.replace('00012345600012','1.2e+13'),
  sample.replace(',,1,30',',,maybe,30'),sample.replace('<p>','<img src=x>'),sample.replace('copper.jpg','copper.jpg?token=0')]) {
  assert.throws(()=>Woo.products(bad));
}
assert.throws(()=>prep(Woo.products(sample.replace('30.00','"30,00"'))));
const make=(n,desc='Product')=>Array.from({length:n},(_,i)=>({...items[0],id:String(i+1),description:desc,link:'https://shop.example/p/'+i}));
for (const [n,plan,ok,fee] of [[1,'free',true,'0.00095'],[25,'free',true,'0.02255'],[26,'free',false,'0.02345'],[26,'paid',true,'0.02345'],[5000,'paid',true,'4.50005']]) {
  const part=prep(make(n),new Map(),'EUR',plan);
  assert.equal(!!part.json,ok);
  assert.equal(part.cost,fee);
  assert.equal(part.offers.length,n);
}
assert.throws(()=>prep(make(5001),new Map(),'USD','paid'));
assert.equal(prep(make(1000,'é'.repeat(3900)),new Map(),'USD','paid').json,'');
const reordered=Woo.results(JSON.stringify(JSON.parse(sampleAudit).reverse()),b.offers);
assert.equal(reordered.get('gla_1401')[0],'SALE_PRICE');
assert.equal(reordered.get('gla_1402').length,0);
for (const bad of ['','[]','{}',sampleAudit.replace('gla_1402","status','gla_1401","status'),
  sampleAudit.replace('gla_1402","status','unknown","status'),sampleAudit.replace('Versions":1','Versions":2'),
  sampleAudit.replace('SALE_PRICE','<b>'),sampleAudit.replace('passed_checks','review')]) {
  assert.throws(()=>Woo.results(bad,b.offers));
}
if (process.argv.includes('--input')) process.stdout.write(b.json);
else console.log('Offline checks passed. The two example offers fit in '+b.bytes+' UTF-8 bytes.');
