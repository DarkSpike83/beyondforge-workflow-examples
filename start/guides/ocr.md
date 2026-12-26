# Check line items before booking an invoice

**Purchase Order and Invoice OCR** · Spot invoice discrepancies in a review page before entering amounts. Check flagged items against the original.

[Open on Apify](https://apify.com/beyondforge/purchase-order-and-invoice-ocr) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Start with one job

**Look for these fields in Input** · Your scans · PNG or JPEG · Allow reading your scan storage

1. Open Input in your Apify account. Check the active build (tested baseline **0.3.9**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Preview one scan with charging off. Use original printed English PNG or JPEG files on Apify. For 2–30 scans choose one eligible paid batch. Observe 3 MB and 9 MP per image, 45 MP and 8 MB encoded overall. Allow 2 GB memory for large jobs. Check every uncertain field against the original.
3. **$0.12/batch** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## New scans

Prefer one eligible batch over paying for each image in Make. Stage the next document only after verifying the last review. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

[See an example](../../invoice-ocr/README.md). For an upload, use a dedicated private store. The read grant can cover the entire selected store. Remove any competing inline input. Confirm your file rights separately from paid consent.

## Controlled Make pilot

**[Download Purchase Order and Invoice OCR only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/ocr.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-ocr.html** locally. Use your paid Apify plan and Make account. Keep your generated stream name. Use a private Dropbox App Folder and a dedicated Make Data Store.
- Use one clear PNG at /STREAM-invoice.png, at most 1,700,000 bytes. Keep the original unchanged during processing.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **40 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.12** in events per new start, **USD 3.72** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 88, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

[Illustrative input](../../make/paid-pilots/samples/invoice.png). Process locally first. Paid mode can charge even for examples.

For the current Make kit use the link above. Older gallery copies may reference previous builds. Never replace a live installation with an empty ledger.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.
