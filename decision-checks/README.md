# Check a site launch, a document refresh or a delivery

Get a usable list of issues before you change production. Start with **synthetic data**. The checks work offline. No key, account or payment is required to inspect the examples.

| Your decision | Start here | What you get |
|---|---|---|
| Did every old URL land on the right page? | [n8n redirect checker](migration/README.md) | CSV of new issues, fixes, unknown paths and open issues. |
| Should the release wait? | [GitHub Actions check](action/README.md) | A local or CI exit status for a saved crawl. |
| Which pages need fresh embeddings? | [Dify Code node](dify/README.md) | Candidate IDs, unchanged count and missing IDs needing review. |
| Did I receive both files in full? | [Pipedream action source](pipedream/README.md) | Check file digests, job, input and counts before handing anything on. |
| Can a different plan save time or rental costs? | [Three worked examples](operations/README.md) | Inspect the CSV inputs, the decisions and the cost of the simple alternative. |

## Get started

1. Download the [complete package](https://github.com/DarkSpike83/beyondforge-workflow-examples/raw/main/Decision-checks.zip) and [checksum](https://github.com/DarkSpike83/beyondforge-workflow-examples/raw/main/Decision-checks.zip.sha256) from this repository or copy the folder. Extract it locally. Keep a clean copy for rollback.
2. Run `python verify.py` from the extracted folder with Python 3.11+ and Node.js 20+. This checks the fixtures and error paths without contacting a service. You can also use each folder separately.
3. Review the [Postman collection](https://www.postman.com/postme-263583-xs-team/beyondforge-public-workflow-examples/collection/mrrnv7n/beyondforge-check-21-apify-integrations-before-a-run) before choosing an optional hosted integration. Its public GET requests check available builds and input definitions without starting any processing. For a fixed example in Make or n8n, use the [decision library](https://github.com/DarkSpike83/beyondforge-workflow-examples/tree/main/decision-examples) online.

The workflow and code samples run on your own installation. Import into an inactive copy first. Hosting, usage and retention are governed by your chosen platform. Keep private exports out of public repositories and disable logging of confidential payloads. None of these examples buys a report, edits a website or automatically deletes a document.
