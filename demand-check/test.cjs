'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const lib=read('Check.html').split('<script>')[1].split('const el=')[0];
const {analyze,sample,summary,cumulative}=vm.runInNewContext(lib+'\n;({analyze,sample,summary,cumulative})',{TextEncoder},{timeout:2000});
const a='2027-01-01T00:00Z',b='2027-01-01T01:00Z';
const test=(csv,step=15)=>analyze(csv,a,b,step);
assert.equal(sample+'\n',read('example.csv'));assert.equal(summary(test(sample)),read('expected.csv'));
assert.equal(test(sample).peakW,13000);assert.equal(test('\ufeff'+sample.replaceAll('\n','\r\n')).intervals,4);
const [h,...r]=sample.split('\n');
assert.equal(test([h,...r.slice().reverse()].join('\n')).peakW,13000);
assert.equal(test(sample.replace('2100','3250')).ties,2);
assert.equal(test(sample.replace('2100','3250')).firstPeakUTC,'2027-01-01T00:15Z');
assert.equal(test([h,r[0],r[2]].join('\n'),30).peakW,6500);assert.equal(test([h,r[0]].join('\n'),60).peakW,1800);
let bad=[read('duplicate.csv'),h,sample.slice(0,sample.lastIndexOf('\n')),sample.slice(1),sample+'x',sample.replace('15Z','10Z'),sample.replace('00:00','01:00'),sample.replace('1800','-1'),sample.replace('1800','2.1'),sample.replace('1800','=1'),sample.replace('1800','1000000001'),sample.replace('actual','estimated'),sample.replace('actual','reset'),sample.replace('01-01','02-30'),sample.replace('Z','+01:00'),'a'.repeat(524289)];
for(let csv of bad)assert.throws(()=>test(csv));
const peak=Array.from({length:3360},(_,i)=>new Date(Date.parse(a)+i*900000).toISOString().slice(0,16)+'Z,100,actual');
assert.equal(analyze([h,...peak].join('\n'),a,'2027-02-05T00:00Z',15).ties,3360);
assert.throws(()=>analyze(sample,b,a,15));assert.throws(()=>test(sample,5));assert.throws(()=>analyze(sample,a,'2027-02-05T00:15Z',15));
console.log('PASS: offline interval check, 16 malformed inputs, three bounds checks, three intervals and a 35-day window');


assert.equal(cumulative+'\n',read('cumulative.csv'));
const [hd,...tot]=cumulative.split('\n');
assert.equal(summary(test(cumulative)),read('expected.csv'));
assert.equal(summary(test([hd,...tot.slice().reverse()].join('\n'))),read('expected.csv'));
for(let s of [cumulative.replace('709150','701100'),cumulative.replace('actual','estimated'),cumulative.replace('00:15Z','00:30Z'),cumulative.replace('711350','711350.1'),cumulative.replace('711350','1000710000'),cumulative.replace('711350','-1'),cumulative.replace('711350','1e9'),cumulative.replace('actual','actual,'),[hd,...tot.slice(0,-1)].join('\n'),cumulative.replace('whTotal','kWh')])assert.throws(()=>test(s));
for(let minutes of [15,30,60]){
 const end='2027-02-05T00:00Z',m=35*1440/minutes;
 const records=Array.from({length:m+1},(_,i)=>new Date(Date.parse(a)+i*minutes*60000).toISOString().slice(0,16)+'Z,'+(i*100+10000000000)+',actual');
 assert.equal(analyze([hd,...records].join('\n'),a,end,minutes).ties,m);
}
console.log('PASS: cumulative parity, 10 invalid cases, 35 days at each interval');

