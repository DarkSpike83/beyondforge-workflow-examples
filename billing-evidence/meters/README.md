# Check copier meter continuity before a new billing period

### How it works
Find unexplained usage between two period exports before challenging an invoice. This workflow does not determine the amount owed.

### Setup
1. Run the synthetic sample manually. No account connection is needed. Open **Download decisions** and **Download totals**. Expect one aligned interval, a two-copy gap on B, one replacement, a date issue, one missing device, one addition and an estimate.
2. Save your own private copy. In **Paste CSV snapshots** replace every sample with an authorized snapshot including headers. Use a stable ID for each site, printer position and channel. Use the same exclusive close / inclusive open boundary date YYYYMMDD and the serial of the actual device. Opening origin can be actual, estimate or reset. Keep only authorized codes.
3. Run again and save both CSV files before leaving. Keep all identifiers private. Check the execution storage settings on your own instance.

### Customization
Obtain a device handover or a reset record for flagged changes. Save the verified end snapshot as next month’s starting reference.

Tested with n8n 2.49.7.

### Prepare the inputs
Use 1 to 2,000 rows per field. Comma, semicolon or tab. One record per line. Keep IDs as text. Use alphanumeric codes starting with a letter or digit. Dots, hyphens, colons and underscores can follow.

Use a trusted private instance. Limit editor access, disable retained execution data and remove test data before sharing a copy. Use text import to preserve IDs. Matching is case-sensitive. Plain ASCII keys up to 96 characters. Maximum 4 million characters per input. Use YYYYMMDD dates in 2000 to 2099 and at most nine digits for meter readings. No network nodes, credentials, timers or external calls. Keep the original data for final review.
