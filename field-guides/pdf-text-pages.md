# Use a PDF to text API to preserve a page reference in a handoff

**[Select a PDF and choose the pages on Apify](https://apify.com/beyondforge/pdf-text-pages)** · [View the upload guide and example files](../file-prep/README.md). USD 0.00005 per start at 256 MB plus USD 0.0015 per delivered page, even on Free. Free allows one PDF and up to three pages.

Extract a cited page from a text-layer PDF and retain its page number when handing document text to search, operations or editorial review.

![PDF Text Pages — worked example](figures/pdf-text-pages.png)

## Start with your own PDF

[Download the local file picker](../file-prep/START.html) using **Download raw file** and open it in a browser. Select **Digital PDF text by page**. Page 1 is selected initially. Choose only pages that exist in every PDF. This requires selectable text. For a scanned invoice, export one page as a PNG and choose OCR instead. PDF processing uses credits even on Free.

## Try the example

1. Open the attached JSON fixture. It carries an authorized two-page digital PDF as Base64 and requests page 2.
2. Copy the JSON into the Actor. Read `page`, `documentPages` and `text` from the delivered row before handing a passage to a search index or review queue.
3. Store your own document identifier alongside that page number. Route image-only scans to your own OCR process when optical character recognition is needed.

The fixture returns `page: 2`, `documentPages: 2` and `Approved delivery`. A page filter helps keep a reference that an editor can check against the original.

### Try a digital page you can cite

Select a line of text in your PDF viewer. In the [two-page sample](inputs/pdf-text-pages.json), check that the page 2 result contains `Approved delivery`. Save the document ID with the page number so a colleague can find the passage later. For a Paid batch delivering ten qualifying pages, budget USD 0.01505 in Actor events with one 256 MiB start. The input limits below still apply to each PDF and to the whole batch.

## Plans and charges

Free supports one digital PDF up to 120,000 bytes and up to three selected pages. Paid supports up to 12 documents, up to 2,000,000 bytes per PDF and 60 selected pages each, subject to the total input limit. The list price is USD 0.0015 per extracted qualifying page plus USD 0.00005 per start at 256 MB.

**Can I submit a scan to read photographed text?** This tool reads a digital text layer. Provide a searchable PDF to obtain text rows.

These figures are Actor event list prices. Check your plan for any separate charges for reading or retaining results after the run. [Apify billing details](https://docs.apify.com/actors/store)

## API and AI agents

This GET reads the public Actor record without starting a run.

```sh
curl --fail --silent --show-error "https://api.apify.com/v2/actors/beyondforge~pdf-text-pages"
```

In an Apify MCP client, ask

> Use fetch-actor-details for beyondforge/pdf-text-pages. Show the input schema, output and price so I can review this example. Stop before starting a run.

[Open the digital PDF text example](https://apify.com/beyondforge/pdf-text-pages/examples/extract-digital-pdf-text) · [Sample input](inputs/pdf-text-pages.json) · [Apify Store](https://apify.com/beyondforge/pdf-text-pages) · [Apify MCP](https://docs.apify.com/mcp)

## Try a single page

Use the [sample JSON](inputs/pdf-text-pages.json) as the request body. It selects page 2. Look for “Approved delivery” in the dataset. At 256 MB, one delivered page and one start cost USD 0.00155 in events. Platform usage may apply separately.

Use a scoped Apify credential in the Authorization header. Submit once and keep the returned run ID.

~~~http
POST https://api.apify.com/v2/actors/beyondforge~pdf-text-pages/runs?build=0.2.3&memory=256&timeout=360&restartOnError=false&forcePermissionLevel=LIMITED_PERMISSIONS&maxTotalChargeUsd=0.01
Content-Type: application/json
~~~

The USD 0.01 event limit is for this example. Set a suitable cap for your own workload. Keep the 360-second Actor timeout separate from the HTTP client timeout.

## Recover a partial batch

Read the [original run](https://docs.apify.com/api/v2/actor-run-get) and inspect its default dataset even if the final download is missing. Compare page numbers against each original file, check charged events and account usage, and save any usable rows. A new run has a new spending limit and can charge for repeated pages. Send only confirmed gaps. When uploading a smaller batch, map each new position back to the original file. Never resubmit automatically after an uncertain start.
