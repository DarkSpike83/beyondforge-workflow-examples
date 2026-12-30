'use strict';
module.exports = function($input){
// Compare exact, absolute URL exports. No live requests are sent.
const {plan,current,previous=[]}=$input.first().json;
function guard(ok,msg){ if(!ok) throw Error(msg); }
function url(s,field) {
 guard(typeof s==='string' && /^https?:\/\/[A-Za-z0-9.-]+(?::[0-9]{1,5})?(?:[/?][^\s#\\]*)?$/.test(s) && !/[\u0000-\u001f\u007f]/.test(s)&&s.length<=2048,'Supply a clean absolute http(s) URL without fragments or credentials in '+field+'.');
 return s;
}
guard(Array.isArray(plan)&&plan.length>0&&plan.length<=2000,'Use 1 to 2,000 source and expected pairs.');
function index(records,stage){
 guard(Array.isArray(records)&&records.length<=12000,'Use up to 12,000 '+stage+' observations.');
 const seen=new Map();
 for(const x of records){
  const key=url(x?.url,stage+' url'), code=String(x.status);
  guard(/^[1-5]\d\d$/.test(code),'Check the HTTP status in '+stage+'.');
  if(x.location)url(x.location,stage+' location');
  seen.set(key,seen.has(key)?null:{status:Number(code),location:x.location});
 }
 return seen;
}
const recent=index(current,'current'), prior=index(previous,'previous');
const keys=new Set();
function trace(graph,start,expected){
 let pos=start, temporary=false,depth=0;
 const visited=new Set();
 const result=(why)=>({why,pos,depth,ok:why==='correct'});
 for(;;){
  if(visited.has(pos))return result('loop');
  visited.add(pos);
  if(!graph.has(pos))return result('missing observation');
  const x=graph.get(pos);
  if(!x)return result('ambiguous capture');
  if(x.status===200){
   if(pos!==expected)return result('wrong destination');
   if(temporary)return result('temporary redirect');
   return result(depth>1?'multiple hops':'correct');
  }
  if(![301,302,303,307,308].includes(x.status))return result('HTTP '+x.status);
  if(!x.location)return result('missing location');
  if(++depth>10)return result('hop limit');
  temporary ||= ![301,308].includes(x.status);
  pos=x.location;
 }
}
const rows=plan.map(p=>{
 const source=url(p?.source,'source'), expected=url(p.expected,'expected');
 guard(!keys.has(source),'Remove duplicate source rows from plan before retrying.');keys.add(source);
 const now=trace(recent,source,expected), old=prior.size?trace(prior,source,expected):null;
 const uncertain=v=>!v||['missing observation','ambiguous capture','hop limit','missing location'].includes(v.why);
 const change=uncertain(now)?'collect data':uncertain(old)?'baseline':old.ok&&!now.ok?'new issue':!old.ok&&now.ok?'fixed':!now.ok&&old.why!==now.why?'changed issue':now.ok?'unchanged':'open issue';
 return {priority:now.ok?3:uncertain(now)?2:1,change,source,expected,current:now.why,previous:old?.why??'not supplied',lastObserved:now.pos,hops:now.depth,action:now.ok?'Retain evidence':uncertain(now)?'Recapture this path':'Correct mapping or server, then retest'};
});
rows.sort((a,b)=>a.priority-b.priority||a.source.localeCompare(b.source));
return [{json:{decision:rows.every(r=>r.priority===3)?'PASS':'REVIEW',rows}}];

};
