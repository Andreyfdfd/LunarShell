# Lunar Desktop 2.0
Windows-first GUI, Android second. Shared responsive frontend and platform-specific adapters.
The first milestone is an offline static HTML/CSS/JavaScript preview, with real navigation and Russian/English switching. No native host or terminal is connected yet. Tauri 2 and a ConPTY-backed terminal remain planned; no dependency or native runtime is installed by this milestone. Use a typed allowlisted bridge for system actions, never automatic AI command execution. Preserve the existing CLI and immutable legacy sources.
Build: python desktop/build.py preview-output (new directory required).
Open index.html in the output directory. CI validates build and JS syntax; interactive and native acceptance remain pending.
The initial frontend uses dependency-free web standards rather than React to minimize build dependencies; framework choice can be revisited before native integration.
