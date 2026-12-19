# @corsair-dev/packagist

Search Composer packages, inspect releases and downloads, submit repositories, manage maintainers and refresh packages on Packagist.org.

## Install

```bash
pnpm add @corsair-dev/packagist
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `changes.list` | `packagist.api.changes.list` | `read` | Poll for package updates, deletions and resync notices since a previous change cursor. |
| `changes.start` | `packagist.api.changes.start` | `read` | Get the initial change cursor without fetching any package list. |
| `maintainers.add` | `packagist.api.maintainers.add` | `destructive` | Grant maintainer access and notify the new maintainer by email. Requires the main token. |
| `maintainers.remove` | `packagist.api.maintainers.remove` | `destructive` | Revoke maintainer access. Packagist emails the removed maintainer unless they remove themselves. Requires the main token. |
| `packages.create` | `packagist.api.packages.create` | `destructive` | Submit a public HTTPS repository to create a Packagist listing. Requires the main token. |
| `packages.dependents` | `packagist.api.packages.dependents` | `read` | List packages requiring this library. Pass the next URL with the same name to continue. |
| `packages.directory` | `packagist.api.packages.directory` | `read` | Get repository, type and abandonment metadata for packages within a vendor or package type. |
| `packages.edit` | `packagist.api.packages.edit` | `destructive` | Change the canonical source repository of a package you maintain. Requires the main token. |
| `packages.get` | `packagist.api.packages.get` | `read` | Inspect package metadata, maintainers, release manifests and usage statistics. |
| `packages.names` | `packagist.api.packages.names` | `read` | List package names within a vendor or package type. |
| `packages.popular` | `packagist.api.packages.popular` | `read` | List the most downloaded packages this week with overall download counts and favorites. |
| `packages.search` | `packagist.api.packages.search` | `read` | Search packages by name, tag and package type. Page with page and per_page. |
| `packages.update` | `packagist.api.packages.update` | `destructive` | Queue a repository refresh by repository or Packagist package URL. Accepts a safe or main token. |
| `stats.package` | `packagist.api.stats.package` | `read` | Get daily, monthly and lifetime downloads plus available versions and the tracking start date. |
| `stats.registry` | `packagist.api.stats.registry` | `read` | Get the registry totals for downloads, packages and published versions. |
| `versions.delete` | `packagist.api.versions.delete` | `destructive` | Remove a tagged release from Composer metadata or delete a development version. Requires the main token. |
| `versions.get` | `packagist.api.versions.get` | `read` | Read an exact tagged release or branch with its expanded requirements, source and distribution details. |
| `versions.list` | `packagist.api.versions.list` | `read` | Page through expanded Composer 2 release manifests or development branches. |

## Auth

Public reads are anonymous. Changes require a Packagist username and API token. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/packagist

## License

Apache-2.0
