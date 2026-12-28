# Turn a response export into one audit input

A product can return 200 and still be the wrong product. Before paying, check whether you have enough evidence to compare the destination with your approved map.

[Download the local file checker](https://raw.githubusercontent.com/DarkSpike83/beyondforge-workflow-examples/main/start/crawl/Prepare.zip) · [Try the 100-route example](../migration) · [Read the audit guide](../guides/migration.md)

1. Extract the ZIP and open **Prepare.html** in a browser. It works offline. Use authorized public URLs without sensitive content. No account, upload, Make installation or payment is needed to prepare a file.
2. Select your approved map and your latest response table. To check a fix, use the same map, a fresh crawl and the earlier capture as file 3. Check dates before choosing. Both captures must cover every map source.
3. Press **Check my files**. Confirm the matched headings, file order and counts. Only response paths needed by the map enter the JSON. Unrelated columns and unrelated response rows are left out. A missing step stops the preparation. A real error or a loop can be evidence for the audit.
4. Save and review the input. If you choose a paid audit, replace the entire input in the [Actor](https://apify.com/beyondforge/migration-redirect-audit) JSON editor. Do not mix in demo fields. Check your paid plan, storage privacy, spending limit and price before starting. Keep the report and receipt private. For an interrupted job, look up the first run before starting a new one.

## File format

| File | Required columns | Example |
| --- | --- | --- |
| Approved map | Old URL, New URL | https://old.example/p, https://new.example/p |
| Response table | Address, Status Code, Redirect URI | https://old.example/p, 301, https://new.example/p |
| Another row in that table | Include the terminal response | https://new.example/p, 200, empty last cell |

The included CSVs demonstrate the column format using synthetic data. They are **custom input** if run on Apify. The example under [Migration](../migration) also works here using source/expected and url/status/location. The checker accepts UTF-8 CSV or TSV with a single comma, semicolon or tab separator, one header and no multiline cells. Keep original path case and trailing slashes. Export one row per address, with absolute targets for 301, 302, 303, 307 and 308 only. Include a blank target for terminal responses. Numeric Status Code takes priority over a textual Status column.

Use the documented [response fields](https://www.screamingfrog.co.uk/seo-spider/user-guide/tabs/) when available. This is a column-based import tested with synthetic tables. Export every hop and terminal response, including errors. Avoid the 3xx-only filter.

**Seeing Status Code 1 or Redirect URI 2?** The [All Redirects report](https://www.screamingfrog.co.uk/seo-spider/tutorials/audit-redirects/) spreads a chain across columns. Export Response Codes instead, with one row per address. Check that every hop and the final address appear, even if several routes share a page. Keep the approved map separate. Never guess a missing observation or treat a JavaScript or meta refresh as an HTTP redirect.

If two captures differ only in row order, host or scheme capitalization, default ports or an empty root path versus a single slash, use the latest capture alone. HTTP and HTTPS, path case, a trailing slash on a non-root path and different targets can change the outcome.
A summary with just Final Address and Final Status Code cannot prove intermediate hops. If all you need is a final target check, use a spreadsheet lookup against that summary. See the [migration tutorial](https://www.screamingfrog.co.uk/seo-spider/tutorials/how-to-use-the-seo-spider-in-a-site-migration/).

Limits are 5,000 map rows, 20,000 responses per capture, 20 hops, 8 MiB per local file and 4 MiB combined JSON with a small safety margin. Reports are limited to 6 MiB. This check cannot predict report size. Use full ASCII addresses, no credentials, query strings, fragments, dot segments, private hosts or client-side redirects. Never remove a meaningful query to pass validation. For different formats follow the direct Actor documentation.

**Price.** The built-in example on Apify has no report fee with paid demo off. Custom data requires a paid Apify plan. Each completed paid report costs USD 2.75 and can compare two existing captures. Two completed reports cost USD 5.50 in events. Allow for plan and other applicable costs. This local file never starts a run.

## Italiano

Estrai il pacchetto e apri Prepare.html. Seleziona la mappa approvata, le risposte HTTP più recenti e, se serve, la rilevazione precedente. Scegli Check my files, verifica le colonne e salva il JSON. Se trovi colonne numerate come Redirect URI 2, scegli invece Response Codes con una riga per indirizzo. Se le due rilevazioni sono equivalenti, usa solo la più recente. Se manca un passaggio, esporta anche le risposte intermedie e finali. I file restano sul dispositivo. La verifica locale è gratuita. Su Apify anche i CSV allegati sono dati propri e richiedono un piano a pagamento. Ogni rapporto completo costa 2,75 USD, oltre agli eventuali costi del piano. Per la prova senza tariffa usa solo la demo incorporata con pagamento disattivato.
