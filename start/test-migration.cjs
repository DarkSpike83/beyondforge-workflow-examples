// Run from the repository with node start/test-migration.cjs. Offline, no accounts.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const box={TextEncoder,TextDecoder,atob,btoa,URL,requireOK(ok,message){if(!ok)throw Error(message)}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'src','inputs.js'),'utf8'),box);
const a='https://a.example/old',b='https://b.example/new',c='https://b.example/other';
const map=[{source:a,expected:b}], row=(url,status=200,location)=>({url,status:String(status),location});
const entry=row(a,301,b),end=row(b),good=[entry,end];
let checks=0;
function test(sets,err){
 const run=()=>box.pairInput('migration',sets,[]);
 if(err)assert.throws(run,err);
 else assert.equal(JSON.parse(run()).observations.rows.length,sets[1].length);
 checks++;
}
for(const code of [301,302,303,307,308]){
 for(const final of [200,404,500]){
  const capture=[row(a,code,c),row(c,final)];
  test([map,capture,good]);test([map,good,capture]);
 }
 test([map,[row(a,code,a)]]);
 test([map,[row(a,code,b),row(b,301,a)]]);
}
for(const cut of [[entry],[end],[entry,row(c)],[entry,row(b,301,c)],[entry,row(b+'/')]]){
 test([map,cut],/Latest crawl/);
 test([map,good,cut],/Earlier crawl/);
}
test([[...map,{source:c,expected:b}],[...good,row(c,308,b)]]);
test([[...map,{source:c,expected:b}],good],/row 3/);
test([[...map,{source:a.replace('example','example:443'),expected:c}],good],/disagree/);
test([map,[entry,row('https://B.example:443/new')]]);
test([map,[...good,row('https://B.example:443/new',500)]],/conflicting/);
test([map,[entry,row('https://b.example/x/../new')]],/missing/);
test([map,[row(a,301,'/relative')]],/absolute/);
for(const value of [a+'?key=x',a+'#x',a+'%xx',a.replace('example','example:0'),a.replace('a.example','@a.example')])
 test([[{source:value,expected:b}],good],/HTTP|full URLs/);
for(const code of [100,101,300,304,305,399])test([map,[row(a,code)]],/final response/);
for(const hops of [19,20,21]){
 const chain=Array.from({length:hops},(_,i)=>row(i?b+i:a,301,b+(i+1)));
 test([map,[...chain,row(b+hops)]],hops===21?/20 redirects/:null);
}
console.log(checks+' offline checks passed');
