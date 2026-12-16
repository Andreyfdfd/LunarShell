# Lunar Shell - Unified repository

Both original platform histories and source trees are preserved.

## Transitional architecture

- platforms/windows/legacy: original Windows snapshot
- platforms/android/legacy: original Android snapshot
- src: existing Windows foundation
- packaging: existing Windows preview packaging
- shared/design: shared Lunar design assets
- shared/contracts: future shared contracts
- shared/locales: future shared localization

Legacy sources must not be automatically executed or installed.
Exclude legacy snapshots from release packages.

Android historical dump requires privacy review before publishing.
Full manual source review remains pending.

Existing foundation paths remain transitional until imports,
packaging and CI paths can be migrated atomically.

License decision is deferred.
Public release is blocked.
