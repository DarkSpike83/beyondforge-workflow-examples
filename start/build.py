"""Rebuild from the checked-in public sources. Python 3.10+, no network."""
from pathlib import Path
import base64, json, zipfile, io, hashlib, sys, re

here = Path(__file__).resolve().parent
repo = here.parent
paid = repo / 'make/paid-pilots'
src = here / 'src'
check = '--check' in sys.argv
def read(p):
    return p.read_text(encoding='utf-8-sig')
def data(p):
    return json.loads(read(p))
def output(name, content):
    path = here / name
    if isinstance(content,str):
        content = content.replace('\r\n','\n').encode()
    if check:
        actual = path.read_bytes()
        if path.suffix!='.zip':
            actual = actual.replace(b'\r\n',b'\n')
        if actual != content:
            raise ValueError(f'Generated file has changed: {name}')
    else:
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_bytes(content)
def sha(b):
    return hashlib.sha256(b).hexdigest()
def encode(b):
    return base64.b64encode(b).decode('ascii')

release='1.4'
root='https://github.com/DarkSpike83/beyondforge-workflow-examples'
raw='https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/'
legacy=read(paid/'configure.html').split('<script>')[1].split('// UI')[0]
cat=json.JSONDecoder().raw_decode(legacy.split('const catalog=')[1])[0]
db=data(src/'releases.json')
products=data(src/'products.json')
if len(products)!=21 or set(products)!=set(db) or len(cat)!=14:
    raise ValueError('Check catalog coverage')
options=data(repo/'make/installation/profiles.json')['profiles']['protected']['expected']
def walk(flow):
    for m in flow:
        yield m
        for route in m.get('routes',[]): yield from walk(route['flow'])
        yield from walk(m.get('onerror',[]))
def add(k):
    item=db[k]
    need,direct,cadence,repeat,price,sample,*other=products[k]
    item.update(need=need,direct=direct,cadence=cadence,repeat=repeat,price=price,sample=sample)
    if k in cat:
        c=cat[k]
        source=read(paid/'opt-in'/(k+'.json'))
        bp=json.loads(source)
        mods=list(walk(bp['flow']))
        url='https://api.apify.com/v2/actors/'+item['id']+'/runs'
        starts=[m for m in mods if m.get('mapper',{}).get('url','').split('?')[0]==url]
        if (len(starts)!=1 or 'integration-stable.buildId' not in source or 'integration-stable.buildNumber' not in source or 'taggedBuilds.latest' in source or 'defaultRunOptions.build' in source or 'bf1' not in source or 'integration-stable.buildNumber' not in json.dumps(starts[0]['mapper']) or c['build'] not in source or item['version']!=c['version']
            or len(mods)!=c['modules'] or bp['metadata']['scenario']!=options or sha(source.encode())!=c['sha']):
            raise ValueError(k+' release or source mismatch')
        item.update(job=c['job'],pilot=c['input'],cap=c['cap'],count=c['modules'])
    else:
        item.update(job=other[0])
    path=f'n8n/portfolio/guides/{k}.md'
    if (repo/path).is_file(): item['n8n']=path
    item['make']=('make/paid-pilots/INSTALL.md' if k in cat else
        'make/customer-automations/direct/README.md' if k in ['pdf','json'] else
        'make/product-image-preview/README.md' if k=='image' else 'make/customer-automations/README.md')
    item['status']=('Controlled paid pilot' if k in cat else 'Hold · reference only' if k in ['rui','albo'] else
        'Preview only' if k=='image' else 'Existing workflow · check version')
    if not (repo/item['make']).is_file(): raise ValueError(k)
