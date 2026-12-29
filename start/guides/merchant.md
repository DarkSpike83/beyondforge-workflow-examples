# Catch problems before you publish a shopping feed

**Merchant Feed Preflight** · Catch offer issues before publishing a store feed. Read the decision and follow the private dataset link in the Make receipt.

[Open on Apify](https://apify.com/beyondforge/merchant-feed-preflight) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Start with one job

**Look for these fields in Input** · Merchant RSS XML · Authorized public HTTPS feed (Paid)

1. Open Input in your Apify account. Check the active build (tested baseline **0.3.3**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Choose one input. Paste Google RSS XML or enter offers as JSON. The complete input must fit in 8 MB, including JSON formatting. Free allows up to 25 inline audits per run. Paid allows up to 5,000. For a direct feed URL on Paid, the download limit is 3 MB. A larger feed may still fit as inline XML. Each check is metered. Count affected offers separately from issues.
3. **$0.00005/start at 256 MB + $0.0009/offer. $0.90005 for 1,000.** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## Fresh URL

For a direct fetch, use an authorized public HTTPS link to UTF-8 XML on port 443. Use a host with public IPv4. The response must arrive within 12 seconds without redirects, sign-in or a query string. Save one stable URL per store. Each check can cost money even if nothing changed. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

[Practical guide](../../field-guides/merchant-feed-preflight.md) · Use the current limits above.

## Controlled Make pilot

**[Download Merchant Feed Preflight only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/merchant.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-merchant.html** locally. Use your paid Apify plan and Make account. Create a private, unscheduled identity Task. Use a separate Make Data Store per shop.
- Use one direct public Google Shopping XML feed that you control, 1–1,000 unique IDs, serialized input below 4 MB. No credentials in the URL. Keep a separate ledger for each store.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **62 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 0.91** in events per new start, **USD 28.21** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 1, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

The older ten-offer Make example is a separate preview. Give each store its own installation, permissions and ledger.

[Illustrative input](../../make/paid-pilots/samples/feed.xml). Process locally first. Paid mode can charge even for examples.

## n8n

[Guide](../../n8n/portfolio/guides/merchant.md). Check the integration release, plan, credentials and private tables before enabling. No editorial approval implied.

For the current Make kit use the link above. Older gallery copies may reference previous builds. Never replace a live installation with an empty ledger.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.

## Stop after the result you need

[Merchant](merchant.md) checks offer issues in a product feed. If you need another check, choose it separately. [Quality](quality.md) checks a table against your rules · [Duplicate](duplicate.md) groups possible repeat records for review. A guide link never starts a job. Each run has its own input, permissions, limit and potential charge. Check any existing receipt first.
