# Supplier price list comparison for purchasing teams

Your supplier publishes its complete price list as a CSV. A purchasing operator connects that export once and receives an exceptions report after the next changed revision.

## Connect once

Set the fixed HTTPS URL of the supplier’s full export. Use a read-only credential specific to that source. For a public authorized source set authentication to None on that source node alone. Map the real SKU, price, stock and currency headers. Where the source contains purchasing units or pack sizes, map both corresponding headers. Set the separator, minimum expected row count and maximum acceptable percentage of removed SKUs. Configure the feed to publish atomically after its export succeeds.

## What the team receives

The first accepted list becomes the baseline without an Actor start. A different list triggers one professional reconciliation. The JSON report includes price and availability changes, added and removed SKUs, currency or unit-basis exceptions and the underlying counts. An unchanged snapshot produces no new report or billable start. Purchasing can follow exception SKUs back to its own catalog. The optional alert points to the private report.

## Limits and charges

Custom supplier data requires a paying Apify account. The complete report costs $0.85 per catalog-reconciled event. Accept at most 5,000 source rows per snapshot. Use a versioned upstream revision archive if all intervening exports matter; polling a 'current list' only observes available revisions. A replacement of many SKUs can be legitimate. Check the original list before adjusting the configured removal threshold.

[Workflow JSON](../workflows/supplier.json) · [Installation and recovery](../SETUP.md) · [Apify Actor](https://apify.com/beyondforge/supplier-catalog-reconciliation)

Synthetic examples: [supplier-first.csv](../examples/supplier-first.csv) · [supplier-next.csv](../examples/supplier-next.csv).

## Version and recovery

Supplier Catalog Reconciliation 0.2.4 uses a separate decimal mark and column delimiter. Set decimalMark to a period or comma. Omit thousands separators. Set acceptProfessionalBilling to true only after approving the $0.85 report event plus applicable platform usage. The billing switch is off on import. Finish pending comparisons before upgrading. Keep the existing journal for recovery and use a new empty stream when the source binding changes. The first list in a new stream becomes the baseline.