for k in products: add(k)
def embedded(key):
    keys=[key] if key else list(cat)
    subset={k:db[k] for k in ([key] if key else products)}
    packs={}
    for k in keys:
        bps=read(paid/'opt-in'/(k+'.json')).encode()
        files={}
        for name in [db[k]['sample']]+(['stock.csv'] if k in ('duplicate','quality') else []):
            if name:
                path=paid/'samples'/name
                files[name]=encode(path.read_bytes() if path.suffix=='.png' else read(path).encode())
        if k=='merchant':
            for p in sorted((paid/'structures').glob('*.json')):files[p.name]=encode(read(p).encode())
        packs[k]=dict(source=encode(bps),files=files)
    def js(v):return json.dumps(v,separators=(',',':'),ensure_ascii=False).replace('<','\\u003c')
    engine="const catalog="+js({k:cat[k] for k in keys})+";\nfunction requireOK"+legacy.split('function requireOK',1)[1]
    script="'use strict';\n"+engine+'\nconst DB='+js(subset)+',packs='+js(packs)+',key='+js(key)+',base='+js(root)+';\n'+read(src/'inputs.js')+'\n'+read(src/'wizard.js')
    # Keep unrelated product downloads byte-identical.
    if 'migration' not in keys:
        left, begin, rest=script.partition(' // BEGIN optional migration coverage\n')
        _, end, right=rest.partition(' // END optional migration coverage\n')
        if not (begin and end): raise ValueError('Check the migration coverage section')
        script=left+right
    if '</script' in script.lower(): raise ValueError('unsafe embedding')
    code="sha256-"+encode(hashlib.sha256(script.encode()).digest())
    return read(src/'layout.html').replace('SCRIPT_HASH',code).replace('STYLE_BLOCK',read(src/'style.css')).replace('PROGRAM_BLOCK',script).replace('KIT_RELEASE',release)
sums=[]
for k in [None]+list(cat):
    name=k or 'BeyondForge'
    stream=io.BytesIO()
    # Store instead of compress for identical checksums across zlib versions.
    with zipfile.ZipFile(stream,'w',zipfile.ZIP_STORED) as z:
        page=embedded(k)
        for file,content in [('Start-'+name+'.html',page),('LICENSE.txt',read(repo/'LICENSE'))]:
            info=zipfile.ZipInfo(file,(2026,12,25,0,0,0))
            info.create_system=3
            info.external_attr=0o100644 << 16
            z.writestr(info,content.encode())
    output('download/'+name+'.zip',stream.getvalue())
    sums.append(sha(stream.getvalue())+'  '+name+'.zip')
