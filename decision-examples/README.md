# Review a business decision in Make or n8n

Start with one decision. Open its CSV to see exactly what a reviewer receives. Then import the matching example into a **new, inactive** workflow. The examples read fixed synthetic results. They cannot process your files, contact a supplier, update a listing or move a booking.

| Question | See the result | Make blueprint | n8n walkthrough |
|---|---|---|---|
| Which quote wins after pack sizes and fees? | [Compare two suppliers](make/results/offerte.csv) | [Supplier price comparison](make/demo/offerte.json) | [Quotes](n8n/supplier-quotes/) |
| Did shipping cancel a price cut? | [Compare delivered prices](make/results/sellers.csv) | [Marketplace price monitoring](make/demo/sellers.json) | [Delivered costs](n8n/delivered-prices/) |
| Can two label designs share a print run? | [Compare repeat counts](make/results/press.csv) | [Label print planning](make/demo/press.json) | [Print costs](n8n/label-print-runs/) |
| Which game can move when a field closes? | [Check the replacement slot](make/results/fixtures.csv) | [Tournament scheduling](make/demo/fixtures.json) | [Fixtures](n8n/game-rescheduling/) |
| Will a warehouse swap repay the moving time? | [Check the net saving](make/results/slotting.csv) | [Warehouse slotting](make/demo/slotting.json) | [Move groups](n8n/warehouse-moves/) |
| Which booking should use outside equipment? | [Check the shortage](make/results/subrent.csv) | [Rental inventory management](make/demo/subrent.json) | [Equipment](n8n/equipment-shortage/) |
| Which job order cuts changeover time? | [Compare schedules](make/results/changeover.csv) | [Production scheduling](make/demo/changeover.json) | [Changeovers](n8n/production-changeovers/) |

## Choose your route

- **[Make](make/README.md)** · Each manual example took five Make credits in testing. Open the guide before importing. No customer connection or Apify run is needed.
- **[n8n](n8n/README.md)** · Download the workflow and check both the CSV and JSON outputs. The examples use built-in nodes. Your hosting terms still apply.
- **[Download the complete example pack](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/decision-examples/Examples.zip)** · [SHA-256](Examples.zip.sha256). Extract into a fresh folder. The Make and n8n folders each include their own verification script.

## Already running an Apify integration?

[Check the current input fields and version in Postman](api/README.md) before the next batch. This separate collection covers **21 public products** and sends only public GET requests. The seven cases above are demonstrations. For a live product, see the [existing guides](../start/README.md) and review that product’s pricing and permissions before authorizing a run.
