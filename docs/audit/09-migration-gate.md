# Migration audit gate
Windows main: 5bf775843772c7209995f3704d057ea82db38478
Android main: 2ae8cd68088c9f234f76b66ac541920bbbb38232
Foundation reviewed: 5960ba4a92929314f14f6613c8cca152b71e18ae
CI jobs for foundation commit: run 49772139099 sysinfo-validation success (parse and integration smoke); run 49772139037 windows success (PowerShell setup, parse and Pester step). Not a full platform acceptance test.
LICENSE, LICENSE.md and COPYING absent at inspected root paths of both main branches; README MIT statements do not resolve third-party rights. Verify complete trees and notices.
Windows .gitignore only sysinfo backups and .installed; Android ignores several private state paths but completeness not established.
## Outstanding mandatory gate
Connector lacks recursive tree retrieval in discovered actions. Use local read-only clones and git ls-tree at pinned refs, enumerate every tracked file including binaries, check license/notice and dependency manifests, scan current trees and history for secrets without publishing values, complete remaining source review, consolidate audit reports 01–08. Do not execute legacy code or merge before gate review. Preserve both originals and history; decide history import only after secret/license review. No feature development until monorepo and Lunar standardization.
