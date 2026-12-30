"""Run from an extracted package. No network or third party packages."""
from pathlib import Path
import json, csv, hashlib, subprocess, runpy, os, copy, sys
if not __debug__:raise SystemExit("Run without -O")
root=Path(__file__).resolve().parent
def read(n):return (root/n).read_text('utf-8')
def js(n):return json.loads(read(n))
entries={n:h for h,n in (s.split('  ',1)for s in read('SHA256SUMS.txt').splitlines())}
for n,h in entries.items():
 p=(root/n).resolve()
 assert p.is_relative_to(root)and hashlib.sha256(p.read_bytes()).hexdigest()==h,n
def trial(args,expected=0,**f):
 result=subprocess.run(['node',*args],cwd=root,capture_output=True,timeout=25,**f)
 assert result.returncode==expected,(result.returncode,result.stderr[:256])
 return result.stdout
trial(['pipedream/test.mjs'])
trial(['--check','pipedream/action.mjs'])
trial(['action/check.cjs','action/pass.json'],env={**os.environ,'BF_EXPORT':'action/pass.json','GITHUB_WORKSPACE':str(root)})
trial(['action/check.cjs'],1,env={**os.environ,'BF_EXPORT':'migration/sample-100.json','GITHUB_WORKSPACE':str(root)})
trial(['action/check.cjs'],2,env={**os.environ,'BF_EXPORT':'../not-allowed','GITHUB_WORKSPACE':str(root)})
wf=js('migration/migration-review.json')
assert not wf['active']and all('credentials'not in n for n in wf['nodes'])
nodes={n['name']:n['parameters']for n in wf['nodes']}
assert nodes['Trace both captures']['jsCode'].strip() in read('action/classifier.cjs')
for cas,n in [('expected',5),('large',100)]:
 o=nodes['Paste authorized exports']['jsonOutput']if n==5 else read('migration/sample-100.json')
 raw=trial(['-e','const json=JSON.parse(require("fs").readFileSync(0)); console.log(JSON.stringify(require("./action/classifier.cjs")({first:()=>({json})})[0].json))'],input=o.encode())
 result=json.loads(raw)
 with (root/('migration/'+cas+'.csv')).open(encoding='utf-8-sig',newline='')as f:csvrows=list(csv.DictReader(f))
 assert len(csvrows)==len(result['rows'])==n
 for r,s in zip(csvrows,result['rows']):
  assert r=={k:str(v)for k,v in dict(decision=result['decision'],**s).items()}
m=runpy.run_path(str(root/'dify/changes.py'))['main']
a=read('dify/previous.json');b=read('dify/current.json')
x=m(a,b);p=json.loads(x['plan_json'])
assert x['decision']=='REVIEW'and x['candidate_count']==2 and p['unchanged']==1 and p['absent_review_only']==['legacy']
assert m(a,a)['decision']=='READY_TO_COMPARE'and m(a,a)['candidate_count']==0
o=json.loads(b);o['complete']=False
assert m(b,json.dumps(o))['decision']=='REVIEW'
o['documents']*=2
for inp in [json.dumps(o),'{}',b.replace('docs-en-v1','wrong'),b.replace('ddd','!!!'),'{"complete":false,"complete":true}']:
 try:m(a,inp)
 except ValueError:pass
 else:raise AssertionError()
print('Verified',len(entries),'files, 105 checklist rows, 3 release checks, 33 delivery checks and 8 document comparisons.')
