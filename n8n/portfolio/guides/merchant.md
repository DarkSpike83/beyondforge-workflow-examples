# Monitor a shop's Google Shopping XML feed with n8n

A catalog manager connects their shop-owned feed once. At 08:00 UTC each day the workflow checks the offers, saves a report and, optionally, emails the catalog owner about changed findings. A missing SKU is listed as withdrawn. A fix is counted only when the SKU is still in the feed and its finding has gone away.

## One-time setup

1. Use a private n8n project on an always-on server you control. Import the inactive Merchant JSON. The reference environment is self-hosted Community Edition with native Data Tables and SQLite. Use a JS runner with the standard Node crypto module allowed. Configure the instance to block access from HTTP nodes to private networks. The production feed must be a shop-approved, bounded HTTPS export at a fixed public hostname. Network access to the XML uses no credential and follows no redirects. The workflow rejects XML over 3 MB after download. Limit response size at the trusted export service or egress proxy as well.
2. Create a private Data Table with four **String** columns named `stream`, `revision`, `payload` and `report`. Insert one row. Set stream to `catalog-daily`, revision to `0000000000000000000000000000000000000000`, payload to `{"v":2,"last":null,"pending":null,"history":[]}` and leave report blank. Record the table ID and numeric row ID. Use a separate stream per catalog and restrict project membership to the people entitled to see the catalog. Copying a journal between accounts interrupts its chain of custody.
3. Configure a private Merchant Task under the intended Apify account. The Task identifies the account through its owner-relative name and its known Task and Actor IDs. No extra Task run is needed. Use a scoped Apify credential allowing the Task identity read, the single Merchant Actor start in limited-permissions mode and access to those runs and their default storages. Use private storage defaults. Enter the Authorization Bearer value in **HTTP Header Auth** in n8n and bind it only to the authenticated Apify nodes. Review the matching credential name on each such node after import.
4. In **Set up this catalog**, set the source URL, owner ID, private Task name and ID, table and row IDs, stream, entitlement profile and maximum cents per audit. Select `free` for up to 25 offers or `paid` for up to 5,000. The profile enforces an additional local ceiling; Apify determines actual entitlements. Choosing Paid locally cannot unlock Paid features. Both paths here send the XML bytes inline. BeyondForge charges $0.0009 per audited offer and $0.00005 per default-memory start at the pinned terms. A two-offer audit requires a 1-cent cap; 1,000 offers require 91 cents; 5,000 require 451 cents. The workflow rejects insufficient caps and holds a new start if current rates or the expected default build differ. Separate n8n hosting and Apify platform charges depend on the customer's account.
5. If you want email, bind your SMTP credential to **Notify catalog owner**, set one authorized sender and recipient and enable `sendMail`. The catalog report is also delivered without SMTP. Set `enabled` only after review, then activate the workflow on the customer's instance. A private team can open its Data Table to see the latest report even with execution logging off.

## Normal use and recovery

n8n 3 became the default for new Cloud, Docker and GitHub installations on December 1, 2026. Existing Cloud instances do not automatically cross major versions. The 2.x line remains in maintenance through at least December 1, 2027. This tranche targets the pinned 2.x Community runtime. A v3/Cloud execution requires its own verification. [n8n release guidance](https://blog.n8n.io/n8n-v3-is-here/)

The shop maintains its export as usual. The unique IDs are checked before billing. A review hold identifies the SKU and the rule that needs attention. The latest report samples up to eight items per category. The row payload includes every compared SKU and the full change lists. The fourteen-entry history records counts, source hashes and dataset references. Use the referenced Actor dataset for the detailed remedial action per SKU while that dataset is retained.

One conditional update claims the UTC day before an Actor start. A competing writer cannot acknowledge that claim. Once a run is bound, the next tick can recover it even if the shop's feed has changed. A POST without an acknowledged run ID stays held for owner reconciliation. An incomplete result or a delayed counter preserves the prior report. Email follows the committed report. An interrupted or rejected email can be read from the table; automatically resending an ambiguous email could notify twice. Review storage capacity and retention against the expected SKU and finding counts before using large catalogs.


[Import the Merchant workflow](../workflows/merchant.json).

In Community 2.49.7, if you skip email, turn off the **Notify catalog owner** node in the editor as well as leaving notifications off. If you want alerts, bind your SMTP credential to that node before publishing your private copy. Import the JSON from the workflow menu under **Import → From file**.

## Version and recovery

New audits use Merchant Feed Preflight 0.3.3. The workflow checks the production build and the catalog identity. If the two lists share no SKU, check the feed address before proceeding. Use a separate journal for a different shop.
