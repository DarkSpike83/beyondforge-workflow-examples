# Install one controlled pilot

> **Check your edition first.** [Installation and recovery](../INSTALLATION.md). A blank template can be checked and repaired offline before you connect services. For a tailored file keep the matching installer and your original settings. Never replace a connected scenario with a blank file or reset the ledger to retry a job.

> **Existing installation?** [Keep your ledger and finish pending jobs safely](../STABLE.md). New jobs check a tested integration release, which can differ from the latest Store documentation. Keep scheduling off until checks pass.

> **New installation?** Pick one result, download that product’s ZIP and open the extracted Start file. The blueprint, samples and settings checker are included. [All 21 guides](../../start/README.md) · [Download all 14 controlled Make pilots](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/BeyondForge.zip) · [Costs and scheduling](../../start/REPEAT.md) · [Italiano](../../start/ITALIANO.md)

[Prices and formats](README.md) · [Local setup page](configure.html) · [Recovery](RECOVERY.md)

Keep scheduling **off**. A configured scenario can spend money. External paid completion is still unverified. If your plan, tool access or credit limits are unclear, stop at HOLD. You can try the Actor's separate preview first.

## Classic setup and shared safety checks

Use the numbered references below with configure.html. The single-product kits incorporate the source and check both exports in Install, followed by verification of the final settings. Keep the saved HOLD file and both HOLD exports private. Do not mix releases.

1. Download and extract one repository revision. Open configure.html locally, choose the workflow and load its original JSON. The setup page checks SHA-256, asks for your installation details and creates a private HOLD file. It sends nothing. Keep a copy and keep the original. Never upload your configured files to GitHub.
2. Enter the Apify account ID for the user or organization that will own the runs. Merchant, Supplier and Migration also need the ID and URL name of an unscheduled **private Task** owned by that account and pointing to the same Actor. This verifies identity. The workflow launches the Actor separately. Merchant requires one stable store ID and one direct HTTPS XML URL. The page fills in the request and its exact URL check together.
3. In an empty, inactive Make scenario, use **Import blueprint**, select the HOLD file and save. Expect missing connections, stores or structure warnings at this stage. Stop for any other warning. Reopen, export the blueprint and select that export in step 3 of the same offline page. The settings must match below. A gallery copy can reset four of them. Use a fresh direct import if any check fails. Do not copy a running scenario or reuse a preview ledger.

| Scenario setting | Required | Scenario setting | Required |
|---|---|---|---|
| confidential | true | sequential | true |
| maxErrors | 1 | autoCommitTriggerLast | false |
| autoCommit | true | dataloss | false |
| dlq | false | roundtrips | 1 |
| freshVariables | false | Scheduling in Make | Off |

Keep incomplete execution storage, retries, automatic restart and data loss disabled. Use one editor and one worker per ledger. Recheck scheduling manually. It is separate from the nine exported options.

## Bind only what you use

- In Make's secure HTTP credentials, restrict the Apify API key to api.apify.com. Use the Authorization header with the Bearer prefix once. Grant **Read and Run for this Actor only**, access to the default stores of runs it starts, and read on the one private identity Task only if needed. Bind only the authenticated Apify requests. Keep anonymous checks unauthenticated. Keep your default dataset, key-value store and request queue private. Confirm the account and denial of anonymous reads with non-sensitive test data first. Never use general account access.
- All except Merchant need a private Dropbox App Folder you control. Bind the same protected Dropbox OAuth connection to the Dropbox requests, limited to file metadata and content read/write on the indicated Dropbox API hosts. Avoid shared folders and public links. Supplier and Migration keep reservation, binding, report and receipt files here. They need no Make Data Store. Give each independent installation its own App Folder namespace. Use a single pair of lists or audit export per workflow at a time.
- For all other workflows create a fresh Make Data Store. All record modules in an installation must point to it. Create text fields **decision**, **operationKey**, **runRef** and number fields **expected**, **delivered**, **flagged**. Check space for the source set, encoded baseline and accumulating receipt keys. Keep your own private backup. A new copy with an empty ledger could pay twice.
- Merchant needs four JSON structures. Generate them in Make using the files for [402](structures/modulo-402.json), [56](structures/modulo-56.json), [4 and 8](structures/moduli-4-8.json) and [22](structures/modulo-22.json). Bind 4 and 8 to the same structure. Keep IDs and prices in the offer as text and counters numeric. Preserve the mapping and the XML namespace. Use one installation, one fixed source and one ledger per store. The receipt contains a private dataset link and a decision. A hold can cover several problems per product.

## Prepare a safe first job

For file workflows replace STREAM with the exact stream name and place the complete input at the root of the App Folder. Example for stock checks, `/catalog01-stock.csv`. Stage files elsewhere and finish uploading one consistent version before running. Keep the same bytes until completion. Use a supplier's two lists in one JSON, or redirect observations in one JSON. The audit inputs accept the documented custom objects, without demo switches. Use the exact file names in the [catalog](README.md).

Stock and CRM CSVs use UTF-8, LF line breaks, simple unquoted cells and no BOM. Stock IDs are 1–48 letters, digits, dots, underscores or hyphens, beginning with a letter or digit. Quantity is an integer of up to nine digits, optionally negative. CRM IDs have the same pattern up to 39 characters. Phone values contain 3–48 digits and permitted formatting characters. Large jobs may be better on Apify. CSVs and the Lighthouse, Greenhouse, Google Play and Bulk JSON data objects must fit **120,000 bytes** even when a row limit would allow more. Use only the inner data object for these four JSON profiles. Do not include an outer charge flag. Keep generated content, uploads and exports private.

For web checks, use static public pages that you have permission to process. No cookies, query strings, credentials, internal hosts, redirects or login pages. Respect source restrictions. For a new host or page set, finish the previous job and decide whether to start a new isolated installation.

## Check, consent and run once

Save and re-export after binding services. Check in step 3. It compares all modules, routes, filters and settings while allowing binding IDs, editor layout and the scenario name to differ. Check the actual account, domains, fields and folder permissions yourself. Never proceed on a mismatch. Do not share exports.

Select **today** as the last UTC day. Review your customer's run and account budgets. In step 5 choose START, check the permissions, plan and cost boxes, then prepare settings. Paste only the settings string in the first JSON parser, module 1 or 88, without changing its mappings. Save and compare another export in step 3 with those exact settings. Confirm schedule off, set aside sufficient credits, and click Run once. Look for an acknowledged run, the expected result, the event counters and a final receipt. Never rely on a green Make status alone. If needed, use [RECOVER](RECOVERY.md) for the same work.

The workflow checks the public build and tariff before launch. The account plan declaration is yours. The Actor decides what the caller can actually use. If the build, limits, plan or cost differ, keep HOLD and review the current release. Do not remove guards to make an older file run.
