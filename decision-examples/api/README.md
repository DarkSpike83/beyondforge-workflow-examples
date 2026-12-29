# Check your Apify input before another batch

Run two read-only checks in Postman before you reuse a saved integration. The first checks the public product, permissions and run defaults. The second resolves the actual default build and compares the input field names and required list. This helps catch version changes before you upload files or authorize a paid run.

1. Download [the collection](BeyondForge.postman_collection.json) using **Download raw file**. Import it in Postman in a workspace of your choice. Keep **No Auth** and do not enter a key or customer bfLive.
2. Open one product folder. Send **01** and **02** and read **Test Results** after each. Only public metadata goes over HTTPS to Apify. No Actor starts. The collection needs no environment, schedule or third-party integration.
3. If any check fails, pause. Check the URL, live default, field types, limits and pricing in the Store. Compare the live response with your saved configuration. Changes can be legitimate. Never overwrite a working setup or retry a paid job because a check failed.

A pass covers the listed properties at the time of the request. Review field meanings, your plan, spend limits and data permissions separately. For instance, a tag may point to a different build while an integration still requires a fixed version. Run the same two checks before your next import. Delete just the imported collection to undo setup.

**Snapshot · 29 December 2026** · [Apify metadata](https://docs.apify.com/api/v2/actor-get) · [Default build](https://docs.apify.com/api/v2/actor-build-default-get)

| Product | When to check | Default |
|---|---|---|
| [Google Merchant Center Feed Validator · XML & GTIN](https://apify.com/beyondforge/merchant-feed-preflight) | Check price and product identifiers before submitting the next store feed | 0.3.3 |
| [Supplier Catalog Comparison · SKU Price & Stock Audit](https://apify.com/beyondforge/supplier-catalog-reconciliation) | Compare prices and stock when the supplier sends a replacement list | 0.2.5 |
| [Purchase Order and Invoice OCR with Line Checks](https://apify.com/beyondforge/purchase-order-and-invoice-ocr) | Review invoice lines and totals before posting new invoices | 0.3.9 |
| [Migration Redirect Audit for Crawl Exports and URL Maps](https://apify.com/beyondforge/migration-redirect-audit) | Compare approved product destinations with a fresh crawl after a release | 0.1.1 |
| [Dataset Quality Gate for CSV and JSON](https://apify.com/beyondforge/dataset-quality-gate-for-csv-and-json) | Catch missing fields and type changes before importing another batch | 0.2.1 |
| [Dataset Duplicate Review · CSV & JSON Conflict Report](https://apify.com/beyondforge/dataset-duplicate-review) | Separate exact repeats from conflicting customer records before merging | 0.2.1 |
| [Product Price Tracker and Stock Monitor](https://apify.com/beyondforge/product-price-tracker-and-stock-monitor) | Review price and availability changes after a new observation | 0.3.5 |
| [Website Content Extractor for RAG Updates](https://apify.com/beyondforge/website-content-extractor-for-rag-updates) | Avoid reindexing unchanged page text on the next knowledge base refresh | 0.3.6 |
| [Lighthouse Performance Budget Audit](https://apify.com/beyondforge/lighthouse-performance-budget-audit) | Identify performance budget overruns in your next Lighthouse results | 0.7.3 |
| [Google Play Review Analysis by App Version](https://apify.com/beyondforge/google-play-review-analysis) | Compare review themes after each Android app release | 0.2.1 |
| [PDF to Text API · Extract Digital PDF Pages](https://apify.com/beyondforge/pdf-text-pages) | Preserve page references when extracting the next batch of digital PDFs | 0.2.3 |
| [Responsive Image Generator with WebP and srcset](https://apify.com/beyondforge/responsive-image-generator) | Prepare responsive images for the next product collection | 0.2.1 |
| [Product Image Handoff · SKU Image Downloader & Change ZIP](https://apify.com/beyondforge/product-image-handoff) | Review changed product images by SKU before handing them over | 0.1.1 |
| [Phone Number Formatter & CRM Import Check](https://apify.com/beyondforge/phone-number-formatter-crm) | Keep extensions and conflicting phone records separate on CRM imports | 0.1.1 |
| [RSS Feed Change Detection · RSS & Atom Revisions](https://apify.com/beyondforge/rss-revision-ledger) | Identify revised items in the next RSS or Atom snapshot | 0.3.1 |
| [Greenhouse Job Board Change Monitor](https://apify.com/beyondforge/greenhouse-job-board-change-monitor) | Review hiring changes between authorized job board snapshots | 0.2.3 |
| [JSON to CSV API · Nested JSON and NDJSON](https://apify.com/beyondforge/json-csv-export) | Check nested field names before preparing a CSV export | 0.2.1 |
| [HTML to Markdown API · Tables, Articles and Email](https://apify.com/beyondforge/html-markdown-batch) | Keep tables and headings readable when converting articles to Markdown | 0.1.1 |
| [Bulk File Downloader with SHA-256 and Change Tracking](https://apify.com/beyondforge/bulk-file-downloader-and-change-tracker) | Compare file digests before delivering a revised set of files | 0.1.2 |
| [RUI IVASS – Verifica intermediari assicurativi](https://apify.com/beyondforge/rui-ivass-insurance-intermediaries) | Controllare i campi per una nuova verifica esclusivamente societaria | 0.4.3 |
| [Albo Gestori Ambientali – Ricerca e verifica](https://apify.com/beyondforge/albo-gestori-ambientali) | Verificare i campi per la ricerca autorizzata di operatori iscritti | 1.3.2 |
