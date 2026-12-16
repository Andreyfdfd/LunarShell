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
