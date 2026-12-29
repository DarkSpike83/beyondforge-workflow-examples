# Seven offline n8n examples for reviewing business decisions

Start with the decision that matches your work. Open its CSV for a quick review or import the workflow to see how a fixed synthetic result becomes a spreadsheet and a detailed JSON file.

| Example | CSV rows | Issue rows | Sample files |
|---|---:|---:|---|
| [Compare two supplier quotes after pack sizes and fees](supplier-quotes/) | 3 | 0 | [CSV](supplier-quotes/review.csv) · [JSON](supplier-quotes/report.json) |
| [Review a shipping increase and a featured offer change](delivered-prices/) | 2 | 0 | [CSV](delivered-prices/review.csv) · [JSON](delivered-prices/report.json) |
| [Review the cost of a four-lane label print run](label-print-runs/) | 4 | 0 | [CSV](label-print-runs/review.csv) · [JSON](label-print-runs/report.json) |
| [Check a replacement game slot after a field closure](game-rescheduling/) | 2 | 0 | [CSV](game-rescheduling/review.csv) · [JSON](game-rescheduling/report.json) |
| [Review two linked warehouse moves and their time savings](warehouse-moves/) | 4 | 1 | [CSV](warehouse-moves/review.csv) · [JSON](warehouse-moves/report.json) |
| [Review rental inventory shortages and outside quotes](equipment-shortage/) | 5 | 1 | [CSV](equipment-shortage/review.csv) · [JSON](equipment-shortage/report.json) |
| [Review the effect of setup order on a production shift](production-changeovers/) | 4 | 0 | [CSV](production-changeovers/review.csv) · [JSON](production-changeovers/report.json) |

## First run

1. Open a folder, download its workflow.json and import it into a new n8n workflow. Keep it inactive. No credentials, account connections, schedule or extra nodes are needed.
2. Choose **Execute workflow**. Open **Download the example** and select **Binary**. Save review.csv and report.json.
3. Read the folder guide and compare your results with the two files in that folder. Each guide identifies one decision that needs human review. Archive only the downloads you want to keep. Remove the imported copy to undo the setup.

These examples use the manual trigger and three built-in JavaScript Code nodes. They read fixed results, check the structure and format the output. They cannot process your own records, launch a paid job, contact an external service or change any business system. The numbers are illustrative. Your hosting plan may count workflow executions.

## Optional local check

Use Python 3.11 or newer from the folder containing verify.py. No packages are required.

    python -B verify.py

To compare one pair of fresh downloads, keep the filenames unchanged and supply the folder with those files.

    python -B verify.py --example supplier-quotes --downloads my-downloads

The checker reads local files only. It checks the workflow structure, embedded results, CSV row counts and file digests. It treats CRLF and LF as equivalent. Use a trusted original copy of the checker and expected.json. This compares local files and does not establish who published them.

## Tested environment

Each original workflow was imported into a clean self-hosted n8n Community Edition 2.49.7 instance using Node.js v24.24.0. Two manual executions per workflow produced identical file bytes. All copies remained inactive. Hosted environments and other versions were outside this test.
