# Try a catalog, document or file workflow

> **[Try the invoice OCR demo before your first run](../invoice-ocr/)**
>
> See how a buyer can spot a quantity mismatch without retyping the invoice. Compare three synthetic scans with the extracted rows and download the CSV files for review.

Choose a problem below. The link opens a synthetic input you can inspect before using it. The heading opens the matching Apify Store page. You do not need a private integration to try these examples.

1. Copy the full JSON from the example. In the linked Actor, choose **Input → JSON** and replace the entire input.
2. Keep **preview** selected. Leave any paid consent off. Check the maximum charge shown for your example before you start. Stop if your available credit, displayed event prices or mode differ. The duplicate review can require a USD 0.99 ceiling even for a preview.
3. Start once and inspect the output files in your own private storage. Match the result to the example before replacing any sample data. The ceiling is a safeguard. Preview produces no professional report event. Platform usage can still apply.

Only use data you may process. These examples use synthetic data or built-in fixtures. No entries are verified as active phone lines. OCR needs manual review. Review analysis uses supplied metadata. These are downloadable inputs, separate from Apify Example Tasks.

**[Upload a file directly on Apify](../file-prep/README.md)** · Try a sample, check the price and see what to download for eight common jobs. No JSON editing required.

For your own data, [prepare two supplier lists](../supplier-workbench/own-data-preview.html) or [choose images and PDFs](../file-prep/START.html). Download the raw HTML and open it locally. Review pricing before using your Apify account.

## [Dataset Duplicate Review | CSV & JSON Conflict Report](https://apify.com/beyondforge/dataset-duplicate-review)

Locally checked with 0.2.1. Use the preview only. The run ceiling for this example is USD 0.99.

- [Review duplicate SKUs before a catalog import](duplicate/duplicate-sku-review.json) — Two prices under one SKU. Both offers must be reviewed. Expected sample result — 1 ready, 2 held, 0 identical repeats.
- [Remove identical CSV records before upload](duplicate/csv-duplicate-rows.json) — Drop exact copies on an order and line key; retain distinct items. Expected sample result — 2 ready, 0 held, 1 identical repeats.
- [Review duplicate customer IDs in CRM exports](duplicate/duplicate-customer-records.json) — Route conflicting customer IDs and missing keys to review. Expected sample result — 0 ready, 3 held, 0 identical repeats.
- [Check duplicate invoice numbers within each vendor](duplicate/duplicate-invoice-numbers.json) — Separate suppliers that reuse a number and review disagreements within one vendor. Expected sample result — 1 ready, 2 held, 0 identical repeats.
- [Validate composite keys in a warehouse load](duplicate/composite-primary-key-check.json) — Verify a warehouse and bin pair with differing lot lists. Expected sample result — 1 ready, 2 held, 0 identical repeats.
- [Combine two regional CSV files and report conflicting rows](duplicate/merge-csv-files-remove-duplicates.json) — Combine named regional sources with row provenance. Expected sample result — 2 ready, 2 held, 1 identical repeats.

## [Purchase Order and Invoice OCR with Line Checks](https://apify.com/beyondforge/purchase-order-and-invoice-ocr)

All five inputs use redesigned sample documents. We checked all five locally with the **0.3.8** OCR engine. Each returns **REVIEW**. Open `review.html` for the item table or `checks.csv` for the flags. Use **Preview** with paid consent off and set the run ceiling to **USD 0.12**.

- [Find an invoice total that does not balance](ocr/find-an-invoice-total-that-does-not-balance.json) — Extract invoice data and flag a total that disagrees with the printed amounts and tax. Expected sample result — REVIEW.
- [Check quantity against a printed line amount](ocr/check-quantity-against-a-printed-line-amount.json) — Compare quantity times unit price with the printed extension and inspect the source line. Expected sample result — REVIEW.
- [Spot an invalid date on a scanned order](ocr/spot-an-invalid-date-on-a-scanned-order.json) — Read an English scan and route a date outside the calendar to the review list. Expected sample result — REVIEW.
- [Review repeated SKU lines in an OCR to CSV export](ocr/review-repeated-sku-lines-in-an-ocr-to-csv-export.json) — Locate a repeated product code in an order and inspect both rows before import. Expected sample result — REVIEW.
- [Review an incomplete line on a scanned document](ocr/review-an-incomplete-line-on-a-scanned-document.json) — Keep the recognized text and mark the item that needs a missing unit price checked. Expected sample result — REVIEW.

## [Google Play Review Analysis by App Version](https://apify.com/beyondforge/google-play-review-analysis)

Locally checked with 0.2.1. Use the preview only. The run ceiling for this example is USD 0.09.

