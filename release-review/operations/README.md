# Six checks for a weekly operations review

**Use your own CSVs without editing a workflow.** Extract the [offline kit](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/Release-review.zip) and open **operations/Setup.html** in a browser. Choose a decision. Start with the sample. Then replace all lists using your own authorized exports. Create a separate workflow per check. No add-on, external connection or report fee is required. Hosting and execution costs on your installation may apply.

1. Download the private JSON. It contains the supplied rows. Keep it out of public repositories. In a **new private n8n workflow**, import the file and inspect the six processing nodes. The four notes explain the steps. Do not activate a schedule.
2. Execute manually once, open **Download review CSV**, save the result and compare it with the matching sample when rehearsing. Import SKU and reference columns as text to keep leading zeros. Do not treat imported values as spreadsheet formulas.
3. For each new period replace the lists. If a file is missing, retrieve it from the same execution when available. Otherwise rerun the same input. These checks do not buy, write back or update customer records. They do not contain a hosted Actor or start one. Keep exports and execution history private. Apply your own access and retention rules.

Use UTF-8 comma-separated CSV. Any column order works with the exact headers. Use 1–2,000 rows per list, up to 600,000 bytes for a file. Identifiers use 1–50 ASCII letters, digits, dots, dashes or underscores, starting with a letter or digit. Plain fields and simple quoted fields only. No embedded commas, line breaks or quotes within fields. Non-negative integers up to 1,000,000 unless indicated. Three uppercase letters for currency. One consistent minor unit per currency. The installer checks format and shows the failing row. The workflow checks business constraints. Tested with local n8n 2.49.7. These are manual checks on snapshots. No external monitoring is included.

## Check unit costs and stock across two supplier lists

Use one row per SKU in each list. Enter pack cost in minor units and availability in packs. Cross-multiply pack prices to compare unit costs without rounding. A currency change needs review. Check price and stock changes separately. A missing SKU is not a confirmed discontinuation.

- **before** · sku, pack, packCost, currency, available
- **after** · sku, pack, packCost, currency, available

Use positive pack sizes. For example, EUR 1000/10 means 1,000 cents for ten units. The sample flags a higher cost per unit despite a lower pack price.

[Import sample](supplier.json) · [Expected review](supplier.csv)

## Separate repeated bills from conflicting supplier references

Use bill totals in minor units. Keep case and leading zeros. A reference is scoped to its vendor. A different amount or currency blocks a repeat classification. Use row numbers to inspect the originals. Never delete or pay automatically.

- **bills** · vendor, ref, currency, minor

Line numbers start at the first data row. The sample finds one conflicting reference and a separate repeat candidate. This is an exact match check.

[Import sample](duplicates.json) · [Expected review](duplicates.csv)

## Check a stock export before replacing the last good snapshot

List expected SKUs once. Use integer quantities for the current snapshot. An explicit zero is valid. Missing, duplicate, unexpected or invalid entries put the entire batch on hold. Fix the source and rerun. PASS covers only these checks. No system is updated.

- **required** · sku
- **current** · sku, qty

Negative quantities are accepted for diagnosis and put the batch on hold. The sample also catches an omitted SKU and one extra SKU.

[Import sample](quality.json) · [Expected review](quality.csv)

## Flag overlapping rental orders and count extra units by day

Days are integers 1 to 366 of one planning year. Returns happen before pickups. Use a unique line ID. Compare peak demand with stock and sum shortage unit-days. A return ends demand that day. Check capacity and reset time before sourcing extra units. No booking or quote is placed.

- **stock** · sku, owned
- **orders** · line, sku, pickup, back, units

Pickup days 1–366, return up to 367 and later than pickup. Positive units. No turnaround time. The sample needs two more lamps on each of two days.

[Import sample](rental.json) · [Expected review](rental.csv)

## Check a proposed production sequence against deadlines

Use one machine, one start family and a fixed queue. All times are minutes from shift start. Include every family change. For each job wait until release, set up, then process. The same family needs no setup. Check overdue jobs before accepting the queue. No optimization, calendar breaks or parallel machines.

- **start** · family
- **changes** · from, to, minutes
- **jobs** · job, family, ready, duration, due

Use positive durations. Give at least one directional change between distinct families. In the example job P2 finishes five minutes late.

[Import sample](production.json) · [Expected review](production.csv)

## Estimate whether moving picking slots saves walking distance

Use one SKU per slot. Enter round-trip metres per pick, picks per week and one-time move effort in equivalent metres. Reject slot collisions and capacity mismatches. Compare the whole proposal, including negative contributions. Confirm access, lifting rules and safe sequencing separately. No stock is moved.

- **moves** · sku, current, proposed, picks, oldM, newM, moveM, needed, capacity

Use positive space requirements. Map the complete set of affected slots. The example saves 1,500 metres of travel a week and takes two whole weeks to recover the move effort. This is a linear estimate.

[Import sample](warehouse.json) · [Expected review](warehouse.csv)

## When to move to a hosted report

For a larger job, check the supported input, paid plan, budget and output on the product page first. Supply a separate input there. The options below are independent of these offline workflows. Platform costs can also apply.

- [Supplier Catalog Reconciliation](https://apify.com/beyondforge/supplier-catalog-reconciliation) · USD 0.85 per report.
- [Dataset Duplicate Review](https://apify.com/beyondforge/dataset-duplicate-review) · USD 0.99 per review.
- [Dataset Quality Gate](https://apify.com/beyondforge/dataset-quality-gate-for-csv-and-json) · USD 0.39 per report.

The rental, production and warehouse checks are standalone tools. No hosted service is offered for them here.
