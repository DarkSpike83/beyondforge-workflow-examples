# Try a verified file delivery in Make

> **Check your edition first.** [Installation and recovery](../../INSTALLATION.md). A blank template can be checked and repaired offline before you connect services. For a tailored file keep the matching installer and your original settings. Never replace a connected scenario with a blank file or reset the ledger to retry a job.

Download one example to see a business decision and a file in your private Dropbox App Folder. The inputs are built in. There is no live crawl, account sync or subscription. Each scenario checks the Actor version, report price, private storage, event counts, file manifest and the exact bytes read back from Dropbox.

**Checking a download yourself?** For catalog validation, Google Play reviews and CRM phone imports, compare the SHA-256 of `review.html` with `reviewSha256` in `RUN_SUMMARY` from the same run. The same check applies to the optional HTML view for responsive images. Check the delivered ZIP and other listed data files against `MANIFEST`. If a hash differs, keep the scenario off and reconcile the existing delivery before trying again.

| Download | Decision to inspect | File | Make credits first / repeat | Apify event cap USD |
|---|---|---|---:|---:|
| [Catalog quantity validation](quality.json) | A negative quantity puts the import on hold. Inspect the exception before forwarding any rows. | review.html | 36 / 6 | 0.39 |
| [Changed downloads](bulk.json) | See which documents would need to be replaced after a file changes. | documents.zip | 35 / 6 | 0.09 |
| [Lighthouse performance budget](light.json) | Read the release decision from an existing sample report. No page is measured. | client.pdf | 35 / 6 | 0.19 |
| [Google Play review analysis](play.json) | Compare two releases and identify two low ratings awaiting replies. No reviews are posted. | review.html | 37 / 6 | 0.09 |
| [CRM phone number import](phone.json) | Inspect two US numbers before import. No line activity or ownership check. | review.html | 36 / 6 | 0.09 |
| [Responsive image generator](webp.json) | Inspect the WebP variants generated from one image. | responsive.zip | 36 / 6 | 0.09 |
| [Greenhouse job changes](green.json) | Review two changes between supplied snapshots. Listings do not establish hires. | changes.csv | 33 / 6 | 0.15 |

The samples require zero paid report events and use Make credits plus Apify resources. The cap is a maximum event setting. Costs and timing can vary. These examples verify specific known results. They are unsuitable for unattended processing of your own production files.

## One private test

1. Save one JSON file locally. Import it into an empty, inactive Make scenario, save it and reopen it. Export before editing. Check the export using the downloaded [installation checker](../../check-installation.html). Stop on any mismatch.
2. Use a private Make Data Store with text fields `decision`, `operationKey`, `runRef` and a numeric `expected` field. Select it in every record module. Use a unique installation name and one writer.
3. Confirm your Apify owner, private storage defaults and prices. In the authenticated Apify modules use one restricted HTTP API key connection for `api.apify.com`, with Read and Run on the selected Actor and access to the default storage for its runs. Use the Authorization header with the Bearer prefix once. Do not connect authentication to the three anonymous checks. Bind the two file modules to a Dropbox App Folder OAuth connection limited to `content.dropboxapi.com` with file write and read access.
4. In Setup, set `owner` to the 17-character Apify account ID, `stream` to 8–32 lowercase letters and digits beginning with a letter, and `untilUTC` to the last permitted UTC date as a number in YYYYMMDD format. Do not place a token here. Confirm confidential data, sequential processing and commit after each module are on. Turn off data loss, incomplete executions, automatic retries and commit trigger last. Set errors before deactivation to one.
5. Only then change `access` from `HOLD` to `PREVIEW`. Run once. Look for the named file with your stream and run reference in Dropbox. A completed delivery ends with module 161. A repeated check of the same sample should stop without a new run. Leave scheduling off.

Keep the store and stream if interrupted. An acknowledged run can be checked again. If a launch has no run reference or a file already exists without the final receipt, stop and reconcile the existing work before any further action. Never delete a reservation to bypass a hold.
