# File Core
Read-only directory listing scoped to canonical user home. No file contents, mutations, execution or network access. Skip symbolic links and Windows reparse entries; cap listing at 2000 entries. Browser uses synthetic folders. Native runtime and junction/race edge cases require acceptance testing. Full drive navigation and mutations remain separate gates.
