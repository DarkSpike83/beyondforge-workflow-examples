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

## When to use a different method

If seats are bundled, prices change, exemptions apply or you only know a monthly rate, check the contract first. Keep clients and currencies separate. This is a review aid. It cannot establish money owed. It does not import invoices, verify dates or write to a billing system.

The separate BeyondForge batch audit for dated CSVs and linked credits is private. This worksheet requires no account, sends no requests and starts no billable job.

[MIT license](LICENSE)
