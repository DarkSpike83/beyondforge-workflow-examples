# Refresh only changed knowledge documents

Avoid reprocessing an entire export just because one page changed. This Python function for a Dify Code node compares document IDs and hashes under one source key. It returns a plan for review without modifying a knowledge base.

1. Prepare two metadata snapshots from authorized content using the same stable IDs, extraction method and text normalization. Hash the resulting UTF-8 bytes with SHA-256. The IDs may be opaque. Send no page text or URLs with private parameters.
2. Paste [changes.py](changes.py) in a Python Code node. Map two **string** inputs named `previous` and `current` from approved upstream exports. Output `decision` and `plan_json` as strings and `candidate_count` as a number. Connect those fields to an End node. Do not connect any delete operation.
3. Use [previous](previous.json) and [current](current.json) as strings. Expect two candidates (faq new and manual changed), one unchanged and one missing. Missing IDs and incomplete snapshots require review. Keep the approved baseline until the downstream work is independently verified.
4. Keep each snapshot within 200 entries and 50,000 UTF-8 bytes, subject to your platform’s lower limits. For larger sources compare the same disjoint partitions each time. Do not split snapshots across arbitrary pages.

Tested as Python with fixtures. Validate the node in an isolated installation before using private metadata. This is a standalone code example. No model, plugin, paid API or embedded credentials. For an optional source, see [extracting authorized website content](https://apify.com/beyondforge/website-content-extractor-for-rag-updates). Map your export to the sample first. Check the current plan and pricing separately.
