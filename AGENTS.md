# Lunar Shell development standard
- Target Windows 11 and PowerShell 7.6+. Preserve useful legacy commands through explicit compatibility adapters.
- Never auto-execute model output, elevate privileges, change execution policy or download executable dependencies without explicit authorization.
- Use paths relative to module root; store user state separately. Never commit secrets.
- Use MusicLocal design tokens in assets/design_tokens.json without changing color values.
- Support Russian and English. Provide progress for long operations and actionable errors.
- Use Pester and PowerShell AST parsing; test on Windows before release. Never claim unrun tests passed.
- Keep main stable; develop in feature branches. Preserve existing user profiles and provide rollback.

## Product priorities (mandatory)
1. Frictionless download, installation, updates and removal; no manual repository cloning or profile editing for end users.
2. Usability: discoverable commands, responsive interface, clear errors and accessible defaults.
3. Functionality and stability: regression tests, performance and data preservation.
4. Apply Lunar design, mascot, localization, documentation and ecosystem standards throughout.
Security and data preservation are non-negotiable release gates. Long-running PowerShell operations must report progress.

## Lunar UX — mandatory acceptance criteria
Default interface must be minimal and uncluttered, using exact MusicLocal color tokens. Reveal detailed diagnostics, command categories and advanced settings on demand. Keep startup and prompt compact; animations optional and non-blocking. Preserve discoverability through searchable help and grouped commands. No feature removal merely to simplify presentation: maintain a legacy capability inventory and verify parity before retiring legacy code. Use mascot and branding sparingly, not at the expense of readability. Validate common workflows and narrow terminal layouts before release.

## Windows and Android
LunarShell is a monorepo targeting Windows and Android/Termux. Follow docs/CROSS-PLATFORM.md for target layout, source provenance, platform separation, migration and release gates. Existing Windows-only requirements apply to the Windows implementation; Android uses its own runtime and tests. Preserve the Android source repository until migration and device acceptance are complete.

## Owner approval shorthand
`go` means the owner accepts the presented changes and authorizes proceeding to the next planned work block. It does not waive separate authorization for destructive or irreversible actions.

## Owner-directed delivery order
Complete source audit and inventory, merge Windows and Android into the monorepo, separate platform implementations, and conform architecture, branding, packaging and documentation to Lunar standards before functional improvements or new features. Preserve existing capabilities and data. Only migration-critical safety and compatibility changes are allowed before this gate. Record other findings in the backlog; do not activate unsafe legacy components during migration.


## Unified repository standard

Active Windows source: platforms/windows/src.
Active Windows packaging: platforms/windows/packaging.
Active Windows tests: platforms/windows/tests.
Android implementation: platforms/android.
Shared design, contracts and locales: shared/.

Legacy directories are immutable migration references.
Never automatically execute, package or install legacy sources.
Historical dump privacy review is mandatory before publication.
