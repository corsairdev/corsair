# @corsair-dev/cratesio

Search Rust crates, compare releases, inspect dependencies and owners, and track usage on crates.io.

## Install

```bash
pnpm add corsair @corsair-dev/cratesio
```

```ts
import { createCorsair } from 'corsair/core';
import { cratesio } from '@corsair-dev/cratesio';

const corsair = createCorsair({ plugins: [cratesio()] });
const result = await corsair.cratesio.api.crates.get({"name": "serde"});
```

Use `cratesio()` without credentials. The plugin reads the [registry API](https://crates.io/api/openapi.json) without publishing, yanking, changing ownership or making account changes. This API is experimental outside the operations in the Cargo Book. Package metadata can contain untrusted links. The plugin never downloads or runs a crate.

Follow the [data access policy](https://crates.io/data-access). Requests are spaced at least one second apart per loaded plugin module. Coordinate the same limit across processes and applications that share an IP address. Use the registry dataset for bulk analysis. The plugin limits decoded responses to 16 MiB.

Use `per_page` with `page` for numbered results. If `meta.next_page` contains a seek cursor, supply its decoded `seek` value instead of `page`. Relevance search only exposes the first thousand matches. Compare `versions.list` over time to watch releases. There is no inbound webhook.

```ts
import { createCorsair } from 'corsair/core';
import { cratesio } from '@corsair-dev/cratesio';

const corsair = createCorsair({ plugins: [cratesio()] });
const result = await corsair.cratesio.api.crates.get({"name": "serde"});
```

Use `cratesio()` without credentials. The plugin reads the [registry API](https://crates.io/api/openapi.json) without publishing, yanking, changing ownership or making account changes. This API is experimental outside the operations in the Cargo Book. Package metadata can contain untrusted links. The plugin never downloads or runs a crate.

Follow the [data access policy](https://crates.io/data-access). Requests are spaced at least one second apart per loaded plugin module. Coordinate the same limit across processes and applications that share an IP address. Use the registry dataset for bulk analysis. The plugin limits decoded responses to 16 MiB.

The versions endpoint accepts only cursor pagination. Start with `per_page` and pass `seek` for the next page. Use `per_page` with `page` for numbered results. If `meta.next_page` contains a seek cursor, supply its decoded `seek` value instead of `page`. Relevance search only exposes the first thousand matches. Compare `versions.list` over time to watch releases. There is no inbound webhook.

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
| `keywords.get` | `cratesio.api.keywords.get` | `read` | Get a keyword by keyword with its current crate count. |
| `keywords.list` | `cratesio.api.keywords.list` | `read` | Browse keywords alphabetically or by crate count. |
| `owners.list` | `cratesio.api.owners.list` | `read` | List users and teams that own a crate. |
| `owners.teams` | `cratesio.api.owners.teams` | `read` | List teams that own a crate. |
| `owners.users` | `cratesio.api.owners.users` | `read` | List individual users that own a crate. |
| `registry.status` | `cratesio.api.registry.status` | `read` | Check the registry read-only flag and maintenance banner. |
| `registry.summary` | `cratesio.api.registry.summary` | `read` | See total crates and downloads, popular crates, new releases, keywords and categories. |
| `teams.get` | `cratesio.api.teams.get` | `read` | Look up a public team by its full GitHub team login. |
| `users.get` | `cratesio.api.users.get` | `read` | Find a public user profile by login and inspect linked public GitHub accounts. |
| `users.stats` | `cratesio.api.users.stats` | `read` | Get aggregate download counts for a numeric crates.io user ID. |
| `versions.get` | `cratesio.api.versions.get` | `read` | Read one release including its checksum, features, Rust version, license and yank status. |
| `versions.list` | `cratesio.api.versions.list` | `read` | Page through releases by date or semantic version and optionally include release track counts. |

## Auth

All operations read public metadata without credentials.

## Webhooks

No webhooks.

## Testing

Run `pnpm --filter @corsair-dev/cratesio test --maxWorkers=1` in a Corsair checkout. Set `CRATESIO_LIVE=1` to include read-only registry calls.

## Testing

Run `pnpm --filter @corsair-dev/cratesio test --maxWorkers=1` in a Corsair checkout. Set `CRATESIO_LIVE=1` to include read-only registry calls.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cratesio

## License

Apache-2.0
