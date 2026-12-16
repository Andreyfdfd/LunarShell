# Audit 07–08 — interface and foundation
Reviewed retrieved Windows foundation module, configuration, prompt, installer, launcher, CI workflow and Android fish-config/config.fish. Android termux-config/colors.properties returned 404; locate through full inventory.
## Android
Fish config uses legacy neon palette, hardcoded ESCANOR branding, synchronous git/date prompt, unconditional startup clear/banner/image/sysinfo/catalog, aliases requiring eza/bat, and wrappers that override clear/reset. Preserve features as optional views; use Lunar tokens and compact default startup. Check narrow terminals, missing dependencies and noninteractive shells.
## Windows foundation
Module exports present. Configuration reader validates known settings but no writer or recovery; prompt ignores configuration, hardcodes accent and replaces global prompt without restore. Installer stages files and validates manifest, but lacks reparse-point checks and does not package uninstaller. Launcher invoked with pwsh -File exits instead of retaining interactive session. CI uses winget conditional installation; verify actual runner version and test outcomes. Relative token/module paths must be updated atomically when moving into platform directories.
## Gate
No feature work before merge and Lunar standardization. Full tracked-tree inventory, pinned revisions, secret/license checks, remaining line review, CI results and local Windows/Android validation still required. No runtime tests or fixes performed.
