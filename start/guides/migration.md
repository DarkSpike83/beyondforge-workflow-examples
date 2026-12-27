# Check redirects before a site goes live

**Migration Redirect Audit** · Check a release against a redirect map and compare observations before and after the fix. Get JSON and a receipt.

[Open on Apify](https://apify.com/beyondforge/migration-redirect-audit) · [All 21 guides](../README.md) · [API, Python & scheduling](../REPEAT.md)

## Did every old URL reach the right page?

Your bulk redirect checker reports a final HTTP 200. A product link could still point to the wrong product. This audit compares **your approved destinations** with **your crawler's observations**. It does not crawl the site.

**Local example with synthetic crawl data.** Of 100 mapped URLs, one ended on the wrong page with a 200, one used a temporary redirect and one ended in a 404. Comparing captures revealed two new problems and one fix.

1. Try the wrong-destination example with paid options off. Compare `expected` with `finalUrl` in the report.
2. For a release, supply the approved map and a current capture including every hop and final response. Add the previous capture to see introduced and resolved findings.
3. After fixes, crawl again and compare against the **same map**. Missing evidence needs a fresh capture. A completed paid audit costs **$2.75**. Check the report before deciding to release.

## Start with one job

**Look for these fields in Input** · Approved URL map (Paid) · Current HTTP evidence (Paid) · Previous HTTP evidence (Paid, optional)

1. Open Input in your Apify account. Check the active build (tested baseline **0.1.1**), pricing, source rights and storage privacy. Try the built-in example or an allowed small input first. Keep paid switches off for a preview. Free plans can still consume credits.
2. Try the included sample with paid demo off. Paid needs a URL map and actual crawl observations. Allow up to 5,000 mappings and 20,000 observations per capture within 4 MiB. Supply your own crawl.
3. **$2.75/audit** in USD at the reference settings. Check the actual run limit, permissions, remaining credit and total plan costs before pressing Start. Storage, retries and external services can cost extra. Never grant general access to fix an error.
4. Open the run's Output and Storage. Compare the source and item counts with the files, dataset and charges. Save the original result privately. Resolve incomplete or ambiguous runs before paying again.

## Fresh crawl

Keep the map. Add the previous crawl, recrawl after fixes and supply the new observations including final responses. [Decide whether to schedule and set a budget](../REPEAT.md). One direct start and a Make start are separate jobs. Use one route per source.

[Practical guide](../../field-guides/migration-redirect-audit.md) · Use the current limits above.

## Controlled Make pilot

**[Download Migration Redirect Audit only](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/migration.zip)** · [SHA-256](../download/SHA256SUMS.txt) · [Classic manual path](../../make/paid-pilots/INSTALL.md)

- [Check installation and recovery](../../make/INSTALLATION.md). Use Start to check your saved export against your own HOLD file. If it differs, keep scheduling off and import the same HOLD file in a new blank scenario.
- Extract the ZIP and open **Start-migration.html** locally. Use your paid Apify plan and Make account. Create a private, unscheduled identity Task. Use a private Dropbox App Folder and its own isolated ledger.
- Save /migration-redirect-audit-input.json with redirectMap and observations from your own crawler. Add previousObservations to measure fixes.
- From **HOLD**, import in a new inactive scenario. Save, reopen and export. Verify all **54 modules** locally before adding credentials. Follow the indicated connections and compare the bound export again.
- Maximum **USD 2.75** in events per new start, **USD 85.25** over 31 daily starts per installation. Make, upstream sources, storage, plans and taxes are additional. Use today's UTC date first. Keep the final consent off until you have checked your plan and permissions.
- Prepare START once. Paste settings in module 1, save, export and verify before Run once. Check the result, receipt and charges before considering a repeat. [Recover without another start](../../make/paid-pilots/RECOVERY.md). Treat independent paid completion as unverified. These files are separate from Make editorial listings.

[Illustrative input](../../make/paid-pilots/samples/migration-redirect-audit-input.json). Process locally first. Paid mode can charge even for examples.

## n8n

[Guide](../../n8n/portfolio/guides/migration.md). Check the integration release, plan, credentials and private tables before enabling. No editorial approval implied.

For the current Make kit use the link above. Older gallery copies may reference previous builds. Never replace a live installation with an empty ledger.

[Upgrade safely](../../make/STABLE.md) · Retain the original ledger. New jobs resolve one admitted version. Retain the full run reference, including its build suffix, for recovery. Never move a pending job to an older template.
