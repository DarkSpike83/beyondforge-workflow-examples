// Run from the repository with node start/test-columns.cjs. No files, network or credentials needed beyond this checkout.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const env={TextEncoder,TextDecoder,atob,btoa,URL,requireOK:(ok,reason)=>assert(ok,reason),assert,results:[]};
const src=fs.readFileSync(path.join(__dirname,'src','inputs.js'),'utf8');
vm.runInNewContext(src+';('+function test(){
 const ok=(name,cond)=>{assert(cond,name);results.push(name)};
 for(const [f,s]of Object.entries(aliases))for(const alias of s.split('|')){
  const heads=[alias,alias.toUpperCase(),'  '+alias+'  '];
  ok(f+'/'+alias,guesses(heads,f).join(',')==='0,1,2'&&Object.keys(aliases).filter(g=>guesses(heads,g).length).join()===f);
 }
 const fields=['sku','price','currency','stock','unit','packSize'];
 function read(label,u,d=';',money='10,20',pack=1){
  const t=table([['Codice','PrezzO','Valuta','Giacenza',label,'Confezione'].join(d),['001',money,'EUR','10',u,pack].join(d)].join('\r\n'),5000);
  return mapped(t,fields,fields.map(f=>guesses(t.head,f)[0]??-1))
 }
 const a=read('Unità di misura','kg',';','9,90');
 for(const name of ['Unità di misura','Unita di misura','UNITÀ DI MISURA','Unità','Unita','Unit','UOM',' uNITÀ Di MISuRA ','UNITA\u0300 dI miSura','UNITÀ_di_misura','unità-di-misura','Unità.Di.Misura','u/o/m','U.O.M.']){
  const b=read(name,'g');let result=JSON.parse(pairInput('supplier',[a,b],[',',','])),l=result.baseline.rows[0],r=result.incoming.rows[0];
  ok(name,l.unit==='kg'&&r.unit==='g'&&l.sku==='001'&&r.sku==='001'&&l.price==='9.90'&&r.price==='10.20'&&r.packSize===1)
 }
 for(const x of ['Unit2','Unit price','Unit %','Units/pack','measure','U%OM','Unità €','Unità di misura (old)'])ok('manual '+x,!guesses([x],'unit').length);
 ok('missing column',!guesses(['cost','stock'],'unit').length);
 ok('two matches',guesses(['UNIT','unità di misura'],'unit').join()==='0,1');
 ok('two prices',guesses(['unit price','prezzo'],'price').length===2);
 ok('two redirects',guesses(['location','Redirect URL'],'location').length===2);
 for(const idx of [[-2],[2],[NaN],[-3]])assert.throws(()=>mapped({head:['a'],rows:[['kg']]},['unit'],idx));
 const t=table('SKU;Prezzo;Valuta;Giacenza;Confezione\n001;10,20;EUR;10;1',1);
 const no=mapped(t,fields,[0,1,2,3,-1,4]);assert.throws(()=>pairInput('supplier',[no,a],[',',',']));
 const manual=mapped({head:['custom'],rows:[['ml']]},['unit'],[0]);
 ok('manual choice',manual[0].unit==='ml');
 for(const d of ['\t',',',';']){
  let r=JSON.parse(pairInput('supplier',[a,read('UNIT','g',d,'9.90',2)],[',','.'])).incoming.rows[0];
  ok('format '+JSON.stringify(d),r.unit==='g'&&r.packSize===2&&r.price==='9.90');
 }
 ok('unit only',JSON.parse(pairInput('supplier',[a,read('Unit','g',';','9,90')],[',',','])).incoming.rows[0].unit==='g');
 assert.throws(()=>pairInput('supplier',[a,a],[',',',']));
 ok('refuse partial, ambiguous and identical',true)
}.toString()+')()',env);
console.log(JSON.stringify({checks:env.results.length,results:env.results}));
