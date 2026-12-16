# Audit 01 — installation and startup
Static review of six complete legacy files (627 numbered lines including blank lines). No execution.
## Android (argonov-os)
- install.sh blob c03bd8684c005b19a3c870a6b9f1c8bad58e824d: P1 27–38 and 42–51 masked dependency failures and unpinned Python dependencies; P2 54–65 optional compilation in base install; P1 71–92 overwrite conflicts; P0 95–110 overwrite Fish/Termux configuration; P1 115–125 changes default shell without separate consent; P1 129–141 model download lacks integrity/completion validation; P2 150–153 unconditional storage request; P1 165–175 success without comprehensive validation.
- uninstall.sh blob 2593b3638faf0ae0dce6de41c216c36c7797b525: P0 27–41 deletes named files without ownership verification; P1 43–45 unchecked success.
- update.sh blob a9fdbe0f0cce0ab1d1542c366c81ffefb737a55f: P1 9–25 in-place update from main without rollback or validation.
## Windows (LunarShell main)
- install.ps1 blob 380704b94b3016464c6b7d1f992942ce2b056be8: P1 line 5 nonterminating errors; P1 20–23 fixed paths; P1 25–36 marker-only detection; P2 77–83 stale clone URL; P1 88–101 installation mutates source layout; P1 112–132 profile edit without backup; P1 134–151 execution policy change without separate consent; P1 153–165 parser errors discarded; P1 168–172 marker may be written after unhandled errors.
- profile.ps1 blob f43a3a58516420b3db74b8684a00141869bb74b5: P1 4–18 automatic dot-sourcing; P2 20–33 startup clutter and overhead.
- modules/core/prompt.ps1 blob 0e99342d78109803ad238a5c70c7ba7e5b0f1f6f: P2 7–13 synchronous Git and nested path detection; P2 58–61 idle time counted as execution; P1 63 late status capture; P2 68–69 path prefix boundary.
## Remediation
Isolated versioned installs, explicit optional integrations, ownership manifest, backup/rollback, verified artifacts, dependency groups, fail-fast validation, explicit module exports, lazy loading, minimal prompt and correct status/timing.
## Remaining
AI, data storage, backup/restore, remaining modules, new foundation, dependency and device tests. No source fixes or runtime verification in this audit.
