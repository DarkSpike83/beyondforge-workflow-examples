# Collect changed files from an approved site

**Bulk File Downloader** · Collect authorized files from one host into documents.zip. Review inventory.csv on Apify for exclusions.

[Open on Apify](https://apify.com/beyondforge/bulk-file-downloader-and-change-tracker) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Start with one job

**Look for these fields in Input** · Document sources

1. Open Input in your Apify account. Check the active build (tested baseline **0.1.2**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Preview two files up to 5 MB combined. Paid takes up to 50 direct public HTTPS files from one authorized host, up to 4 MB each and 20 MB overall. No login links.
3. **$0.09/report** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## New manifest

Include an earlier inventory if available. A repeated file list alone does not trigger a new job in Make. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

## Controlled Make pilot

**[Download Bulk File Downloader only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/bulk.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-bulk.html** locally. Use your paid Apify plan and Make account. Keep your generated stream name. Use a private Dropbox App Folder and a dedicated Make Data Store.
- Place /STREAM-files.json with site, files and rightsConfirmed in the App Folder. Use up to 50 direct HTTPS files, 4 MB per file and 20 MB overall. Use the installer to check the file. CSV and measurement, snapshot, review and file-list objects in this kit must fit 120,000 bytes.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **40 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.09** in events per new start, **USD 2.79** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 88, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

[Illustrative input](../../make/paid-pilots/samples/files.json). Process locally first. Paid mode can charge even for examples.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.
