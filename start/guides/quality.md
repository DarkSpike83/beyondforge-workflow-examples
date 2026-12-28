# Stop bad rows before a data import

**Dataset Quality Gate** · Decide whether a stock file can proceed. Review invalid rows in quarantine before importing.

[Open on Apify](https://apify.com/beyondforge/dataset-quality-gate-for-csv-and-json) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

A valid price can still conflict with another row. Check the same SKU twice, with a different price. [Try the price list kit](../price-lists/README.md). Each check is optional.

## Which route fits your stock file?

**Missing SKUs or quantities like “bad”?** Use the [direct CSV validator on Apify](https://apify.com/beyondforge/dataset-quality-gate-for-csv-and-json) with explicit rules. A readable rectangular CSV can then produce a list of problem rows. A broken header or inconsistent column count can stop the file.

**Using the Make stock kit?** It checks the entire file first. A blank SKU or a quantity such as `bad` stops the file before the Actor runs. A negative integer passes this format check so the Actor can flag it. If a job may have started, [check its receipt](../../make/paid-pilots/RECOVERY.md) before choosing another route.

### Try four rows without a report charge

In Apify, open **Input → JSON** and replace the example with the block below. Keep the mode on **preview** and **acceptCharge** on **false**. The $0.39 run limit is a ceiling. Preview has no report event. Check any platform charges first.

```json
{
  "mode": "preview",
  "acceptCharge": false,
  "data": {
    "csv": "sku,qty\n001,-2\n,8\n003,bad\n004,11\n",
    "rules": {
      "sku": {"type": "text", "required": true},
      "qty": {"type": "integer", "min": 0, "required": true}
    }
  }
}
```

Open **Storage → Key-value store**. Expect **HOLD** in `report.json`. Keep the batch on hold. In `exceptions.csv`, records 1, 2 and 3 have a negative quantity, a missing SKU and an invalid quantity. Their original rows are in `quarantine.ndjson`. Only `004` passes the rules in `accepted.ndjson`.

Correct the supplier file and run the same checks on the next export. With a paid plan and explicit consent, a completed professional report costs **$0.39 even on HOLD**.

## Start with one job

**Look for these fields in Input** · 1 · CSV file · 2 · Allow reading your upload storage · 3 · I have permission to process these files

1. Open Input in your Apify account. Check the active build (tested baseline **0.2.1**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Try up to 12 rows with professional mode off. Paid accepts flat CSV or JSON with explicit rules. Up to 10,000 rows, 100 columns, 50 rules and 8 MB. Inspect the quarantine before release.
3. **$0.39/report** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## Fresh export

Fix exceptions upstream. Use a corrected export on the next eligible day. Recheck the rules if columns change. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

[See an example](../../file-prep/README.md). For an upload, use a dedicated private store. The read grant can cover the entire selected store. Remove any competing inline input. Confirm your file rights separately from paid consent.

## Controlled Make pilot

**[Download Dataset Quality Gate only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/quality.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-quality.html** locally. Use your paid Apify plan and Make account. Keep your generated stream name. Use a private Dropbox App Folder and a dedicated Make Data Store.
- Use /STREAM-stock.csv with sku,qty. One to 1,000 rows. Negative integers are allowed in the input so they can be flagged. Read review.html and any quarantine.ndjson. Use the installer to check the file. CSV and measurement, snapshot, review and file-list objects in this kit must fit 120,000 bytes.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **48 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.39** in events per new start, **USD 12.09** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 88, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

The kit uses only sku,qty. Choose the direct Actor for other supported columns and rules.

[Illustrative input](../../make/paid-pilots/samples/quarantine-stock.csv). Process locally first. Paid mode can charge even for examples.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.

## Stop after the result you need

[Quality](quality.md) checks a table against your rules. If you need another check, choose it separately. [Merchant](merchant.md) checks offer issues in a product feed · [Duplicate](duplicate.md) groups possible repeat records for review. A guide link never starts a job. Each run has its own input, permissions, limit and potential charge. Check any existing receipt first.
