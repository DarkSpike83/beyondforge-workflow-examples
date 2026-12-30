import fs from "node:fs";
import assert from "node:assert/strict";
import {check} from "./verify.mjs";
const get=p=>fs.readFileSync(new URL(p,import.meta.url));
for(const kind of ["subrent","changeover","slotting"]) {
 const path="../operations/"+kind+"/";
 const r=JSON.parse(get(path+"receipt.json"));
 const a=get(path+"report.json").toString("base64"), b=get(path+"review.html").toString("base64");
 const args=[r,r.job,r.inputSha256,a,b];
 assert.equal(check(...args).matched,true);
 for(const [index,bad] of [[0,{...r,rows:0}],[0,{...r,issues:-1}],[0,{...r,format:"other"}],[1,"unrelated"],[2,"0".repeat(64)],[3,""],[4,""],[3,b],[4,a],[3,a.slice(0,-4)]]){
   const arr=args.slice();arr[index]=bad;
   assert.throws(()=>check(...arr));
 }
}
console.log("3 paired deliveries, 30 rejected inputs");
