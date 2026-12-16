# Lunar Shell — checkpoint 2026-12-16
Development paused by owner. Working branch feature/lunar-desktop; checkpoint base 87446b2dc288f993c7ae35d5196f9d6d99aa8946. Do not merge main or publish a release yet.
## Implemented
Unified Windows/Android history, shared Lunar design tokens, bilingual CLI foundation, responsive desktop frontend, Tauri host, ConPTY backend and provisional text terminal, read-only system/file/network panels, loopback LM Studio single-turn chat, searchable shared tools/ecosystem catalog. Browser demo uses synthetic data. GitHub Pages: https://andreyfdfd.github.io/LunarShell/.
## Verified versus pending
Earlier native builds at 767047f and 26f8f28 succeeded; earlier foundation, PowerShell and web preview checks passed. Latest full build not confirmed. CI concurrency and Rust cache added. No manual native or visual acceptance. No installer, no full legacy parity, no release-ready dependency lock. License decision deferred.
## Resume
Next go: Windows stabilization pass two. Inspect latest CI, fix compilation and frontend regressions, commit lockfile, improve ANSI terminal renderer and lifecycle, restore legacy capabilities safely, prepare installer and acceptance tests. See WINDOWS-RELEASE-GATE.md. Windows first, Android second. Android user's Termux is completely reset; assume no packages or config. No automatic model downloads. Shared web preview continues with Windows.
## Workflow
Direct GitHub work, no Codex or local testing until owner returns to PC. Preserve main and legacy history. Report actual test status and blockers. go authorizes next planned block, not destructive operations.
