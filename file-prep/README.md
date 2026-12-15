# Upload a file and get a reviewable result

Choose the result you need. The links open the corresponding Apify product. All files here are synthetic. Download a sample with **Download raw file**.

1. Use a private storage reserved for the job. Open **Use your files** on Apify, upload the file, select that same storage under **Allow reading** and confirm your rights. For two supplier lists, use the separate previous and current fields. Access covers the whole selected storage. Clear custom inline data before uploading.
2. Check the spending limit before Start. For a report preview keep the purchase switch off. Apify may require a ceiling equal to the full report price even for previews. That ceiling does not authorize a purchase by itself. Professional reports require a paying account and express confirmation. Digital PDF and JSON exports are metered on both plans. Platform and storage usage may apply.
3. Open **Storage → Key-value store**. Download **review.html** and open it locally. Compare the delivered counts in **RUN_SUMMARY** with your source. Check any partial delivery before running again. Use the same column names and select new files with unique names for the next job. Remove private files from your storage when no longer needed.

Prefer preparing an inline request offline? Download [START.html](START.html) for WebP and PDF, or [the supplier worksheet](../supplier-workbench/own-data-preview.html) to check a pair of catalogs locally.

## [Compare two supplier lists](https://apify.com/beyondforge/supplier-catalog-reconciliation)

The earlier accepted list and its replacement from the same supplier. Use dated CSV or TSV files. [Previous list](../supplier-workbench/catalog-2026-11-30.csv) · [Replacement list](../supplier-workbench/catalog-2026-12-15.csv)

Choose Check files first. Confirm the price column, units and direction before choosing Compare.

**Cost** · Paying account for your files. No comparison event for Check files. USD 0.85 for a completed comparison or full paid demo.

## [Create responsive images](https://apify.com/beyondforge/responsive-image-generator)

PNG or JPEG product photos. [Download sample PNG](examples/sample-jar.png)

Choose up to four increasing widths. Download the ZIP, weight comparison and srcset snippets. Images are never enlarged.

**Cost** · One image in Preview. USD 0.09 for a professional report covering up to 24 images.

## [Find text in digital PDFs](https://apify.com/beyondforge/pdf-text-pages)

A PDF with selectable text. Scans require separate OCR. [Download sample digital PDF](examples/dispatch-2.pdf)

Start with page 1. Download pages.txt to keep page references. Check the completed document count before importing.

Keep the 360-second Actor timeout for PDF Text Pages 0.2.3. For an interrupted upload, check the original dataset before resubmitting files. [See the API and recovery example](../field-guides/pdf-text-pages.md).

**Cost** · USD 0.00005 per start at 256 MB plus USD 0.0015 per delivered page, even on Free. Free allows one PDF and up to three pages.

## [Find duplicate rows](https://apify.com/beyondforge/dataset-duplicate-review)

One to four supplier or order CSV files. [Download sample CSV](examples/merge.csv)

Set the key to sku in the example. Review conflicting copies of 004 before importing the clean rows.

**Cost** · 25 rows in Preview. USD 0.99 for a professional report up to 10,000 rows.

## [Check import rules](https://apify.com/beyondforge/dataset-quality-gate-for-csv-and-json)

A CSV export with column headers. [Download sample CSV](examples/stock.csv)

Leave the rules blank to see suggestions. Check sku as text and qty as integer before approving the rules. An unknown quantity needs review.

**Cost** · 12 rows in Preview. USD 0.39 for a professional report up to 10,000 rows.

## [Convert nested JSON to CSV](https://apify.com/beyondforge/json-csv-export)

A JSON array of records or a JSON Lines file. [Download sample JSON](examples/items.json)

Leave paths blank for all columns. Try /sku | /price/value in the sample. Open the CSV with SKU set to text to keep leading zeros.

**Cost** · USD 0.00005 per start at 256 MB plus USD 0.006 per delivered table, even on Free. Free allows one table of up to 15 records.

## [Prepare phone numbers for CRM import](https://apify.com/beyondforge/phone-number-formatter-crm)

A CSV with id and phone, without names or emails. [Download sample CSV](examples/crm.csv)

Use US for the sample. Review shared phone numbers and invalid entries. No call or live verification is performed.

**Cost** · 25 rows in Preview. USD 0.09 for a professional report up to 10,000 rows.

## [Compare Android app reviews](https://apify.com/beyondforge/google-play-review-analysis)

A minimized CSV with key, version, stars, updated and answered. Remove reviewer names and text. [Download sample CSV](examples/ratings-24.csv)

Use com.example.reader for the sample. Compare release 205 with 204 and inspect low ratings without replies.

**Cost** · 30 rows in Preview. USD 0.09 for a professional report up to 20,000 reviews.

CSV uploads use UTF-8 and a comma unless the product indicates otherwise. Batch sizes also depend on the input and file limits shown on each product. Keep your existing JSON or API workflow if it already prepares the inputs.
