# Check equipment invoices against your own records

A meter that jumps from 200 to 202 and three extra rental days both deserve a second look. Neither proves an overcharge. Find the affected records before you approve a batch.

## Start with the sample

1. Extract the entire folder and open [Evidence.html](Evidence.html) in a current desktop or mobile browser. It works offline. Switch between **Meter readings** and **Rental cutoffs**.
2. Copy the two matching sample CSVs. Keep both headers, replace the rows with authorized codes and dates, select the two files, then choose **Compare files**. Import codes as text to keep leading zeros. Use UTF-8, one physical line per record, 1–2,000 records and no more than 4 MB per file.
3. Save **decisions** and **counts**. Review replacements, missing documents, credits and exceptions against the signed agreement. Repeat with fresh exports at the next close. Use **Clear files** before a new review. Downloads stay on your device.

| Check | First file | Second file | Sample finding | Workflow |
| --- | --- | --- | --- | --- |
| Copier meter reading | [Previous](meters/previous.csv) | [Current](meters/current.csv) | Six of seven positions need review, including a device change | [Meter guide](meters/README.md) |
| Equipment rental | [Orders](offhire/orders.csv) | [Tickets](offhire/tickets.csv) | Five of six records need review. A and C differ in opposite directions | [Rental guide](offhire/README.md) |

Use stable record IDs and match the billing boundary. Rental end dates exclude the day shown. Confirm whether notice or pickup ends billing. Do not apply this sample to minimum periods, shift, hourly or weekend pricing. Neither tool reads a contract or approves payment.

## Repeat the checks in n8n

Import [meters.json](meters/meters.json) or [offhire.json](offhire/offhire.json) on a trusted instance. Test the built-in sample first. Save the two CSV outputs and compare them with the files in the same folder. Replace the sample texts for the next period. Review retention and permissions before using your data. Manual trigger only. No account keys, external services or metered actions inside either workflow. Your own hosting costs may apply.

Optional online check for developers. Import [the Postman collection](Check.postman_collection.json) and run its four public GET requests with no credentials. Each test checks the published reference CSV. Your own files stay separate. If the check fails, compare your download with the current release before relying on its reference values.

[License](LICENSE)
