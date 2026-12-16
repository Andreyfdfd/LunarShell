# Comparative platform audit
Scope: static source review, not runtime verification. Windows legacy profile/install/prompt/AI and documentation; Android README, install.sh, uninstall.sh, update.sh, argonov, ai.py, passmanager.py, fish-config/config.fish, sysinfo.py, todo.py, notes.py, randomaudio.py, download_zone.py, utils.py and .gitignore.
## P0
- Android installer overwrites Fish and Termux configuration; uninstaller removes those files. Replace with isolated installation and reversible opt-in integration.
- Both AI implementations need typed permissions and scoped file operations; command filters are not a sandbox. Android supports disabling confirmation and sandbox.
- Android archive restore invokes tar through shell with user-selected path; validate archive members, links and destination, avoid shell interpolation.
## P1
- Android bulk dependency installation, unpinned Python packages, home-directory file scatter and in-place updates. Use minimal core, optional groups, isolated state, transactional upgrades.
- Android push uses git add .; restrict staged files and require explicit review. Never migrate user vaults, chats or secrets into source control.
- Password manager uses AES-GCM/PBKDF2; audit format, randomness, atomic writes, clipboard and backup before release.
- Windows hardcoded paths, profile mutation, startup loading and prompt overhead need replacement.
## P2
- Android modules use repeated Rich/prompt_toolkit styling and multiple bright colors; centralize exact Lunar design tokens and simplify narrow layouts.
- Android Fish aliases depend on external tools; detect availability and avoid replacing standard commands by default.
- Shared capability inventory: system diagnostics, AI, developer/Git, network, backup, utilities. Android-specific: notes, todo, password manager, music, downloader, RPG, crypto, art and package inventory. Windows-specific: CAD/CAM, Windows administration, processes, autostart, proxy and screenshot. Preserve useful capabilities through tested adapters; integrations with Lunar apps are optional, not silent replacements.
## Migration gates
Pin source revisions; inspect tracked files for secrets; preserve source history or verified snapshot; separate platform paths; run syntax and dependency checks, regression tests, clean install/update/uninstall and data migration tests on real devices. No legacy deletion until verified.
## Limitations
No complete line-by-line review, dependency vulnerability scan, runtime tests or CI verification yet. Findings are based on inspected source excerpts and documentation. No claim of exploitability or release readiness.
