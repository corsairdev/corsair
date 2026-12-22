# @corsair-dev/pypi

Explore PyPI projects, releases, distribution files, provenance, storage statistics and activity feeds.

## Install

```bash
pnpm add corsair @corsair-dev/pypi
```

PyPI's public APIs require no account, token or OAuth client.

```ts
import { createCorsair } from 'corsair/core';
import { pypi } from '@corsair-dev/pypi';

const corsair = createCorsair({ plugins: [pypi()] });
const release = await corsair.pypi.api.releases.get({
  project: 'sampleproject',
  version: '4.0.0',
});
console.log(release.urls.map(file => file.filename));
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `feeds.latestReleases` | `pypi.api.feeds.latestReleases` | `read` | Read the RSS feed of recent releases across PyPI. |
| `feeds.newProjects` | `pypi.api.feeds.newProjects` | `read` | Read the RSS feed of newly created PyPI projects. |
| `feeds.projectReleases` | `pypi.api.feeds.projectReleases` | `read` | Read recent releases for a single project from its PyPI RSS feed. |
| `files.get` | `pypi.api.files.get` | `read` | Find one distribution by exact filename in the Simple index. Returns metadata without downloading the file. |
| `files.list` | `pypi.api.files.list` | `read` | List distribution metadata and hashes across releases. Filter by wheel or source archive and optionally exclude yanked files before paging. |
| `index.check` | `pypi.api.index.check` | `read` | Check a single project or the global Simple index for changes using a header-only request. Pass the previous ETag to detect changes. |
| `integrity.getProvenance` | `pypi.api.integrity.getProvenance` | `read` | Read the publisher and attestation bundles for one distribution that has provenance. Fetching an attestation does not verify it. |
| `projects.get` | `pypi.api.projects.get` | `read` | Get a PyPI project’s latest release metadata, README, dependencies, links, ownership and distribution files. |
| `releases.get` | `pypi.api.releases.get` | `read` | Inspect one Python release by version, including file digests, dependencies and yanked status. |
| `releases.list` | `pypi.api.releases.list` | `read` | Page through the versions published for a project in PyPI Simple index order. Use nextOffset for the next page. |
| `stats.get` | `pypi.api.stats.get` | `read` | Get PyPI storage use and the largest projects by size in bytes. This measures storage only. |

## Checking for changes

Poll `index.check` with the previous ETag for the same project or follow recent releases via RSS. The plugin has no webhook receiver. Reading provenance returns attestation metadata without verifying its signature. The plugin never downloads or executes a package.

## Testing from a Corsair checkout

Run `pnpm --filter @corsair-dev/pypi test --maxWorkers=2` for offline tests. Set `PYPI_LIVE=1` to include read-only calls to PyPI.

## Reference

[Full docs, types and examples](https://docs.corsair.dev/plugins/pypi)

## License

Apache-2.0
