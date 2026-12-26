# Professional audits with Make and Dropbox

> **Before connecting** · [Download the offline checker](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/make/check-installation.html). Choose 25894 to get the original. Import into an empty inactive scenario. Save, reopen and check the exported file. If offered, download the corrected copy and repeat in a new blank scenario. Keep any unverified copy off. [After connecting](../INSTALLATION.md#after-connecting).

> **Existing installation?** [Keep your ledger and finish pending jobs safely](../STABLE.md). New jobs check a tested integration release, which can differ from the latest Store documentation. Keep scheduling off until checks pass.

**Supplier 0.2.5 · direct import recommended.** Use [the current JSON](supplier-catalog-reconciliation.json) or get the original for template 25894 in the offline tool. Older copies can still check a different release. Buying teams can check which SKUs changed price, disappeared, ran out or returned before a reorder. Supply the previous and current export from the same supplier. Confirm the currency, pack sizes and report before placing an order.

Keep one writer and the same private App Folder for every revision. Before migrating, stop the schedule, preserve reservations and recover outstanding jobs first. An existing binding may read its exact 0.2.4 build. New starts use 0.2.5. Replacing the complete input with a new pair can purchase another report. Switch scheduling off and return authorization to HOLD to stop.

**Supplier installation check** · Download the [offline checker](../check-installation.html). Before entering settings or connecting services, save the inactive scenario, reopen it and check its blueprint export. Gallery copies can reset privacy, ordering, error count and commit order. If any check fails, import the [original Supplier blueprint](supplier-catalog-reconciliation.json) directly into an empty scenario and check again. Leave it on HOLD until verified. For Migration choose its own entry in the same checker.

| Workflow | Supply one JSON export | Receive | Apify event per completed report |
|---|---|---|---|
| [Supplier price list comparison](supplier-catalog-reconciliation.json) | Two supplier catalog snapshots in `baseline` and `incoming` | SKU-level differences, including price changes and stockouts | USD 0.85 |
| [Website migration redirect audit](migration-redirect-audit.json) | Your expected redirect map and the observed responses from your own crawl | Redirect paths, unexpected destinations, HTTP errors and other findings | USD 2.75 |

Use the input schema and examples on the [Supplier Actor](https://apify.com/beyondforge/supplier-catalog-reconciliation) or the [Migration Actor](https://apify.com/beyondforge/migration-redirect-audit). Migration consumes observations you provide. Your crawler produces those observations. Both workflows require an Apify account eligible for custom professional inputs.

## Set up once

1. Import the JSON into your private Make team. Keep scheduling off during setup. Use the same private Dropbox app folder for input, reservations, outputs and receipts. Limit access to the operator and trusted integrations. Anyone with write access to this folder can change the workflow state.
2. Save a private Apify Task for the selected Actor under the account that will pay for its runs. Record its ID and name and the account ID. Create a scoped Apify credential with read access to that Task and read/run access to the selected Actor, using Limited Permissions and access to the default storage of runs it starts. In Make, set up an HTTP API key for the Authorization header with the Bearer prefix and restrict its origin to `https://api.apify.com`. Leave anonymous privacy checks unauthenticated. Connect Dropbox HTTP modules using scoped OAuth for app-folder file content and metadata.
3. Use the [local settings form](configure.html) to generate the first module’s JSON. It stores nothing. Paste the settings into **Installation settings**. Keep the report, binding and receipt in this installation’s app folder. Use one installation per account and product in that folder.
4. Configure the schedule and Make spending alerts to match your needs. Confirm the price before enabling either workflow. The per-run cap covers Actor events. Platform resources, storage and Make operations can also count toward your plan. A scheduled check can consume Make credits even when the file has not changed.

## Normal use

Have your source system replace the configured input file with its next complete JSON export. The workflow identifies the job by the exact file bytes. Reformatting a file changes its identity and can authorize a new charge. Keep formatting stable and retain each input until its receipt arrives.

The workflow saves the report and a receipt in Dropbox. It verifies the returned report bytes against the delivered revision. The receipt includes the Actor’s canonical report digest and the delivered file’s byte digest. For unchanged input, it checks the previous receipt and delivered revision. If processing is still underway, the binding lets a later check read the same run.

## Interrupted delivery

The reservation is created with conflict protection before the start request. If a reservation exists without a binding, leave it in place, pause the scenario and reconcile the start in Apify. Never clear a reservation simply to force another start. A partially written report without its receipt also needs reconciliation. Keep the original file and revisions.

## Verification

The publisher tested both professional Actors on a Creator account with synthetic custom inputs. Make acquired the inputs, started one run per Actor, delivered each report and verified its bytes. Rechecking the same job started no second run. Each delivery took 25 Make credits in that test and the replay took 5. The customer blueprints add a private Task check, input-derived job names and replay verification of the delivered revision, so credit use varies. Customer installation in a second team and billing of an independent paying customer remain unverified.

## Version and recovery

For **Supplier** use the current 0.2.5 blueprint. Reopen the private Task, check the selected version and review the USD 0.85 report event before enabling the scenario. Reuse the receipt for the same export. If the run binding is missing after a timeout, stop and check the run list before starting another comparison.
