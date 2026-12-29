# @corsair-dev/nuget

Search NuGet.org, inspect .NET releases and dependencies, follow catalog activity, and unlist or relist package versions.

## Install

```bash
pnpm add @corsair-dev/nuget
```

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
| `versions.relist` | `nuget.api.versions.relist` | `destructive` | Make one package version visible in NuGet.org searches again. This also succeeds for an already listed version. |
| `versions.suggest` | `nuget.api.versions.suggest` | `read` | Get listed versions for autocomplete with skip, take and prerelease options. |
| `versions.unlist` | `nuget.api.versions.unlist` | `destructive` | Hide one package version from NuGet.org searches. Consumers can still restore that exact version. |

## Auth

Public reads are anonymous. Use a scoped NuGet.org API key to unlist or relist a version. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nuget

## License

Apache-2.0
