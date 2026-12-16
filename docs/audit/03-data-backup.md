# Audit 03 — data and backup
Targeted static review, not exhaustive.
- Android passmanager.py (4c2bf6c3f2e43d9d07ca37078839726ee8878fdf, 617 lines): 78–112 P2 fixed unversioned KDF parameters; 283–287 P1 initial write not atomic and permissions applied after creation; 324–330 P1 predictable temporary path and ignored chmod failure; 563–573 P1 backup writes directly with second-resolution names. Preserve AES-GCM and random salt/nonce; version format, use exclusive private temporary files and verify backups.
- Android notes.py (6b5cb0af83856763cbacbdbfb10d9c547da91ab9, 516 lines): 64–77 P1 broad load exception and direct overwrite; 142–157 P1 direct export writes, review overwrite consent.
- Android todo.py (20ba79fa3abc5d71529e17f68685be9057fa7bf7, 538 lines): 73–86 P1 broad load exception and direct overwrite.
- Windows modules/tools/backup.ps1 (8718ed70c2bf1b454abc99421f3634a183517191, 186 lines): 23–26 P1 nonrecursive module inventory misses categorized modules; 34–57 P1 temporary name collision and incomplete error handling; 124–148 P0 restore proceeds without verified successful pre-restore backup, overwrites executable profile/modules without transactional rollback; 127–152 P1 cleanup not guaranteed on failure.
## Acceptance
Atomic writes, explicit corruption recovery, private state, versioned schemas, verified backup manifests, staged restore and rollback, no secrets in Git. Test interrupted writes, corrupt files, concurrent sessions and incomplete archives.
No runtime tests or fixes performed.
