# Supplier price comparison before your next order

**BA-10 is back in stock at 11.11% less.** The same supplier now offers 15 units at EUR 20.00 each, down from EUR 22.50. Check pack size before reordering.

[Inspect the six-SKU report](catalog-comparison.json) · [Previous CSV](catalog-2026-11-30.csv) · [New CSV](catalog-2026-12-15.csv)

**Check your columns locally for free.** [Save the offline checker](own-data-preview.html) with **Download raw file**, open it locally and choose your two lists. Review the SKU, stock, price and currency columns. This prepares input on your device. It does not run the full audit.

**Try a separate built-in sample on [Apify](https://apify.com/beyondforge/supplier-catalog-reconciliation)** with the paid demo off. The sample has no report fee. Comparing your own files in the cloud requires a paying account and costs **USD 0.85 per completed comparison**, including an unchanged pair. Platform usage may apply.

## What changed in two price lists?

Download [November 30](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/supplier-workbench/catalog-2026-11-30.csv) and [December 15](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/supplier-workbench/catalog-2026-12-15.csv). These fictional exports come from one supplier. Keep SKU codes as text. Each file contains five items. Four overlap.

The table shows stock units and unit prices. A dash means the SKU is absent. Zero means the SKU is listed but out of stock.

| SKU | Nov 30 | Dec 15 |
|---|---:|---:|
| `BA-10` | 0 · EUR 22.50 | 15 · EUR 20.00 |
| `00019` | 8 · EUR 10.90 | 0 · EUR 11.50 |
| `XL-3` | 9 · EUR 300.00 | 9 · USD 301.00 |
| `FM-8` | 4 · EUR 7.75 | — |
| `FX-9` | — | 6 · EUR 9.50 |
| `ZM-1` | 2 · EUR 13.00 | 4 · EUR 13.00 |

**Six SKUs, eight flags at 0% tolerance.** The downloadable report matches the full 0.2.4 comparison for these values. The two files omit unit and pack size, so confirm those match before accepting a price change.

- **Replenish** `BA-10` after confirming the lower price. Pause orders for `00019` and budget for a **5.50% increase** when it returns.
- **Hold** `XL-3` until the supplier confirms the currency. A percentage across EUR and USD would be misleading.
- **Check the range.** Ask whether `FM-8` was dropped or omitted. Review `FX-9` before listing it. Only stock changed for `ZM-1`.

## Preview without buying a report

Restore example input on [Apify](https://apify.com/beyondforge/supplier-catalog-reconciliation). Leave the paid demo off. Set the maximum charge to USD 0.85 and run once. Download **Storage → Key-value store → review.html** and open it in your browser. The spending limit alone does not buy a report. A built-in preview uses separate sample data and has no report fee. A full paid demo costs USD 0.85. Account and storage costs may apply.

## Check these files or your own

A paying Apify account is required for custom files. To check headers locally first, choose **Download raw file** on the [offline checker](own-data-preview.html) and open the saved HTML.

1. Clear the demo selection. Upload the older file under **Previous** and the replacement under **New**. Use distinct filenames in one dedicated private storage. Select that storage for read access and confirm your rights to the data.
2. Keep the purchase controls off and run **Check files**. This step has no comparison fee. Open **review.html** and check the columns. For the sample, the first row should match `00019` at EUR 10.90 and EUR 11.50. Both examples use Supplier SKU, On hand, Unit price and Currency. Keep your original headings when importing your own files. Check the suggested columns and the decimal separator.
3. Check your price tolerance. To see both sample price movements, set it to 0%. For a full report, choose **Compare** and approve **USD 0.85**. Each completed comparison costs the same, even when nothing changes. Your store stays untouched.
4. Open **REPORT** for the complete findings and **RUN_SUMMARY** to confirm completion. Save the accepted December list as the baseline for the next order.

## Repeat the comparison

If you receive two CSV files, replace the pair for each new comparison. Running a schedule on the same pair can charge you again.

If your system produces a single JSON export with `baseline` and `incoming`, use the [Supplier workflow for Make and Dropbox](https://github.com/DarkSpike83/beyondforge-workflow-examples/tree/main/make/professional-audits). Keep scheduling off until a test report and receipt match. A formatting change can register as a new job. If a receipt is missing, check the existing run before trying again. Allow for Make credits even on checks with no changes.

The [Orchard walkthrough](TUTORIAL.md) uses its own JSON export and synthetic result. It illustrates the automation route with different SKUs.