output('download/SHA256SUMS.txt','\n'.join(sums)+'\n')
index=["# What would you like to do?",
f"**[Download the offline chooser and all 14 Make pilots]({raw}BeyondForge.zip)** · [Check downloads](download/SHA256SUMS.txt) · [Italiano](ITALIANO.md)",
"**Has the box size changed?** [Download the free unit price calculator](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/stock/Unit-price.zip) · [See the six stock decisions](guides/supplier.md). Extract the ZIP and open unit-price.html offline. No sign-in or upload.",
"**Launching a new site?** A 200 response can still send a shopper to the wrong product. [See the four routes](guides/migration.md) or [download the free offline example](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/migration/Migration-demo.zip) in English and Italian. Unzip and open Demo.html.",
"**Checking supplier prices?** [Try six rows in the offline price list kit](price-lists/README.md). Choose a CSV validator, conflict review or both. Each report is a separate choice.",
"**For one job**, open the guide for the result you need. Use your own Apify account. No Make, Dropbox or coding needed on the direct route. See input limits and preview charges before starting. **For a repeating job**, compare native scheduling, Make, n8n and [API or Python](REPEAT.md).",
"**Prefer a single Make kit?** Download one ZIP below, extract it and open Start in your browser. The blueprint is already inside. Setup runs locally. A configured scenario can spend money. Controlled pilots have no verified independent paid delivery yet. Use a computer for installation. [Keep an existing setup](../make/paid-pilots/README.md).",
"**Make installation** · [Get the original or repair a blank template](../make/INSTALLATION.md). For personalized kits use the check inside Start. Never put a configured export into the blank template checker.",
"| Result and guide | Direct on Apify · USD per event | Make | n8n |\n|---|---|---|---|"]
table=[]
for k in products:
    p=db[k]
    hold=k in ['rui','albo']
    npath=p.get('n8n')
    label='On hold' if hold else 'Guide'
    url=p['url']
    link=raw+k+'.zip'
    kit=f'[Get ZIP]({link})' if k in cat else f"[{p['status']}](../{p['make']})"
    n=f'[{label}](../{npath})' if npath else 'API only'
    table.append(f"| [{p['need']}](guides/{k}.md) | [Open]({url}) · {p['price']} | {kit} | {n} |")
    text=f"""# {p['need']}

**{p['title']}** · {p['job']}

[Open on Apify]({url}) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Start with one job

**Look for these fields in Input** · {' · '.join(p['controls'])}

1. Open Input in your Apify account. Check the active build (tested baseline **{p['version']}**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. {p['direct']}
3. **{p['price']}** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## {p['cadence']}

{p['repeat']} [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.
"""
    if k in ('quality','duplicate'):
        tip={'quality':'A valid price can still conflict with another row. Check the same SKU twice, with a different price.',
             'duplicate':'Two prices can both be right. Compare by list, SKU, quantity, unit and currency when terms vary.'}[k]
        text=text.replace('## Start with one job',tip+" [Try the price list kit](../price-lists/README.md). Each check is optional.\n\n## Start with one job")
    if k=='supplier':
        output('stock/stock-2026-12-20.csv',"""sku,stock,price,currency,unit,packSize
00071,6,10.00,EUR,ea,1
71,0,9.00,EUR,ea,1
R5,3,7.50,EUR,ea,1
B2,4,28.00,EUR,box,8
C4,2,14.00,EUR,ea,1
F9,3,1.20,EUR,ea,1
""")
        output('stock/stock-2026-12-28.csv',"""sku,stock,price,currency,unit,packSize
00071,0,10.0,EUR,ea,1
71,4,9.90,EUR,ea,1
R5,3,7.50,EUR,ea,1
B2,4,30.00,EUR,box,10
C4,2,15.00,USD,ea,1
Z8,7,5.50,EUR,ea,1
""")
        example="""## Six in stock. Can you promise a small?

**Size S sold out. Size M came back.** The total stayed at six. [See the two rows](../variants/README.md) or [download the free offline example](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/variants/Stock-by-size.zip). Extract and open **Stock-by-size.html**, then choose **By size**. No sign-in or upload.

Supplier checks each SKU. The example uses a known style key for the total. An explicit zero differs from a missing code. Check that you have a complete replacement list before interpreting omissions. Running the files on Apify requires Paid and costs $0.85 per report plus applicable platform costs.

## What changed before your next order?

A buyer gets two stock lists from one supplier. **00071 has sold out. 71 is back at a higher price.** Keep those codes as text. Opening and saving them as numbers can merge two different products.

[Previous CSV · 20 Dec](../stock/stock-2026-12-20.csv) · [New CSV · 28 Dec](../stock/stock-2026-12-28.csv) · On GitHub choose **Download raw file** on each page. These are synthetic lists. You can compare the six rows in each file with the table below at no charge.

| SKU | Previous → new | Buying decision |
| --- | ---: | --- |
| 00071 | 6 → 0 in stock | Pause the reorder. EUR 10.00 and 10.0 are the same amount. |
| 71 | 0 → 4 in stock | Back in stock. Check the 10% rise from EUR 9.00 to 9.90. |
| B2 | 8 → 10 per box | Check the pack before comparing box prices. |
| C4 | EUR → USD | Ask which currency applies. |
| F9 | Present → missing | Check for a discontinued item. |
| Z8 | Missing → present | Review the new item. |

**Verified on Supplier 0.2.5 with zero price tolerance** · Five shared codes, one missing and one new. R5 is unchanged. Six codes need attention. Count 71 once even though it has two changes.

### Did the cost per piece go up?

**B2 · The box costs 7.14% more. Each piece costs 14.29% less.** This example assumes identical pieces, prices per whole box and unchanged purchase terms.

| Quote | Box price | Pieces | Cost per piece |
| --- | ---: | ---: | ---: |
| Previous | EUR 28.00 | 8 | EUR 3.50 |
| New | EUR 30.00 | 10 | EUR 3.00 |

Supplier flags the pack change. The calculation above is a separate illustration. **[Download the free calculator and both lists](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/stock/Unit-price.zip)** · Extract the ZIP, open unit-price.html and choose **Use example B2**. [Check file hashes](../stock/SHA256SUMS). For the [HTML file alone](../stock/unit-price.html), select **Download raw file** on GitHub and open the saved HTML in a browser. Example B2 is ready to inspect. Choose **Enter my quotes** or open the full audit JSON from a completed run. The file stays in your browser. No extra run or purchase is required.

For each quote, confirm whether the price covers one piece or the pack. Check the code, item size, tax, shipping and quantity tier with your supplier. A larger pack can tie up more cash. Skip mixed bundles, weight conversions, missing quantities and currency changes. Keep the original warning and the original files.

**Choose how to try it.** For a free summary use the built-in sample with the paid demo off. That sample uses different data. Uploading the two CSVs above requires a paid account.

1. Clear Sample data. Under **Previous** choose **Upload new files** and **New temporary storage**. Under **New** choose **Existing storage**. Use the same store for both uploads and **Allow reading both lists**. To find a temporary store, copy just the ID between `/key-value-stores/` and `/records/` in the first file address. This grants access to the whole store. Keep it private and dedicated to this pair.
2. Confirm your file rights. Choose **Check files** with purchase off. In Run options check the maximum cost per run before each start. Restoring example input can reset it to Unlimited. Set USD 0.85 for this example. Check files has no comparison event. Platform costs can still apply. Verify the dates, codes, currency, unit and pack size in review.html.
3. If the mapping is right, choose **Compare** and approve **USD 0.85** for one report. Open review.html for the buying decisions, REPORT for the full details and RUN_SUMMARY to confirm completion. If a download fails, reopen the same run before starting anything else.
4. For the next order, keep the accepted new list as your baseline. Skip an unchanged delivery. A fresh comparison can cost the full fee again.

**When is another check worth paying for?** For these clean files Supplier alone is enough. For an invalid stock value, fix the export first. [Quality](quality.md) can check a batch against rules ($0.39 per professional report, including HOLD). If two rows in one revision disagree on price under the same terms, [Duplicate Review](duplicate.md) can isolate them ($0.99 per professional report). Resolve exceptions before comparing. One report of each kind including Supplier would cost $2.23 in events before platform costs. Each is a separate choice.

For quantity tiers or multiple prices per SKU, [try the offline price list kit](../price-lists/README.md) first. It covers prices only. Keep the original stock columns and compare one consistent set of terms at a time."""
        text=text.replace('## Start with one job',example+'\n\n## Start with one job')
    if k=='knowledge':
        example=r"""## Which sections need fresh embeddings?

A returns policy changes from 14 to 30 days. Keep the same page URL and section heading. Send the updated section to your index using its ID. If the heading changes too, review the old ID before removing it.

**Local example with synthetic pages.** We checked the same 50 pages twice. Four paragraphs changed, one section was renamed and one was removed. The website content extractor produced **5 upserts and 2 review items**. Rebuilding the updated set would process 299 sections. Checking all 50 pages still takes a run.

1. Try the built-in preview with paid options off. Open `upsert.ndjson` to see the section ID, text and source.
2. For repeat checks, keep the same authorized page list and private history. After a successful baseline, inspect `sources.csv`, apply upserts and review `review.ndjson` separately. You control the index.
3. With an unchanged result, skip the embedding step. A completed paid check still costs **$0.12**. Use static HTML with readable main or article content. A failed fetch is never an instruction to delete."""
        text=text.replace('## Start with one job',example+'\n\n## Start with one job',1)
    if k=='migration':
        example=r"""## Did every old URL reach the right page?

Your bulk redirect checker reports a final HTTP 200. A product link could still point to the wrong product. This audit compares **your approved destinations** with **your crawler's observations**. It does not crawl the site.

[Download the free bilingual example](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/migration/Migration-demo.zip) · [Files and checksums](../migration) · [Italiano](../migration/README.md#italiano)

Unzip and open **Demo.html** locally. Switch between HTTP errors and the full comparison. No account or payment is needed to explore these fixed results. Running the included CSVs as custom data on Apify is a separate paid job.

**Synthetic example verified on Apify.** Of 100 mapped URLs, one ended on the wrong page with a 200, one used a temporary redirect and one ended in a 404. Comparing captures revealed two new problems and one fix.

### Catch a wrong product link before sign-off

A customer follows an old product link. Three pages return 200. Only one of those three is fixed. Here are all four affected paths across the two captures.

| Old path | Approved path | Latest route | What to do |
| --- | --- | --- | --- |
| /p/0 | /r/0 | 301 → /bad/0 → 200 | New mismatch. Restore the correct product. |
| /p/1 | /r/1 | 301 → /r/1 → 200 | Fixed. The temporary hop is gone. |
| /p/2 | /r/2 | 302 → /r/2 → 200 | Still temporary. Confirm whether the move is permanent. |
| /p/3 | /r/3 | 301 → /r/3 → 404 | New missing page. Restore it or agree a new destination. |

[Open the four-row handoff CSV](../stock/redirect-findings.csv) · This is an extract prepared from the synthetic example. The Actor delivers a JSON report and receipt. No new crawl or upload is needed to read the example.

### Check your exports before spending

**Starting with a response export?** [Download the free offline file checker](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/crawl/Prepare.zip) · [Column examples](../crawl). Match Address, Status Code and Redirect URI, check missing steps and save one input for the direct Actor. No Make setup needed. Nothing is sent. If All Redirects shows numbered steps, export Response Codes with one row per address, including the last page. A final-address summary alone is insufficient. Running your own file on Apify requires a paid plan and costs USD 2.75 per completed audit.

The offline Make preparer checks both captures separately. It stops before the spending step when a source, an intermediate response or a final response is missing. Export the complete route and try again. A real 404, a loop and a wrong final destination are valid observations.

For this preparer use unique full public ASCII URLs, including absolute redirect destinations. Keep path case and trailing slashes. If Location is relative, export the resolved absolute URL from the crawl. For query-sensitive routes use the direct Actor with authorized, non-sensitive data. Never strip a query to force a match. Keep the whole job under 4 MiB including options, allow up to 20 redirects per path and keep the resulting report within 6 MiB. The local check cannot predict the final report size.

If a Make delivery stops, keep the same ledger, job key and input. Look up the run first. Recover that result before authorizing any new run. Leave uncertain starts on hold.

### Repeat on a real release

1. Try the wrong-destination example with paid options off. Compare `expected` with `finalUrl` in the report.
2. For a release, supply the approved map and a current capture including every hop and final response. Add the previous capture to see introduced and resolved findings.
3. After fixes, crawl again and compare against the **same map**. Missing evidence needs a fresh capture. A completed paid audit costs **$2.75**. Check the report before deciding to release. Two separate completed paid audits cost **$5.50** in report fees, plus applicable platform costs. A single audit can compare two existing captures. If interrupted, look up the first run before starting a new one."""
        text=text.replace('## Start with one job',example+'\n\n## Start with one job',1)
    if k=='quality':
        example=r"""## Which route fits your stock file?

**Missing SKUs or quantities like “bad”?** Use the [direct CSV validator on Apify](https://apify.com/beyondforge/dataset-quality-gate-for-csv-and-json) with explicit rules. A readable rectangular CSV can then produce a list of problem rows. A broken header or inconsistent column count can stop the file.

**Using the Make stock kit?** It checks the entire file first. A blank SKU or a quantity such as `bad` stops the file before the Actor runs. A negative integer passes this format check so the Actor can flag it. If a job may have started, [check its receipt](../../make/paid-pilots/RECOVERY.md) before choosing another route.

### Try four rows without a report charge

In Apify, open **Input → JSON** and replace the example with the block below. Keep the mode on **preview** and **acceptCharge** on **false**. The $0.39 run limit is a ceiling. Preview has no report event. Check any platform charges first.

```json
{
  "mode": "preview",
  "acceptCharge": false,
  "data": {
    "csv": "sku,qty\n001,-2\n,8\n003,bad\n004,11\n",
    "rules": {
      "sku": {"type": "text", "required": true},
      "qty": {"type": "integer", "min": 0, "required": true}
    }
  }
}
```

Open **Storage → Key-value store**. Expect **HOLD** in `report.json`. Keep the batch on hold. In `exceptions.csv`, records 1, 2 and 3 have a negative quantity, a missing SKU and an invalid quantity. Their original rows are in `quarantine.ndjson`. Only `004` passes the rules in `accepted.ndjson`.

Correct the supplier file and run the same checks on the next export. With a paid plan and explicit consent, a completed professional report costs **$0.39 even on HOLD**."""
        text=text.replace('## Start with one job',example+'\n\n## Start with one job',1)
    if k in ['quality','duplicate','supplier','webp','phone','play','pdf','json','ocr']:
        detail='invoice-ocr' if k=='ocr' else 'file-prep'
        text+=f"\n[See an example](../../{detail}/README.md). For an upload, use a dedicated private store. The read grant can cover the entire selected store. Remove any competing inline input. Confirm your file rights separately from paid consent.\n"
    if k in ['price','knowledge']:
        text+="\n[Monitor setup](../../monitor-starter/README.md). A single check does not create shared run history. Do not mix the direct monitor with the Make ledger.\n"
    if k in ['merchant','migration','supplier','pdf','rss','image','html','json','rui','albo']:
        guide='rui-ivass/guida-italiana' if k=='rui' else p['url'].split('/')[-1]
        text+=f"\n[Practical guide](../../field-guides/{guide}.md) · Use the current limits above.\n"
    if k in cat:
        c=cat[k]
        auth='Create a private, unscheduled identity Task.' if c['module']==1 else 'Keep your generated stream name.'
        folder='Use a separate Make Data Store per shop.' if k=='merchant' else 'Use a private Dropbox App Folder and '+('its own isolated ledger.' if k in ('supplier','migration') else 'a dedicated Make Data Store.')
        text+=f"""
## Controlled Make pilot

**[Download {p['title']} only]({link})** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-{k}.html** locally. Use your paid Apify plan and Make account. {auth} {folder}
- {p['pilot']} """+('Use the installer to check the file. CSV and measurement, snapshot, review and file-list objects in this kit must fit 120,000 bytes.' if k in ('light','play','bulk','green','duplicate','quality','phone') else '')+f"""
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **{p['count']} modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD {p['cap']:.2f}** in events per new start, **USD {31*p['cap']:.2f}** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module {c['module']}, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.
"""
        if k=='merchant':text+="\nThe older ten-offer Make example is a separate preview. Give each store its own installation, permissions and ledger.\n"
        if k in ('quality','duplicate'):text+="\nThe kit uses only sku,qty. Choose the direct Actor for other supported columns and rules.\n"
        if p['sample']:text+=f"\n[Illustrative input](../../make/paid-pilots/samples/{p['sample']}). Process locally first. Paid mode can charge even for examples.\n"
    else:
        text+=f"\n## Existing Make option\n\n[{p['status']}](../../{p['make']}). Inspect the linked setup, exact version, credentials and limits. It is separate from the 14 controlled paid kits.\n"
    if npath: text+=f"\n## n8n\n\n[{label}](../../{npath}). Check the integration release, plan, credentials and private tables before enabling. No editorial approval implied.\n"
    if hold:text+="\n**Solo verifica societaria.** Lascia disattivati i percorsi Make e n8n. I collegamenti sono riferimenti storici. Usa la fonte ufficiale per confermare ogni esito.\n"
    if k=='supplier':
        text+="\n**Check both lists before export.** Match the unit (for example, *Unità di misura*) and pack size on both sides. If several headings match, choose by column. Omit discards that detail. If one side lacks it, check the source first. A change from kg to g is preserved without conversion. A new selection requires a fresh confirmation.\n"
    if k in ('supplier','merchant','migration','ocr'):text+="\nFor the current Make kit use the link above. Older gallery copies may reference previous builds. Never replace a live installation with an empty ledger.\n"
    if k not in ('rui','albo'): text+="\n[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.\n"
    if k in ('rui','albo'):
        text=text.replace('Check the active build (tested baseline **'+p['version']+'**),','Check **'+p['version']+'**,').replace('Check the integration release, plan','Check the pinned version, plan')
    if k in ('merchant','quality','duplicate'):
        routes = {'merchant': '[Merchant](merchant.md) checks offer issues in a product feed', 'quality': '[Quality](quality.md) checks a table against your rules', 'duplicate': '[Duplicate](duplicate.md) groups possible repeat records for review'}
        text += "\n## Stop after the result you need\n\n"+routes[k]+". If you need another check, choose it separately. "+" · ".join(v for key,v in routes.items() if key != k)+". A guide link never starts a job. Each run has its own input, permissions, limit and potential charge. Check any existing receipt first.\n"
    output(f'guides/{k}.md','\n'.join(line.rstrip() for line in text.splitlines())+'\n')
