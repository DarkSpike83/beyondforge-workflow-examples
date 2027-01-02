# Pallet storage cost calculator for 3PL billing

Check one week of warehouse storage fees against your own counts before approving an invoice. In the example, both totals are **$19.74**. Day one has $0.42 too much and day seven has $0.42 too little. Review both days before making a payment decision.

1. Choose [Pallets.html](Pallets.html), select **Download raw file** and open the saved copy in a browser. It works offline and needs no account.
2. Select **Clear**. Use seven consecutive closing counts from the warehouse for one zone. Subtract the contract allowance for each day to get billable pallets. Use the same cutoff and units on both sides. A blank is unknown. Use zero only when verified.
3. Enter the invoiced pallet counts and a single daily rate in whole USD cents. **Save CSV** exports all seven comparisons. Positive means invoiced above the expected amount. Try the sample and compare with [expected.csv](expected.csv).
4. Keep your dated export in your own filing system. Use a fresh copy for the next week. This worksheet never connects to a WMS or sends the values anywhere.

Use a separate calculation for partial weeks, changing rates, minimum fees, peak occupancy rules, handling, credits or tax. A movement report alone cannot confirm the closing count. Investigate flagged days against independent records.

The separate BeyondForge monthly reconciliation pilot is private. There is no signup or automated billing here.

[MIT license](LICENSE)
