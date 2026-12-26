# Prepare phone numbers for a CRM import

**Phone Number Formatter** · Review CRM phone imports for formatting, shared numbers and conflicts in review.html.

[Open on Apify](https://apify.com/beyondforge/phone-number-formatter-crm) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Start with one job

**Look for these fields in Input** · 1 · Contact CSV · 2 · Allow reading your upload storage · 3 · I have permission to process these files

1. Open Input in your Apify account. Check the active build (tested baseline **0.1.1**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Preview 25 records. Send up to 10,000 authorized rows on Paid. Use the correct default region or international prefixes. No calls or verification of active lines.
3. **$0.09/report** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## New contacts

Use a fresh batch after reviewing shared numbers. The Make pilot assumes US for national numbers. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

[See an example](../../file-prep/README.md). For an upload, use a dedicated private store. The read grant can cover the entire selected store. Remove any competing inline input. Confirm your file rights separately from paid consent.

## Controlled Make pilot

**[Download Phone Number Formatter only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/phone.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-phone.html** locally. Use your paid Apify plan and Make account. Keep your generated stream name. Use a private Dropbox App Folder and a dedicated Make Data Store.
- Place /STREAM-contacts.csv with id,phone. Use 1–1,000 rows. US default. Use explicit country codes for other countries. Use the installer to check the file. CSV and measurement, snapshot, review and file-list objects in this kit must fit 120,000 bytes.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **41 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.09** in events per new start, **USD 2.79** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 88, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

[Illustrative input](../../make/paid-pilots/samples/contacts.csv). Process locally first. Paid mode can charge even for examples.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.
