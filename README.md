# BeyondForge Apify workflow examples for Python and n8n

**[All 21 guides](start/README.md)** · [See an example](review-priorities/ranked.csv) · [Download the free redirect check](Review-priorities.zip)

What do you need to do?

- [Check one week of pallet storage fees](pallet-week/README.md) with a seven-day offline worksheet
- [Check dimensional weight on a US parcel](parcel-weight/README.md) with a free [offline calculator](Parcel-weight.zip) and [checksum](Parcel-weight.zip.sha256)
- [Spot repeat MSP billing differences across two months](msp-billing/Two-closes.json) with a manual n8n workflow
- [Catch offsetting license charges in MSP billing](msp-billing/README.md) with a free offline worksheet
- [Check interval or cumulative meter readings for hidden gaps](demand-check/README.md) · [Free offline tool](Demand-check.zip) · [SHA-256](Demand-check.zip.sha256)
- [Find redirects that send shoppers to the wrong product](start/guides/migration.md)
- [Compare a supplier’s old and new prices](start/guides/supplier.md)
- [Catch mismatched prices before submitting a product feed](start/guides/merchant.md)
- [Detect edits to published RSS entries](start/guides/rss.md)

The redirect example works offline. Extract the ZIP and open **Priorities.html**. Your CSVs stay on your device. For repeat jobs, the guides show optional Apify routes. Check the required plan and charges in your account before starting.

<details>
<summary>More free examples, downloads and installation help</summary>

> **Do the billed days or meter readings match your records?** [Download the free checks](Billing-evidence.zip) and open **Evidence.html**. Compare two CSVs on your device or import the [two manual n8n workflows](billing-evidence/README.md).

> **Which redirect needs attention first?** [Rank fixes by historical clicks](review-priorities/README.md) with two local CSVs. The free example distinguishes a wrong product with 900 previous clicks from a missing page with unknown traffic. [Download the offline review](Review-priorities.zip).

> **Six pages load. One shopper gets the wrong product.** [Download the free kit](Release-review.zip) and open **Shop.html** to follow a redirect regression across three releases in English or Italian. Use **Prepare.html** to see whether a wrong destination changed again. For ten decisions including supplier quotes, delivery costs, label overruns and match conflicts, [prepare a private n8n workflow from CSVs](release-review/operations/README.md) with **operations/Setup.html**.

