# Seven decisions you can review in Make

Should you switch suppliers, investigate a price alert or change the order of production jobs? Open a CSV for the answer in each worked example. Import the matching Make blueprint to see the summary and the same CSV inside a scenario.

All seven examples use **fixed synthetic data**. They read saved results. Changing an input or calculating a new recommendation is outside these demos.

## Pick an example

| Decision | Make blueprint | Result to inspect |
|---|---|---|
| **Which supplier is cheaper for ten units?** | [Supplier price comparison](demo/offerte.json) | [Open the quote comparison](results/offerte.csv). West costs EUR 20.52 against EUR 22.00 for East. The saving is EUR 1.48. West also supplies two surplus units. |
| **Did the lower price reduce the delivered cost?** | [Marketplace price monitoring](demo/sellers.json) | [Compare prices and shipping](results/sellers.csv). The price for O1 falls from USD 20 to USD 18. Shipping rises from USD 5 to USD 9. The delivered total goes up by USD 2. O2 becomes the featured offer. |
| **Can two designs share a print run?** | [Label print run planning](demo/press.json) | [Review the print plan](results/press.csv). Three Lemon lanes and one Lime lane cover 4,000 labels in 1,000 repeats. The plan costs USD 130 against USD 210 with equal lanes. |
| **Which game can move while a field is closed?** | [Tournament scheduling](demo/fixtures.json) | [Review the proposed schedule](results/fixtures.csv). G1 moves from North to South at 10:00 UTC, an hour later. G2 keeps its original time and field. |
| **Would a warehouse swap save enough time?** | [Warehouse slotting](demo/slotting.json) | [Check the suggested moves](results/slotting.csv). Swapping the two items saves 4 hours and 16 minutes after moving time. The estimated labor value is USD 128. Check that temporary space is available. |
| **Which booking should use rented equipment?** | [Rental inventory management](demo/subrent.json) | [Check the booking plan](results/subrent.csv). Renting one LED unit for Expo costs USD 90. Reserving the owned unit for Panel and Gala saves USD 50 against first-come allocation. Confirm outside availability. |
| **Can the same three jobs finish sooner?** | [Production scheduling](demo/changeover.json) | [Inspect the production order](results/changeover.csv). Running Light, Mid and Dark in that order shortens elapsed time from 150 to 110 minutes. The 40 minutes of recovered capacity are valued at USD 80 in the example. |

For a quick review, start in the **record** column. In the supplier example use the item row to compare totals and the offer rows to check packs and surplus. In the print plan the batch total already includes the plate and designs. Import identifiers as text in a spreadsheet.

## Try one in Make

1. Download the matching JSON using **Download raw file**. Create a new, empty private scenario. Keep scheduling off.
2. Choose **Import blueprint**, select the file and save. Close and reopen the editor. Check that the scenario contains three JSON modules followed by two Tools modules. Use **On demand**.
3. Choose **Run once** if you are ready to use Make credits. The fourth module contains the decision summary. The fifth contains the CSV as `review_csv`. If your data settings hide the output, keep them in place and use the matching result file above.
4. Check the result before applying the idea to your work. The demos place no orders, collect no marketplace data and change no prices, production settings or calendars.

Each of the seven examples completed a manual Make run using five operations and five Make credits in our test. Check costs for your own plan. No additional service runs when you use these examples.

## Verify the files

Download the whole folder, including [the checksums](SHA256SUMS.txt). Keep `demo` and `results` together. With Python 3.11 or newer, run `python verify.py` from this folder. It works offline and checks that every CSV matches the bytes held by its blueprint. It also checks the saved report and receipt against their recorded digests. A successful check confirms the files agree with each other. It does not recalculate business results.

Run `python verify.py --test` for a second check. It verifies the figures above against the sample rows and tests how the checker handles a changed result, missing filter or changed setting. These tests use disposable copies in memory.

To compare a Make installation, save the scenario, close the editor, reopen it and use **Export blueprint**. For the supplier example run `python verify.py --compare offerte my-export.json`. Replace `offerte` with the name of the chosen JSON file without its extension. The comparison checks the five modules, mappings, filters and nine settings. Layout differences are allowed. Confirm scheduling and permissions separately in Make.

Keep the original file if you experiment with a copy. To start over, leave your test scenario inactive and import the saved blueprint into a new empty scenario.
