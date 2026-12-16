# Lunar Shell 2.0 rebuild

- [ ] Foundation: portable module, configuration, theme, installer and rollback.
- [ ] Security: typed AI tools, scoped permissions, safe process execution.
- [ ] Port legacy system, network, dev, engineering and utility commands with regression tests.
- [ ] Performance: measure cold startup and prompt latency; lazy loading.
- [ ] Experience: original Lunar colors, bilingual help, terminal dashboard and mascot.
- [ ] Intelligence: LM Studio and Codex adapters.
- [ ] Ecosystem: optional app integrations.
- [ ] Release: Windows acceptance, signed or checksum-verified distribution, migration and uninstall.

Do not remove legacy implementation until feature parity is verified. Do not merge before Windows acceptance.

## Lunar UX — mandatory acceptance criteria
Default interface must be minimal and uncluttered, using exact MusicLocal color tokens. Reveal detailed diagnostics, command categories and advanced settings on demand. Keep startup and prompt compact; animations optional and non-blocking. Preserve discoverability through searchable help and grouped commands. No feature removal merely to simplify presentation: maintain a legacy capability inventory and verify parity before retiring legacy code. Use mascot and branding sparingly, not at the expense of readability. Validate common workflows and narrow terminal layouts before release.

## Windows and Android
LunarShell is a monorepo targeting Windows and Android/Termux. Follow docs/CROSS-PLATFORM.md for target layout, source provenance, platform separation, migration and release gates. Existing Windows-only requirements apply to the Windows implementation; Android uses its own runtime and tests. Preserve the Android source repository until migration and device acceptance are complete.

## Owner-directed delivery order
Complete source audit and inventory, merge Windows and Android into the monorepo, separate platform implementations, and conform architecture, branding, packaging and documentation to Lunar standards before functional improvements or new features. Preserve existing capabilities and data. Only migration-critical safety and compatibility changes are allowed before this gate. Record other findings in the backlog; do not activate unsafe legacy components during migration.
