# Make automations for BeyondForge Actors

> **Check your edition first.** [Installation and recovery](../INSTALLATION.md). A blank template can be checked and repaired offline before you connect services. For a tailored file keep the matching installer and your original settings. Never replace a connected scenario with a blank file or reset the ledger to retry a job.

> **Existing installation?** [Keep your ledger and finish pending jobs safely](../STABLE.md). New jobs check a tested integration release, which can differ from the latest Store documentation. Keep scheduling off until checks pass.

> **Albo and RUI are paused in Make.** Keep previous scenarios off. All references to registry checks below are historical. For current Merchant, PDF and JSON pilots, [start with the installation check](direct/README.md).

Use the [Google Drive installer](drive-delivery/README.md) for Migration, RSS, PDF and HTML. The current generator also contains Supplier and JSON with tested integration references. These combinations need a private delivery check before scheduling. An earlier installation can still point to 0.1.1. For new jobs with Dropbox, use the [Supplier comparison](../professional-audits/README.md) or [JSON export](direct/README.md).

For your own Google Drive folder, follow the [Merchant report delivery guide](merchant-google-drive.md) and download the [private-copy installer](merchant-google-drive.html).

For custom supplier catalogs and website migration crawl exports, see the [professional audits with Dropbox delivery](../professional-audits/README.md).

Drop a document in your own Dropbox App Folder or point Make at a feed you maintain. Your Make team starts the work and delivers the result. No Python launcher or personal computer needs to stay online. These pilots cover the small jobs in the table.

