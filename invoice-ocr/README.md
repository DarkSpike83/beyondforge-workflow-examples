# Invoice OCR · Would you approve this $54 invoice?

**Check the brake pads before posting.** The $49 subtotal plus $5 tax adds up. The quantity and line amount disagree.

[Try the $54 sample on Apify](https://apify.com/beyondforge/purchase-order-and-invoice-ocr) with no personal files. Sign in, reset saved input, choose **Preview** and **USD 54 invoice**, and leave both switches off. Check the USD 0.12 cap before starting. **No report fee for Preview.** Platform usage may apply. A verified professional report costs USD 0.12 on a paying plan for up to 30 images within the limits below.

| Part | Printed | Qty × unit | Decision |
|---|---:|---:|---|
| BRK-24 | $25.00 | 3 × $12.50 = $37.50 | **Review** |
| FLT-62 | $24.00 | 3 × $8.00 = $24.00 | Matches |

**Open Output → Download review.html.** Find `line_math_4` in [the sample checks](checks.csv). The difference is **$12.50**. Did the garage receive two units or three? Compare the delivery slip with the scan before changing the quantity or amount.

[View the scan](sample.png) · [Line items](items.csv) · [Invoice totals](orders.csv) · [Offline demo](Invoice-OCR.html)

These three CSV files come from the 0.3.8 preview of this synthetic invoice. On GitHub choose **Download raw file** to keep a copy. No account is needed to inspect these results.

<img src="sample.png" width="560" alt="Synthetic invoice INV-7430 showing three units of BRK-24 at $12.50 and a printed amount of $25.00">

## Compare three synthetic examples

On GitHub, open [Invoice-OCR.html](Invoice-OCR.html), choose **Download raw file** and open the saved file in your browser. The demo works offline without an account. Each tab includes the scan and four downloadable result files.

- **Invoice A** shows the discrepancy above. The calculation check flags the brake pads.
- **Invoice B** shows two units instead. The amounts match, but the codes and descriptions still need review. A and B are alternatives for the same invoice, not separate purchases.
- **Purchase order** includes six lines and CAD 4.52 shipping. Compare the printed Mesh 32 filter with item FX5135. The amounts add up to CAD 2,056.60. Arithmetic alone cannot confirm the part.

## What appears in the review

| Code | Description | Qty | Unit USD | Printed USD | Qty × unit USD |
|:---|:---|---:|---:|---:|---:|
| BRK-24 | Brake pads | 3 | 12.50 | 25.00 | **37.50** |
| FLT-62 | Oil filter | 3 | 8.00 | 24.00 | 24.00 |

The separate HTML demo uses synthetic scans and verified outputs from OCR 0.3.5. The 0.3.8 release also offers a private side-by-side review. Keep downloaded reports secure.

Open **items.csv** for the line amounts, **checks.csv** for exceptions and **orders.csv** for document totals. Compare descriptions and source lines in **evidence.json** with the scan. Use these files to check a single synthetic document before trying your own. They do not predict accuracy on your suppliers’ documents.

## Try your first page

1. Open [Purchase Order and Invoice OCR](https://apify.com/beyondforge/purchase-order-and-invoice-ocr) with your Apify account. Select **Restore example input → Reset** if an older job is saved. Choose the **USD 54 invoice** or upload your own authorized scan. For repeat work, upload to a private named store, then type part of its name in the read selector and select the match. Use different filenames for new documents. Named storage persists and may incur costs. Alternatively use the [local file preparer](https://github.com/DarkSpike83/beyondforge-workflow-examples/tree/main/file-prep).
2. Select **Preview**, leave **Accept one verified report** off and set the per-run maximum to **USD 0.12**. Use limited permissions and private storage. The preview has no report fee. Your plan may charge for platform usage, storage or transfer. Running the Actor sends the input to Apify.
3. Open **Storage → Key-value store** and download **review.html**. This works even when the browser blocks the embedded Output view. Review the rows and exceptions against the source. For repeat deliveries, group similar layouts and compare review time with manual entry before automating the next batch.

**Supported input.** Use a clear, upright, printed English PNG or JPEG with one document per image. The layout needs an item code, whole quantity, unit price and line amount, with a decimal point and two digits for money. Confirm the supplier yourself. No direct PDF input, handwriting support or automatic bookkeeping.

**Professional batches.** A completed report costs USD 0.12 even if it finds exceptions. It requires a paying account, separate consent and an exact USD 0.12 cap. A report covers up to 30 images within the size limits. Each image must fit 3 MB and 9 megapixels. The batch limit is 45 megapixels and native uploads must fit 8 MB total, or 3 MB for a single preview. The full Base64 data object for the API or local preparer must fit 8 MB, or 2.5 MB in preview. For large batches, choose 2 GB in Run options where available. See the [Actor guide](https://apify.com/beyondforge/purchase-order-and-invoice-ocr) for layout and sizing details.
