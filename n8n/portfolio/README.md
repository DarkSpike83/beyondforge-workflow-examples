# BeyondForge scheduled workflows for n8n

> **Modelli storici per Albo e RUI.** Lascia entrambi i workflow inattivi. Le copie qui descritte richiedono Albo 1.3.1 e RUI 0.3.1. Per i controlli societari consulta le guide [Albo](../../field-guides/albo-gestori-ambientali.md) e [RUI](../../field-guides/rui-ivass/guida-italiana.md).

Generate a workflow for a [private Google Drive input](NATIVE-DRIVE.md) using the native n8n nodes.

Choose the work you want to automate. Each guide includes the source to connect, the delivered result and the limits that matter before turning on the schedule.

| Workflow | What arrives |
|---|---|
| [Google Shopping XML feed validation](guides/merchant.md) | Daily SKU-level findings and a journal of new, fixed and withdrawn items |
| [Supplier price list comparison](guides/supplier.md) | A purchasing report comparing two successive lists from the same supplier |
| [301 redirect mapping](guides/migration.md) | A release decision based on your redirect map and the HTTP responses observed by your crawler |
| [RSS and Atom feed monitoring](guides/rss.md) | New and edited articles, the fields that changed and a record of unchanged checks |
| [Verifica iscrizione Albo Gestori Ambientali](guides/albo.md) | Un rapporto in italiano sulle società presenti nell’elenco aziendale |
| [Verifica iscrizione RUI](guides/rui.md) | Un riscontro societario e l’indicazione delle posizioni da approfondire |
| [PDF to text](guides/pdf.md) | An index of the extractable text on each digital PDF page |
| [HTML tables to Markdown](guides/html.md) | Versioned Markdown documents delivered to a private folder |
| [Nested JSON to CSV](guides/json.md) | A checked CSV and a receipt describing changes to its columns |

Import the selected JSON into a new, inactive workflow. Merchant uses its own guide. Other workflows share the [setup and recovery guide](SETUP.md) or the [guida italiana](CONFIGURAZIONE.md). The examples use synthetic data.

The reference engine is self-hosted **n8n Community 2.49.7**. In the original test, all nine workflows completed scheduled checks against real Apify accounts in that engine. Merchant kept its report in a private Data Table. The other eight delivered files to a private Dropbox App Folder. The two professional workflows ran on the publisher's Creator account. Customers connect their own accounts and are billed under the Actor terms. n8n 3, n8n Cloud and each customer’s production credentials require separate validation. The workflow examples are available under the repository’s MIT license. Apify lists its own processing charges in each Actor’s Store page.
