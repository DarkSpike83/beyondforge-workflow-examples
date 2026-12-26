# Decide if a release meets performance budgets

**Lighthouse Performance Budget Audit** · Send a release decision to your team in client.pdf from existing Lighthouse measurements.

[Open on Apify](https://apify.com/beyondforge/lighthouse-performance-budget-audit) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Start with one job

**Look for these fields in Input** · Operation · Input and rules

1. Open Input in your Apify account. Check the active build (tested baseline **0.7.3**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Try one page and device with up to three measurements per period. Upload comparable Lighthouse reports for up to 50 page/device pairs and 150 measurements per period on Paid. Match major version and conditions.
3. **$0.19/report** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## New measurements

Export fresh measurements from your own CI after deployment. Include comparable previous measurements. The Make pilot does not measure live sites. Direct Monitor also needs fresh CI data, private history and a queue. The preview may require the $0.19 ceiling with consent off. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

## Controlled Make pilot

**[Download Lighthouse Performance Budget Audit only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/light.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-light.html** locally. Use your paid Apify plan and Make account. Keep your generated stream name. Use a private Dropbox App Folder and a dedicated Make Data Store.
- Place current measurements in /STREAM-lighthouse.json. Up to 50 page/device pairs and 150 measurements, subject to the 120,000-byte input limit. Use the installer to check the file. CSV and measurement, snapshot, review and file-list objects in this kit must fit 120,000 bytes.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **40 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.19** in events per new start, **USD 5.89** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 88, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

[Illustrative input](../../make/paid-pilots/samples/lighthouse.json). Process locally first. Paid mode can charge even for examples.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.
