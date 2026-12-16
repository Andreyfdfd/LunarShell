# Windows packaging

The existing alpha installer is transitional after the monorepo
migration. Do not distribute or run it until shared asset paths,
installation, interactive launch and rollback have been tested.

The final installer must package only the active Windows module,
required shared design assets and owned installation resources.
Never include either legacy snapshot.