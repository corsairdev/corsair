# @corsair-dev/jsdelivr

Resolve npm and GitHub versions, inspect CDN files and entry points, and compare package, network, browser and platform traffic.

## Install

```bash
pnpm add corsair @corsair-dev/jsdelivr
```

```ts
import { createCorsair } from 'corsair/core';
import { jsdelivr } from '@corsair-dev/jsdelivr';

const corsair = createCorsair({ plugins: [jsdelivr()] });
const result = await corsair.jsdelivr.api.npm.get({"package": "jquery"});
```

Use `jsdelivr()` without credentials. This plugin reads the [public data API](https://www.jsdelivr.com/docs/data.jsdelivr.com). It only fetches metadata. Treat CDN paths and links as untrusted. No file is loaded into a browser, installed or executed.

Use `npm.resolve` or `github.resolve` before requesting a file listing. A null version means there was no match. Pass an exact version for metadata and choose `flat` for full file paths or `tree` for nested directories. Scoped npm names include both the scope and the package. jsDelivr limits file listings for large repositories and packages. The plugin caps decoded metadata at 16 MiB.

Choose an available period from `stats.periods`. Statistics can lag by 48 hours. Package and network requests accept floating periods such as `week`. Browser and platform reports need calendar periods such as `s-month` or `2025-Q3`. Use one country or continent filter at a time. For paginated reports, increase `page` while a full page of results is returned. Both `page` and `limit` range from 1 to 100.

The data API has no webhook subscriptions. Contact jsDelivr before sustained use above 100 requests per minute. The API's SVG badges are outside the JSON metadata interface.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `browsers.countries` | `jsdelivr.api.browsers.countries` | `read` | Compare browser market shares by country for a calendar period. |
| `browsers.list` | `jsdelivr.api.browsers.list` | `read` | Compare browser market shares for a calendar period. |
| `browsers.platforms` | `jsdelivr.api.browsers.platforms` | `read` | Compare browser platforms by market share for a calendar period. |
| `browsers.releaseCountries` | `jsdelivr.api.browsers.releaseCountries` | `read` | Compare browser country market shares for a release for a calendar period. |
| `browsers.releases` | `jsdelivr.api.browsers.releases` | `read` | Compare browser release market shares for a calendar period. |
| `browsers.versions` | `jsdelivr.api.browsers.versions` | `read` | Compare browser market shares by version for a calendar period. |
| `files.lookup` | `jsdelivr.api.files.lookup` | `read` | Find public CDN package coordinates for a published file by its SHA-256 integrity digest. |
| `github.files` | `jsdelivr.api.github.files` | `read` | List file paths, sizes and integrity metadata for an exact repository version. |
| `github.get` | `jsdelivr.api.github.get` | `read` | List repository versions, tags and related CDN metadata links. |
| `github.resolve` | `jsdelivr.api.github.resolve` | `read` | Resolve a tag or range for this repository. Returns a null version if no match exists. |
| `github.stats` | `jsdelivr.api.github.stats` | `read` | Get daily traffic and previous period rankings for a repository. |
| `github.topFiles` | `jsdelivr.api.github.topFiles` | `read` | Rank files for an exact repository version by requests or bandwidth. |
| `github.topVersions` | `jsdelivr.api.github.topVersions` | `read` | Rank repository versions by requests or bandwidth. |
| `github.versionStats` | `jsdelivr.api.github.versionStats` | `read` | Read per-day requests and bandwidth for an exact repository version. |
| `network.content` | `jsdelivr.api.network.content` | `read` | Break down requests and bandwidth into packages, proxies and other content. |
| `network.countries` | `jsdelivr.api.network.countries` | `read` | Compare traffic across countries and underlying CDN providers. |
| `network.overview` | `jsdelivr.api.network.overview` | `read` | Get provider traffic totals by day, optionally narrowed to a country or continent. |
| `npm.entrypoints` | `jsdelivr.api.npm.entrypoints` | `read` | Get the default JavaScript and CSS entry files and whether each was inferred. |
| `npm.files` | `jsdelivr.api.npm.files` | `read` | List file paths, sizes and integrity metadata for an exact package version. |
| `npm.get` | `jsdelivr.api.npm.get` | `read` | List package versions, tags and related CDN metadata links. |
| `npm.resolve` | `jsdelivr.api.npm.resolve` | `read` | Resolve a tag or range for this package. Returns a null version if no match exists. |
| `npm.stats` | `jsdelivr.api.npm.stats` | `read` | Get daily traffic and previous period rankings for a package. |
| `npm.topFiles` | `jsdelivr.api.npm.topFiles` | `read` | Rank files for an exact package version by requests or bandwidth. |
| `npm.topVersions` | `jsdelivr.api.npm.topVersions` | `read` | Rank package versions by requests or bandwidth. |
| `npm.versionStats` | `jsdelivr.api.npm.versionStats` | `read` | Read per-day requests and bandwidth for an exact package version. |
| `platforms.browsers` | `jsdelivr.api.platforms.browsers` | `read` | Compare platform browsers by market share for a calendar period. |
| `platforms.countries` | `jsdelivr.api.platforms.countries` | `read` | Compare platform market shares by country for a calendar period. |
| `platforms.list` | `jsdelivr.api.platforms.list` | `read` | Compare platform market shares for a calendar period. |
| `platforms.releaseCountries` | `jsdelivr.api.platforms.releaseCountries` | `read` | Compare platform country market shares for a release for a calendar period. |
| `platforms.releases` | `jsdelivr.api.platforms.releases` | `read` | Compare platform release market shares for a calendar period. |
| `platforms.versions` | `jsdelivr.api.platforms.versions` | `read` | Compare platform market shares by version for a calendar period. |
| `proxies.stats` | `jsdelivr.api.proxies.stats` | `read` | Read daily traffic totals for a jsDelivr proxy. |
| `proxies.topFiles` | `jsdelivr.api.proxies.topFiles` | `read` | Rank files served through a jsDelivr proxy. |
| `stats.packages` | `jsdelivr.api.stats.packages` | `read` | Rank popular CDN packages with a comparison to the previous period. |
| `stats.periods` | `jsdelivr.api.stats.periods` | `read` | Find available reporting periods with links to supported categories. |

## Auth

All operations read public metadata without credentials.

## Webhooks

No webhooks.

## Testing

Run `pnpm --filter @corsair-dev/jsdelivr test --maxWorkers=1` in a Corsair checkout. Set `JSDELIVR_LIVE=1` to include read-only registry calls.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jsdelivr

## License

Apache-2.0
