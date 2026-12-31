# Check a site migration or inspect a worked decision

**For a site move**, turn your map and crawl CSVs into a private, ready-to-import n8n workflow. Find temporary hops, missing evidence and wrong destinations before sign-off. The preparation page runs locally.

[Download the offline kit](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/Release-review.zip) · [SHA-256](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/Release-review.zip.sha256) · [Free workflow](https://github.com/DarkSpike83/beyondforge-workflow-examples/blob/main/decision-checks/migration/README.md) · [CI release](https://github.com/DarkSpike83/beyondforge-redirect-review/releases/tag/v1.0.0)

## Keep a release record without sharing the URLs

Import [Release-counts.json](Release-counts.json) into a private n8n workflow. Run the synthetic example manually and download the one-row CSV. Product 17 first leads to 18 and then to 19. Expect **REVIEW**, **changed = 1** and **issues = 1**. Open **Shop.html** to see it and get the three source files. For your exports use **Get release counts for n8n** in Prepare. The generated JSON contains your data. Keep it private. Only the resulting totals CSV omits URLs. Archive it with a release date and keep the detailed checklist separately for repairs.

**Changed**, **repeated**, **repaired**, **introduced**, **stable** and **incomplete** classify each pair exactly once. **Issues** and **missing** describe the current capture separately. Never add them to the six comparison counts. A current PASS can still have an incomplete comparison if an earlier observation is missing. A stable target reached through a temporary hop can still need review. The free checks compare saved captures. They do not crawl, purchase or schedule anything.

## The error count stayed at one. Which customer is affected?

Open **Shop.html** in the extracted kit. Six responses are successful in every scan. A shopper looking for a blue mug sees a red one. After the fix, a desk leads to a chair instead. The last scan clears both. Switch between English and Italian, download the synthetic files and reproduce each decision in **Prepare.html**. The first run uses no previous crawl.

For weekly supplier, invoice, stock, rental, production or picking checks, see [ten local n8n workflows](operations/README.md). Open **operations/Setup.html** to prepare a private copy without editing JSON.

## The wrong page changed. Can you tell which one?

Suppose the approved product is 17. Last time the redirect opened product 18. Now it opens 19. Both pages work. Open **Prepare.html**, load the map and both snapshots, check the preview and choose **Get detailed n8n workflow**. Import into a new private workflow, run once and save the checklist. Compare **previousLastObserved** with **lastObserved**. The **targetChange** column says **different wrong target**. If both ended on 19, it says **same wrong target**. To reproduce it, use the three CSV files in **samples/routes** with scan-19 as current. Replace scan-18 with scan-19 for the repeat case.

A **new wrong target** previously matched. A **fixed target** now matches. **Same correct target** means two matches. **Insufficient evidence** means at least one crawl lacked a confirmed final HTTP 200 page. The last observed address can be an intermediate stop. A loop, extra hop or temporary redirect can still block release. Always check **decision** and **current**. No previous export? Use the same buttons for a baseline.

The standard workflow keeps all ten original columns. The detailed workflow adds two at the end. Both run locally on saved data in your own n8n installation. For a hosted mapping audit, follow the separate product instructions below. The extra columns belong to the offline workflow.

## Start with a rehearsal

1. Extract the kit and open **Prepare.html** in a browser. Choose **Try 100 sample URLs**, then **Get n8n workflow**. Import into a new private workflow and execute once. Download the checklist. The sample contains deliberate problems.
2. On your computer, select the approved map and current crawl. Add the previous crawl to separate recurring problems from new ones. Use UTF-8 CSVs with headers. The map uses source and expected. Crawls use url, status and location. Include a row for each response, including the final page. Match URLs exactly. Use public, authorized addresses without secrets.
3. Check how the columns match before exporting. Missing evidence is a reason to investigate. The workflow embeds your data. Keep inputs, exports and run history private. Store no client data in a public repository.

| What you need | Choose | Limits and cost |
|---|---|---|
| An occasional handover or repeated manual checks | Local n8n | Up to 2,000 pairs, 12,000 observations per capture and 10 redirects. No report fee. |
| A check on each deployment | GitHub Action | Same logic on a prepared comparison.json up to 8 MB. Runner charges may apply. |
| A larger batch or a hosted report with a receipt | [Migration Redirect Audit](https://apify.com/beyondforge/migration-redirect-audit) | 5,000 pairs, 20,000 observations per capture, 20 redirects. Fixed preview with no report fee. Paid own-data reports cost USD 2.75 on completion, including clean reports, plus applicable platform costs. |

For a hosted job, prepare the Actor's inputs separately. Check the paid plan, cost cap, 4 MiB compact input, 6 MiB report and URL limits before authorizing a single launch. This kit never submits a job. For repeated checks, save each run ID before retrying delivery. Check its status and receipt instead of starting it again. None of these options crawls your website.

## Four worked decisions

Review the inputs, the readable result and the paired receipt before evaluating an automated process. These are synthetic examples only. The four hosted products are not yet available to buy.

- [Supplier Price Comparison](samples/quotes/README.md) · Compare the cost of 24 offers for 12 items.
- [Marketplace Price Monitoring](samples/pricing/README.md) · Identify price alerts across two exports.
- [Label Print Run Planner](samples/print/README.md) · Compare plate allocation with equal splits.
- [Tournament Scheduling](samples/schedule/README.md) · Move six games without displacing fixed ones.

Run `python verify.py` in the extracted folder to verify file integrity and paired results offline. A valid digest proves the file matches this sample, not that the assumptions fit your operation.
