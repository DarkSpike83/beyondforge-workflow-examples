# Stop a release if redirects fail review

Check a saved migration export in your trusted working directory. No live crawl or API access. With Node.js 20+ installed, open the package root and run `node action/check.cjs action/pass.json` for a passing case. Then run `node action/check.cjs migration/sample-100.json` to see why a release needs review.

To integrate, copy this action folder into an existing trusted checkout as `.github/actions/redirect-review`. On an isolated Linux runner with Node already installed and the approved checkout ready, add this step to a job you control.

```yaml
- uses: ./.github/actions/redirect-review
  with:
    snapshot: approved-exports/migration.json
```

Use a reviewed snapshot from the same workspace, up to 8 MB, in the [n8n input format](../migration/README.md). Never run untrusted checkout code with secrets. Only aggregate counts go to the log. Exit 0 means every route passed, 1 requires review and 2 means invalid input. Keep the signed-off export to repeat a check. The package includes a composite action definition with a locally tested command. No hosted execution is configured. Check your runner limits and costs before enabling it.