| Pilot | What you supply | What you receive |
|---|---|---|
| [Google Shopping XML feed validator](https://apify.com/beyondforge/merchant-feed-preflight) | One stable, public HTTPS URL for a shop feed you control, up to 10 offers | A private Make receipt with the decision and a link to item-level results. Make reads the feed and sends offers inline. |
| [PDF to text API](https://apify.com/beyondforge/pdf-text-pages) | A digital PDF of up to 120,000 bytes in `/in/pdf-text-pages` | First-page text and a delivery receipt. Image-only pages need OCR outside this pilot. |
| [HTML to Markdown](https://apify.com/beyondforge/html-markdown-batch) | One HTML article of up to 8,000 bytes in `/in/html-markdown-batch` | A Markdown article and a receipt in your private folder. |
| [Nested JSON to CSV](https://apify.com/beyondforge/json-csv-export) | A JSON array of up to 15 records and 200,000 bytes in `/in/json-csv-export`. Choose your columns once. | A CSV with the selected nested fields. Quoted cells preserve embedded commas. |
| [Verifica iscrizione Albo Gestori Ambientali](https://apify.com/beyondforge/albo-gestori-ambientali) | Codice fiscale di una società, Task privata e date UTC | Rapporto in italiano sull’iscrizione e ricevuta. [Installazione](INSTALLAZIONE.md) |
| [Verifica iscrizione RUI](https://apify.com/beyondforge/rui-ivass-insurance-intermediaries) | Numero di iscrizione di una società assicurativa intermediaria, Task privata e date UTC | Rapporto societario in italiano e ricevuta. [Installazione](INSTALLAZIONE.md) |
| [RSS feed monitoring](https://apify.com/beyondforge/rss-revision-ledger) | A stable, authorized HTTPS feed and genuine snapshots on consecutive UTC days | A private comparison receipt, including a valid zero-change result. The pilot advances the baseline after verified delivery. Unattended recurring scheduling is still under validation. |

## Set up your private copy

1. Download [configura.html](configura.html) using GitHub’s **Download raw file** button and open it in a current browser. Select the Actor, then enter your Apify owner ID, private Task name, private Task ID and installation identifier. Keep the same installation identifier for every part of the same installation. The page checks the public Actor’s identity, default build and pricing. It sends only a public Actor lookup to Apify. Keep the generated files private.
2. Provide the authorized feed URL, company reference and dates, or CSV columns when prompted. Use a public feed under your control with no passwords, signed query strings or redirects. For the Italian registries, match the private Task input, build and options in the [Italian setup guide](INSTALLAZIONE.md). The Task for each pilot must belong to your account and point to its matching Actor.
3. Import **all** downloaded blueprints for your product in inactive, private Make scenarios. Albo and RUI each use setup, start and delivery. RSS uses seed and comparison. Each other product uses one scenario. If you start from a shared Make template, paste the configurator’s *first module settings* for the matching role in its first **Parse JSON** module. A fully configured blueprint download already contains these settings.
4. Bind your restricted Apify token in a Make HTTP v4 API-key connection restricted to `api.apify.com`. Use a private Make Data Store with text fields `operationKey`, `runRef`, `decision` and numeric fields `expected`, `delivered`, `flagged`. Reuse this store for all parts of one installation. Bind the required **Create JSON** structures using the [synthetic examples](strutture). Files are named after the module number. Match your own JSON export fields when defining its record structure. Restrict storage in Apify and limit access to authorized team members.
5. For Dropbox delivery, connect a scoped **App Folder** application with file metadata read and content read/write. Restrict its HTTP connection to `api.dropboxapi.com` and `content.dropboxapi.com`. Prepare private input folders before scheduling. Merchant delivers its receipt to Make and requires no Dropbox connection. Keep sequential processing enabled, retain input revisions until delivery, and keep personal information out of logs.
6. Run registry setup or RSS seed once. Choose a start time and a later delivery check in Make. Allow enough time for the Actor to finish. Limit file inboxes to 20 entries. Schedule only the jobs and checks you intend to pay for. A poll can cost Make credits even when there is no new file. Ordinary jobs require no copying of run IDs or receipts.

## Pricing and verification

The integration files are free under the repository’s [MIT license](../../LICENSE). Make credits and Apify usage accrue in your accounts. Each pilot uses an explicit Apify event cap of USD 0.01 per start, or USD 0.04 for RUI. This cap applies to chargeable Actor events. Check platform usage and your Make plan separately. A failed or ambiguous start leaves its reservation in place for reconciliation.

Cloud checks used a Free Apify caller. The file pilots handle one eligible job per UTC day. PDF and HTML start and same-run recovery were observed in the cloud. The combined filter was checked locally. A professional Paid run, OCR, large-batch performance and installation in every Make team are outside the evidence for these pilots. Stop timers before disconnecting a credential or removing a private store.

## Version and recovery

The [local installer](configura.html) checks Merchant 0.3.3 and JSON CSV Export 0.2.1 against the live build and price list. Merchant reads your authorized HTTPS feed. JSON reads one export from your Dropbox app folder. Start with an inactive scenario and keep the same private register and installation ID when recovering an existing job. The USD 0.01 event cap per start excludes Make credits and separate platform usage.

## When Make asks for a data structure

Only use this step if your blank workflow contains these **Create JSON** modules. Open the sample folder for [HTML](strutture/html-markdown-batch), [PDF](strutture/pdf-text-pages), [JSON](strutture/json-csv-export), [RSS](strutture/rss-revision-ledger) or [Merchant](strutture/merchant-feed-preflight). Keep the scenario off. In each relevant module choose a matching structure in your team or create one with **Add → Generate** from the matching sample. Check field names, types and arrays before saving. For JSON match the columns of your own synthetic example. Never use live records in the generator.

- Use the sample numbered 940 or 402 for the corresponding first envelope, then 56 for the input envelope.
- Use the same structure from `moduli-4-8.json` in **both** 4 and 8. Use 22 for the receipt. Follow the sample names for your exact version.
- On a connected copy, **Data structure: Value must not be empty** means the setup is unfinished. Stop, select the missing structures, save and reopen. A private Task that appears in the Console can still return 403 in Make. Verify the specific Task's read permission and the intended owner. Do not select an unrelated Task. If a temporary verification store is missing, use only a private resource the product guide accepts.
- For RSS keep two actual consecutive UTC observations. Never relabel a sample as an earlier capture.