index[-1]+='\n'+'\n'.join(table)
index+=["**Budgets** · Prices above are event rates, not account-wide caps. A plan, taxed charges, Make operations, extra storage and upstream services may add cost. Check the Actor's current price, version and limits. Do not schedule until one useful result has been checked.",
"**Existing users** · [All Make options](../make/README.md) · [n8n portfolio](../n8n/portfolio/README.md) · [Installation](../make/paid-pilots/INSTALL.md) · [Recovery](../make/paid-pilots/RECOVERY.md). On hold means keep the integration off. API only means no dedicated n8n kit here.",
"Kit "+release+" · [Build and verify](VERIFY.md). Downloads are local guides and setup tools. Processing uses your Apify account."]
output('README.md','\n\n'.join(index)+'\n')
# A standalone price list helper. Keep the existing Make downloads byte-stable.
folder=here/'price-lists'
tool=read(folder/'Price-list-check.html')
bundle={'Price-list-check.html':tool,'README.md':read(folder/'README.md'),'LICENSE':read(repo/'LICENSE')}
for key in ('basic','tiers'):
    sample=re.search(r"^const "+key+r"='([^']+)';$", tool, re.M)
    if not sample:
        raise ValueError(f'Missing price list example {key}')
    bundle[key+'.csv']=json.loads('"'+sample[1]+'"')
    output('price-lists/'+key+'.csv',bundle[key+'.csv'])
