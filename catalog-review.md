# Catalog review, 17 December 2026

This fork contains a [data snapshot](architecture.md). It has no application screens. The two existing PNGs are repository assets.

Run [the checks](catalog.test.cjs) with `node --test catalog.test.cjs` from the checkout root. All five passed with Node.js 26.7.0.

- All ten root JSON files parsed.
- All 2,635 [plugins](community-plugins.json) had the required text fields, owner/repository format and unique IDs.
- All 405 [themes](community-css-themes.json) had the required fields, owner/repository format, unique names and supported modes.
- Both [submission links](README.md) matched the local catalog filenames.
- Stable and beta [desktop metadata](desktop-releases.json) used HTTPS and filenames matching the declared versions. No binaries or signatures were verified.

In separate in-memory checks, the suite rejected a duplicate plugin ID, an unsupported theme mode and the former singular theme filename. Running `bash start.sh` printed the catalog guidance and exited successfully.

One plugin display name repeats, two themes share a repository and one listed plugin lacks a statistics entry. These observations alone do not establish incorrect entries. No catalog or historical data was changed.

Local documentation targets resolved. The public links checked returned HTTP 200 after redirects. This does not verify access to restricted content or the availability of individual plugin and theme repositories.
