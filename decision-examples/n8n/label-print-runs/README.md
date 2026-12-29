# Review the cost of a four-lane label print run

A four-lane press needs to print 3,000 Lemon labels and 1,000 Lime labels. The proposed setup assigns three lanes to Lemon and one to Lime. One thousand repeats meet both orders. The combined run costs USD 130 against USD 210 for separate setups.

**Decision to review**

Read the batch total once. Plate and design rows explain production quantities. Check finishing constraints before approving a run.

## Try this in n8n

1. Download [workflow.json](workflow.json) and import it as a new workflow. Keep it inactive. The example runs manually with the built-in JavaScript runner.
2. Select **Execute workflow**. The first step loads a fixed synthetic result. The next steps check its shape and create two files.
3. Open **Download the example**. Under **Binary**, save both files. Use a comma delimiter and import identifiers as text.

The [review sheet](review.csv) contains **4 data rows**, including 0 issue rows. The [full sample](report.json) keeps the detailed result and summary. The row counts may differ because the CSV can include totals, individual decisions and issues.

## Compare your downloads

With the complete examples folder and Python 3.11 or newer, run the following command from the folder containing [verify.py](../verify.py). Replace the final folder name with the location of both original downloads.

    python -B verify.py --example label-print-runs --downloads my-downloads

This fixed example only formats the supplied result. It cannot accept your own data or run the underlying calculation. No external accounts, access keys, network requests or paid jobs are involved. Your n8n host may count executions. To undo the import, remove only your example copy.

Verified with self-hosted n8n Community Edition 2.49.7 and Node.js v24.24.0. The two manual runs produced identical files.
