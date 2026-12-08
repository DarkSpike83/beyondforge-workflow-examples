# Deliver a Merchant feed check to Google Drive with Make

Download and open the accompanying HTML installer. It prepares a private copy for your Make team. Each new job reads the authorized Google Shopping XML feed, runs the checks and delivers a JSON report to the Google Drive folder you select. The report stays linked to the Make receipt and the Actor run.

## Set up once

1. Prepare a private Google Drive folder. Copy its folder ID from the end of its URL. Only store files intended for this workflow there.
2. Follow the existing Merchant setup to create your private Apify Task and the Make Data Store with the Merchant record structure. Select the limited Apify credential and keep the original price cap. The installer checks the public Actor identity, default build and event tariff before offering a download.
3. Enter the private folder ID and your authorized HTTPS feed in the installer. Import its JSON into a new inactive scenario. Bind the Google Drive modules to your Google account and **every Data Store module, including the upload reservation**, to the same private Merchant store. A connection can have broader access than the workflow uses. Check Google's consent screen for your account.
4. Choose the schedule and budget for your team. The small pilot handles feeds of up to ten offers. Make charges for the modules that run, including checks that find no new work.

## What arrives

Look in your Drive folder for `merchant-<run-id>.json`. The workflow reserves the upload, reads back the matching file and checks its contents before recording delivery. A repeated check can reuse the same file. If an upload result is uncertain, preserve the original reservation and check the folder and scenario history before any manual recovery.

In a Make Core test with a 57-byte synthetic report, first delivery used 10 credits and a repeat inspection used 8. This measurement covers the delivery test, including its two input modules. A complete feed check also uses Make credits for acquisition and processing and can incur Apify usage. The price for a complete job depends on the route actually executed.
