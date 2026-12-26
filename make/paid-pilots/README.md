# Controlled paid pilots for Make

> **Check your edition first.** [Installation and recovery](../INSTALLATION.md). A blank template can be checked and repaired offline before you connect services. For a tailored file keep the matching installer and your original settings. Never replace a connected scenario with a blank file or reset the ledger to retry a job.

> **Existing installation?** [Keep your ledger and finish pending jobs safely](../STABLE.md). New jobs check a tested integration release, which can differ from the latest Store documentation. Keep scheduling off until checks pass.

> **Choose a result, then choose your route.** For one job, start on Apify. For repeat work choose an individual Make kit with the blueprint inside, a native schedule, n8n where available, or the API. [All 21 guides](../../start/README.md) · [Download all 14 controlled Make pilots](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/BeyondForge.zip) · [Costs and scheduling](../../start/REPEAT.md) · [Italiano](../../start/ITALIANO.md)

**Check one business result before scheduling anything.** Use your own data to catch a feed error, compare two price lists, route a document for review or publish only changed content to your private staging folder. The workflows run in your Make account. You keep the files and the decision about what happens next.

> **Pilot status** · These are direct imports. Make installation, internal cloud runs, accounting filters and file or receipt checks have been tested in stages. A paying customer's end-to-end settlement, delivery and repeat purchase remain unverified. A verified Actor output can incur a charge even if the transfer stops. Preserve the run and retrieve the original in Apify. No automatic refunds. [Read the recovery steps](RECOVERY.md) before enabling.

1. Choose one row. Try the preview on its Actor page first. A preview is separate from this paid workflow. Merchant incurs usage even for two items.
2. For the classic installation, use GitHub **Code → Download ZIP** and extract it. Open [configure.html](configure.html) locally in a modern browser and choose the matching file from **opt-in**. Keep the entire folder from one revision. [Setup and permissions](INSTALL.md) lists the required services. No keys go into the page.
3. Start with HOLD. Check your re-export locally. Authorize a single UTC day and use **Run once** for your first controlled job. Review the result in your own account. [Repeat and recovery](RECOVERY.md) covers the next job.

## Pick the result you need

All amounts below are USD. They cap Apify pay-per-event charges for **one** start in this pilot. They exclude plans, Make credits, storage, applicable taxes, platform charges where applicable and your own upstream services. Budget for a paid Apify plan on these professional paths. The actual number of Make operations varies by route, files, volume and recovery.

