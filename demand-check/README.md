# Check your meter export before reviewing electricity demand charges

Find a missing quarter hour or a duplicate that hides a gap. A file with the expected row count can still be wrong.

1. Extract the ZIP and open **Check.html** in a modern browser. No installation, account, upload or fee.
2. The synthetic example has four readings. The highest interval is 3,250 Wh in 15 minutes, or **13.000 kW** at 00:30 UTC. Choose **Try a duplicate**. The count stays at four, but the result is withheld.
3. For your own data set the expected start and exclusive end from your statement. Use one meter, UTC interval starts, and 15, 30 or 60 minutes. Choose your local CSV or paste it. Check the result and download the summary. Repeat with the next statement's dates.

[Valid sample](example.csv) · [Duplicate sample](duplicate.csv) · [Expected summary](expected.csv)

Use the exact header `utc,wh,quality` and plain UTF-8 comma-separated rows without quotes. Enter whole Wh per interval, from 0 to 1,000,000,000. For cumulative kWh use successive differences multiplied by 1,000 and label each difference with its starting time. Confirm meter continuity first. Convert offsets to UTC before importing. Never mark estimates or resets as actual readings. They must be resolved at source.

Files stay in your browser. The tool checks the window you enter. It cannot verify the meter, your declared units or readings that were estimated upstream. Maximum 35 days, 3,360 rows and 512 KiB. It reports observed interval demand only. Invoices can include other rules such as a prior peak, a minimum or a time window. No billing decision or refund estimate.

For developers, run `node test.cjs` in the extracted folder for the offline checks. The code uses built-in modules only. [MIT license](LICENSE).