- [Prioritize unanswered Google Play reviews](reviews/prioritize-unanswered-google-play-reviews.json) — Prepare a support queue for low ratings. Keep the latest reply status when two exports overlap. Expected sample result — INBOX.
- [Check the sample behind a mobile app rating drop](reviews/check-the-sample-behind-a-mobile-app-rating-drop.json) — Show when there are too few reviews for a version comparison, even if the apparent difference looks large. Expected sample result — SMALL_SAMPLE.
- [Track changes in app review scores after an update](reviews/track-changes-in-app-review-scores-after-an-update.json) — Separate a revised rating from a new review. See which feedback improved and which low ratings still need attention. Expected sample result — INBOX.
- [Find gaps in a customer feedback export](reviews/find-gaps-in-a-customer-feedback-export.json) — Compare an Android review export with the saved batch. Preserve missing reviews for investigation instead of assuming they were deleted. Expected sample result — CHECK_COVERAGE.
- [Measure which low app ratings received a reply](reviews/measure-which-low-app-ratings-received-a-reply.json) — Compare Google Play Console review metadata with the last import. Check whether replies have cleared the support queue. Expected sample result — CLEAR.

## [Bulk File Downloader with SHA-256 and Change Tracking](https://apify.com/beyondforge/bulk-file-downloader-and-change-tracker)

Tested input for 0.1.1. Use the preview only. The run ceiling for this example is USD 0.09.

- [Download only revised PDFs and notices](download/download-only-revised-pdfs-and-notices.json) — Compare the current document set with the previous inventory. The ZIP includes the revised PDF and skips an unchanged notice. Expected sample result — UPDATED.
- [Verify file checksums before a batch download](download/verify-file-checksums-before-a-batch-download.json) — Pin expected SHA-256 values for two reference files. Reject the entire delivery if the source differs from the pins. Expected sample result — INITIAL.
- [Find identical files across multiple URLs](download/find-identical-files-across-multiple-urls.json) — Flag two URLs serving identical bytes. Keep both source IDs so the receiving team knows which references overlap. Expected sample result — INITIAL.
- [Refresh an image bundle with the current index](download/refresh-an-image-bundle-with-the-current-index.json) — Build a full package containing a PNG and JSON index even when only the image changed. Compare their hashes. Expected sample result — UPDATED.
- [Check a batch for unchanged files](download/check-a-batch-for-unchanged-files.json) — Keep an inventory as proof of the check. Supply the previous baseline so identical documents stay out of the ZIP. Expected sample result — UNCHANGED.

## [Responsive Image Generator with WebP and srcset](https://apify.com/beyondforge/responsive-image-generator)

Locally checked with 0.2.1. Use the preview only. The run ceiling for this example is USD 0.09.

- [Build responsive images with width-based srcset](webp/build-responsive-images-with-width-based-srcset.json) — Create a three-width WebP set, then read the width descriptors, actual byte counts and HTML snippet. Expected sample result — READY.
- [Convert a transparent PNG to WebP](webp/convert-a-transparent-png-to-webp.json) — Keep the alpha channel in each resized image and check the decoded dimensions before packaging. Expected sample result — READY.
- [Resize square product images for the web](webp/resize-square-product-images-for-the-web.json) — Generate grid and detail sizes from a single square source. Confirm the largest output fits the original. Expected sample result — READY.
- [Optimize a small image without enlarging it](webp/optimize-a-small-image-without-enlarging-it.json) — Check how duplicate target widths collapse to the natural source width instead of stretching pixels. Expected sample result — READY.
- [Check a WebP compression target](webp/check-a-webp-compression-target.json) — Set a tight file budget. Get a list of variants that remain too large after quality adjustments. Expected sample result — OVER_TARGET.
- [Convert a wide JPG to responsive WebP](webp/convert-a-wide-jpg-to-responsive-webp.json) — Resize a banner to four widths while keeping its proportions. Download the files and a ready-to-edit srcset. Expected sample result — READY.

## [Phone Number Formatter & CRM Import Check](https://apify.com/beyondforge/phone-number-formatter-crm)

Locally checked with 0.1.1. Use the preview only. The run ceiling for this example is USD 0.09.

- [Convert US phone numbers to E.164 format](phone/convert-us-phone-numbers-to-e-164-format.json) — Convert US numbers from CSV to E.164 while keeping the original CRM record IDs. Expected sample result — READY.
- [Check UK phone number format before import](phone/check-uk-phone-number-format-before-import.json) — Review London numbers with and without a trunk prefix. Keep a suspect international prefix out of the import. Expected sample result — REVIEW.
- [Separate phone extensions on a shared line](phone/separate-phone-extensions-on-a-shared-line.json) — Keep different extensions on a company switchboard separate and send the group for review. Expected sample result — REVIEW.
- [Flag possible duplicate contacts against CRM records](phone/flag-possible-duplicate-contacts-against-crm-records.json) — Compare new rows with existing phone numbers and hold matches without merging contacts. Expected sample result — REVIEW.
- [Use a bulk phone number validator for format checks](phone/use-a-bulk-phone-number-validator-for-format-checks.json) — Separate missing values and impossible lengths from numbers matching national numbering patterns. No live queries. Expected sample result — REVIEW.
- [CRM data cleansing for mixed country codes](phone/crm-data-cleansing-for-mixed-country-codes.json) — Catch a country mismatch and a missing region before import. Keep valid international rows in a separate file. Expected sample result — REVIEW.
