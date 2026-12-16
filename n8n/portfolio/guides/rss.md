# RSS feed monitoring with an article revision ledger

An editorial team follows an authorized public RSS 2.0 or Atom feed and receives a private record of what changed, including days when every tracked article was unchanged.

## Connect once

Enter the canonical HTTPS URL of an authorized feed and use an unauthenticated GET. The workflow reads the actual XML, checks the channel title or Atom identity and stable entry IDs, and stores the first valid capture in the private table. Keep the UTC timezone. Use a feed published on a stable URL without redirects.

## What the team receives

A later UTC date produces a comparison of the new XML with the last completed capture. The report lists new or edited articles and changed fields. A feed-window change is identified separately from an article deletion. A verified unchanged report advances the baseline without an email. Current-day polls skip a second comparison. Empty, malformed or conflicting feeds leave the baseline intact.

## Limits and charges

Free supports up to 25 entries, with up to 5,000 on the paying profile subject to source limits. The published rate is $0.001 per recorded change plus the published start rate. The workflow leaves the optional comparison charge switched off. Configure the per-run cap for the number of changes you want to cover. Failure to deliver or insufficient billing capacity preserves the previous baseline.

[Workflow JSON](../workflows/rss.json) · [Installation and recovery](../SETUP.md) · [Apify Actor](https://apify.com/beyondforge/rss-revision-ledger)

Synthetic examples: [sample-feed.xml](../examples/sample-feed.xml) · [sample-atom.xml](../examples/sample-atom.xml).

## Version and recovery

RSS Revision Ledger 0.3.1 uses a 120-second Actor timeout. A completed check with no changes is a valid delivery. Keep its saved baseline. If the run is still active, resume the saved ID on the next check.
