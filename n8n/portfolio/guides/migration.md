# 301 redirect mapping and a release decision from crawl evidence

The release manager connects a redirect map and the site team's observed HTTP responses. The workflow compares successive audits, preserves the detailed trace and flags releases requiring review.

## Connect once

Publish the map from your deployment pipeline as a complete CSV with source and expected destination. Publish the observation CSV separately, on your own approved HTTPS endpoint. An existing Screaming Frog deployment can schedule a list-mode crawl covering the old URLs, new URLs and redirect targets. In its scheduling configuration export Internal → All as CSV, including Address, Status Code and Redirect URL. Deliver or atomically copy the completed CSV to your pipeline’s export endpoint on the always-on host. If multiple allowed domains are external to a crawl, combine the completed observations there or configure list mode for all mapped URLs. Map other crawler headers once. Use a separate source credential for the map if it uses a different origin. [Screaming Frog scheduling and exports](https://www.screamingfrog.co.uk/seo-spider/user-guide/general/)

## What the team receives

Before dispatch the workflow checks mapped URLs, approved hosts and evidence for each observed redirect destination. The Actor reports loops, unexpected destinations, missing permanent redirects and other findings supported by the supplied observations. The first audit establishes a reference. A changed complete export produces another report including the previous observations. HOLD_RELEASE identifies work for sign-off by the site owner.

## Limits and charges

Bring an existing crawler or CI job that records actual HTTP statuses and Location values. This workflow does not crawl the site. Automatic scheduling in a commercial crawler can require its own license. A customer’s existing HTTP test pipeline can publish the same CSV. The professional Apify report costs $2.75 per migration-audited event. One missing hop holds the job before dispatch. Include fully qualified or root-relative Location values on the explicitly authorized hostnames.

[Workflow JSON](../workflows/migration.json) · [Installation and recovery](../SETUP.md) · [Apify Actor](https://apify.com/beyondforge/migration-redirect-audit)

Synthetic examples: [redirect-map.csv](../examples/redirect-map.csv) · [observations.csv](../examples/observations.csv).
