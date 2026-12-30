# Check SEO migration redirects against approved URLs and export fixes to CSV

A redirect can return HTTP 200 on the wrong product page. This n8n workflow compares a release plan with two saved crawl exports. It finds new failures, existing problems and fixes. Start with the [five-row result](expected.csv). Two rows in that example need fresh fixes and one previous issue is resolved.

## First check

1. In a **new inactive** n8n workflow, import [migration-review.json](migration-review.json). The built-in nodes require no credentials. Check the notes. Click **Execute workflow**.
2. In **Download the checklist**, open the binary output and save the CSV before leaving. The sample includes a wrong final destination, a temporary redirect and a missing page. Filter the CSV on priority 1. Priority 2 means collect more evidence. A row marked 3 passed this check.
3. In **Paste authorized exports**, edit the JSON. Use [the larger example](sample-100.json) as a field guide. Keep `plan` as a list of distinct source and expected URL pairs. Supply `current` and optionally `previous` as lists of url, status and location. Use an empty array for the first baseline. Include intermediate destinations and final HTTP status rows.
4. Save the CSV and the input under the same release reference. To check a fix, use the last approved current capture as previous. If interrupted, rerun with the same exports and replace the unfinished CSV. No remote writes occur.

Use normalized absolute HTTP(S) addresses, no credentials or fragments, consistent slash and query conventions, and no private query values. Maximum 2,000 source pairs, 12,000 observations per capture, 10 hops. The workflow compares exact strings. A single permanent hop to the intended HTTP 200 page passes. A matching direct 200 also passes. Temporary routes, chains, loops and HTTP errors need attention. Missing or duplicate observations cannot prove a pass. Review the source of any untrusted file.

This workflow reads the exports you supply. It sends no requests, changes no redirect and requires no paid node. Hosting can have its own costs. Tested with n8n 2.49.7. Preserve a private original before changing the workflow.
