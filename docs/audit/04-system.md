# Audit 04 — system modules
Targeted static review of 7 files, 3187 source lines retrieved, not full line coverage.
| File (Windows unless noted) | Lines | Priority | Finding |
|---|---|---|---|
| modules/system/processes.ps1 | 17–26 | P1 | Force stops all matching processes without explicit target confirmation or verified success. |
| modules/system/processes.ps1 | 46–61 | P2 | Recursive full sort, no progress or cancellation, suppressed enumeration errors. |
| modules/system/processes.ps1 | 64–70 | P2 | No guard against zero or unavailable disk size. |
| modules/system/admin.ps1 | 55–95 | P1 | Preview counts all files but deletion selects older files; errors suppressed and success unconditional. |
| modules/system/autostart.ps1 | 194–230 | P1 | Registry removal without recovery record; cancellation/failure conflated with not found. |
| modules/system/security.ps1 | 90–99 | P1 | Zero detections must be distinguished from failed or missing scan report. |
| modules/system/security.ps1 | 107–165 | P1 | Executables launched after existence checks; verify publisher and report launch failures; do not auto-accept third-party license. |
| modules/system/dashboard.ps1 | 22–95 | P2 | Synchronous repeated hardware queries; duplicate sysinfo collection. |
| modules/system/dashboard.ps1 | 270–273 | P1 | External IP lookup on dashboard without explicit opt-in. |
| modules/system/dashboard.ps1 | 309 | P2 | Forced global alias may override existing user alias. |
| modules/system/sysinfo.ps1 | 585–594, 711–720 | P2 | Multiple synchronous queries; distinguish unavailable data from empty results. |
| Android sysinfo.py | 8 | P1 | Home directory prepended to module search path, risking unintended imports. |
| Android sysinfo.py | 44–50, 79–89 | P1 | Shell string execution and missing return-code validation; use argument vectors. |
| Android sysinfo.py | 91–110 | P2 | Package inventory can be slow; move to optional cached detail. |
## Preserve
Windows sysinfo has SHA256 verification at 1518; preserve and audit trust chain separately. Keep hardware diagnostics, process management, startup management and security integrations with explicit permissions. Shared metric schema, platform collectors, optional detail views, progress/cancellation and offline default.
## Limitations
No runtime tests, no full review of sysinfo or security modules. Findings are static and no fixes applied.
