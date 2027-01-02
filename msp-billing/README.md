# MSP billing check for a mid-month license change

A monthly total can look right even when two billing periods are wrong. Use this free worksheet to decide which invoice lines to inspect first. It works offline and takes only counts, days and a rate.

1. Open [Seats.html](Seats.html) on GitHub, choose **Download raw file** and open the saved file in your browser.
2. Start with one customer, one product and two consecutive time windows. Split at the change date. Verify the dates yourself and enter the days in each window.
3. Enter contractually billable seats **after** any applicable credits and seats actually invoiced. Both counts must be constant within each window. Use a single agreed selling rate in whole US cents per seat per day.
4. Read the shortfall and excess separately. **Save CSV** exports both rows. Compare each difference with the source line and check exceptions before changing a bill.

## Try the included example

During the first 15 days a customer had 10 billable seats and was invoiced for 8. During the next 15 days the supplier credit reduced the billable count to 8, but 10 were invoiced. At 50 cents per seat per day, each window needs a $15 review. The invoice and contract both total $135, so comparing only totals misses both differences.

| Window | Billable seat-days | Invoiced seat-days | Shortfall | Excess |
|:--|--:|--:|--:|--:|
| A | 150 | 120 | $15.00 | $0.00 |
| B | 120 | 150 | $0.00 | $15.00 |

Compare the download with [example.csv](example.csv). Try changing the second invoiced count to 8. Only the first shortfall should remain.

## How to read the sign

With 10 billable seats, 8 invoiced seats and a daily rate of $0.50 for 15 days, the shortfall is $15. The worksheet shows **+$15 net shortfall** when the other window balances. It subtracts invoiced from billable. The private batch report subtracts billable from invoiced. Its `netCents` for the same case is **−1500**. Compare shortfall and excess separately before acting.

The worksheet takes two windows of 1–366 days each and counts up to 100,000 per window. It does not infer dates. The private pilot takes three dated CSVs with one period of up to 62 days per account and product, at most 99,999 seats per input line, and an exclusive end date. Compare successive closes in separate files. The pilot allows a preview of 25 total rows (128 KiB) and a full review of 10,000 rows (6 MiB). Its test price is USD 49.99 per delivered report. It is not for sale here.

## Compare two monthly closes with n8n

Download [Two-closes.json](Two-closes.json) as a raw file and import it into a **private** n8n workspace. Keep it inactive. The manual workflow uses only built-in nodes, has no connections and never edits a bill. Test with the sample first.

1. Open **Two monthly totals**. Replace the sample array with two rows per alias, one per month. Use the same two consecutive calendar months for all aliases. Combine windows once per alias and month. For each close, sum the worksheet's shortfall and excess columns **separately** in whole US cents. Use an alias per customer and product. Keep your mapping offline. Never include personal data.
2. Use uppercase codes such as A01 (letters, digits, underscores or hyphens, starting with a letter or digit, 32 characters maximum). Enter months as YYYY-MM from 2000 to 2099. Use 0 to 999999999 cents per side, up to 1000 aliases per batch. Only enter zero if you verified it.
3. Execute manually and inspect the last node. The four examples show **REPEATED**, **NEW**, **CLEARED** and **CLEAR**. A has $12 short and $12 excess this month, a zero net shortfall and $24 to review. These amounts are investigation priorities, not expected savings. Compare against [the reference output](two-closes-expected.json).
4. Retain the output in your approved system. Roll both months forward for the next close. Use your workspace retention controls. The workflow compares only the totals you supply. Verify entitlements and rates separately.

## When to use a different method

If seats are bundled, prices change, exemptions apply or you only know a monthly rate, check the contract first. Keep clients and currencies separate. This is a review aid. It cannot establish money owed. It does not import invoices, verify dates or write to a billing system.

The separate BeyondForge batch audit for dated CSVs and linked credits is private. This worksheet requires no account, sends no requests and starts no billable job.

[MIT license](LICENSE)
