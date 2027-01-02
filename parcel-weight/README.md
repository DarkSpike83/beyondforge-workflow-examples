# Dimensional weight calculator for US parcels

**Check one package before approving its billed weight.** Download [Weight.html](Weight.html) with **Download raw file** and open the saved file in your browser. The calculator works offline without an account. No rates, customer details or carrier credentials are required.

The 12 × 10 × 8 inch sample weighs 48 oz. With a divisor of 139 the dimensional weight rounds to **7 lb**, four more than its rounded scale weight. [Compare your CSV export](example.csv).

1. Enter inches and whole ounces from your packing log. Select the agreed rounding rule, divisor and minimum. The sample values illustrate one calculation. Check the rules that actually apply to the parcel.
2. Compare the larger of rounded scale pounds, dimensional pounds and the agreed minimum with the billed pounds. If they differ, verify measurements, packaging and any adjustment with the carrier.
3. Save a CSV locally. Repeat for a disputed line at each close. The file contains just the example inputs you replace and the calculated weights. No identifiers are needed.

The tool rounds dimensions to whole inches before multiplying. It accepts rectangular parcels, sides of 1–150 inches, up to two decimals, 1–2400 whole ounces, divisors 1–9999 and minimums 1–150 lb. A weight above 150 lb stops the calculation. Check oversize restrictions, fees and exceptions separately. This tool cannot determine a refund.

For teams comparing batches, the separate private pilot checks linked credits and linear USD base charges as well as pounds. The pilot has no public checkout. This calculator stands alone.

## Check the public examples

[Optional Postman collection](Two-checks.postman_collection.json) with two read-only requests for synthetic reference files. Run it without credentials to verify the parcel CSV and the [MSP two-month workflow](https://github.com/DarkSpike83/beyondforge-workflow-examples/tree/main/msp-billing) reference JSON. It never uploads your data or calls a paid Actor. Both files are under the [MIT license](LICENSE).