kit=io.BytesIO()
with zipfile.ZipFile(kit,'w',compression=zipfile.ZIP_STORED) as out:
    for name,value in sorted(bundle.items()):
        member=zipfile.ZipInfo(name,(2026,12,27,0,0,0))
        member.create_system=3
        member.external_attr=0o100644<<16
        out.writestr(member,value.encode('utf-8'))
output('price-lists/Price-list-check.zip',kit.getvalue())
sigs={name:sha(content.encode('utf-8')) for name,content in bundle.items() if name!='LICENSE'}
sigs['Price-list-check.zip']=sha(kit.getvalue())
output('price-lists/SHA256SUMS',''.join(f'{v}  {k}\n' for k,v in sorted(sigs.items())))
# Standalone exercises. Never modify a live workflow or send a file.
output('stock/redirect-findings.csv',"""source,approved,previous_finding,redirect_now,final_now,status_now,finding_now,change
https://old.example/p/0,https://new.example/r/0,none,301,https://new.example/bad/0,200,wrong-destination,new
https://old.example/p/1,https://new.example/r/1,temporary-redirect,301,https://new.example/r/1,200,none,fixed
https://old.example/p/2,https://new.example/r/2,temporary-redirect,302,https://new.example/r/2,200,temporary-redirect,still open
https://old.example/p/3,https://new.example/r/3,none,301,https://new.example/r/3,404,http-client-error,new
""")
stock=here/'stock'
worksheet=read(stock/'unit-price.html')
if 'max-width:44rem' not in worksheet or 'max-width:78ch' in worksheet:
    raise ValueError('Check paragraph width on browsers with a fallback font')
