# Audit 05 — network
Targeted static review of Windows modules, 675 retrieved lines; Android network coverage pending.
- network.ps1 (81 lines): 57–68 P1 download timeout and integrity controls absent in inspected call.
- proxy.ps1 (224 lines): 16–38 P1 third-party public proxy sources; 78–93 P1 connectivity does not establish trust; 186–190 P1 system proxy mutation without visible previous-state backup; 196–198 P1 disable rather than restore prior settings.
- hacktool.ps1 (370 lines): 18 P1 plaintext HTTP IP lookup; 234–236 P2 password clipboard lifetime; 333–338 P2 third-party URL disclosure; 370 P2 forced alias.
All findings are backlog items after monorepo migration and Lunar standardization, except migration-critical safety. No execution or fixes. Full line coverage not established.
