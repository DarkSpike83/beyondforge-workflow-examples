# Product price tracker and website content extractor

Check two pages before setting up a daily job. You need an Apify account and permission to read the pages. A built-in sample works without a website. No Dropbox, Make or programming is needed for a preview.

**[Download the offline starter](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/monitor-starter/START.html)** · [View the source](START.html)

Save the linked file as `START.html` if your browser shows the source. Open the saved file in your browser. It works offline and asks for no token. Never enter private links or credentials. Opening the Store and running an Actor require Internet access.

| Your decision | Choose | Inspect |
|---|---|---|
| Which offers are unavailable or outside my target? | [Product Price Tracker](https://apify.com/beyondforge/product-price-tracker-and-stock-monitor) | Open buyers.csv and filter actions. A blank target still lets you see stock and the observed price. |
| Which help articles need reindexing? | [Website Content Extractor](https://apify.com/beyondforge/website-content-extractor-for-rag-updates) | Start with sources.csv. Use upsert.ndjson for new or changed chunks. Treat review.ndjson as a review queue. |

## Get a first result

1. Choose a report and paste one or two authorized page URLs. Confirm permission. Select **Prepare preview**. You can also try **Use a built-in sample** without entering any URL.
2. Copy the full input, open the matching Actor and replace everything under **Input → JSON**. Check **preview**, paid consent off, **Limited permissions**, private storage and a maximum charge of **USD 0.12**. Preview emits no professional report event. Platform usage can still apply.
3. Start once. Check **Output**. For the built-in price sample expect a bag above target and a product out of stock. For the content sample expect two source pages. The first snapshot is a baseline. To keep the result, download it before your storage expires.

Both Actors read static pages on one authorized host. Use a single Product offer with SKU and stock in JSON-LD, or readable main/article text. A login, redirects, JavaScript-only pages and restrictive site policies can prevent collection. Do not retry a refused site automatically. If the preview fails, correct access or structure before spending money.

## Decide whether to monitor

A shop can set a target before a promotion. Use the actual SKU and three-letter currency in offers.json. A documentation team can reuse its approved help page list. A changed text chunk can then replace its previous version in the team's index. Indexing and email delivery are separate integrations.

Both Actors support **monitor** on a paying account. Use the Actor's **Set up Monitor once** section. Keep a dedicated Restricted history store and Restricted request queue under the same owner. Keep the portfolio name stable. Choose your interval and monthly report limit, explicitly accept the charge and cap each run at USD 0.12. A new complete report costs USD 0.12 for 1–50 eligible pages even if nothing changed. Four reports cost USD 0.48 and 31 cost USD 3.72 before platform and automation costs.

The interval groups observations into UTC windows. It does not activate a timer. For recurring checks you need a scheduler that preserves Limited permissions, reserves each window once and stores the original run ID. Do not use parallel schedulers. If acknowledgement is missing, reconcile the original run before resuming. Never change the portfolio to force another start.

## Read and check an existing delivery

The [optional Postman collection](report-receipts.postman_collection.json) contains three GET requests and three synthetic responses. Open the saved examples without clicking Send. It never starts an Actor. Import into your own private workspace. Check the fixed api.apify.com host and leave redirects off. Enter your own run's default key-value store ID as `resultStore`. In your private copy only, use the `Bearer` option in Authorization with a restricted read-only Apify credential saved in your vault. Keep credentials out of exports and shared variables. The [example receipt](example-receipt.json) shows a synthetic preview.

To try the offline file check, save [MANIFEST.json](MANIFEST.json), [buyers.csv](buyers.csv), [offers.json](offers.json) and [baseline.json](baseline.json) without editing or reformatting the files. Select MANIFEST.json separately and the other three together. The example uses a synthetic identifier.

Use RUN_SUMMARY for the run ID, mode, event count and manifest digest. Compare DELIVERY_STATE with the receipt. Trust a completed stage only. Download MANIFEST and its exact files from the original private run. The offline starter can check each downloaded file against that manifest. Obtain the manifest from your trusted run directly. A matching file digest alone cannot authenticate a seller or prove payment.
