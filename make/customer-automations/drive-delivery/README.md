# Deliver reports to a private Google Drive folder in Make

> **Keep the generated copy inactive.** The current bases use tested integration releases for Supplier (0.2.5 reference) and JSON (0.2.1 reference). An older installation can still check 0.1.1. These routes have local generation checks. Verify a complete private delivery and the receipt in your own setup before scheduling. [Keep an existing ledger](../../STABLE.md).

Use your own Google Drive folders to receive supplier comparisons, redirect reports, RSS revisions, extracted PDF text, CSV or Markdown. Each new job uses the original Actor and its existing tariff. The delivery checks the file after uploading and looks up the same reservation if the job is seen again.

## Set up once

1. Download this directory, including `make-bases`. Install Python 3.10 or later if it is unavailable. Python generates the local installer once. Make runs the installed scenarios with the computer switched off.
2. Create separate private input and output folders in your Drive. Copy the folder IDs from their URLs. For Supplier or Migration, place the professional workflow's existing input JSON in the input folder. For RSS, use the feed XML. Update these two inputs as revisions of the same file. For PDF, JSON and HTML use new files in the input folder, with at most 20 entries per scan.
3. Generate an installer. Substitute your own identifiers. For Supplier, Migration and RSS include the file ID with `--file`. For PDF, JSON and HTML omit that option.

```sh
python configure_drive.py rss --input-folder YOUR_INPUT_FOLDER_ID --output-folder YOUR_OUTPUT_FOLDER_ID --file YOUR_FEED_FILE_ID --save install-rss.html
```

4. Open the saved HTML locally. Select your account profile, enter the requested identifiers and check the displayed price and spending limits. Download each offered scenario blueprint. Import each into a new inactive scenario in your Make team.
5. In Make connect the Google Drive modules to the account that owns both folders. Bind Apify requests to your restricted Apify credential and the Data Store modules to your private journal with the fields in the [customer setup guide](../README.md). Check the scenario settings before enabling a schedule.

## What to check on the first job

Start with a small file you can recognize. Open the resulting artifact in the output folder. Reprocessing the same delivery should preserve its file ID, content revision and SHA-256. The delivery accepts individual outputs up to 4 MiB. A changed or shared folder, conflicting content or uncertain upload stops the affected route. Preserve the journal and reconcile the existing file before considering another job. Migration requires a professional Apify profile. RSS comparisons use genuine UTC dates.

The shared delivery component was run twice in Make Core with six synthetic artifacts. Independent readback confirmed unchanged bytes and content revisions. The Actor processing paths were tested separately. The module count and credits for a complete customer job depend on the input and route.

[After connecting](../../INSTALLATION.md#after-connecting) compare your saved settings and the generated flow with the same setup. An unconfigured gallery reference cannot verify a personal Drive destination.
