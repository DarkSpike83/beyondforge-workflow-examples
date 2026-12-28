# Compare two supplier price lists

**Supplier Catalog Reconciliation** · Compare price, stock and exceptions in two revisions from one supplier. Get the audit JSON, HTML review and a receipt.

[Open on Apify](https://apify.com/beyondforge/supplier-catalog-reconciliation) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Six in stock. Can you promise a small?

**Size S sold out. Size M came back.** The total stayed at six. [See the two rows](../variants/README.md) or [download the free offline example](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/variants/Stock-by-size.zip). Extract and open **Stock-by-size.html**, then choose **By size**. No sign-in or upload.

Supplier checks each SKU. The example uses a known style key for the total. An explicit zero differs from a missing code. Check that you have a complete replacement list before interpreting omissions. Running the files on Apify requires Paid and costs $0.85 per report plus applicable platform costs.

## What changed before your next order?

A buyer gets two stock lists from one supplier. **00071 has sold out. 71 is back at a higher price.** Keep those codes as text. Opening and saving them as numbers can merge two different products.

[Previous CSV · 20 Dec](../stock/stock-2026-12-20.csv) · [New CSV · 28 Dec](../stock/stock-2026-12-28.csv) · On GitHub choose **Download raw file** on each page. These are synthetic lists. You can compare the six rows in each file with the table below at no charge.

| SKU | Previous → new | Buying decision |
| --- | ---: | --- |
| 00071 | 6 → 0 in stock | Pause the reorder. EUR 10.00 and 10.0 are the same amount. |
| 71 | 0 → 4 in stock | Back in stock. Check the 10% rise from EUR 9.00 to 9.90. |
| B2 | 8 → 10 per box | Check the pack before comparing box prices. |
| C4 | EUR → USD | Ask which currency applies. |
| F9 | Present → missing | Check for a discontinued item. |
| Z8 | Missing → present | Review the new item. |

**Verified on Supplier 0.2.5 with zero price tolerance** · Five shared codes, one missing and one new. R5 is unchanged. Six codes need attention. Count 71 once even though it has two changes.

### Did the cost per piece go up?

**B2 · The box costs 7.14% more. Each piece costs 14.29% less.** This example assumes identical pieces, prices per whole box and unchanged purchase terms.

| Quote | Box price | Pieces | Cost per piece |
| --- | ---: | ---: | ---: |
| Previous | EUR 28.00 | 8 | EUR 3.50 |
| New | EUR 30.00 | 10 | EUR 3.00 |

Supplier flags the pack change. The calculation above is a separate illustration. **[Download the free calculator and both lists](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/stock/Unit-price.zip)** · Extract the ZIP, open unit-price.html and choose **Use example B2**. [Check file hashes](../stock/SHA256SUMS). For the [HTML file alone](../stock/unit-price.html), select **Download raw file** on GitHub and open the saved HTML in a browser. Example B2 is ready to inspect. Choose **Enter my quotes** or open the full audit JSON from a completed run. The file stays in your browser. No extra run or purchase is required.

For each quote, confirm whether the price covers one piece or the pack. Check the code, item size, tax, shipping and quantity tier with your supplier. A larger pack can tie up more cash. Skip mixed bundles, weight conversions, missing quantities and currency changes. Keep the original warning and the original files.

**Choose how to try it.** For a free summary use the built-in sample with the paid demo off. That sample uses different data. Uploading the two CSVs above requires a paid account.

1. Clear Sample data. Under **Previous** choose **Upload new files** and **New temporary storage**. Under **New** choose **Existing storage**. Use the same store for both uploads and **Allow reading both lists**. To find a temporary store, copy just the ID between `/key-value-stores/` and `/records/` in the first file address. This grants access to the whole store. Keep it private and dedicated to this pair.
2. Confirm your file rights. Choose **Check files** with purchase off. In Run options check the maximum cost per run before each start. Restoring example input can reset it to Unlimited. Set USD 0.85 for this example. Check files has no comparison event. Platform costs can still apply. Verify the dates, codes, currency, unit and pack size in review.html.
3. If the mapping is right, choose **Compare** and approve **USD 0.85** for one report. Open review.html for the buying decisions, REPORT for the full details and RUN_SUMMARY to confirm completion. If a download fails, reopen the same run before starting anything else.
4. For the next order, keep the accepted new list as your baseline. Skip an unchanged delivery. A fresh comparison can cost the full fee again.

**When is another check worth paying for?** For these clean files Supplier alone is enough. For an invalid stock value, fix the export first. [Quality](quality.md) can check a batch against rules ($0.39 per professional report, including HOLD). If two rows in one revision disagree on price under the same terms, [Duplicate Review](duplicate.md) can isolate them ($0.99 per professional report). Resolve exceptions before comparing. One report of each kind including Supplier would cost $2.23 in events before platform costs. Each is a separate choice.

For quantity tiers or multiple prices per SKU, [try the offline price list kit](../price-lists/README.md) first. It covers prices only. Keep the original stock columns and compare one consistent set of terms at a time.

## Start with one job

**Look for these fields in Input** · 1 · Previous price list · 2 · New price list · 3 · Allow reading both lists

1. Open Input in your Apify account. Check the active build (tested baseline **0.2.5**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Start with the included sample and paid demo off. For your own data use Paid and upload previous and new CSV or TSV directly. Up to 5,000 rows per side within 4 MiB combined. Check column choices, currency, pack and unit before accepting.
3. **$0.85/report** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## New lists

After review use the accepted new list as the next baseline. Keep the two lists together. One unchanged report can still incur the full fee. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

[See an example](../../file-prep/README.md). For an upload, use a dedicated private store. The read grant can cover the entire selected store. Remove any competing inline input. Confirm your file rights separately from paid consent.

[Practical guide](../../field-guides/supplier-catalog-reconciliation.md) · Use the current limits above.

## Controlled Make pilot

**[Download Supplier Catalog Reconciliation only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/supplier.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-supplier.html** locally. Use your paid Apify plan and Make account. Create a private, unscheduled identity Task. Use a private Dropbox App Folder and its own isolated ledger.
- Save /supplier-catalog-reconciliation-input.json in the private App Folder. Provide baseline and incoming rows, with consistent SKU, currency, pack and unit.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **61 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.85** in events per new start, **USD 26.35** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 1, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

[Illustrative input](../../make/paid-pilots/samples/supplier-catalog-reconciliation-input.json). Process locally first. Paid mode can charge even for examples.

## n8n

[Guide](../../n8n/portfolio/guides/supplier.md). Check the integration release, plan, credentials and private tables before enabling. No editorial approval implied.

**Check both lists before export.** Match the unit (for example, *Unità di misura*) and pack size on both sides. If several headings match, choose by column. Omit discards that detail. If one side lacks it, check the source first. A change from kg to g is preserved without conversion. A new selection requires a fresh confirmation.

For the current Make kit use the link above. Older gallery copies may reference previous builds. Never replace a live installation with an empty ledger.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.
