# Check your meter export before reviewing electricity demand charges

Find a missing quarter hour or a duplicate that hides a gap. A file with the expected row count can still be wrong.

1. Extract the ZIP and open **Check.html** in a modern browser. No installation, account, upload or fee.
2. The synthetic example has four readings. The highest interval is 3,250 Wh in 15 minutes, or **13.000 kW** at 00:30 UTC. Choose **Try a duplicate**. The count stays at four, but the result is withheld.
3. For your own data set the expected start and exclusive end from your statement. Use one meter, UTC interval starts, and 15, 30 or 60 minutes. Choose your local CSV or paste it. Check the result and download the summary. Repeat with the next statement's dates.

Choose **Try a cumulative meter** to see how five boundary readings turn into four intervals. The same 13 kW peak should appear. A drop in the register, an estimate or a missing endpoint stops the calculation.

[Valid sample](example.csv) · [Cumulative sample](cumulative.csv) · [Duplicate sample](duplicate.csv) · [Expected summary](expected.csv)

For energy per interval use the exact header `utc,wh,quality` and plain UTF-8 comma-separated rows without quotes. Enter whole Wh per interval, from 0 to 1,000,000,000. For a cumulative register use `utc,whTotal,quality` with one whole Wh value per boundary, including the exact end, up to 14 digits. Convert kWh to Wh by multiplying by 1,000 only when the result is exact. Each difference must be at most 1,000,000,000 Wh. Confirm meter continuity first. Convert offsets to UTC before importing. Never mark estimates or resets as actual readings. They must be resolved at source.

Files stay in your browser. The tool checks the window you enter. It cannot verify the meter, your declared units or readings that were estimated upstream. Maximum 35 days, 3,360 intervals or 3,361 boundary readings and 512 KiB. It reports observed interval demand only. Invoices can include other rules such as a prior peak, a minimum or a time window. No billing decision or refund estimate.

**What to do with the result.** Compare the timestamp with the billing period. Your utility might charge for a minimum or a percentage of a prior peak. Confirm those rules before comparing money. A separate BeyondForge contract review for fixed intervals is in private testing. The free checker needs no paid service.

For developers, run `node test.cjs` in the extracted folder for the offline checks. The code uses built-in modules only. [MIT license](LICENSE).


