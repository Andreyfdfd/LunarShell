# Consolidated audit backlog
Owner decision: defer license selection. Preserve existing notices; public release requires license and third-party rights review.
## P0
AI execution and filesystem containment; archive restore validation and rollback; installer ownership and preservation of user configuration.
## P1
Atomic state writes; dependency separation and version pinning; verified updates and rollback; startup performance; network privacy and trust; safe command dispatch; backup integrity; alias ownership; diagnostic dump privacy.
## P2
Shared Lunar design, localization, documentation, ecosystem links.
## Dependency observations
Android install.sh installs broad Termux packages and Python libraries without version pinning, suppresses some failures, optionally compiles viu and downloads a model. Separate mandatory runtime from optional capability groups after migration. Actual imports and external commands require full reconciliation.
argonov-dump includes device model, Android version, date, registry and registered source files. Exclude dump from release packaging; preserve original history locally; actual dump context review pending.
## Coverage and gates
66 original tracked entries inventoried, 53 reachable commit snapshots screened for known secret formats, zero historical matches; one current false positive. This is not exhaustive. Reports 01–10 are targeted reviews, not proof of full line coverage. Complete remaining source review and dependency reconciliation before migration. No functional improvements before monorepo and Lunar standardization, except migration-critical safety. No original repository deletion.
