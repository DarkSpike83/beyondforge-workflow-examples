# Export nested JSON to CSV and detect column changes

Move complete JSON arrays or newline-delimited records from a private file inbox into checked CSV files for catalog and operations teams.

## Connect once

Configure the source job to upload a UTF-8 .json array of objects or an .ndjson file. Enter required columns once as JSON Pointers, for example /sku or /offer/stock. The underlying conversion flattens nested objects. Each required column must appear in the source schema, while individual records may omit a field.

## What the team receives

Get the Actor’s original CSV bytes. The workflow parses quoted commas, newlines and absent cells, checks headers and row counts, and records added or removed columns against the last delivered file. You can enable an alert for schema drift. A missing required column holds the input before dispatch.

## Limits and charges

Free accepts up to 15 records per document; the paying profile accepts up to 1,000. The file inbox also enforces a 1 MB intake limit. PPE is $0.006 per exported table plus the published start rate.

[Workflow JSON](../workflows/json.json) · [Installation and recovery](../SETUP.md) · [Apify Actor](https://apify.com/beyondforge/json-csv-export)

Synthetic examples: [orders.ndjson](../examples/orders.ndjson) · [orders.json](../examples/orders.json).

## Version and recovery

JSON CSV Export 0.2.1 produces comma-separated CSV in this workflow. Map the required columns before enabling it. Check quoted values in a CSV reader. Do not split rows on commas.
