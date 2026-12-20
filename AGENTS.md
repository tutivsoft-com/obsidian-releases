# Repository instructions

Follow [canonical RA1 instructions](D:/r/ghrepos/RA1/AGENTS.md).

This repository is `tutivsoft-com/obsidian-releases`; work directly on its verified `master` primary branch with matching origin upstream. Preserve existing source, assets, data and credentials. Do not use GitHub CI or deploy as part of source synchronization. Read README.md, VERSION, architecture.md and rahul_manifest.yaml before app work.

## Logging, crash reports and analytics

Preserve the original values supplied to local logs and outgoing reports, including Firebase Crashlytics, Datadog, Matomo and other providers. Never redact, mask, anonymize or replace those values. Keep user information and identifiers intact for customer analytics. Keep the actual error message, stack trace, source paths, line numbers, nested causes and diagnostic context intact for root cause analysis. Apply the same rule when saving, queuing, retrying or forwarding reports.

This rule governs the contents of existing reports. Keep collection settings, access controls and destinations unchanged. Do not add credentials or new data sources to reports.
