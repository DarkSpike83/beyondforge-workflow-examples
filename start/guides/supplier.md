# Compare two supplier price lists

**Supplier Catalog Reconciliation** · Compare price, stock and exceptions in two revisions from one supplier. Get the audit JSON, HTML review and a receipt.

[Open on Apify](https://apify.com/beyondforge/supplier-catalog-reconciliation) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

Comparing two revisions? Resolve conflicting prices within each list first. Keep stock fields in the original file. [Try the price list kit](../price-lists/README.md). Each check is optional.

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
