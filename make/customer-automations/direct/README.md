# Check your feed or convert one file in Make

> **Before connecting** · [Download the offline checker](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/make/check-installation.html). Choose Merchant 25899, JSON 25900 or PDF 25901 to get the original. Import into an empty inactive scenario. Save, reopen and check the exported file. If offered, download the corrected copy and repeat in a new blank scenario. Keep any unverified copy off. [After connecting](../../INSTALLATION.md#after-connecting).

**Merchant 0.3.3 · direct import recommended.** Use [merchant.json](merchant.json) for new jobs. The current template 25899 uses this release. Previously saved copies keep their original checks. Start with one small feed you control and review the decision and receipt before sending offers to Google. A different shop needs its own ledger, authorization and installation ID. The small pilot has a $0.01 event limit per run. Do not raise it to process a large catalog.

Keep a working installation. For an optional migration, pause scheduling at a safe boundary. Keep the same source ID and ledger. Finish any open reservation on its original configuration before migrating. The direct reader also recognizes the matching 0.3.2 build on a previously bound run. Never start a second job to repair a missing receipt. Check the version and limits in your private Task. Stop by switching scheduling off and returning the settings to HOLD.

Choose one workflow. Each uses your own Apify account, a private Make Data Store and a small daily limit. No run ID to paste. These direct editions start in **HOLD**.

| Download | Input and output | Example Make credits |
|---|---|---:|
| [Google Shopping XML feed](merchant.json) | Authorized public HTTPS feed → decision and receipt in Make. Check GTINs and feed issues before submission. No upload to Google. | 27 start + 36 delivery + 13 repeat |
| [PDF text extractor](pdf.json) | Digital PDF in `/in/pdf-text-pages` → page results under `/out/searchable-pages`. No OCR. | 21 + 30 + 6 |
| [Nested JSON to CSV](json.json) | JSON file in `/in/json-csv-export` → CSV under `/out/warehouse-tables`. The sample selects `/sku` and `/product/name`. | 22 + 30 + 6 |

The measurements are for a two-offer feed, one digital file and one small nested table. Make charges for scheduled checks too. These are small pilots with **one new job per UTC day** and an Apify event cap of **USD 0.01 per run**. Platform costs, plans and API limits are separate. A charge limit does not guarantee completion. Check the current prices for [Merchant](https://apify.com/beyondforge/merchant-feed-preflight), [PDF](https://apify.com/beyondforge/pdf-text-pages) or [JSON](https://apify.com/beyondforge/json-csv-export) before enabling.

## Set up once

1. Download the matching JSON. In a new inactive scenario, import it, save, reopen and export the untouched copy. Open the downloaded [offline checker](../../check-installation.html) and select the export. If it stops, do not connect data. A gallery copy can reset four settings. Start from the direct JSON in an empty scenario.
2. Use a single private Data Store per installation. Add text fields `operationKey`, `runRef`, `decision` and number fields `expected`, `delivered`, `flagged`. Bind every store module to it. Create the JSON structures from the numbered examples for [Merchant](../strutture/merchant-feed-preflight), [PDF](../strutture/pdf-text-pages) or [JSON](../strutture/json-csv-export). Use the same input structure in modules 4 and 8.
3. In your own Apify account set private storage defaults and use a private identity Task pointing at the matching Actor. Give a restricted connection Read and Run on that Actor, access to the default storage of runs it starts, and Read on the identity Task only. Use HTTP API key authentication on the marked modules for `api.apify.com` with the Authorization header and Bearer prefix once. Keep the anonymous storage checks anonymous. For PDF or JSON, create the input and output folders and connect your own Dropbox App Folder with metadata read and content read/write. Restrict its HTTP origins to `api.dropboxapi.com` and `content.dropboxapi.com`.
4. In module 1 set `owner` to the Apify owner ID, `taskId` to the private Task ID, `taskName` to its technical name and `source` to a unique 32-character lowercase hexadecimal installation ID. Keep it unchanged. For Merchant set **both** `feedUrl` and the URL in HTTP module 51 to the identical authorized public HTTPS address. Do not use signed URLs, private addresses or redirects. For JSON match the column paths to the input. Leave the caps unchanged.
5. Check scenario settings again. Turn on sequential processing, confidential data and commit after each module. Turn off incomplete execution storage, data loss, automatic retries and commit trigger last. Set errors before deactivation to one. Verify account ownership, paths and permission to process the source before setting `state` to `ARMED`.
6. Use a tiny synthetic file first. Run once to start, check again after completion to retrieve, then check the same revision for duplicates. Keep the original unchanged through delivery. Only then schedule the checks you need. Keep at most 20 entries in a file inbox and one writer per installation.

If a check stops after reservation, inspect the existing run and its receipt first. Preserve the store and installation ID. Never reset a reservation to force another start. Disable scheduling before changing a source or recovering a partial delivery.
