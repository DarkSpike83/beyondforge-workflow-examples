# Try invoice review, product prices or website changes in Make

> **Before connecting** · [Download the offline checker](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/make/check-installation.html). Choose 25895 to get the original. Import into an empty inactive scenario. Save, reopen and check the exported file. If offered, download the corrected copy and repeat in a new blank scenario. Keep any unverified copy off. [After connecting](../INSTALLATION.md#after-connecting).

> **Existing installation?** [Keep your ledger and finish pending jobs safely](../STABLE.md). New jobs check a tested integration release, which can differ from the latest Store documentation. Keep scheduling off until checks pass.

**Invoice OCR 0.3.9 · direct import recommended.** [Download the clean preview](ocr.json) for a one-image test. The current template 25895 uses this release. Previously saved copies keep their original checks. Use [the offline setup page](setup.html) only for a separate, personalized preview. A generated export contains your own settings and will differ from the clean template. No paid upgrade is enabled by the preview.

**OCR privacy check.** Set general resource access to Restricted in the Apify account that runs the preview. Keep sharing off. For each dataset, request queue and key-value store, the preview checks the owner and the exact storage ID from that run. It accepts an explicit restriction or the inherited account setting only if an anonymous request returns HTTP 403 for each resource. Leave the three anonymous checks unconnected. If any check fails, keep scheduling off, review access and resume the same run with the same installation name. Do not start a second job.

If you choose to migrate, turn off the timer and preserve the original ledger, stream and input. Close pending jobs on the existing installation. The direct reader can also verify a bound 0.3.8 run when the build ID matches. For another authorized scan use a new file revision after the first receipt has been confirmed. Stop the schedule before changing any connection.

[Explore seven more sample deliveries](samples/README.md) for catalog quality, file changes, release checks, reviews, CRM imports, responsive images and job boards.

## Installing a Make gallery template?

Save the inactive scenario, reopen it, then export its blueprint **before** editing it. Download and open the [offline installation checker](../check-installation.html). Gallery copies can reset four settings. If any check fails, import the matching original directly and check a fresh export.

[Invoice OCR blueprint](ocr.json) · [Price review blueprint](price.json) · [RAG preview blueprint](knowledge.json)

These direct editions start on HOLD. Follow the private account, data store and credential instructions below. Skip the generator for these editions. Set the same store in every record module. In Setup, enter your Apify account ID in `owner`, a unique name in `stream` (8–32 lowercase letters and digits, first character a letter) and a numeric end date in `untilUTC` (YYYYMMDD). For OCR place the authorized PNG in /inbox.png. Set `access` to PREVIEW only after verifying settings. Keep the stream unchanged across retries. If the run might have started, inspect the existing reservation before any further action.

Confirm sequential processing and confidential data on, incomplete runs and data loss off, one error before deactivation, commit after each module on and commit trigger last off. Check again after binding your services. Do not activate on a mismatch. The separate generator below creates a customized file with different module settings and is outside this exact comparison.

Try one decision before you schedule anything. Import a private Make scenario, run it once, then use its receipt to open the result. The preview has **no paid report event**. It uses Make credits and may use your platform allowance. The three examples are independent.

| Choose | What you supply | What to inspect |
|---|---|---|
| [Invoice OCR](https://apify.com/beyondforge/purchase-order-and-invoice-ocr) | [Synthetic inbox.png](inbox.png) in your Dropbox App Folder | Review the two lines and USD 210 total in the private HTML report. Verify against the scan. |
| [Product price tracker](https://apify.com/beyondforge/product-price-tracker-and-stock-monitor) | Two built-in offers | Open buyers.csv in Apify and check the price against the target and the stock status. |
| [Website content for RAG](https://apify.com/beyondforge/website-content-extractor-for-rag-updates) | Two built-in pages | Inspect upsert.ndjson and review.ndjson in Apify before updating a knowledge base. |

The two website previews use synthetic examples. They do not fetch your site or create monitor history. [See the decisions a later revision can trigger](decisions.md).

## Build a blueprint without entering a token

1. Download [setup.html](setup.html) with the GitHub download button and open the saved file in a current desktop browser. It works offline. Keep the generated JSON private.
2. In your own Apify account, choose restricted storage defaults. Find your account or organization ID, **not** your token. Use the same account in Make. Before starting, verify the connection owner in Apify, especially if you manage several organizations. The workflow checks the returned run owner. An incorrect connection can send the input to the wrong account before that check.
3. In Make, create an empty private data store. Define **decision**, **operationKey** and **runRef** as text and **expected** as a number. The record key is built in. Copy the store number from its address bar. You need available space, a scenario slot and credits. Use only one writer per installation.
4. Choose the workflow in the setup page. Enter the two IDs and an end date. Save the installation name for recovery. For OCR put the sample in the root of your connected app folder under the name **inbox.png**. Build and download the blueprint. Never enter a secret on the setup page.
5. Import the JSON in a new inactive scenario using **More → Import blueprint**. Check **Data is confidential** and **Sequential processing** are both on, incomplete execution storage and retries off. Confirm the same data store everywhere. Check these settings again after saving and reopening, including when installing from a template.
6. Connect only the modules marked for API key authentication to a protected Make HTTP connection for `api.apify.com`. Use a limited token with Read and Run on the selected Actor and read access to storage of runs it starts. In that connection use the Authorization header with the Bearer scheme exactly once. Keep the three anonymous storage checks unauthenticated. They must get HTTP 403. Only OCR needs a separate Dropbox App Folder OAuth connection for its file modules. Use the same connection for the download, add and readback. Never put tokens in a blueprint or a URL.
7. Save, reopen and choose **Run once**. Keep the timer off for the first check. Open the private store and look for the **delivered** key and an **IDLE** state with the same run reference. Follow that run in the Apify Console and open Storage. OCR also delivers the review file to your app folder. A green scenario badge alone cannot establish delivery.

## Costs and recovery

The preview pins OCR 0.3.9, Price 0.3.5 or Content 0.3.6. It checks pricing, sends paid consent off and limits Actor events to USD 0.12 per run. That limit is a ceiling, not the expected event charge or a limit on Make. Internal first runs used 36, 31 and 32 Make credits respectively on the tested account. Your plan and execution path determine actual usage. Keep execution data confidential and limit access to the ledger. Delete documents under your own retention policy.

- **No new run** — check the UTC end date, connections, version and pricing. One sample key is used per installation for the built-in pages. OCR uses the image digest. Never change the key to get around a reservation.
- **RESERVED or START_UNKNOWN** — pause. Check the original run in the correct account. Do not retry the start. Only restore a confirmed run to the state record as BOUND with the original operationKey and runRef after matching owner, input, time, build and event limit. If uncertain, keep it paused.
- **BOUND** — the reader uses the same run. If it is still running, wait for completion and run the unchanged scenario again with the same input. A failed run, unexpected charge, missing file, unauthorized store or mismatched digest requires investigation. Never weaken a filter to get a receipt.
- **File already exists** — compare the stored SHA-256 with the run receipt. Preserve both the file and ledger until reconciled. The exporter never replaces a conflicting file. For OCR the review hash is reviewSha256 in RUN_SUMMARY. MANIFEST covers the other four files.
- Do not use any report to auto-approve payments, change a live price or erase missing knowledge base sections. Someone with access to the original must review exceptions.

These previews were tested with synthetic data on an internal Free account. They do not establish third-party billing. No subscription, account or credential is supplied with the files.