> **Start with your own crawl exports.** [Prepare a private n8n workflow from CSVs](release-review/README.md) or [check redirects in your release pipeline](https://github.com/DarkSpike83/beyondforge-redirect-review/releases/tag/v1.0.0). Explore four worked examples for purchasing, pricing, printing and scheduling in the [offline kit](Release-review.zip).

> **Planning a site move?** [Find redirects that return 200 on the wrong page](decision-checks/migration/README.md) with a free n8n workflow. [Review three planning decisions](decision-checks/operations/README.md), [check a delivery](decision-checks/README.md) or [inspect 21 integrations in Postman](https://www.postman.com/postme-263583-xs-team/beyondforge-public-workflow-examples/collection/mrrnv7n/beyondforge-check-21-apify-integrations-before-a-run).

> **Try a business decision before connecting your data.** [Open seven worked examples in Make and n8n](decision-examples/README.md) or [check 21 live input schemas in Postman](decision-examples/api/README.md) without starting an Actor.

> **Checking a WooCommerce product feed?** [Try two products offline](woocommerce/README.md). Match page URLs to product IDs, see which SKU needs a fix and prepare an optional paid audit without sharing store access.

> **Two prices for one SKU?** [Try a price list before import](start/price-lists/README.md). Check missing values, keep quantity discounts separate and hold conflicts for review. Try six rows with report fees off.

> **New Make installation?** [Download the offline installation checker](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/make/check-installation.html) and open the HTML file on your computer. Choose your template, download its original and import into a blank, inactive scenario. Save, reopen and check its export before connecting anything. No JSON editing. [Already connected?](make/STABLE.md#already-installed)

> **Choose a result, then choose your route.** For one job, start on Apify. For repeat work choose an individual Make kit with the blueprint inside, a native schedule, n8n where available, or the API. [Download all 14 controlled Make pilots](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/BeyondForge.zip) · [Costs and scheduling](start/REPEAT.md) · [Italiano](start/ITALIANO.md)

> **[Explore 14 controlled paid pilots for Make](make/paid-pilots/README.md)** · Check your own feed, compare supplier lists or deliver changed pages. Review costs offline and import with spending disabled. Independent paid delivery is still unverified.

> **[Catch a $35 sale price on a $30 lamp](field-guides/merchant-feed-preflight.md)**
> See which offer to hold, then try the two-item XML example before checking your own feed.

> **[See which supplier prices and stock levels changed](supplier-workbench/FIRST-REPORT.md)**
> Compare two five-row CSVs with the verified report. Check your own columns offline for free before choosing a USD 0.85 cloud comparison on a paying plan.

</details>

Start with a catalog export, two lists from one supplier, a corrected feed entry or a migration crawl. Choose Python or an importable n8n template, review the sample output and connect the matching BeyondForge Actor.

> **[See invoice OCR catch a $12.50 discrepancy](invoice-ocr/)**
>
> Compare the $54 scan with the extracted rows and the flagged calculation. Inspect the 0.3.8 sample CSVs without an account.

**Try two pages** · [Check a product price or decide which pages to reindex](monitor-starter/README.md). Prepare a preview offline and verify the downloaded files. No API key is needed for the starter.

**[Upload a file directly on Apify](file-prep/README.md)** · Try a sample, check the price and see what to download for eight common jobs. No JSON editing required.

**Need sample data?** [Pick one of 33 preview inputs](preview-library/README.md) for duplicate rows, invoices, app reviews, downloads, responsive images or CRM imports.

**New to BeyondForge?** [Explore the Actor field guides](field-guides/README.md) for examples, sample inputs and prices. For Italian insurance intermediaries, open the [guida alla verifica dell’iscrizione RUI di una società](field-guides/rui-ivass/guida-italiana.md).

**Looking for a scheduled Make workflow?** [Set up a private Make automation](make/customer-automations/README.md) for a shop feed, digital PDF, HTML article, JSON export, company register check or RSS comparison. The guide links the configurator, synthetic samples and limits for each pilot.

**Using Make?** The [Google Merchant feed validator for Make](make/README.md) checks a completed export on your Apify account and sends a minimal receipt to your Make scenario. The client runs in your own environment. For the retry protocol and a one-offer example, see [Webhook idempotency when a paid API call times out](n8n/tutorials/webhook-idempotency.md).

| Tutorial | BeyondForge Actor and public example | Local fixture result |
|---|---|---|
| [Run a Google Merchant Center feed validator before upload](tutorials/01-merchant-feed-before-upload.md) | [Merchant Feed Preflight](https://apify.com/beyondforge/merchant-feed-preflight) · [XML feed example](https://apify.com/beyondforge/merchant-feed-preflight/examples/validate-google-merchant-xml-feed) · [GTIN example](https://apify.com/beyondforge/merchant-feed-preflight/examples/validate-gtin-check-digits) | A sale price above the regular price returns `HOLD_EXPORT` and the affected SKU. |
| [Set up RSS feed monitoring for edits to published entries](tutorials/02-rss-corrections-with-checkpoints.md) | [RSS Revision Ledger](https://apify.com/beyondforge/rss-revision-ledger) · [Headline correction example](https://apify.com/beyondforge/rss-revision-ledger/examples/detect-rss-title-edits) | A revised title returns `REVIEW_CHANGES`. The next identical capture returns `UNCHANGED`. |
| [Use a redirect mapping tool to catch migration regressions](tutorials/03-migration-release-gate.md) | [Migration Redirect Audit](https://apify.com/beyondforge/migration-redirect-audit) · [Temporary redirect example](https://apify.com/beyondforge/migration-redirect-audit/examples/audit-temporary-redirects-after-migration) | A 301 becoming a 302 keeps the release on hold. A synthetic preview yields `DEMO_ONLY`. |

## Start with your own files

Download the HTML file with **Download raw file** and open the saved copy in a browser. On phones, use a browser that runs local HTML, or switch to desktop if your file viewer only shows a preview.

- [Prepare two supplier price lists](supplier-workbench/own-data-preview.html) to review price and stock changes or [upload the two files directly on Apify](supplier-workbench/TUTORIAL.md#start-with-two-files). Local checks are free. Comparing two custom lists requires a paying Apify account and costs USD 0.85 per completed report.
- [Prepare an invoice image, product photo or digital PDF](file-prep/START.html). Try one image in OCR or WebP preview without a report fee. A professional batch costs USD 0.12 for OCR or USD 0.09 for WebP. PDF text extraction uses credits even on Free.

Both pages work offline. They prepare the input without uploading files. Check the preview and price, then use **Copy input** and **Open Apify**. Replace the entire JSON example in your own private workspace. Check the cost cap and start once. Original documents can contain metadata. Protect downloaded inputs and clear clipboard history on shared devices. Check Apify for any additional account or storage charges.

## Import a complete n8n workflow

Start with the Merchant workflow if your team checks a catalog after every export. Each template calls the linked Actor directly and records the outcome before returning a routing decision. Download the JSON, import it in n8n and follow its setup guide. Keep the exported workflows inactive until you have configured your own accounts and reviewed your spending limit.

| Workflow JSON | What your team supplies | What comes back |
|---|---|---|
| [Merchant feed preflight](n8n/workflows/n8n-merchant.json) | An authorized Google Merchant Center feed and the expected offer count | A decision for this export with the offers that need review. Google makes the approval decision. |
| [Supplier catalog monitoring](n8n/workflows/n8n-supplier.json) | Two catalog versions from the **same supplier** | A report of changes in SKU, price or availability, with a checkpoint for the next comparison. |
| [Website migration release gate](n8n/workflows/n8n-migration.json) | The approved URL map and observations collected by your crawler | A release decision based on the observed redirect paths. |
| [RSS editorial monitoring](n8n/workflows/n8n-rss.json) | Consecutive snapshots of an authorized RSS or Atom feed | New or edited entries and a checkpoint for the next check. |

The templates are free. A real run bills the connected customer's Apify account at the Actor's published rates. You will also need n8n and your own private GitHub repository for operation state. Use a different state scope for each organization and source. An ambiguous start is held for investigation before another purchase. The synthetic fixtures and local test harness exercise the workflow without an Apify account.

[Setup and test instructions](n8n/README.md)

## For agencies handling 1,000–5,000 offers

Run the Merchant check when your commerce platform finishes a daily or intraday export. Use a separate private workspace per client, an immutable export ID and an expected count of distinct offers. Start with a small sample of your own offers. The Free plan delivers up to 25 inline audits per run. Paid callers can request up to 5,000 and can use an authorized direct HTTPS XML feed. Set the maximum result count to cover the intended export.

At the listed default rate, a completed check of 1,000 distinct offers costs $0.90 in offer events, or $4.50 for 5,000. Add the platform start charge of $0.00005 at default memory per run. Repeated exports are separate runs. Choose an explicit per-run cap and check the current listing before scheduling checks on your own account.

If your buyer also receives a fresh catalog from a supplier, compare two authorized versions of that **same supplier's** list before promoting new prices and stock into the store. [Supplier Catalog Reconciliation](https://apify.com/beyondforge/supplier-catalog-reconciliation) · [Compare supplier prices by SKU](https://apify.com/beyondforge/supplier-catalog-reconciliation/examples/supplier-price-comparison-by-sku)

## Run locally

With Python 3.10+ and Node.js 18+, run these commands in this directory.

```sh
python -B -m unittest discover -s workflows -p test_workflows.py
node workflows/test_n8n.mjs
```

The tests use synthetic inputs and run offline. To try the n8n example, import `workflows/n8n-migration-gate.json` with **Import from File**. Its **From customer workflow** branch accepts a verified routing object from your worker. Validation covered the workflow JSON and node JavaScript locally. An actual n8n import, production Make or Zapier runs, and a Paid cloud run of these integrations are unverified. [n8n import instructions](https://docs.n8n.io/workflows/export-import/)

Each tutorial separately describes an optional actual call. Use an authorized customer's account, a durable restricted local directory, private secret storage and an explicit per-run spending limit. Confirm prices, account eligibility and retention in the linked Store page before connecting real business data. See the migration tutorial before buying a full report. Reuse an operation ID for a retry of the same observation. Separate organizations physically and keep results out of source control.

When a submission reply is lost before a run ID is known, the worker freezes that scope. Reconcile the corresponding run and charges in your account before clearing the ambiguity. An earlier operation may have completed even if the worker did not receive its response. Keep serial ownership of each scope and back up the private SQLite journal. The scripts do not start schedules or buy services.

## About BeyondForge

BeyondForge publishes the hosted Actors linked above. This repository contains their customer-side integrations, synthetic examples and guides.

## License

You can use, adapt and distribute the contents of this repository commercially under the [MIT License](LICENSE). Keep its copyright and permission notice with copies or substantial portions. The license covers only the files distributed here. The separately hosted BeyondForge Actor implementations, service terms and commercial brand are outside its scope.

### Price list comparison by SKU for recurring supplier catalogs

A case changes from USD 12 for six units to USD 18 for twelve. While the sticker price rose, a buyer needs the pack size before deciding whether the supplier increased unit cost. The [worked comparison](supplier-workbench/TUTORIAL.md) follows this SKU and five others across two exports from the same supplier.

- [Open the n8n parent workflow](supplier-workbench/supplier-export-parent.json) to read an authorized export and pass the checked rows to your private Supplier child. Its manual example runs locally without starting an Actor.
- [Prepare your own comparison](supplier-workbench/own-data-preview.html) with up to 5,000 rows per list.
- [Try the free SKU demo](https://apify.com/beyondforge/supplier-catalog-reconciliation/examples/supplier-price-comparison-by-sku). A full custom report on an eligible account costs USD 0.85 for the completed comparison.

BeyondForge maintains these integration examples and operates the [Supplier Catalog Reconciliation Actor](https://apify.com/beyondforge/supplier-catalog-reconciliation).

## Files and hosted services

The [repository materials](LICENSE) are available under the MIT license. Downloading them gives you no Apify credits or credentials. Use your own accounts. Some operations need a paid plan. Event charges for hosted processing, Make operations and service plans are separate. A preview can consume credit. Check your account limits before starting.
