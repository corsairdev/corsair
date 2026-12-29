# @corsair-dev/cratesio

Search Rust crates, inspect dependencies, manage release availability, owners and invitations and track usage on crates.io.

## Install

```bash
pnpm add @corsair-dev/cratesio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `categories.get` | `cratesio.api.categories.get` | `read` | Get a category by slug with its current crate count. |
| `categories.list` | `cratesio.api.categories.list` | `read` | Browse categories alphabetically or by crate count. |
| `categories.slugs` | `cratesio.api.categories.slugs` | `read` | List the registry category identifiers and their descriptions. |
| `crates.get` | `cratesio.api.crates.get` | `read` | Inspect a crate, its default version, keywords and categories. Select full for the complete release history. |
| `crates.search` | `cratesio.api.crates.search` | `read` | Search, sort and page crates. Filter by keyword, category, owner, first letter, or a list of crate names. |
| `dependencies.list` | `cratesio.api.dependencies.list` | `read` | Get the direct dependency requirements of one version including optional and target-specific dependencies. |
| `dependencies.reverse` | `cratesio.api.dependencies.reverse` | `read` | Page through crates depending on a crate, with details of the matching releases. |
| `downloads.crate` | `cratesio.api.downloads.crate` | `read` | See daily downloads by release plus grouped downloads for other versions over the last 90 days. |
| `downloads.version` | `cratesio.api.downloads.version` | `read` | Read the download history for one release, optionally ending before an ISO date. |
| `invitations.accept` | `cratesio.api.invitations.accept` | `destructive` | Accept a pending invitation to become a crate owner. |
| `invitations.decline` | `cratesio.api.invitations.decline` | `destructive` | Decline a pending ownership invitation. |
| `invitations.forCrate` | `cratesio.api.invitations.forCrate` | `read` | List pending invitations for a crate you own. |
| `invitations.received` | `cratesio.api.invitations.received` | `read` | List pending invitations for your numeric crates.io account ID. |
| `invitations.revoke` | `cratesio.api.invitations.revoke` | `destructive` | Withdraw a pending invitation as a crate owner. |
| `keywords.get` | `cratesio.api.keywords.get` | `read` | Get a keyword by keyword with its current crate count. |
| `keywords.list` | `cratesio.api.keywords.list` | `read` | Browse keywords alphabetically or by crate count. |
| `owners.add` | `cratesio.api.owners.add` | `destructive` | Invite users or add teams as crate owners. |
| `owners.list` | `cratesio.api.owners.list` | `read` | List users and teams that own a crate. |
| `owners.remove` | `cratesio.api.owners.remove` | `destructive` | Revoke ownership from users or teams. |
| `owners.teams` | `cratesio.api.owners.teams` | `read` | List teams that own a crate. |
| `owners.users` | `cratesio.api.owners.users` | `read` | List individual users that own a crate. |
| `registry.status` | `cratesio.api.registry.status` | `read` | Check the registry read-only flag and maintenance banner. |
| `registry.summary` | `cratesio.api.registry.summary` | `read` | See total crates and downloads, popular crates, new releases, keywords and categories. |
| `teams.get` | `cratesio.api.teams.get` | `read` | Look up a public team by its full GitHub team login. |
| `users.get` | `cratesio.api.users.get` | `read` | Find a public user profile by login and inspect linked public GitHub accounts. |
| `users.stats` | `cratesio.api.users.stats` | `read` | Get aggregate download counts for a numeric crates.io user ID. |
| `versions.get` | `cratesio.api.versions.get` | `read` | Read one release including its checksum, features, Rust version, license and yank status. |
| `versions.list` | `cratesio.api.versions.list` | `read` | Page through releases by date or semantic version and optionally include release track counts. |
| `versions.unyank` | `cratesio.api.versions.unyank` | `destructive` | Restore a yanked version to dependency resolution. |
| `versions.yank` | `cratesio.api.versions.yank` | `destructive` | Yank a version from new dependency resolution without removing its archive. |

## Auth

Public reads are anonymous. Release and ownership changes require a scoped crates.io token. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cratesio

## License

Apache-2.0
