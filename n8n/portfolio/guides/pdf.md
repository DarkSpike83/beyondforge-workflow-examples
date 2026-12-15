# Index text from incoming digital PDF pages

Put authorized orders, reports or other digital PDFs in your private Dropbox app inbox. A server-side timer returns a JSON page index that your search or catalog system can consume.

## Connect once

Have your upstream system upload completed .pdf files to the configured app-folder inbox. Use distinct versioned names for revisions that must all be processed. The workflow reads a specific Dropbox revision, checks the source content hash and PDF signature, and sends only the selected document in that job.

## What the team receives

The output contains the source name, extracted text and original page numbers. A digital document with no extractable text produces a NO_EXTRACTABLE_TEXT report and can trigger review. An invalid or encrypted PDF retains the run for inspection. The immutable output can be ingested by page; this workflow does not create an external search index.

## Limits and charges

The Free profile allows up to 120,000 source bytes and three pages per PDF; the paying profile allows up to 2,000,000 bytes and 60 pages. The Actor extracts embedded text. Image-only scans need a separate OCR process. PPE is $0.0015 per delivered page plus the published start rate.

[Workflow JSON](../workflows/pdf.json) · [Installation and recovery](../SETUP.md) · [Apify Actor](https://apify.com/beyondforge/pdf-text-pages)

Synthetic examples: [digital-order.pdf](../examples/digital-order.pdf).

## Updating an installation

Finish or reconcile pending jobs on the existing workflow before switching. The new workflow requests PDF Text Pages 0.2.3 with a 360-second Actor timeout at 256 MB. HTTP requests have separate time limits. If processing stops, open the original run and check delivered pages and charges before sending any missing pages as a new job. Repeating the same document can incur charges again.