if worksheet.count('href=') != 1 or 'rel="noopener noreferrer" href="https://apify.com/beyondforge/supplier-catalog-reconciliation"' not in worksheet:
    raise ValueError('Check the optional report link')
if re.search(r'fetch\s*\(|sendBeacon|XMLHttpRequest|<form|<[a-z][^>]*\b(?:src|srcset|action|poster)\s*=',worksheet,re.I):
    raise ValueError('Keep the worksheet offline')
bundle={'unit-price.html':worksheet,'LICENSE':read(repo/'LICENSE')}
for date in ('20','28'):
    name=f'stock-2026-12-{date}.csv'
    bundle[name]=read(stock/name)
kit=io.BytesIO()
with zipfile.ZipFile(kit,'w',compression=zipfile.ZIP_STORED) as out:
    for name,value in sorted(bundle.items()):
        member=zipfile.ZipInfo(name,(2026,12,28,0,0,0))
        member.create_system=3
        member.external_attr=0o100644<<16
        out.writestr(member,value.encode('utf-8'))
output('stock/Unit-price.zip',kit.getvalue())
sigs={name:sha(content.encode('utf-8')) for name,content in bundle.items() if name!='LICENSE'}
sigs['Unit-price.zip']=sha(kit.getvalue())
sigs['redirect-findings.csv']=sha(read(stock/'redirect-findings.csv').encode())
output('stock/SHA256SUMS',''.join(f'{v}  {k}\n' for k,v in sorted(sigs.items())))

