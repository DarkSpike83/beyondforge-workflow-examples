# Refresh only changed knowledge base articles

**Website Content Extractor for RAG** · Update only changed text. Receive upsert.ndjson or sources.csv if there are no upserts. Check review.ndjson in Apify separately.

[Open on Apify](https://apify.com/beyondforge/website-content-extractor-for-rag-updates) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Which sections need fresh embeddings?

A returns policy changes from 14 to 30 days. Keep the same page URL and section heading. Send the updated section to your index using its ID. If the heading changes too, review the old ID before removing it.

**Local example with synthetic pages.** We checked the same 50 pages twice. Four paragraphs changed, one section was renamed and one was removed. The website content extractor produced **5 upserts and 2 review items**. Rebuilding the updated set would process 299 sections. Checking all 50 pages still takes a run.

1. Try the built-in preview with paid options off. Open `upsert.ndjson` to see the section ID, text and source.
2. For repeat checks, keep the same authorized page list and private history. After a successful baseline, inspect `sources.csv`, apply upserts and review `review.ndjson` separately. You control the index.
3. With an unchanged result, skip the embedding step. A completed paid check still costs **$0.12**. Use static HTML with readable main or article content. A failed fetch is never an instruction to delete.

## Start with one job

**Look for these fields in Input** · Operation · Authorized site and pages · Private history store · Private reservation queue

1. Open Input in your Apify account. Check the active build (tested baseline **0.3.6**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Try two authorized pages. Paid accepts up to 50 static HTTPS pages on one host. Use meaningful article regions. Review exceptions before updating your index.
3. **$0.12/report** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## Monitor

Choose Monitor for recurring direct checks. Keep its private history and queue. First success establishes a baseline, later runs detect changes. History covers 31 recent runs. Make uses a separate baseline. A check without updates can cost the full fee. Never delete on a missing page alone. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

[Monitor setup](../../monitor-starter/README.md). A single check does not create shared run history. Do not mix the direct monitor with the Make ledger.

## Controlled Make pilot

**[Download Website Content Extractor for RAG only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/knowledge.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-knowledge.html** locally. Use your paid Apify plan and Make account. Keep your generated stream name. Use a private Dropbox App Folder and a dedicated Make Data Store.
- Specify 1–50 unique direct static HTTPS pages on one site you may process. One URL per line. Do not remove indexed text automatically.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **37 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.12** in events per new start, **USD 3.72** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 88, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.
