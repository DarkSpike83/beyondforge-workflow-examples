# Redirect mapping • Decide what to repair first

**A page with 900 clicks now leads to the wrong product.** A second page has a temporary redirect and 70 clicks. The third returns 404, with no matching traffic row. Fix the destination first and check the missing evidence separately. All sample figures are synthetic.

[Download the free folder online](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/Review-priorities.zip) · [Checksum online](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/Review-priorities.zip.sha256) · [See the ranked rows](ranked.csv)

1. Extract and open **Priorities.html** locally in English or Italian. The five-row example runs immediately. Download the CSV to see the order. The tool does not contact the pages.
2. Use the checklist from the [free n8n comparison](https://github.com/DarkSpike83/beyondforge-workflow-examples/blob/main/decision-checks/migration/README.md) or match [checks.csv](checks.csv). Use priority 1 for fixes, 2 for missing evidence and 3 for retained checks. Include source, current and change. Use plain English observation labels. The grouping comes from your checklist.
3. Export page clicks for a single period before the move. Keep the date range, site, filters and original copy privately. Choose the [page table](https://support.google.com/webmasters/answer/7576553?hl=en) or [a two-column file](clicks.csv). Use whole numbers without grouping symbols. Supported pairs include Top pages and Clicks, Pagine principali and Clic, or source and clicks.
4. Choose both files. Press **Rank fixes**. Check any unmatched rows, especially if canonical addresses differ or the export was truncated. A blank click count marked unknown needs attention. Zero requires an explicit observation. A missing row does not establish zero traffic. No revenue or traffic loss is estimated.
5. Give the CSV to the team responsible for corrections. After repairs, collect a new crawl, keep the same reference period and compare again.

Use UTF-8 CSVs with one physical line per row, maximum 10,000 data rows, 5 MB each. Comma, semicolon or tab. Supply distinct, identical HTTP(S) source addresses in both files. Slashes and query strings count. Never include personal data, access parameters or credentials. Import results as text. Node 20 or newer can check the example with `node test.cjs`.

### When to automate

For repeated hosted audits, [Migration Redirect Audit](https://apify.com/beyondforge/migration-redirect-audit) compares the map with crawl observations you supply. [See the three-page demonstration first](https://github.com/DarkSpike83/beyondforge-workflow-examples/blob/main/start/guides/migration.md). Leave paid demo options off. A completed professional audit costs $2.75 on Paid, plus applicable platform costs. Reuse an existing run after an interruption. This free priority worksheet reads its own CSV format separately. It does not import the hosted report directly.

### Two other worked decisions

- **[Protect local CRM edits](conflicts/README.md)** with a separate inactive n8n workflow. Compare three snapshots before the next import. Two potential conflicts in seven records. No remote writes.
- **[Check an invoice for a copier fleet](print/README.md)** with two worked responses in [Postman](Review.postman_collection.json). A private prototype produced the sample figures. These files are free examples. No public processing endpoint or purchase is available.
