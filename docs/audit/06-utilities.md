# Audit 06 — utilities and Android launcher
Targeted static review; 11 files, 4161 retrieved lines. Not exhaustive.
## Android
- hacktool.py 135–147 P1 shell-string helper and external requests need input/trust review; 541 uses secrets.choice (preserve).
- download_zone.py 114 P1 direct history overwrite.
- randomaudio.py 96 P1 shell-string helper; 179–205 P1 external artwork requests and direct cache writes; 238–265 P1 direct favorites/export writes.
- utils.py 60–61 P1 shell-string helper and swallowed failures.
- argonov 290–311 P1 shell copies and broad git add . risk including unintended data; 329 P1 in-place copy; 373–376 P1 backup subprocess result needs verification; 403 P0 restore invokes shell with archive path and no validation visible in inspected line. Keep legacy restore inactive until full review.
- passgen.py 38 uses secrets.choice; preserve.
- music_meta.py 288 temporary write observed; inspect replacement and failure handling in full audit.
## Windows
- modules/tools/cad.ps1 206–249 P1 executable and file launch paths require validation and error reporting.
- modules/tools/screenshot.ps1 180 P1 deletion requires ownership and selection review.
- modules/dev/git-aliases.ps1 4–10 P1 removes existing aliases on import.
- modules/system/navigation.ps1 67–69 P2 forced aliases can override user configuration.
## Migration
Preserve source and capabilities; no functional changes now. Inventory external dependencies and user data before activation. Do not execute legacy installers or restore commands. Full source review and runtime testing pending.
