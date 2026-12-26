# Verify a download or build a kit

> **Use the check in your own kit for a personalized file.** Keep all choices unchanged. [Blank template check and recovery](../make/INSTALLATION.md).

Download one ZIP from the [catalog](README.md). Compare its SHA-256 with [the list for the same revision](download/SHA256SUMS.txt). Use a trusted repository copy. A checksum stored alongside a file checks consistency, not publisher identity. A browser cannot check its own authenticity. If versions differ, get one complete revision and check again.

On Windows use Get-FileHash with SHA256. On macOS use shasum -a 256. Extract the ZIP and open the one HTML document. Use a current desktop browser. It checks the embedded Make source against the original release fingerprint. No website account or server is needed to prepare files. Browser clipboard permissions vary. If copying is blocked use the selected text.

For maintainers, run `python start/build.py --check` from the repository with Python 3.10 or later. To update after review, run `python start/build.py` and check again. Text sources are normalized to LF. The builder reads the original opt-in blueprints, settings and comparison code in the classic setup page, sample files, release map and guide content. Never edit generated guides or ZIPs by hand. Update version, checks, release data and examples together. Recheck all links, both screen sizes, HOLD, START, recovery and private connections in an inactive copy. Avoid mixing revisions.

[Blueprints](https://help.make.com/blueprints) still need the customer's own accounts. A file comparison cannot confirm permissions, ownership, the identity behind connection numbers, a live URL, balances or whether your scenario is enabled. Confirm [settings](https://help.make.com/scenario-settings) and [store access](https://help.make.com/data-stores) in Make. The local CSV tool supports selected columns, UTF-8 and simple records. Complex exports and existing JSON inputs can still use the [classic installation](../make/paid-pilots/INSTALL.md).
Run `node start/test-columns.cjs` to check Supplier and Migration headings, ambiguous choices and unit preservation. For the standalone preview run `node supplier-workbench/test-preview.cjs`. These checks use synthetic data locally.
