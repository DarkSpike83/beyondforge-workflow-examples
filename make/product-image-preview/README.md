# Deliver a verified SKU image preview ZIP and manifest to Dropbox

> **Check your edition first.** [Installation and recovery](../INSTALLATION.md). A blank template can be checked and repaired offline before you connect services. For a tailored file keep the matching installer and your original settings. Never replace a connected scenario with a blank file or reset the ledger to retry a job.

> **Existing installation?** [Keep your ledger and finish pending jobs safely](../STABLE.md). New jobs check a tested integration release, which can differ from the latest Store documentation. Keep scheduling off until checks pass.

A catalog coordinator can check one authorized product image before handing it to the merchandising team. On your chosen schedule, Make reads a JSON export from your Dropbox App Folder. It downloads the image through BeyondForge Product Image Handoff, checks its SKU and gallery position, then delivers a ZIP, a manifest and a receipt. An identical input reuses the recorded delivery.

## Confirm a delivery

The 43-module download checks the original SKU image bundle without launching the Actor again. For a new installation use **Product Image Handoff · 25973** in the [offline checker](../check-installation.html) or the [direct blueprint](sku-image-preview.blueprint.json). Use the checker with no product selected for the direct file. A copy made from the Make link can still have the earlier 42 modules.

**Already connected?** Keep the originals, your schedule, the App Folder and its records. If the receipt exists but the final confirmation is missing, do not resubmit the export. An earlier check could compare a run ID with an entire saved reference. Verify the receipt against the saved files. For an optional upgrade, export a private backup, wait for outstanding work to finish and configure a separate inactive copy with the same owner, resource and source path. Keep only one writer. Before a manual check, confirm the existing receipt and binding, leave the input unchanged and set `allowNewJobs` to false. Never delete or edit the binding to force a retry. If the source, binding or receipt differs, stop and reconcile the original job.

The receipt path verifies the input and both exact Dropbox revisions. Module 116 reads the original run using your protected Apify connection. Module 115 checks the owner, Actor, run, successful completion, charge cap and recorded build. A legacy ID alone is accepted only for the designated original build of 0.1.1. If the run is no longer readable, keep the files and receipt for manual review. This path does not create a replacement run or upload the bundle again.

## Set up once

Before connecting accounts, save the inactive scenario, reopen it and [check the untouched blueprint export](../check-installation.html) locally. Stop if it fails. Confirm one error before deactivation, commit after each module on, commit trigger last off and data loss off. Check again after binding your services.

1. Import [the blueprint](sku-image-preview.blueprint.json) into a new, inactive Make scenario. Leave **Keep data confidential** and **Process data in order** on. Leave incomplete execution storage and automatic retries off.
2. Connect your Dropbox App Folder to the Dropbox HTTP modules using your own OAuth credential. The connection needs file-content read/write and metadata read. Restrict its HTTP origins to `https://content.dropboxapi.com` and `https://api.dropboxapi.com`. This pilot reads and writes inside that app folder.
3. In each protected Apify HTTP module, including **116 — Read the original bound run**, explicitly select **API key** and your saved connection. After reopening, confirm that the connection is still selected. Check the selection again after saving. Keep the anonymous privacy checks unauthenticated. Use a scoped Apify credential for your own account. Allow Read and Run on Product Image Handoff, restricted runtime, access to the default storage of runs you start, and read access to your chosen private verification resource. In Make HTTP, select your key for the authenticated Apify modules. Limit its origin to `https://api.apify.com` and use the Authorization header with the Bearer scheme. The three anonymous storage checks use no credential. [Product Image Handoff](https://apify.com/beyondforge/product-image-handoff)
4. Open **Installation settings**. Enter your Apify user or organization ID under `ownerId`. For `verificationType` use `actor-tasks` and enter the ID of your own private Task for this Actor under `verificationId`. If you already have a run with a restricted key-value store readable by this credential, you may use `key-value-stores` and its ID instead. The workflow checks the resource owner before launching and checks the actual caller on the returned run.
5. Configure your export to place one complete document at `/catalog-preview.json` in the App Folder, or change `sourceFile`. Use the [example](catalog-preview.example.json) as the format. Supply your own permitted HTTPS image, SKU, gallery position and catalog ID. Set `rightsConfirmed` to true only for authorized images. Keep `mode` set to `preview` and `acceptCharge` false. Keep each export in place until its receipt arrives.
6. Set `enable` and `allowNewJobs` to true after reviewing the connections. Choose your schedule in Make. The customer owns the schedule, credentials, usage and files. Setting `allowNewJobs` to false still allows already bound work to finish.

## What the team receives

The output names start with `bf-image-`, your account ID and the SHA-256 of the input bytes. The ZIP contains the image and the Actor's manifest. The separate manifest identifies the SKU, position, file and image checksum. The receipt records the Apify run ID, the verified ZIP and manifest hashes, and the precise Dropbox revisions. Your team can use the receipt to identify the files it received.

One unchanged export produces no additional Actor launch. A changed input is a new job, including a change to whitespace. Keep the reservation, binding and receipt in the private App Folder. Use a separate input path per independent feed and avoid deleting stored records while the schedule runs.

## Usage and recovery

This Make pilot supports one image per input for a representative preview. Apify requires a maximum charge setting of **USD 0.79** for this Actor. The tested preview emitted zero paid events. The professional image pack is a separate Actor mode with its own pricing. Make uses credits on every scheduled check. In a controlled test, confirming one existing bundle used **14 Make credits**. The previous check used 13. The extra operation reads the original Apify run to verify its owner and build. The tested first delivery on the unchanged processing path used 35 Make credits. Actual usage varies.

For an input rejection, check the HTTPS source, permission, preview fields and the Actor's limits. An inaccessible or changed source can prevent delivery. A reserved job without a saved run ID needs reconciliation in the account's Apify run history. Keep its reservation and disable new jobs until the original request is accounted for. A saved run ID resumes automatically. Following an interrupted file write, the workflow can reuse a matching file and checks the revision and contents before issuing a receipt. A conflicting file with different bytes requires investigation by the account owner.
