# Lunar Shell 2.0
Status: proposed architecture, implementation in progress.
## Core
A PowerShell module with explicit exports, no automatic discovery/execution of arbitrary scripts. Import must be offline and side-effect free. Configuration and state live under LocalApplicationData. UI uses ANSI TrueColor with plain-text fallback.
## Modules
System, Network, Dev, Engineering, Tools, Security, AI and Ecosystem are opt-in components with explicit dependencies. Legacy scripts are reference material until individually ported and tested.
## Security
AI starts read-only. Typed operations, explicit workspace scope, path canonicalization and confirmation are required for writes. Arbitrary execution is not a sandbox and is disabled by default. No automatic elevation or public proxy activation.
## Release gates
Windows Pester tests, AST syntax checks, profile migration and rollback tests, startup benchmarks, dependency audit and manual acceptance. Main remains unchanged until acceptance.
## Design provenance
MusicLocal/musiclocal/design_tokens.json, blob 19a9a8c9aca830df96df4156e3206853faaf7494. Exact colors; terminal-specific layout.