# Ship only the synthetic release check and its three captures/map files.
demo=here/'migration'
items={name:read(demo/name) for name in ('Demo.html','01-map.csv','02-current.csv','03-previous.csv','README.md')}
if re.search(r'fetch\s*\(|sendBeacon|XMLHttpRequest|<form|<[a-z][^>]*\b(?:src|srcset|action|poster)\s*=',items['Demo.html'],re.I):
    raise ValueError('Keep the migration example offline')
if re.findall(r'href="([^"]+)"',items['Demo.html'])!=['https://apify.com/beyondforge/migration-redirect-audit','01-map.csv','02-current.csv','03-previous.csv']:
    raise ValueError('Check the optional report link and the three CSV files')
kit=io.BytesIO()
with zipfile.ZipFile(kit,'w',compression=zipfile.ZIP_STORED) as out:
    for name,value in sorted({**items,'LICENSE':read(repo/'LICENSE')}.items()):
        member=zipfile.ZipInfo(name,(2026,12,28,0,0,0))
        member.create_system=3
        member.external_attr=0o100644<<16
        out.writestr(member,value.encode('utf-8'))
output('migration/Migration-demo.zip',kit.getvalue())
sigs={name:sha(content.encode('utf-8')) for name,content in items.items()}
sigs['Migration-demo.zip']=sha(kit.getvalue())
output('migration/SHA256SUMS',''.join(f'{v}  {k}\n' for k,v in sorted(sigs.items())))

