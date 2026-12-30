'use strict';
const fs=require("node:fs"),path=require("node:path");
const check=require("./classifier.cjs");
try {
 const base=fs.realpathSync(process.env.GITHUB_WORKSPACE||process.cwd());
 const raw=process.env.BF_EXPORT||process.argv[2];
 if(!raw||path.isAbsolute(raw))throw Error();
 const input=fs.realpathSync(path.resolve(base,raw)), rel=path.relative(base,input);
 const f=fs.statSync(input);
 if(!f.isFile()||f.size>8000000||rel.startsWith("..")||path.isAbsolute(rel))throw Error();
 const obj=JSON.parse(fs.readFileSync(input,"utf8"));
 const item=check({first:()=>({json:obj})})[0].json;
 const fail=item.rows.filter(x=>x.priority===1).length;
 const gaps=item.rows.filter(x=>x.priority===2).length;
 console.log(item.decision+" | planned "+item.rows.length+" | investigate "+fail+" | collect "+gaps);
 if(item.decision!=="PASS")process.exitCode=1;
} catch {console.error("Invalid snapshot. Check the relative file path, size and agreed JSON fields.");process.exitCode=2;}