| Workflow and original JSON | Production reference | What reaches you | Event cap | 31 daily starts |
|---|---|---|---:|---:|
| [Merchant Feed Preflight](opt-in/merchant.json) | [v0.3.3](https://apify.com/beyondforge/merchant-feed-preflight) | Catch offer issues before publishing a store feed. Read the decision and follow the private dataset link in the Make receipt. | 0.91 | 28.21 |
| [Supplier Catalog Reconciliation](opt-in/supplier.json) | [v0.2.5](https://apify.com/beyondforge/supplier-catalog-reconciliation) | Compare price, stock and exceptions in two revisions from one supplier. Get the audit JSON, HTML review and a receipt. | 0.85 | 26.35 |
| [Migration Redirect Audit](opt-in/migration.json) | [v0.1.1](https://apify.com/beyondforge/migration-redirect-audit) | Check a release against a redirect map and compare observations before and after the fix. Get JSON and a receipt. | 2.75 | 85.25 |
| [Purchase Order and Invoice OCR](opt-in/ocr.json) | [v0.3.9](https://apify.com/beyondforge/purchase-order-and-invoice-ocr) | Spot invoice discrepancies in a review page before entering amounts. Check flagged items against the original. | 0.12 | 3.72 |
| [Product Price Tracker](opt-in/price.json) | [v0.3.5](https://apify.com/beyondforge/product-price-tracker-and-stock-monitor) | See differences in stock and price against your target and the previous successful snapshot in buyers.csv. | 0.12 | 3.72 |
| [Website Content Extractor for RAG](opt-in/knowledge.json) | [v0.3.6](https://apify.com/beyondforge/website-content-extractor-for-rag-updates) | Update only changed text. Receive upsert.ndjson or sources.csv if there are no upserts. Check review.ndjson in Apify separately. | 0.12 | 3.72 |
| [Dataset Quality Gate](opt-in/quality.json) | [v0.2.1](https://apify.com/beyondforge/dataset-quality-gate-for-csv-and-json) | Decide whether a stock file can proceed. Review invalid rows in quarantine before importing. | 0.39 | 12.09 |
| [Dataset Duplicate Review](opt-in/duplicate.json) | [v0.2.1](https://apify.com/beyondforge/dataset-duplicate-review) | Inspect repeated SKU values and conflicts without merging the source. Keep leading zeros. | 0.99 | 30.69 |
| [Lighthouse Performance Budget Audit](opt-in/light.json) | [v0.7.3](https://apify.com/beyondforge/lighthouse-performance-budget-audit) | Send a release decision to your team in client.pdf from existing Lighthouse measurements. | 0.19 | 5.89 |
| [Greenhouse Job Board Change Monitor](opt-in/green.json) | [v0.2.3](https://apify.com/beyondforge/greenhouse-job-board-change-monitor) | Identify new and revised positions with changes.csv. A missing listing needs review. | 0.15 | 4.65 |
| [Bulk File Downloader](opt-in/bulk.json) | [v0.1.2](https://apify.com/beyondforge/bulk-file-downloader-and-change-tracker) | Collect authorized files from one host into documents.zip. Review inventory.csv on Apify for exclusions. | 0.09 | 2.79 |
| [Google Play Review Analysis](opt-in/play.json) | [v0.2.1](https://apify.com/beyondforge/google-play-review-analysis) | Prioritize unanswered reviews across releases in review.html. | 0.09 | 2.79 |
| [Phone Number Formatter](opt-in/phone.json) | [v0.1.1](https://apify.com/beyondforge/phone-number-formatter-crm) | Review CRM phone imports for formatting, shared numbers and conflicts in review.html. | 0.09 | 2.79 |
| [Responsive Image Generator](opt-in/webp.json) | [v0.2.1](https://apify.com/beyondforge/responsive-image-generator) | Get a responsive.zip image set for a product page. Check sizes and rendering before release. | 0.09 | 2.79 |

Merchant uses USD 0.00005 for a start at 256 MB plus USD 0.0009 per audited offer. A 1,000-offer job is USD 0.90005. The USD 0.91 ceiling leaves a small rounding margin. All other rows cover one report per run at the indicated price. An unchanged result or a report containing errors can be chargeable. A period estimate multiplies the ceiling by days and installations. It cannot pool budgets across workspaces. Recheck the live listing and your own account first.

## What to connect and when to repeat

STREAM means your own fixed stream name, for example `catalog01`. Use a separate installation and storage for every customer. Sample files are synthetic illustrations. Opening them locally is free. Processing any sample in paid mode can incur the full fee. Never send a real file for support.

### Merchant Feed Preflight

Use one direct public Google Shopping XML feed that you control, 1–1,000 unique IDs, serialized input below 4 MB. No credentials in the URL. Keep a separate ledger for each store. New daily check, even on an unchanged feed. A small input still incurs the start and per-offer fees.

**Actor preview** · Up to 25 inline offers on Free, still metered. [Sample input](samples/feed.xml)

### Supplier Catalog Reconciliation

Save /supplier-catalog-reconciliation-input.json in the private App Folder. Provide baseline and incoming rows, with consistent SKU, currency, pack and unit. After acceptance move the last incoming list to baseline upstream, then add a new revision. Unchanged results can still cost one report.

**Actor preview** · Built-in sample with the paid demo option off. Own lists require a paid plan. [Sample input](samples/supplier-catalog-reconciliation-input.json)

### Migration Redirect Audit

Save /migration-redirect-audit-input.json with redirectMap and observations from your own crawler. Add previousObservations to measure fixes. Supply a fresh export after a change. This workflow does not crawl a site.

**Actor preview** · Built-in sample with the paid demo option off. [Sample input](samples/migration-redirect-audit-input.json)

### Purchase Order and Invoice OCR

Use one clear PNG at /STREAM-invoice.png, at most 1,700,000 bytes. Keep the original unchanged during processing. One image per new job. For 2–30 scans, use the Actor batch directly to avoid paying per scan.

**Actor preview** · One image in preview, leave the charge switch off. [Sample input](samples/invoice.png)

### Product Price Tracker

Specify 1–50 unique, authorized static product pages on the same host. Include SKU, currency and target. Use direct HTTPS pages with supported Product markup. One paid check per UTC day when scheduled, even without changes. The next comparison uses the verified baseline in Make.

**Actor preview** · Up to two authorized pages in preview. Example format only, replace with an authorized page. `https://shop.example.org/items/a1 | A1 | USD | 89.00`

### Website Content Extractor for RAG

Specify 1–50 unique direct static HTTPS pages on one site you may process. One URL per line. Do not remove indexed text automatically. One paid check per UTC day when scheduled. Use the same URLs. A missing page is never permission to delete content.

**Actor preview** · Up to two authorized pages in preview. Use a direct public article on your own site. Include a path after the domain.

### Dataset Quality Gate

Use /STREAM-stock.csv with sku,qty. One to 1,000 rows. Negative integers are allowed in the input so they can be flagged. Read review.html and any quarantine.ndjson. Correct upstream, export a changed file and submit on the next eligible day. Pass clean results to duplicate review only if needed.

**Actor preview** · Up to 12 rows with professional mode off. [Sample input](samples/quarantine-stock.csv)

### Dataset Duplicate Review

Use /STREAM-stock.csv with sku,qty and 1–1,000 rows. Review the HTML and the detailed groups in Apify. An exact replay is blocked. Run a genuinely different revision on a later day. Historical review decisions do not edit the source.

**Actor preview** · Up to 25 rows. Keep paid consent off even when the displayed cap is USD 0.99. [Sample input](samples/duplicate-stock.csv)

### Lighthouse Performance Budget Audit

Place current measurements in /STREAM-lighthouse.json. Up to 50 page/device pairs and 150 measurements, subject to the 120,000-byte input limit. Export from your own CI after release. Include comparable previous measurements when available. No live measurements in Make.

**Actor preview** · One page/device pair, up to three measurements per period. [Sample input](samples/lighthouse.json)

### Greenhouse Job Board Change Monitor

Use /STREAM-board.json with 2–31 complete, authorized dated board snapshots and rightsConfirmed. Use only your own export. Slide the comparison window forward upstream. This pilot does not collect a live board.

**Actor preview** · 2–4 snapshots, up to five jobs in each. [Sample input](samples/board.json)

### Bulk File Downloader

Place /STREAM-files.json with site, files and rightsConfirmed in the App Folder. Use up to 50 direct HTTPS files, 4 MB per file and 20 MB overall. Supply a revised manifest and a previous inventory where appropriate. An unchanged URL list alone does not trigger a new check.

**Actor preview** · Two authorized files, up to 5 MB total. [Sample input](samples/files.json)

### Google Play Review Analysis

Place your sanitized app review export in /STREAM-reviews.json with current and rightsConfirmed. Up to 20,000 reviews subject to the tighter byte limit. Refresh the export after a release. This does not fetch public reviews or reply to anyone.

**Actor preview** · Up to 30 authorized reviews. [Sample input](samples/reviews.json)

### Phone Number Formatter

Place /STREAM-contacts.csv with id,phone. Use 1–1,000 rows. US default. Use explicit country codes for other countries. Process a new batch after the last review. The workflow never calls numbers or proves line activity.

**Actor preview** · Up to 25 rows. [Sample input](samples/contacts.csv)

### Responsive Image Generator

Use one /STREAM-product.png up to 2,000,000 bytes. Outputs target 240 and 480 px and a 50 KB weight goal. Replace the source with a new approved image. Use the Actor batch for up to 24 inputs to reduce cost per image.

**Actor preview** · One image with paid mode off. [Sample input](samples/product.png)

The sample feed includes a lamp with a sale price above its standard price. Host your own authorized feed at a direct public URL. Use no personal data. The [clean stock file](samples/stock.csv) gives a second structure example after quarantine. The bulk sample uses a placeholder domain and permissions off. Replace it with direct permitted files and confirm rights only if you have them. Sample phone numbers use a fictional range. Images are synthetic.

For automated work, prepare your first result under supervision. Keep every business action downstream of review. A file's presence alone is insufficient proof of success.

## Files and hosted services

The [repository materials](../../LICENSE) are available under the MIT license. Downloading them gives you no Apify credits or credentials. Use your own accounts. Some operations need a paid plan. Event charges for hosted processing, Make operations and service plans are separate. A preview can consume credit. Check your account limits before starting.
