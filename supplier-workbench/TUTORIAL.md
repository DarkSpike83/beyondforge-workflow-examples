# Price list comparison by SKU: review one supplier’s stock and cost changes

**[See the six purchasing decisions for the two CSV files](FIRST-REPORT.md)**
The Orchard JSON workflow below uses a different supplier example. Its synthetic result belongs to Orchard only.

A retailer receives a new catalog from the same wholesaler each morning. Before updating the shop, the buyer wants to know which products disappeared, which came back in stock and whether a higher price is actually for a larger pack. This example leaves the shop untouched.

## Start with two files

For occasional imports, open [Supplier on Apify](https://apify.com/beyondforge/supplier-catalog-reconciliation). Try these synthetic exports from one supplier. Download [the earlier price list](catalog-2026-11-30.csv) and [the new price list](catalog-2026-12-15.csv). Keep SKU 00019 as text. Both lists use the same English headers. [Read the comparison](catalog-comparison.json) before choosing a paid audit.

1. Clear the demo selection. Under **Your two files**, upload Previous and New to one dedicated private Apify storage. Select that same storage for Read access and confirm your rights. Keep purchase controls off. A paying account is required for custom files.
2. Run **Check files** and open **Storage → Key-value store → review.html**. Confirm that the earlier price is EUR 10.90 and the new price is EUR 11.50. There is no comparison fee for this step. Platform and storage costs may apply.
3. Only for a full audit, choose **Compare** and approve USD 0.85. Check the maximum charge before starting. The completed sample flags SKU 00019 as out of stock, BA-10 as back in stock and XL-3 for a currency check. No second event for overlapping flags. A clean comparison costs the same.
4. Save the new revision for next time. Use unique filenames. Confirm dates, mapped columns and units again if the layout changes. To prepare both files offline first, use [the local column checker](own-data-preview.html). For recurring jobs use the workflow below and keep one record of each submitted revision pair.

## Try the local example

Import [the parent workflow](supplier-export-parent.json) into a private n8n project. Select **Test workflow** at the manual trigger. The sample path prepares the input locally and ends at **Preview the child input**. It makes no external requests. Both lists contain five rows from the fictional Orchard supplier. The exported revision is 2. [Example data](synthetic-export.json)

| SKU | Yesterday → today | Purchasing decision |
|---|---|---|
| OR-01 | Stock 4 → 0 and USD 10 → USD 11 | Pause replenishment and review the increase. |
| OR-02 | Stock 0 → 8 | The item can be offered again after the retailer's approval. |
| OR-03 | USD → EUR | Ask the supplier to confirm the currency before comparing amounts. |
| OR-04 | Box of 6 → box of 12 | Treat this as a packaging exception. A higher box price alone does not establish a unit-cost increase. |
| OR-05 / OR-06 | One SKU disappeared. A different SKU appeared. | Confirm discontinuation and review the new listing separately. |

The existing reconciliation engine produced one occurrence of each of the seven expected findings for this pair. A stockout and a price change can affect the same SKU. [Local result](synthetic-result.json)

## Connect an authorized export

1. Obtain permission to process the supplier's catalog in the retailer's environment and on Apify. Use separate private credentials, storage and workflow copies for each organization and supplier. Remove unrelated columns upstream. If you only have a PDF, paginated API or an unbounded download, first arrange a complete bounded export in the supported format. The example expects one JSON response, and the source must enforce a download size limit. A 15-second timeout alone cannot limit the bytes downloaded into n8n.
2. Bind the private HTTPS URL and header credential in **Read one authorized completed export**. The placeholder domain cannot serve a real supplier. Limit egress to the authorized endpoint. Redirects are disabled. Set its expected supplier ID in **Check retailer supplier binding**. A trigger cannot pass an arbitrary URL, identity, token or destination.
3. The source must publish an immutable positive integer sequence and an independent final row count. A completed export includes `current.supplier`, `current.sequence`, `current.complete: true`, `current.rowCount` and `current.rows`. For the first comparison include the retailer-approved `previous` snapshot from the immediately preceding sequence. Up to 5,000 rows per side are accepted subject to the conservative size check. A partial file, duplicate SKU, empty export or next-page pointer stops the handoff.
4. Import the [published Supplier child](https://github.com/DarkSpike83/beyondforge-workflow-examples/blob/main/n8n/workflows/n8n-supplier.json) and select its private workflow ID in the last node. Configure its private journal, initial revision and Apify credential per supplier. A first pair is for an empty journal and carries `previousSequence: 0`. Later exports omit `previous` and identify the preceding revision. The native journal candidate checks that predecessor before advancing. The published child retrieves the baseline from its previous verified private Apify run. Set private resource sharing and retention to cover the export interval. Missing or expired baseline storage needs manual reconciliation and an approved new baseline.
5. Review billing before enabling a private customer-owned trigger. An eligible custom audit can buy one **USD 0.85** full report, including a clean comparison. The default Actor demos have no report charge. Explicitly set the child's per-run cap and use only a customer's consented events or schedule. Don't schedule this example in the publisher's account. A timeout with a pending run needs reconciliation before any further start.
6. Route the verified child result to a private buyer review queue. Only a confirmed report advances the child's comparison baseline. A clean result, an incomplete run and a report with exceptions have different meanings. Any ERP import or merchandising decision remains with the retailer.

## Can I test my own file first?

1. Open [Prepare two CSV files](own-data-preview.html), choose **Download raw file** and open the saved file in a browser. The page works offline. Try the example locally first.
2. Select two complete, successive exports from the same supplier. Use CSV or TSV in UTF-8 with a header, up to 100 columns and 5,000 rows per file. Each file must fit 16 MiB and the prepared input must fit 4 MiB. Keep leading zeros in SKUs.
3. Check both suggested mappings and the first row. Choose between ambiguous matches. Use integer quantities, a three-letter currency and a decimal price without thousands separators. Select the decimal mark for each file. Include units and pack sizes on both sides when available. Resolve conflicting duplicates before comparing.
4. Check your rights and cost. **Prepare Apify input** runs locally. **Copy input**, then **Open Apify**. In your private workspace replace the entire input under **JSON**. Pasting transfers your selected fields to Apify. Set the run cap to USD 0.85 and start once. A completed custom comparison costs USD 0.85 even if there are no changes. The example prepared here is also custom input. Use the [built-in demo](https://apify.com/beyondforge/supplier-catalog-reconciliation) for a preview without a report fee.
5. Under **Storage → Key-value store** read **REPORT** and **RUN_SUMMARY**. Check exceptions before repricing. Keep the latest accepted list as your next baseline.

**Can I compare prices from two competing suppliers?** This workflow expects successive exports from one supplier, matched by exact SKU. Maintain separate streams when a retailer buys from multiple suppliers.

**Does the feed reader apply the changes?** It reads a fixed authorized export and submits a checked comparison. Your buyer reviews the findings before any separate ERP or storefront action.
