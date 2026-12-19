# @corsair-dev/nuget

Search NuGet.org, inspect .NET releases and framework dependencies, and follow package activity in the v3 catalog.

## Install

```bash
pnpm add corsair @corsair-dev/nuget
```

```ts
import { createCorsair } from 'corsair/core';
import { nuget } from '@corsair-dev/nuget';

const corsair = createCorsair({ plugins: [nuget()] });
const result = await corsair.nuget.api.packages.search({"q": "Newtonsoft.Json", "take": 3});
```

Use `nuget()` without credentials. The plugin targets NuGet.org's [v3 service index](https://api.nuget.org/v3/index.json) and SemVer 2 registration feeds. It never sends an API key, publishes packages, downloads binaries or runs tools. Content links and descriptions are untrusted metadata. Decoded responses are capped at 16 MiB.

Use `packages.search` to find listed packages and `versions.list` for all available normalized versions, including unlisted releases. For search results, increment `skip` by `take`. Pass a normalized version from the index to `versions.get`. Follow the resulting `catalogEntry` with `catalog.entry` for file names, digests and framework dependencies.

The registration index embeds smaller pages. If a page omits its items, use the same package ID with that page's lower and upper bounds in `registrations.page`. For a registry change feed, start with `catalog.index`. Read the page numbers in the returned links and compare commit timestamps. Page numbers alone do not guarantee chronological ordering. Poll for changes instead of configuring webhooks.

```ts
import { createCorsair } from 'corsair/core';
import { nuget } from '@corsair-dev/nuget';

const corsair = createCorsair({ plugins: [nuget()] });
const result = await corsair.nuget.api.packages.search({"q": "Newtonsoft.Json", "take": 3});
```

Use `nuget()` without credentials. The plugin targets NuGet.org's [v3 service index](https://api.nuget.org/v3/index.json) and SemVer 2 registration feeds. It never sends an API key, publishes packages, downloads binaries or runs tools. Content links and descriptions are untrusted metadata. Decoded responses are capped at 16 MiB.

Use `packages.search` to find listed packages and `versions.list` for all available normalized versions, including unlisted releases. For search results, increment `skip` by `take`. Pass a normalized version from the index to `versions.get`. Follow the resulting `catalogEntry` with `catalog.entry` for file names, digests and framework dependencies.

The registration index embeds smaller pages. If a page omits its items, use the same package ID with that page's lower and upper bounds in `registrations.page`. For a registry change feed, start with `catalog.index`. Read the page numbers in the returned links and compare commit timestamps. Page numbers alone do not guarantee chronological ordering. Poll for changes instead of configuring webhooks.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `catalog.entry` | `nuget.api.catalog.entry` | `read` | Read a catalog record using the exact URL from a version or catalog page. Includes framework dependencies and file metadata for published releases. |
| `catalog.index` | `nuget.api.catalog.index` | `read` | Page through the registry change index, optionally filtering on a commit timestamp. Returns pages in upstream order. |
| `catalog.page` | `nuget.api.catalog.page` | `read` | Get package change and deletion records on a numbered catalog page. |
| `packages.search` | `nuget.api.packages.search` | `read` | Search listed NuGet packages by query, package type and prerelease status. Includes version downloads and ownership. |
| `packages.suggest` | `nuget.api.packages.suggest` | `read` | Find package IDs matching a prefix, optionally including prereleases. |
| `registrations.index` | `nuget.api.registrations.index` | `read` | Read the registration page ranges, with embedded version and dependency details when provided. |
| `registrations.page` | `nuget.api.registrations.page` | `read` | Load a separate version page using the exact bounds returned by registrations.index. |
| `registry.services` | `nuget.api.registry.services` | `read` | Discover the API resources and supported protocol versions advertised by NuGet.org. |
| `registry.signatures` | `nuget.api.registry.signatures` | `read` | Read public repository signing certificate metadata and fingerprints. This lookup does not verify a package. |
| `tools.list` | `nuget.api.tools.list` | `read` | List NuGet CLI releases, stages and download URLs without fetching any executable. |
| `versions.get` | `nuget.api.versions.get` | `read` | Find a specific normalized version, its listing status and its catalog detail URL. |
| `versions.list` | `nuget.api.versions.list` | `read` | Get normalized versions from the flat container including unlisted packages. |
| `versions.suggest` | `nuget.api.versions.suggest` | `read` | Get listed versions for autocomplete with skip, take and prerelease options. |

## Auth

All operations read public metadata without credentials.

## Webhooks

No webhooks.

## Testing

Run `pnpm --filter @corsair-dev/nuget test --maxWorkers=1` in a Corsair checkout. Set `NUGET_LIVE=1` to include read-only registry calls.

## Testing

Run `pnpm --filter @corsair-dev/nuget test --maxWorkers=1` in a Corsair checkout. Set `NUGET_LIVE=1` to include read-only registry calls.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nuget

## License

Apache-2.0
