# Checksum verification for a report and its HTML view

A matching filename cannot prove that a transfer finished. This Pipedream component checks a trusted receipt, a job ID and the original input digest against a pair of delivered files. Both files are required. No connection to a publisher or outbound API is needed.

1. Use [verify.mjs](verify.mjs) locally or import the self-contained [action source](action.mjs) into a private component development environment. The action is provided as source for testing. Review plan, upstream step visibility and event retention before considering sensitive data.
2. Supply the trusted receipt object in the [paired format](../operations/subrent/receipt.json). Map the job and input digest from your own independent job record. Use canonical base64 of the original report.json and review.html bytes, up to 3 MB each, subject to lower service limits. Do not parse and re-save either file.
3. Read the small result. REVIEW means valid files with flags. READY_FOR_REVIEW still requires judgment. A mismatch stops the action. Recover the exact originals using the same job. Never place a second order just to retrieve output.

The examples use a portable receipt projected from the saved results. This is specific to the stated JSON and HTML contract. It does not authenticate the issuer, prove payment or validate the business decision. Test it with `node pipedream/test.mjs` from the package root.
