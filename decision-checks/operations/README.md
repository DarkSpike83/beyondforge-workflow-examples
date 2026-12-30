# Three planning decisions you can check with a spreadsheet

Open a report locally from the downloaded folder. These are worked examples with synthetic data. They show what was evaluated and which decisions still require an operator. They do not accept new orders or guarantee a saving.

| Decision | With a simple rule | After checking the constraints | Review files |
|---|---|---|---|
| Rental inventory management | EUR 2,026 at first come, first served | EUR 1,256 in third-party hire. A fifth internal unit would reduce this by EUR 454 for this window. | [Stock](subrent/stockCsv.csv) · [Bookings](subrent/bookingsCsv.csv) · [View](subrent/review.html) · [Details](subrent/report.json) |
| Production scheduling | 240 minutes in original order. Alphabetical and shortest-next-setup sequences violate constraints. | 197 minutes. Only 8 of 120 permutations meet the locks, deadlines and transition rules. | [Orders](changeover/ordersCsv.csv) · [Change times](changeover/changesCsv.csv) · [View](changeover/review.html) · [Details](changeover/report.json) |
| Warehouse slotting | Ranking by picks saves 5,525 seconds after moves. | 14,911 seconds saved after moves, worth EUR 111.83 at EUR 27/hour. The advantage over pick ranking is 9,386 seconds, worth EUR 70.40. | [Items](slotting/itemsCsv.csv) · [Slots](slotting/slotsCsv.csv) · [View](slotting/review.html) · [Details](slotting/report.json) |

- **Rental**. Keep mandatory in-house quantities available and include the 15-minute turnaround. Check the outside supplier can actually deliver before confirming a booking. The fifth unit’s value covers this window only.
- **Production**. Follow the proposed order B, C, E, D, A. Add each changeover, processing time and the closing transition. Compare finish times with due minutes. The 43 minutes recovered are capacity, not a cash payment.
- **Warehouse**. Keep the locked item in place. Include replenishment time and the labor to move each item. Check staging space for both rotations. The labor value assumes that you can use the time saved.

Each folder includes a receipt for [checking the delivery](../pipedream/README.md). Compare the files with an independently trusted copy before relying on them.
