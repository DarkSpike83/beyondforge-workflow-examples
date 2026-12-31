# Review record conflicts before importing a CSV into your CRM

### How it works
Compare the last approved import with a fresh local export and a proposed import. Identify competing edits and protect local work. No records are written or deleted.

### Setup
1. Run the synthetic sample manually. No account connection is needed. Open **Download decisions** and **Download totals**. Expect A for update, B kept, C and F in conflict, D unchanged, E missing and G new. An incoming record that was locally removed requires review. The counts omit record identifiers.
2. Save your own private copy. In **Paste CSV snapshots** replace every sample with an authorized snapshot including headers. baseline is the shared record state at the last accepted import. local is the current destination. incoming is the proposed source snapshot. Each file needs unique stable IDs and lowercase SHA-256 digests of the same normalized fields in the same order. Exclude timestamps that change on export.
3. Run again and save both CSV files before leaving. Keep all identifiers private. Check the execution storage settings on your own instance.

### Customization
Check conflicts at the source. Refresh the baseline only after an approved successful import. Treat absence as a coverage question even for a full export.

Tested with n8n 2.49.7.

### Prepare the inputs
Use 1 to 2,000 rows per field. Comma, semicolon or tab. One record per line. Keep IDs as text. Use alphanumeric codes starting with a letter or digit. Dots, hyphens, colons and underscores can follow.

Use a trusted private instance. Limit editor access, disable retained execution data and remove test data before sharing a copy. Use text import to preserve IDs. Matching is case-sensitive. Plain ASCII keys up to 96 characters. Maximum 4 million characters per input. Whole amounts and counts up to 999999. No network nodes, credentials, timers or external calls. Keep the original data for final review.
