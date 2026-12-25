# Choose how often to run

[All products](README.md) · [Install a Make pilot](../make/paid-pilots/INSTALL.md) · [Pause and recover](../make/paid-pilots/RECOVERY.md)

## Check the source first

| When your source changes | Suitable route |
|---|---|
| A stable public XML URL you control | Merchant direct URL on Paid. Schedule each shop separately. |
| A fixed list of static product or article URLs | Price or Website Content in **Monitor** with a dedicated private history store and request queue. Keep each check separate. |
| A fresh Lighthouse measurement or RSS snapshot is required | Send current data from your CI, or roll forward the last complete feed checkpoint and UTC dates. A fixed input can go stale. |
| A new list, crawl, file, manifest or upload arrives | Start once per accepted revision. A schedule alone cannot find the next local file. Use a matching inbox workflow or your upstream system. |
| Greenhouse | Use authorized snapshots. Direct board monitoring requires permission and a separate live check. |
| Company registers | Keep the historical integrations paused. Verify individual company results on the official register. |

### Without Make

1. Open the Actor from the [catalog](README.md) in the account that will pay. Confirm the selected build, limits, authorization, price and available plan. Choose private storage. Run one appropriate small example under supervision. Check the actual result and charge.
2. Save your own [Task](https://docs.apify.com/platform/actors/running/tasks) for these settings. Do not schedule an identity Task from a Make pilot. When fresh input is automatic, go to **Schedules** in Apify Console. Choose one task, explicit timezone and a low frequency. Check the next run and monthly budget. If the interface requires excessive permissions, stop. Keep one scheduler per source.
3. [Apify scheduling](https://docs.apify.com/platform/schedules) runs in the cloud. Choose UTC for consistent daily boundaries. Account for daylight saving in local zones. Confirm frequency, run cap, concurrency and no automatic rerun. Disable the schedule to stop future starts. Check already started runs separately.
4. Save the original run ID and source revision privately. Verify the final dataset, files, receipts and billed events. On a timeout, look up the original run first. A completed report can cost money before you download it. Investigate missing or partial results before starting again.

## Budget before repeating

Multiply the event ceiling per job by expected starts per source and number of independent sources. For example, four daily Price reports at $0.12 cost up to $14.88 in events over 31 days. Four Merchant Make pilots at $0.91 per day have a combined estimate of $112.84. Each installation enforces its own limits. These examples do not enforce a shared monthly cap. Add tax, plans, automation credits and extra infrastructure where applicable. A service may require a full event ceiling for a preview even if no report event is due.

## API or Python

Each guide links the exact Actor. Use its **API** panel to find the current input and examples for your plan. Use a secret manager, a restricted credential for this Actor and a request header. Never put tokens in URLs or files. Limit storage access to the required run and authorized source. Use private files and explicit price ceilings. Do not retry an uncertain start.

For Python, use the [official client](https://docs.apify.com/api/client/python/docs/quick-start). Start with a read of an existing authorized run. This example does not start a job. Supply the authenticated synchronous [client](https://docs.apify.com/api/client/python/reference/class/RunClient) and original run ID from your application.

```python
def check_existing(client, original_id):
    run = client.run(original_id).get()
    if run is None:
        raise ValueError("Check access to this run.")
    found = run["id"] if isinstance(run, dict) else run.id
    if found != original_id:
        raise ValueError("Confirm the original account and run.")
    return run["status"] if isinstance(run, dict) else run.status
```

A successful status still needs output, ownership and accounting checks. Keep one durable reservation per job and retain the bound run through recovery. For professional workflows, allow only one worker per ledger. Review [run options](https://docs.apify.com/platform/actors/running), [permissions](https://docs.apify.com/platform/actors/development/permissions) and [event pricing](https://docs.apify.com/actors/monetize/pay-per-event) before automating.

## Which license applies?

The [repository license](../LICENSE) covers the distributed materials. The hosted Actors are separate services. Downloading these files provides no Apify credits or credentials. Use only your own accounts. Some operations require a paid plan. Make credits and Apify charges are separate.
