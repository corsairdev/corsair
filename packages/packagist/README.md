# @corsair-dev/packagist

Discover Composer packages, expand release manifests, study dependents and downloads, and follow metadata changes on Packagist.org.

## Install

```bash
pnpm add corsair @corsair-dev/packagist
```

```ts
import { createCorsair } from 'corsair/core';
import { packagist } from '@corsair-dev/packagist';

const corsair = createCorsair({ plugins: [packagist()] });
const result = await corsair.packagist.api.packages.get({"name": "monolog/monolog"});
```

Use `packagist()` without credentials. This integration reads the [public API](https://packagist.org/apidoc). It does not trigger repository updates, manage maintainers, install packages or run scripts. The package list requires a vendor or type filter to avoid a full registry scan.

For a single release, call `versions.get` with its exact version including any leading v. The versions operations use Composer 2 metadata. They reconstruct inherited fields, honor the deletion marker and allow switching to development branches. Each page fetches the metadata file for one package. Package descriptions and URLs are supplied by third parties. The plugin caps decoded data at 16 MiB.

Use `packages.dependents` with `order_by: "none"` to walk all results. Pass the returned `next` URL unchanged with the same package and omit the other filters. The downloads ordering stops at 500 entries. For search or popular packages, increase `page` while a next link is present.

For polling, save the result of `changes.start` and send its timestamp to `changes.list`. Store the new timestamp after processing the actions. A `resync` action indicates a stale cursor. Revalidate your cached packages before resuming. Stagger scheduled jobs, poll at least daily and stay below ten concurrent requests. No inbound webhook is required.

```ts
import { createCorsair } from 'corsair/core';
import { packagist } from '@corsair-dev/packagist';

const corsair = createCorsair({ plugins: [packagist()] });
const result = await corsair.packagist.api.packages.get({"name": "monolog/monolog"});
```

Use `packagist()` without credentials. This integration reads the [public API](https://packagist.org/apidoc). It does not trigger repository updates, manage maintainers, install packages or run scripts. The package list requires a vendor or type filter to avoid a full registry scan.

For a single release, call `versions.get` with its exact version including any leading v. The versions operations use Composer 2 metadata. They reconstruct inherited fields, honor the deletion marker and allow switching to development branches. Each page fetches the metadata file for one package. Package descriptions and URLs are supplied by third parties. The plugin caps decoded data at 16 MiB.

Use `packages.dependents` with `order_by: "none"` to walk all results. Pass the returned `next` URL unchanged with the same package and omit the other filters. The downloads ordering stops at 500 entries. For search or popular packages, increase `page` while a next link is present.

For polling, save the result of `changes.start` and send its timestamp to `changes.list`. Store the new timestamp after processing the actions. A `resync` action indicates a stale cursor. Revalidate your cached packages before resuming. Stagger scheduled jobs, poll at least daily and stay below ten concurrent requests. No inbound webhook is required.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `changes.list` | `packagist.api.changes.list` | `read` | Poll for package updates, deletions and resync notices since a previous change cursor. |
| `changes.start` | `packagist.api.changes.start` | `read` | Get the initial change cursor without fetching any package list. |
| `packages.dependents` | `packagist.api.packages.dependents` | `read` | List packages requiring this library. Pass the next URL with the same name to continue. |
| `packages.directory` | `packagist.api.packages.directory` | `read` | Get repository, type and abandonment metadata for packages within a vendor or package type. |
| `packages.get` | `packagist.api.packages.get` | `read` | Inspect package metadata, maintainers, release manifests and usage statistics. |
| `packages.names` | `packagist.api.packages.names` | `read` | List package names within a vendor or package type. |
| `packages.popular` | `packagist.api.packages.popular` | `read` | List the most downloaded packages this week with overall download counts and favorites. |
| `packages.search` | `packagist.api.packages.search` | `read` | Search packages by name, tag and package type. Page with page and per_page. |
| `stats.package` | `packagist.api.stats.package` | `read` | Get daily, monthly and lifetime downloads plus available versions and the tracking start date. |
| `stats.registry` | `packagist.api.stats.registry` | `read` | Get the registry totals for downloads, packages and published versions. |
| `versions.get` | `packagist.api.versions.get` | `read` | Read an exact tagged release or branch with its expanded requirements, source and distribution details. |
| `versions.list` | `packagist.api.versions.list` | `read` | Page through expanded Composer 2 release manifests or development branches. |

## Auth

All operations read public metadata without credentials.

## Webhooks

No webhooks.

## Testing

Run `pnpm --filter @corsair-dev/packagist test --maxWorkers=1` in a Corsair checkout. Set `PACKAGIST_LIVE=1` to include read-only registry calls.

## Testing

Run `pnpm --filter @corsair-dev/packagist test --maxWorkers=1` in a Corsair checkout. Set `PACKAGIST_LIVE=1` to include read-only registry calls.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/packagist

## License

Apache-2.0
