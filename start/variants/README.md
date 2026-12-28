# Can you still promise a small?

A buyer sees six shirts before and six after an update. **Small is sold out. Medium is back.** The store can pause small orders before offering stock it cannot deliver.

**[Download the free example](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/variants/Stock-by-size.zip)** · Extract the folder and open **Stock-by-size.html**. Switch between English and Italian. No uploads, sign-in or purchase. [File checks](SHA256SUMS).

| Supplier SKU | [Previous CSV](01-previous.csv) | [New CSV](02-new.csv) | Check before ordering |
| --- | ---: | ---: | --- |
| 00000-S | 6 | 0 | Sold out |
| 00000-M | 0 | 6 | Back in stock |
| Known style 00000 | 6 | 6 | Same total |

These are synthetic extracts. The next comparison reverses the quantities. The other views illustrate omissions. A missing SKU on a full list calls for a range check. Omission from a partial update gives no current quantity. Never replace a blank or missing line with zero. Keep SKU codes as text. Use a confirmed style key to group sizes. Supplier reports changes per exact SKU and does not infer a parent style.

**When a manual check stops being practical**, [compare two complete lists from the same supplier](https://github.com/DarkSpike83/beyondforge-workflow-examples/blob/main/start/guides/supplier.md). The built-in trial uses different data and charges no report fee with the paid demo off. Processing your files, including these examples, requires a paid Apify plan. Each report costs $0.85 plus applicable platform costs. Keep the report and receipt. Use the last full revision as the previous list when a replacement arrives.

[View Supplier on Apify](https://apify.com/beyondforge/supplier-catalog-reconciliation)
