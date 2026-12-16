# Convert HTML tables, articles and revisions to Markdown

Archive an authorized HTML export as readable Markdown whenever a new revision arrives in the private app inbox.

## Connect once

Configure your CMS, documentation pipeline or export job to upload completed .html or .htm files to the app inbox. Each tick reads one unseen Dropbox revision, validates the bytes and sends a single document. Versioned input names retain every intermediate revision.

## What the team receives

Get a .md file for each completed revision and a journal entry tying it to the source name and run. The older file remains available when the source changes. The workflow rejects a missing or incomplete Markdown result and retries delivery of the known run after recoverable downstream failures.

## Limits and charges

Supports UTF-8 input of up to 8,000 bytes on Free and 160,000 bytes on the paying profile. The output follows the converter’s supported HTML handling. PPE is $0.004 per converted document plus the published start rate.

[Workflow JSON](../workflows/html.json) · [Installation and recovery](../SETUP.md) · [Apify Actor](https://apify.com/beyondforge/html-markdown-batch)

Synthetic examples: [article.html](../examples/article.html).

## Version and recovery

HTML Markdown Batch 0.1.1 uses a 120-second Actor timeout. If a check ends while the run is still active, keep its journal entry. Let the next check resume it before sending any new work.
