# Google Shopping XML feed validator for the last check before upload

Catch a sale price higher than the regular price in a Google Merchant Center XML feed. Use the SKU finding to decide whether an agency should hold the upload.

![Merchant Feed Preflight — worked example](figures/merchant-feed-preflight.png)

## Choose a check for your shop

| When | What to do | What to keep |
|---|---|---|
| Before connecting a live feed | Open the [one-off XML example](https://apify.com/beyondforge/merchant-feed-preflight/examples/validate-google-merchant-xml-feed) and inspect the synthetic lamp below. The preview can incur a small event charge. | The offer ID and the reason to hold the upload |
| Every morning | [Set up the scheduled n8n check](../n8n/portfolio/guides/merchant.md) for your shop's authorized XML. It sends offers inline. Start with one catalog and its own private table. | A daily record of new findings, fixes and withdrawals |
| When the team needs a file in Drive | [Configure the Make delivery](../make/customer-automations/merchant-google-drive.md) with a private folder and the approved feed address. | A JSON report linked to the job receipt |

**What counts as a fix?** A lamp with a corrected price should still appear in the next export. If the lamp disappears, check whether the shop withdrew it. A missing item cannot confirm a correction. For a daily check, count every offer in every new audit in your budget, even when the catalog is unchanged. Choose one automation per catalog to avoid paying twice.

## Try the example

1. Inspect the synthetic XML fixture. SKU `DESK-LAMP-01` has a regular price of 30 USD and a sale price of 35 USD.
2. Open the XML example or paste the fixture into the Actor. Find the row for this offer and its `SALE_PRICE` finding. Pause the upload and correct the price in the source catalog.
3. Run your own next export only after completing the first check. Agencies can use the native n8n example to persist the decision and suppress a replay of the same export.

The Actor returns `status: review` for `DESK-LAMP-01`. The release workflow can use this finding to hold the export. A passing check covers the rules listed by the Actor; Google retains the destination approval decision.

### From a held SKU to the next catalog delivery

The [sample XML input](inputs/merchant-feed-preflight.json) contains one fictional offer. Below are the relevant fields from the Actor dataset before and after the catalog owner corrects the source XML. Both rows were reproduced locally from the shipped fixture.

| Input for `DESK-LAMP-01` | Dataset `offerId` | Dataset `status` | `findings[].code` | Client workflow decision |
|---|---|---|---|---|
| Regular `30.00 USD`, sale `35.00 USD` | `DESK-LAMP-01` | `review` | `SALE_PRICE` | `HOLD_EXPORT` |
| Regular `30.00 USD`, sale `25.00 USD` | `DESK-LAMP-01` | `passed_checks` | No findings | `READY_FOR_REVIEW` |

Assign the first finding to the catalog owner by `offerId`. Correct the sale price in the shop's catalog, regenerate the XML and check that new export under a new operation ID. If a webhook repeats the **same** delivery, reuse its saved receipt. For a new delivery, compare the audited count with the number of distinct offers you expected before releasing it. The Actor performs the feed checks. Your release workflow decides whether to upload. [Python workflow and tutorial](../tutorials/01-merchant-feed-before-upload.md)

At the current 256 MiB list price, one complete pass over 1,000 unique offers totals **USD 0.90005**. For 5,000 offers it totals **USD 4.50005**, including one start in each case. Use the Paid limits for the intended catalog and set `maxResults` and the run budget accordingly. Repeat the check when a catalog change or a new delivery justifies it. Thirty full passes would total USD 27.0015 or USD 135.0015 respectively.

## Plans and charges

Free supports up to 25 unique inline offers. Paid supports up to 5,000 and an authorized public HTTPS feed. The list price is USD 0.00090 per unique offer result delivered, plus USD 0.00005 per start at 256 MB.

**Will the test edit my shop or upload products?** The Actor reports findings. A separate release step owned by your team controls the upload.

These figures are Actor event list prices. Check your plan for any separate charges for reading or retaining results after the run. [Apify billing details](https://docs.apify.com/actors/store)

## API and AI agents

This GET reads the public Actor record without starting a run.

```sh
curl --fail --silent --show-error "https://api.apify.com/v2/actors/beyondforge~merchant-feed-preflight"
```

In an Apify MCP client, ask

> Use fetch-actor-details for beyondforge/merchant-feed-preflight. Show the input schema, output and price so I can review this example. Stop before starting a run.

[Open the XML feed validation example](https://apify.com/beyondforge/merchant-feed-preflight/examples/validate-google-merchant-xml-feed) · [Sample input](inputs/merchant-feed-preflight.json) · [Apify Store](https://apify.com/beyondforge/merchant-feed-preflight) · [Apify MCP](https://docs.apify.com/mcp) · [Native n8n Merchant workflow and setup](https://github.com/DarkSpike83/beyondforge-workflow-examples/tree/b1f4e02e15d5c4be0cbe7b45f626dbd82ba423fa/n8n/native)

### Reading a Merchant feed over HTTPS

For a one-off feed check, supply a fixed HTTPS address for an RSS 2.0 product feed that you are allowed to process. Make can read the XML and map its offers into Merchant Feed Preflight. In the Free pilot, two synthetic offers reached the Actor and both passed its checks. The workflow recorded `READY_FOR_REVIEW` in the team's private Make Data Store. This decision hands the batch to the person responsible for its release. The workflow does not publish the catalog.

The pilot used one Actor run with a maximum charge of USD 0.01. The two-offer check cost USD 0.00185 on Apify. Make credits are separate. Checking the completed job again returned the existing receipt and started no additional Actor run. A customer installing the workflow needs a private Data Store and a scoped Apify connection. The tested configuration requires a recent credential review before starting a new job.
