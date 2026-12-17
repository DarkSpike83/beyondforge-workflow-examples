# Deliver a Google Shopping feed check to Google Drive with Make

[Download the Merchant 0.3.2 installer](merchant-google-drive.html) with **Download raw file** and open the HTML locally in a modern browser. It checks public Apify metadata over HTTPS. Your settings and any Make export you compare stay in your browser. Never enter a token here.

For up to ten offers, get a private JSON receipt with a review decision and a link to the offer results. The scenario reads your authorized, public HTTPS XML feed without redirects and writes to your private My Drive folder. It does not publish or edit offers.

**Before connecting anything** keep scheduling off. Use one new, empty scenario in HOLD. The price cap is USD 0.01 in Apify events per run, with one new job per UTC day. At the checked rates, one start and ten audited offers total USD 0.00905. Platform usage, Make checks and storage are separate. A cap cannot guarantee completion. Check the [current tariff](https://apify.com/beyondforge/merchant-feed-preflight) before activation.

## Set up once

1. Set Apify storage defaults to Restricted. Use the ID of your account or organization, the ID and short name of its private Merchant identity Task, the ID of a private Drive folder and a fixed feed URL without credentials or query parameters. Save your installation ID privately. When upgrading, use the original ID, the same folder and registry. Finish outstanding jobs in the original version before switching. Never operate both copies together.
2. Generate the JSON. Import it directly, save, reopen and export the untouched scenario. Compare that export in the same installer window. On **STOP** leave the scenario inactive. The comparison covers the flow and scenario settings before binding, ignoring canvas metadata. It cannot verify your connections or access rights.
3. On **MATCH**, bind every Data Store module, including the upload reservation, to one private Merchant store. Add text fields `operationKey`, `runRef`, `decision` and number fields `expected`, `delivered`, `flagged`. Use the [numbered JSON examples](strutture/merchant-feed-preflight) for Create JSON modules. Modules 4 and 8 use the same structure.
4. Connect your Google Drive modules. Review the scope of Google's consent. Use a restricted Apify credential with Read and Run on Merchant, access to the default storage of its own runs and Read on the identity Task. Use the Make API key connection for `api.apify.com` only, with Authorization and the Bearer prefix once. Keep feed module 51 and denial checks 610–612 anonymous.
5. Keep confidential data, sequential processing and commit after each module on. Keep commit trigger last, incomplete executions, data loss and retries off. Set errors before deactivation to one. Verify the same authorized URL in modules 1 and 51. After these checks, change only `state` in module 1 from `HOLD` to `ARMED`. Start with a synthetic feed, check again after completion for delivery, then recheck for duplicates before scheduling.

## Read and recover

Look for `merchant-<run-id>.json`. A reservation precedes upload. Completion requires one matching file, the expected SHA-256 and a byte-for-byte readback. A repeat can reuse the same receipt. If a check fails or an upload is uncertain, stop scheduling. Inspect the existing reservation, run and folder before recovery. Never clear a reservation or start a replacement job to resolve an uncertain upload.

An earlier Make Core delivery test with a 57-byte synthetic report used 10 credits on first delivery and 8 on repeat inspection, including two input modules. This is a delivery-only measurement. Acquisition and processing use additional credits.
