# Separate rental return evidence from invoiced time

### How it works
Identify billed calendar days beyond a documented off-hire cutoff. A call to a supplier and physical collection can have different billing consequences. No scheduled action, savings claim or ledger write.

### Setup
1. Run the synthetic sample manually. No account connection is needed. Open **Download decisions** and **Download totals**. Expect three days to check on A, an exact match on B, three days below on C, a missing ticket, reversed dates and a ticket without an order.
2. Save your own private copy. In **Paste CSV snapshots** replace every sample with an authorized snapshot including headers. Use one row per completed rental, normalized end dates in YYYYMMDD exclusive, with evidence of confirmed notice AND pickup. Select notice or pickup only from your agreed cutoff rule. Use one time zone. Exclude minimum periods, shift, weekend and hourly terms.
3. Run again and save both CSV files before leaving. Keep all identifiers private. Check the execution storage settings on your own instance.

### Customization
Ask for the missing evidence. Compare non-working days, credits and rates in the signed terms before disputing any amount. Reconcile this list after every billing close.

Tested with n8n 2.49.7.

### Prepare the inputs
Use 1 to 2,000 rows per field. Comma, semicolon or tab. One record per line. Keep IDs as text. Use alphanumeric codes starting with a letter or digit. Dots, hyphens, colons and underscores can follow.

Use a trusted private instance. Limit editor access, disable retained execution data and remove test data before sharing a copy. Use text import to preserve IDs. Matching is case-sensitive. Plain ASCII keys up to 96 characters. Maximum 4 million characters per input. Use YYYYMMDD dates in 2000 to 2099 and at most nine digits for meter readings. No network nodes, credentials, timers or external calls. Keep the original data for final review.
