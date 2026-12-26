# Make workflows for ecommerce, files and reporting

> **New Make installation?** [Download the offline installation checker](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/make/check-installation.html) and open the HTML file on your computer. Choose your template, download its original and import into a blank, inactive scenario. Save, reopen and check its export before connecting anything. No JSON editing. [Already connected?](STABLE.md#already-installed)

> **Existing installation?** [Keep your ledger and finish pending jobs safely](STABLE.md). New jobs check a tested integration release, which can differ from the latest Store documentation. Keep scheduling off until checks pass.

> **Choose a result, then choose your route.** For one job, start on Apify. For repeat work choose an individual Make kit with the blueprint inside, a native schedule, n8n where available, or the API. [All 21 guides](../start/README.md) · [Download all 14 controlled Make pilots](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/download/BeyondForge.zip) · [Costs and scheduling](../start/REPEAT.md) · [Italiano](../start/ITALIANO.md)

> **[Explore 14 controlled paid pilots for Make](paid-pilots/README.md)** · Check your own feed, compare supplier lists or deliver changed pages. Review costs offline and import with spending disabled. Independent paid delivery is still unverified.

## Start with a verified direct download

**The current links for Merchant 25899, Supplier 25894 and Invoice OCR 25895 check the tested releases below.** A copy you saved earlier can still check a different build. Keep its ledger and recover open work before an optional migration. A template link does not update installed copies.

| Your next decision | Direct Make guide | Apify event limit per run |
|---|---|---:|
| Find offers to fix before sending a Google Shopping feed | [Merchant 0.3.3 · small XML check](customer-automations/direct/README.md) | $0.01 |
| Compare the previous and current price lists from one supplier | [Supplier 0.2.5 · professional report](professional-audits/README.md) | $0.85 |
| Flag a line that fails invoice arithmetic | [Invoice OCR 0.3.9 · one PNG preview](verified-previews/README.md) | $0.12 ceiling, no report fee expected in preview |

Download the original JSON and the [offline checker](check-installation.html). Save an empty, inactive copy in Make, reopen it and check the untouched export before adding data. Make credits and separate platform costs can apply. The starter files and installation settings were checked on 26 December 2026.

## Turn a private export into a checked delivery

For a new installation use the offline tool above. The links below also let you explore the templates in Make while library review is pending. A private copy made from a template can reset privacy, ordering, error and commit settings, even if the original looks correct. Keep that copy inactive and unconnected.

| Decision and Make link | Sample input file | Private delivery | Make credits first / same file | Apify event cap (USD) |
|---|---|---|---:|---:|
| [Check a product image against its SKU](https://www.make.com/en/integration/25973-deliver-a-verified-sku-image-preview-zip-and-manifest-to-dropbox?templatePublicId=25973) | `catalog-preview.json` | ZIP, manifest and receipt | 35 / 13 | 0.79 |
| [Review low ratings after a Google Play release](https://www.make.com/en/integration/25974-compare-google-play-releases-and-save-an-app-review-analysis-in-dropbox?templatePublicId=25974) | `catalog01-reviews.json` | HTML version comparison | 39 / 8 | 0.09 |
| [Check a Lighthouse CI performance budget](https://www.make.com/en/integration/25975-check-a-lighthouse-ci-performance-budget-and-save-a-private-pdf?templatePublicId=25975) | `catalog01-lighthouse.json` | PDF for the release team | 37 / 8 | 0.19 |
| [Prepare responsive WebP images](https://www.make.com/en/integration/25976-create-responsive-webp-images-and-a-srcset-zip-from-one-dropbox-png?templatePublicId=25976) | `catalog01-product.png` | ZIP with variants and srcset | 37 / 7 | 0.09 |
| [Check US phone formats and duplicate contacts](https://www.make.com/en/integration/25977-format-us-phone-numbers-and-review-duplicate-crm-contacts-in-dropbox?templatePublicId=25977) | `catalog01-contacts.csv` | HTML import review | 37 / 7 | 0.09 |
| [Compare Greenhouse posting snapshots](https://www.make.com/en/integration/25978-compare-greenhouse-job-board-snapshots-and-save-posting-changes-in-dropbox?templatePublicId=25978) | `catalog01-board.json` | CSV of posting changes | 35 / 8 | 0.15 |
| [Verify downloads and package changed files](https://www.make.com/en/integration/25979-verify-a-bulk-file-download-and-deliver-a-zip-of-changed-files-to-dropbox?templatePublicId=25979) | `catalog01-files.json` | ZIP of files | 37 / 8 | 0.09 |
| [Review stock quantities](https://www.make.com/en/integration/25982-validate-stock-csv-quantities-and-quarantine-invalid-rows-in-dropbox?templatePublicId=25982) | `catalog01-stock.csv` | HTML review | 37 / — | 0.39 |
| [Review duplicate SKUs](https://www.make.com/en/integration/25983-check-csv-duplicates-by-sku-and-hold-conflicting-stock-rows-in-dropbox?templatePublicId=25983) | `catalog02-stock.csv` | HTML review | 37 / — | 0.99 |

A dash means no repeat measurement is quoted here. Use separate streams for the two stock checks. For a synthetic first check, save the following as UTF-8 CSV using the name for the selected template. Check quantities in the first workflow. In Duplicate Review, inspect the repeated BZ2 and the conflicting CC3 before importing.

```csv
sku,qty
AX1,6
BZ2,3
BZ2,3
CC3,5
CC3,9
```

These are measured examples. The previews request zero paid report events. The cap bounds Actor charges per run. Make credits, Apify resources and storage still apply. Timing and recovery can change usage. Use an authorized sample first. For larger jobs, check the selected Actor's professional limits and pricing separately.

### Check the installation before connecting accounts

1. Choose your template in the offline tool. Download the original and **Import blueprint** into a new inactive scenario. Leave all accounts disconnected.
2. Save, reopen in Edit and export the blueprint. Check that file locally. **Ready to configure** means the file matches the reference. If Make says **Save anyway**, continue only for expected empty connections, data stores or structures in a blank copy.
3. **Settings need repair** means the tool recognizes the file. Download the corrected blueprint and repeat steps 1 and 2 in another empty scenario. For any other warning leave that copy off. Never copy a connected file into a fresh scenario to bypass a warning.
4. Bind only the resources in your product guide. [Review the settings](INSTALLATION.md#after-connecting) again. Keep scheduling off until a synthetic test, its receipt and duplicate protection have been checked. The tool cannot start or change a Make scenario.

**SKU image handoff** has its own [setup, sample and recovery guide](product-image-preview/README.md).


### Connect one file input for the other eight rows

1. Choose a private Dropbox App Folder. Put the complete file at its root. The full filename includes your stream prefix even if Make shows only the suffix. For example, stream `catalog01` reads `catalog01-contacts.csv`. Use a separate stream per feed and one writer. Each input must stay in place until the receipt is saved.
2. Bind every record module to one private Make Data Store with text fields `decision`, `operationKey`, `runRef` and a numeric field `expected`. Keep the records across runs and watch available space.
3. Connect the Dropbox file requests to your App Folder OAuth connection limited to `content.dropboxapi.com` with file read and write access. For authenticated Apify requests use a restricted HTTP credential limited to `api.apify.com`, with Read and Run on the selected Actor and access to its runs' default storage. Set the Authorization header with the Bearer prefix once in the credential manager. Keep the three anonymous storage checks unauthenticated. Require private default storage.
4. Open the first setup module. Enter your 17-character Apify owner ID as `owner`, a unique `stream` of 8–32 lowercase letters and digits starting with a letter, and the last permitted UTC day as a number in `untilUTC` (YYYYMMDD). For downloads, also set `host` to the exact authorized domain. Keep secrets out of this module.
5. Check prices and permissions. Only if you have the rights to process the input, set `authorized` to `YES` and change `access` from `HOLD` to `PREVIEW`. Run once. Look for a file beginning with your stream and `-preview-` followed by the run ID. Confirm the verified delivery record and return to idle before choosing a schedule.

**Recovery.** Identical bytes under the same stream reuse the existing reservation. Even whitespace changes create a different job. If the record says `BOUND`, use the same scenario and records to finish the saved run. If it says `START_UNKNOWN` or a reservation has no confirmed run ID, stop and reconcile with Apify first. Never clear a reservation or turn on automatic retries. If delivery finds a different file under the same name, stop and inspect the conflict.

### Try a small input

Use UTF-8 without a byte order mark, LF line endings and at most 120,000 bytes for the text files. Save only the contents inside a code block. JSON inputs contain the data object alone. Keep real customer information private. Each sample below uses the example stream `catalog01`.

For the **WebP** workflow, download [the sample jar](../file-prep/examples/sample-jar.png) as `catalog01-product.png`. Use one authorized PNG up to 2,000,000 bytes. The workflow requests widths of 240 and 480 pixels.

<details>
<summary>catalog01-contacts.csv · US CRM import · up to 25 rows. The repeated number is intentional. This checks format and duplicates only.</summary>

```csv
id,phone
A-1,202-555-0101
A-2,202.555.0190
A-3,202-555-0101
```

</details>

<details>
<summary>catalog01-reviews.json · Google Play · compare de-identified releases from your own export. The sample includes two low ratings awaiting replies.</summary>

```json
{
  "package": "com.example.reader",
  "current": [
    {
      "version": "205",
      "key": "5feceb66ffc86f38d952786c6d696c79",
      "answered": false,
      "stars": 1,
      "updated": 1796100000000
    },
    {
      "version": "205",
      "key": "6b86b273ff34fce19d6b804eff5a3f57",
      "answered": false,
      "stars": 1,
      "updated": 1796100000001
    },
    {
      "version": "205",
      "key": "d4735e3a265e16eee03f59718b9b5d03",
      "answered": false,
      "stars": 5,
      "updated": 1796100000002
    },
    {
      "version": "205",
      "key": "4e07408562bedb8b60ce05c1decfe3ad",
      "answered": false,
      "stars": 5,
      "updated": 1796100000003
    },
    {
      "version": "205",
      "key": "4b227777d4dd1fc61c6f884f48641d02",
      "answered": false,
      "stars": 5,
      "updated": 1796100000004
    },
    {
      "version": "204",
      "key": "ef2d127de37b942baad06145e54b0c61",
      "answered": false,
      "stars": 5,
      "updated": 1796100000005
    },
    {
      "version": "204",
      "key": "e7f6c011776e8db7cd330b54174fd76f",
      "answered": false,
      "stars": 5,
      "updated": 1796100000006
    },
    {
      "version": "204",
      "key": "7902699be42c8a8e46fbbb4501726517",
      "answered": false,
      "stars": 5,
      "updated": 1796100000007
    },
    {
      "version": "204",
      "key": "2c624232cdd221771294dfbb310aca00",
      "answered": false,
      "stars": 5,
      "updated": 1796100000008
    },
    {
      "version": "204",
      "key": "19581e27de7ced00ff1ce50b2047e7a5",
      "answered": false,
      "stars": 5,
      "updated": 1796100000009
    }
  ],
  "rightsConfirmed": true,
  "focus": "205",
  "reference": "204",
  "minCount": 5
}
```

</details>

<details>
<summary>catalog01-lighthouse.json · Lighthouse CI · use three existing observations for one page. This workflow does not visit the site.</summary>

```json
{
  "current": [
    {
      "lighthouseVersion": "12.0.0",
      "requestedUrl": "https://example.invalid/catalog",
      "finalUrl": "https://example.invalid/catalog",
      "fetchTime": "2026-01-01T08:00:00Z",
      "configSettings": {
        "formFactor": "mobile"
      },
      "categories": {
        "performance": {
          "score": 0.89
        }
      },
      "audits": {
        "largest-contentful-paint": {
          "numericValue": 1800
        },
        "cumulative-layout-shift": {
          "numericValue": 0.07
        },
        "total-blocking-time": {
          "numericValue": 140
        },
        "total-byte-weight": {
          "numericValue": 1100000
        }
      }
    },
    {
      "lighthouseVersion": "12.0.0",
      "requestedUrl": "https://example.invalid/catalog",
      "finalUrl": "https://example.invalid/catalog",
      "fetchTime": "2026-01-02T08:00:00Z",
      "configSettings": {
        "formFactor": "mobile"
      },
      "categories": {
        "performance": {
          "score": 0.65
        }
      },
      "audits": {
        "largest-contentful-paint": {
          "numericValue": 3200
        },
        "cumulative-layout-shift": {
          "numericValue": 0.12
        },
        "total-blocking-time": {
          "numericValue": 350
        },
        "total-byte-weight": {
          "numericValue": 2400000
        }
      }
    },
    {
      "lighthouseVersion": "12.0.0",
      "requestedUrl": "https://example.invalid/catalog",
      "finalUrl": "https://example.invalid/catalog",
      "fetchTime": "2026-01-03T08:00:00Z",
      "configSettings": {
        "formFactor": "mobile"
      },
      "categories": {
        "performance": {
          "score": 0.89
        }
      },
      "audits": {
        "largest-contentful-paint": {
          "numericValue": 1800
        },
        "cumulative-layout-shift": {
          "numericValue": 0.07
        },
        "total-blocking-time": {
          "numericValue": 140
        },
        "total-byte-weight": {
          "numericValue": 1100000
        }
      }
    }
  ]
}
```

</details>

<details>
<summary>catalog01-board.json · Greenhouse · compare supplied snapshots from one authorized board. The sample shows a posting disappearing and returning.</summary>

```json
{
  "board": "demo-east",
  "demo": true,
  "snapshots": [
    {
      "date": "2026-01-01",
      "meta": {
        "total": 2
      },
      "jobs": [
        {
          "id": 2,
          "title": "Analyst",
          "absolute_url": "https://example.invalid/careers/2",
          "location": {
            "name": "London"
          }
        },
        {
          "id": 3,
          "title": "Analyst",
          "absolute_url": "https://example.invalid/careers/3",
          "location": {
            "name": "London"
          }
        }
      ]
    },
    {
      "date": "2026-01-02",
      "meta": {
        "total": 1
      },
      "jobs": [
        {
          "id": 2,
          "title": "Analyst",
          "absolute_url": "https://example.invalid/careers/2",
          "location": {
            "name": "London"
          }
        }
      ]
    },
    {
      "date": "2026-01-03",
      "meta": {
        "total": 1
      },
      "jobs": [
        {
          "id": 2,
          "title": "Analyst",
          "absolute_url": "https://example.invalid/careers/2",
          "location": {
            "name": "London"
          }
        }
      ]
    },
    {
      "date": "2026-01-04",
      "meta": {
        "total": 2
      },
      "jobs": [
        {
          "id": 2,
          "title": "Analyst",
          "absolute_url": "https://example.invalid/careers/2",
          "location": {
            "name": "London"
          }
        },
        {
          "id": 3,
          "title": "Analyst",
          "absolute_url": "https://example.invalid/careers/3",
          "location": {
            "name": "London"
          }
        }
      ]
    }
  ]
}
```

</details>

<details>
<summary>catalog01-files.json · Bulk download · two public sample images with SHA-256. Set host to raw.githubusercontent.com for this example.</summary>

```json
{
  "site": "raw.githubusercontent.com",
  "rightsConfirmed": true,
  "files": [
    {
      "id": "jar",
      "url": "https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/file-prep/examples/sample-jar.png",
      "expectedSha256": "50cf4213748b76b29cf2143f5ce213e23dab993593a3b15e3fac3287ed84fde0"
    },
    {
      "id": "invoice",
      "url": "https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/invoice-ocr/sample.png",
      "expectedSha256": "270e55ddc5d0fa8ef1a372131de187f34b24cef01bb41a8891421c6c9b49cd29"
    }
  ]
}
```

</details>

## Earlier downloads and the Merchant feed validator

**Installation coverage** · The [offline checker](check-installation.html) includes 19 original Make starters, including the seven [file examples](verified-previews/samples/README.md). It also recognizes supported untouched direct files, the standalone receipt and the 14 unconfigured [paid pilots](paid-pilots/README.md). A tailored file needs its own installer. [What the check covers](INSTALLATION.md).

For a first run with synthetic data, [try invoice review, product price tracking or RAG updates in Make](verified-previews/README.md). Generate a private blueprint offline and verify the result in your own account. The preview has no report event fee. Platform usage still applies.

For catalog photography, the [SKU image preview workflow](product-image-preview/README.md) delivers one authorized product image, a ZIP, a manifest and a verified receipt to a private Dropbox App Folder.

Use this integration when your shop or agency exports an updated catalog before sending it to Google Merchant Center. It checks a fixed snapshot, compares the returned product IDs with the export and sends Make a small receipt. A price error on one product can hold the entire export for review. Your team decides whether to upload it.

The Python client runs on **your own persistent runner** and starts [Merchant Feed Preflight](https://apify.com/beyondforge/merchant-feed-preflight). Make receives and stores its verified decision. The catalog remains in the systems that perform the audit. The Make receipt contains hashed identifiers, counts and a decision. Keep the working directory and the hosted Actor’s dataset private. Run one journal per organization on durable local storage and restrict access to its service account. Back it up consistently, including any SQLite sidecar files. Restoring an old journal may forget a previously billed run. Reconcile recent runs before enabling the restored launcher.

## Try the offline example

Use Python 3.10 or later. From this directory, run:

```sh
python -m unittest -v test_merchant_make
```

The fixture [sample-offers.json](sample-offers.json) contains one synthetic mug. Its sale price exceeds its regular price. The expected decision is `HOLD_EXPORT`. A catalog that passes the implemented checks produces `READY_FOR_REVIEW`. Google makes its own approval decision. The offline suite uses no provider credentials and makes no billable calls.

## Set up your copy

1. Import [merchant-feed-validation.blueprint.json](merchant-feed-validation.blueprint.json) into an empty Make scenario in your organization. Bind new resources in your copy and keep the scenario inactive until you finish setup.
2. Create a **Custom webhook** with API-key authentication. Define the eight receipt fields in [webhook-schema.json](webhook-schema.json). Set `schema`, `receiptId`, `runRef`, `operationKey` and `decision` as text, and `expected`, `delivered` and `flagged` as numbers. Treat the webhook URL and its key as secrets.
3. Create a **private Data Store**. Use `receiptId` as the record key and bind the six data fields shown in the imported module. Preserve their names and types. A delivery of the same receipt writes the same key. Bind the Webhook Response module, which acknowledges that ID and decision as JSON after storage. Leave sequential processing off for the synchronous response. If you receive Make’s generic “Accepted” response, the client keeps delivery pending.
4. Create an existing private working directory on your persistent runner. Use the same SQLite database for all workers handling this organization and export stream. Avoid synchronizing the journal through shared file folders or using independently copied databases. Keep catalog data, webhooks and logs out of Git.
5. Configure `CUSTOMER_APIFY_TOKEN`, `CUSTOMER_MAKE_WEBHOOK` and `CUSTOMER_MAKE_WEBHOOK_KEY` through your runtime's secret store. The Apify identity must be able to run Merchant and read the run, its dataset and summary. For more than 25 offers, the client also checks the paying status of that same account. Test the inbound webhook with a synthetic receipt in Run once before enabling any production trigger.

When you use an existing **Team Template**, the editor can retain settings from before the import. Open **Set up a template → Show advanced settings**. Set **Process data in order** to **No** for the synchronous response and **Keep data confidential** to **Yes**. In the wizard, prompt for the customer's own webhook and data store and leave **Use as default value** off for both. Save, close, and reopen the template. Check those two settings and both bindings again. If Make still reports an incompatible response configuration, resolve it before publication. Verify in a private scenario by sending a synthetic receipt twice. Both replies must return the same ID and decision, with exactly one record in the data store after replay.

## Audit one immutable export

On a Windows runner that uses the Windows certificate store, install the optional `truststore` package in the same Python environment (`python -m pip install truststore`). The integration can then verify the Apify and Make HTTPS certificates with Windows. If certificate validation fails, correct the trust configuration before retrying. A pending receipt can be delivered separately without starting the Actor again. [Truststore on PyPI](https://pypi.org/project/truststore/)

Pass a JSON object to `--input`. Put the product array in `offers`, as in the sample file. For an RSS catalog, put the complete XML document in the `feedXml` string instead. Each offer needs one explicit product ID. Set `--expected` to the number of distinct IDs in the original export. If your upstream feed is a URL, save a fixed snapshot in your own environment first. An export with duplicate, empty or unsupported IDs is held before dispatch.

The template is free. Hosted runs can incur charges. At the checked price, a start costs USD 0.00005 at 256 MiB and 1,000 delivered offer audits cost USD 0.90. A 5,000-offer export costs USD 4.50005 nominally if all rows are delivered. A single-offer audit costs USD 0.00095 nominally. Make credits are separate. The launcher checks the current Actor identity, rate and budget before starting. [Current Apify pricing](https://apify.com/beyondforge/merchant-feed-preflight/pricing)

The following command starts a real audit on your own account. Create the private `state` directory first. The sample cap is for the one-offer example.

```sh
python merchant_make.py audit --workspace ./state --scope demo-feed --export-id catalog-001 --input sample-offers.json --expected 1 --max-usd 0.01 --accept-cloud-run
```

Send the resulting receipt to your own bound Make scenario:

```sh
python merchant_make.py deliver --workspace ./state --scope demo-feed --export-id catalog-001 --send-to-make
```

Use the same scope, export ID, input and cap after a timeout. Retries with a recorded run ID resume reading. If the start request might have reached Apify but no run ID was saved, the client stops. Reconcile the run and billing in your own Apify Console before proceeding. Deleting the journal or changing the export ID can start a second paid run. A failed Make acknowledgment is recoverable by repeating only `deliver`; it never starts the Actor. A partial result or a different set of IDs keeps the export on hold. Your export process can pass a stable sequence into this same client for each new catalog. No scheduler is installed.

On Make Free the documented allowance is 1,000 credits per month and one 1 MB Data Store. Plan retention or archival for your own receipts before it fills. Make sharing leaves each recipient responsible for binding their own credentials and data structures. [Data Store limits](https://help.make.com/l6du-data-stores) · [Scenario sharing](https://help.make.com/scenario-sharing) · [Webhook idempotency and recovery](../n8n/tutorials/webhook-idempotency.md)

## Files and hosted services

The [repository materials](../LICENSE) are available under the MIT license. Downloading them gives you no Apify credits or credentials. Use your own accounts. Some operations need a paid plan. Event charges for hosted processing, Make operations and service plans are separate. A preview can consume credit. Check your account limits before starting.
