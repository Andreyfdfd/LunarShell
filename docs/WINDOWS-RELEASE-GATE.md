# Windows release gate
- Latest full native build and web preview must pass; older green runs do not establish current compatibility.
- Commit Cargo.lock, build with --locked, review dependencies and license.
- Verify native startup, IPC, terminal start/exit/resize, system snapshots, file containment and local AI with actual Windows runtime.
- Replace text terminal with ANSI renderer before declaring terminal parity.
- Verify installer, uninstall, upgrade and preservation of user state; no profile or execution policy changes by default.
- Verify responsive UI and keyboard access. Browser preview is not native runtime evidence.
- Restore legacy functions only after individual safety review; CAD, backup, Git actions and extended diagnostics are not yet equivalent.
- Android starts with clean Termux after Windows acceptance.