# Fixed, offline example for buyers. Keep leading zeros and a real zero in each list.
sizes=here/'variants'
parts={name:read(sizes/name) for name in ('Stock-by-size.html','README.md')}
parts['LICENSE']=read(repo/'LICENSE')
for name,stocks in [('01-previous.csv',(6,0)),('02-new.csv',(0,6))]:
    parts[name]='sku,stock,price,currency,unit,packSize\n'+''.join(
        f'00000-{size},{quantity},12.00,SGD,ea,1\n' for size,quantity in zip('SM',stocks))
    output('variants/'+name,parts[name])
kit=io.BytesIO()
with zipfile.ZipFile(kit,'w',zipfile.ZIP_STORED) as out:
    for name,value in sorted(parts.items()):
        member=zipfile.ZipInfo(name,(2026,12,28,0,0,0))
        member.create_system=3
        member.external_attr=0o100644<<16
        out.writestr(member,value.encode('utf-8'))
output('variants/Stock-by-size.zip',kit.getvalue())
sigs={name:sha(content.encode('utf-8')) for name,content in parts.items() if name!='LICENSE'}
sigs['Stock-by-size.zip']=sha(kit.getvalue())
output('variants/SHA256SUMS',''.join(f'{v}  {k}\n' for k,v in sorted(sigs.items())))


# Package a local input checker with a small, deliberately mismatched example.
proof = {
    'map.csv':'Old URL,New URL\nhttps://old.example/p,https://new.example/p\n',
    'responses.csv':'Address,Status,Status Code,Redirect URI\nhttps://old.example/p,Moved Permanently,301,https://new.example/q\nhttps://new.example/q,OK,200,\n'
}
for name,value in proof.items():
    output('crawl/'+name,value)
proof.update({n:read(here/'crawl'/n) for n in ('Prepare.html','README.md')})
proof['LICENSE']=read(repo/'LICENSE')
kit=io.BytesIO()
with zipfile.ZipFile(kit,'w',zipfile.ZIP_STORED) as out:
    for name,value in sorted(proof.items()):
        member=zipfile.ZipInfo(name,(2026,12,28,0,0,0))
        member.create_system=3
        member.external_attr=0o100644<<16
        out.writestr(member,value.encode('utf-8'))
output('crawl/Prepare.zip',kit.getvalue())
sigs={n:sha(content.encode('utf-8')) for n,content in proof.items() if n!='LICENSE'}
sigs['Prepare.zip']=sha(kit.getvalue())
output('crawl/SHA256SUMS',''.join(f'{v}  {k}\n' for k,v in sorted(sigs.items())))

print('OK',len(products),'products',len(sums),'downloads',len(cat),'original blueprints')
