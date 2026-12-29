# WooCommerce product feed preview for Google Shopping

**Which SKU has the wrong sale price?** Match your WooCommerce product CSV to real store pages, prepare a JSON audit file and match the results back to your products. Preparing the file works offline. A separate [Merchant Feed Preflight run](https://apify.com/beyondforge/merchant-feed-preflight) on Apify is optional and metered.

[Download START.html](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/woocommerce/START.html) and open the saved file in a browser. If you see source text, use [Download raw file](START.html). You need only that one file. No store password, API key, installation or internet connection is needed to prepare a batch.

## Try two lamps first

Choose **Try two sample lamps**, then **Show sample findings** in step 4. The example uses a saved result. No service is contacted.

| WooCommerce ID | SKU | Regular | Sale | Example finding |
|---|---|---:|---:|---|
| 1401 | DESK-LAMP-01 | USD 30 | USD 35 | SALE_PRICE |
| 1402 | DESK-LAMP-02 | USD 30 | USD 25 | Passed checks |

Hold the copper lamp and verify its intended price. In this example a sale price of USD 25 clears the finding. Keep the same ID in the next export so you can verify the fix. A missing row does not establish that a problem was corrected.

You can also inspect the [sample product CSV](products.csv), [page map](pages.csv) and [saved dataset](audit.json). They contain fictional products. The links use reserved example addresses.

## Prepare your own export

1. In **Products → All Products → Export**, select simple products and retain the standard columns. Use the original comma-separated UTF-8 CSV with English headings. Open a copy privately to check it includes only items you are allowed to review.
2. Choose **Clear all**, then **Choose CSV**. Use **Get ID template** to save a list of IDs. Fill in the `link` column with the public HTTPS address of each product page and select **Choose links**. A previous map works when the IDs and pages still match. If your export includes `Permalink` or `link`, the separate file is optional.
3. Enter the three-letter store currency. Verify the store, number of products, prices, URLs and fees. Keep the Free setting for up to 25 rows. For a larger file confirm that your Apify account has a paid plan before selecting Paid. This selector only checks the local limit.
4. Open **Inspect the exact JSON**. Check the content and your right to share it. **Save audit input** downloads `merchant-offers.json`. Nothing has been submitted or purchased.

The [standard WooCommerce export](https://woocommerce.com/document/product-csv-importer-exporter/) omits the product permalink. External URL belongs to an external product and is ignored. The map can use either WooCommerce IDs or matching `gla_` IDs. An example file looks like this.

```csv
ID,link
1401,https://shop.example/product/copper-lamp/
1402,https://shop.example/product/blue-lamp/
```

## Run the optional check and recover the result

Sign in separately to [Merchant Feed Preflight](https://apify.com/beyondforge/merchant-feed-preflight). Replace all of **Input → JSON** with the saved text. Confirm the price, remaining credit, storage privacy, maximum results and spending limit. Select Start only if you intend to run the check.

At 256 MB one start is USD 0.00005 and each delivered audit costs USD 0.0009, including passes. Two products cost USD 0.00185 in Actor fees. For 1,000 products the estimate is USD 0.90005. Free accounts also consume credit. Account plans, storage and repeat runs may add costs. Confirm the current terms on Apify.

- Keep your source, link map, JSON and run ID together privately. Inspect **RUN_SUMMARY**, the default dataset and event counts. Download the complete dataset as an unfiltered JSON array.
- In step 4, confirm it came from this exact input. Choose the dataset file. The table puts flagged SKUs first. Read the original findings for recommended actions. IDs can repeat across stores and dates, so the file alone cannot prove which run produced it.
- If an ID is absent, repeated or unexpected, retrieve the same run's original dataset before considering a new paid check. Reopen the original files with the same currency and plan if you have closed the page. A changed input clears previous findings.

## When to use a different route

[Google for WooCommerce](https://woocommerce.com/document/google-for-woocommerce/products-on-google/) already syncs your products and reports issues. Use this worksheet for a separate, one-off check before a promotion or handoff. It does not update your store, publish a feed, reproduce channel rules or verify live pages. Google decides approval.

- Export published, catalog-visible simple products from one store. Exclude variations, private products, scheduled sales, custom pricing, bundles, virtual and downloadable items. Check channel eligibility separately. If a Google-format XML feed already exists, [audit it directly](../start/guides/merchant.md).
- Keep plain text, dot-decimal prices and original identifier digits. The adapter uses `gla_` plus product ID, keeps SKU local, takes the first image, uses the short description if the main one is empty, and normalizes simple text formatting. It carries GTIN and MPN when present. A backorder lacks a delivery date in this format and needs review.
- Use clean HTTPS URLs without credentials, query strings, custom ports or fragments. Check public accessibility yourself. No URLs are visited. Avoid confidential data in any exported field.
- Up to 5,000 products per file, 8,000,000 bytes per input CSV and generated JSON, 200 columns and 600,000 cells. Up to 16,000,000 bytes for the result file. No automatic splitting or partial export. Close the tab to clear the session and protect any downloaded files.

## Offline verification

With Node.js 20 or later, run `node test.cjs` from this folder. To inspect the exact example request, run `node test.cjs --input`. The optional `node test-browser.cjs` needs Playwright and a local Chromium browser. Set `CHROMIUM` to an existing executable if needed. These checks use synthetic files only.
