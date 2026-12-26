# Track stock and price changes

**Product Price Tracker** · See differences in stock and price against your target and the previous successful snapshot in buyers.csv.

[Open on Apify](https://apify.com/beyondforge/product-price-tracker-and-stock-monitor) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Start with one job

**Look for these fields in Input** · Operation · Authorized site and pages · Private history store · Private reservation queue

1. Open Input in your Apify account. Check the active build (tested baseline **0.3.5**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Try two direct, authorized HTTPS pages. Paid accepts up to 50 static product pages on one host. Use unique SKUs, a single matching Offer and Product structured data. Check IPv4 availability.
3. **$0.12/report** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## Monitor

Start with Monitor on Apify for a recurring source. Keep its private history and queue separate. First success sets the baseline. Compare later checks against it. Monitor retains 31 recent runs. Make keeps its own baseline. Unchanged checks can cost the full fee. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

[Monitor setup](../../monitor-starter/README.md). A single check does not create shared run history. Do not mix the direct monitor with the Make ledger.

## Controlled Make pilot

**[Download Product Price Tracker only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/price.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-price.html** locally. Use your paid Apify plan and Make account. Keep your generated stream name. Use a private Dropbox App Folder and a dedicated Make Data Store.
- Specify 1–50 unique, authorized static product pages on the same host. Include SKU, currency and target. Use direct HTTPS pages with supported Product markup.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **36 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.12** in events per new start, **USD 3.72** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 88, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.
