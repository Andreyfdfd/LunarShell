# Lunar Shell cross-platform architecture
## Sources
Windows: existing LunarShell repository. Android: https://github.com/Andreyfdfd/argonov-os (README v1.3.0; Termux/Python). Source repository must remain intact until migration and acceptance.
## Target layout
platforms/windows/ — PowerShell module, packaging, Windows tests.
platforms/android/ — Python/Termux modules, packaging, Android tests.
shared/design/ — exact MusicLocal tokens and approved assets.
shared/contracts/ — versioned command identifiers, configuration schemas and capability declarations.
shared/locales/ — ru/en resources.
docs/ and .github/workflows/ — common documentation and independent platform pipelines.
Current src/, assets/, packaging/ and tests/ remain transitional until paths and CI are migrated together.
## Principles
Shared UX, not forced shared runtime. Platform adapters expose only supported capabilities. No root requirement, automatic elevation, mandatory AI downloads or destructive profile replacement. Minimal startup, searchable help, optional advanced modules. Preserve feature inventory and user data; sensitive data remains local and excluded from Git.
## Migration
1. Inventory both repositories and pin source commits; inspect licenses and secrets without copying private data.
2. Import Android history or verified source snapshot into a separate directory; preserve provenance and original repository until acceptance.
3. Move Windows foundation and legacy references into platform directories; update paths and CI atomically.
4. Audit Android installer, dependencies, AI permissions, password storage, backup/restore and network tools before porting.
5. Apply common design and command contracts; keep platform-specific capabilities.
6. Build independent Windows installer and minimal Termux installer with optional dependency groups. Evaluate standalone APK separately.
7. Test on real Windows and Android devices, verify feature parity and migration; only then consider retiring old repository.
No repository deletion is authorized by this plan.

## Owner-directed delivery order
Complete source audit and inventory, merge Windows and Android into the monorepo, separate platform implementations, and conform architecture, branding, packaging and documentation to Lunar standards before functional improvements or new features. Preserve existing capabilities and data. Only migration-critical safety and compatibility changes are allowed before this gate. Record other findings in the backlog; do not activate unsafe legacy components during migration.
