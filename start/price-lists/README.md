# Catch two prices for the same SKU before import

A list can have a valid price on every row and still give your shop **two prices for one item**. Use this CSV validator and conflict review to decide which rows to hold. You keep the original file and decide what to import.

**[Download the offline price list kit](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/price-lists/Price-list-check.zip)** · [Check file hashes](SHA256SUMS) · [Other workflows](https://github.com/DarkSpike83/beyondforge-workflow-examples/tree/main/start)

Extract the ZIP and open **Price-list-check.html** in a current desktop browser. Try the sample first. No installation, account token, spreadsheet conversion or JSON editing is needed. The helper prepares an input locally. Processing starts only when you submit that input in your own Apify account.

## Pick the problem you have

| Your question | Choose | Preview rows | Professional report |
|---|---|---:|---:|
| Are values missing or invalid? | [Dataset Quality Gate](https://apify.com/beyondforge/dataset-quality-gate-for-csv-and-json) | 12 | $0.39 |
| Do records with the same key disagree? | [Dataset Duplicate Review](https://apify.com/beyondforge/dataset-duplicate-review) | 25 | $0.99 |
| Could both happen in this file? | Values first, then optional conflicts | 12 | $0.39, then $0.99 only if you proceed |

Prices in USD for the two tested 0.2.1 editions. **Preview carries no report fee.** A run ceiling of $0.39 or $0.99 can still be required. For professional work check paid plan eligibility, the live price and remaining credit. Two completed reports cost **$1.38** in report events. Platform usage, your plan, storage and taxes may add cost. A completed report that holds rows still costs its fee. Each step has its own approval. Choose a single check if the other adds no value.

## Try six rows in Preview

1. Choose **Values first, then optional conflicts**. Keep **Preview** selected. Click **Try 6 rows**. In the table, check that `00047` and `47` are different stock codes. Verify the proposed key and read the permission checkbox. Prepare the Quality input.
2. Copy the input, open Quality, choose **Input → JSON** and replace the example. Confirm preview mode, `acceptCharge: false`, the run limit and private storage. Start once. Save the run ID. Open **Storage → Key-value store** in that same run.
3. Check `RUN_SUMMARY`. The six-row sample passes the format rules. **Stop on any exception or HOLD.** Use `exceptions.csv` and `quarantine.ndjson` to fix the source. Never pass a partial list off as a complete one.
4. To check for conflicts, download `RUN_SUMMARY`, `MANIFEST` and `accepted.ndjson` from that run, unchanged. Pick those files in the helper. Confirm the job in your own account, then click **Check files before Duplicate**. The helper matches the run IDs, edition, event count, canonical manifest digest, accepted file digest and every row in order. This consistency check requires authentic receipts from your private account.
5. Approve this step separately, prepare the Duplicate input and repeat step 2 on Duplicate. Inspect the result files below. The helper never starts the second job.

| What came back in the six-row test | Decision |
|---|---|
| 3 clean rows in `clean.ndjson` | Both numbered SKUs and one copy of C remain. |
| 2 held rows in `review.ndjson` | B has 4.50 and 4.90. Ask which price applies. |
| 1 repeat in `identical.ndjson` | The second C is an exact repeat. Keep its audit record. |

## Use your own list

Choose **one revision**. Use a UTF-8 comma-separated CSV, one record per line, up to 256 characters per field. The helper accepts up to 1,000,000 bytes and 10,000 rows in professional mode. Keep codes as text. Use decimal points, no thousands separators and no padding around values. Confirm intentional zero prices. Avoid personal details. Keep source files, clipboard contents and downloaded results private.

- **Simple prices** use `sku,price`. Compare by SKU only when each item has one price in this list.
- **Quantity discounts** use `list,sku,qty,unit,currency,price`. Try **Try quantity tiers**. The first five fields together identify the offer. Ten pieces can have a lower unit price than one. A different list, box or currency can also change the price. Confirm that these fields capture all applicable terms. If price also depends on date, customer or region, separate the contexts first.
- **Missing starting quantity** is a different issue. The helper checks quantity 1 per list, SKU, unit and currency. Clear this rule only when your contract allows a higher minimum. Start a new revision with the default checks.
- **Equivalent amounts** such as `10.0` and `10.00` can still be flagged. Check currency and precision before reconciling them. Never assume a conflict proves an incorrect price.

The two supplied CSV examples use synthetic data. A separate 13-row professional test held four rows for review, including a formatting difference. A corrected ten-row edition with a new price of 10.49 passed both checks. This is a separate revision, so the former 10.99 should never be mixed into it.

## Repeat safely

On the next delivery, check whether the source or the agreed rules changed. Keep a private record per revision, rules, key, edition and step, including the run ID, outcome and cost. **If a response is missing, inspect the existing run, files and charges first.** Recover completed files from that run. If the result is uncertain, stop. A fresh start can be charged again. The helper stores no history. Reopen the same list and use the original Quality files to resume at step 4.

For an automated handoff, use the [API and scheduling guide](https://github.com/DarkSpike83/beyondforge-workflow-examples/blob/main/start/REPEAT.md). Reserve each step once before starting. Confirm the private source, receipt, full pass and matched rows before enabling step two. Set separate spending limits and explicit consent. Keep schedules off until you test recovery. The existing stock kits have different columns and separate jobs. This download contains no connected scenario.

Already have two approved supplier revisions? Use the [Supplier comparison guide](https://github.com/DarkSpike83/beyondforge-workflow-examples/blob/main/start/guides/supplier.md) to compare prices and stock over time. Check its input requirements first. Never substitute a tiered price list for a stock file.
