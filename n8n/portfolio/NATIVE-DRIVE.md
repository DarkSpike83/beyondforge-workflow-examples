# Read a private Google Drive file in n8n

> **Modelli storici per Albo e RUI.** Lascia entrambi i workflow inattivi. Le copie qui descritte richiedono Albo 1.3.1 e RUI 0.3.1. Per i controlli societari consulta le guide [Albo](../../field-guides/albo-gestori-ambientali.md) e [RUI](../../field-guides/rui-ivass/guida-italiana.md).

Use a private Drive file as input to a Merchant feed audit, a supplier comparison, a migration audit or RSS monitoring. The installer uses native n8n nodes. Merchant writes to its private Data Table. The other three active variants retain the existing Dropbox output and need that connection for delivery.

Download this directory together with its `workflows` folder. Generate an inactive workflow using Python 3.10 or later. Supply the real file ID and its private parent folder ID. For Migration pass the observations as `--file` and the separate redirect map as `--map-file`.

```sh
python native_drive_input.py rss --folder YOUR_PRIVATE_FOLDER_ID --file YOUR_FEED_FILE_ID --output rss-drive.json
```

Import the resulting JSON into a new workflow. Follow the overview on the canvas to set up Apify, the Data Table and delivery. Select a Google Drive OAuth credential on the three HTTP requests per source file. Configure the allowed Google API domain and allow the n8n Code node to use the crypto module. Keep the configured file IDs stable and update the contents of the same files at the source. The workflow checks the parent, sharing, content revision, byte count and SHA-256 before processing. Inputs must be ordinary UTF-8 files of at most 2,500,000 bytes.

Six generated variants were imported into n8n Community 2.49.7. The common acquisition path read and validated a private synthetic RSS file from Google Drive. The nine original workflows and their respective Actor tests are documented in the portfolio guide. Compatibility with n8n Cloud and n8n 3 requires a separate engine test.
