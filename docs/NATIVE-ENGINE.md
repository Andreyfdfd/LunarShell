# Native Engine
Tauri 2 hosts the existing dependency-free responsive frontend on Windows. The only application IPC command is native_status, returning fixed runtime metadata. No shell plugin, filesystem plugin, remote content, elevation, or AI execution is enabled.
Build frontend: python desktop/build.py desktop/dist
Build host: cargo build --manifest-path desktop/src-tauri/Cargo.toml
CI compiles the native executable; this is not an installer or a signed release. Cargo dependency lockfile must be committed before release.
Terminal integration is a separate gate: ConPTY, bounded output, explicit session start/close, resize, lifecycle cleanup, and a real terminal renderer. Do not substitute command-by-command subprocess execution for a terminal.
Android acceptance starts with a completely reset Termux installation. No preinstalled Python, Fish, Starship or user configuration is assumed. Separate required packages from optional tools and models; do not install models automatically. APK-to-Termux integration remains to be validated.
