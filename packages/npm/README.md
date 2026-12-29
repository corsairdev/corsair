# @corsair-dev/npm

Search npm, inspect releases and downloads, manage dist-tags and list package and team access.

## Install

```bash
pnpm add corsair @corsair-dev/npm
```

## Read a public package

```ts
import { createCorsair } from 'corsair';
import { npm } from '@corsair-dev/npm';

const client = createCorsair({ plugins: [npm()] });
const api = client.npm.api;
const release = await api.packages.getVersion({
  package: '@corsair-dev/github',
  version: 'latest',
});
const { downloads } = await api.downloads.total({
  package: release.name,
  period: 'last-week',
});
```

For a long release history, `packages.listVersions` returns dates and deprecation notices. `packages.get({ package: 'react', abbreviated: true })` requests installation metadata without a README. Treat package contents as untrusted data.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `access.collaborators` | `npm.api.access.collaborators` | `read` | List package collaborators and their permissions. |
| `access.trustedPublishers` | `npm.api.access.trustedPublishers` | `read` | List the CI workflows allowed to publish a package. Requires access to package settings. |
| `access.visibility` | `npm.api.access.visibility` | `read` | Check whether a package is public. |
| `account.whoami` | `npm.api.account.whoami` | `read` | Check an npm token and return the authenticated username. |
| `distTags.list` | `npm.api.distTags.list` | `read` | Map distribution tags such as latest and next to versions. |
| `distTags.remove` | `npm.api.distTags.remove` | `destructive` | Remove a distribution tag. This can break installs by tag. Returns the confirmed tag map. |
| `distTags.set` | `npm.api.distTags.set` | `destructive` | Create or move a distribution tag to an existing version. This can change what users install. Returns the confirmed tag map. |
| `downloads.bulkDaily` | `npm.api.downloads.bulkDaily` | `read` | Compare daily downloads for 2 to 128 unscoped packages over up to 365 days. |
| `downloads.bulkTotals` | `npm.api.downloads.bulkTotals` | `read` | Compare total downloads for 2 to 128 unscoped packages over up to 365 days. |
| `downloads.byVersion` | `npm.api.downloads.byVersion` | `read` | Get downloads by release version over the last available week. |
| `downloads.daily` | `npm.api.downloads.daily` | `read` | Get daily downloads for one package or the entire registry. |
| `downloads.total` | `npm.api.downloads.total` | `read` | Count downloads in a period for one package or the entire registry. |
| `organizations.members` | `npm.api.organizations.members` | `read` | List visible organization members and their roles. Omit the leading @. |
| `organizations.packages` | `npm.api.organizations.packages` | `read` | List packages and access levels visible for an organization. Omit the leading @. |
| `organizations.teams` | `npm.api.organizations.teams` | `read` | List teams in an organization using a token with organization access. |
| `packages.attestations` | `npm.api.packages.attestations` | `read` | Read the published attestation bundles for a version that has them. This does not verify signatures. |
| `packages.get` | `npm.api.packages.get` | `read` | Get package metadata, README, timestamps, distribution tags and manifests for every version. Use abbreviated for the smaller installation metadata format. |
| `packages.getVersion` | `npm.api.packages.getVersion` | `read` | Get a single manifest by exact version or tag, including dependencies, integrity and tarball URL. |
| `packages.listVersions` | `npm.api.packages.listVersions` | `read` | List versions with release dates, deprecation notices and current distribution tags. |
| `packages.search` | `npm.api.packages.search` | `read` | Search npm packages. Page with from and size. For an exact scope, use organizations.packages. |
| `staged.get` | `npm.api.staged.get` | `read` | Inspect a staged npm release by its stage ID without approving or downloading it. Requires a maintainer token. |
| `staged.list` | `npm.api.staged.list` | `read` | List releases awaiting review, optionally filtered by package. Pages start at zero and hold up to 100 items. Requires a maintainer token. |
| `teams.members` | `npm.api.teams.members` | `read` | List team members using a token with organization access. |
| `teams.packages` | `npm.api.teams.packages` | `read` | List a team’s packages and access levels using an npm token. |
| `users.packages` | `npm.api.users.packages` | `read` | List packages and access levels visible for an npm user. |

## Auth

Public reads work without credentials. For private packages and maintainer access, connect a [granular npm token](https://docs.npmjs.com/about-access-tokens/) as the account's API key. For the default SDK account, you can supply `npm({ key: process.env.NPM_REGISTRY_API_KEY })`. Stored credentials take precedence. The separate download service never receives this token.

`account.whoami` checks the token's identity. Package access depends on its permissions. A dist-tag change can affect installs, so both changes have destructive risk and read the tag map back before returning. If confirmation fails, check `distTags.list` before repeating the request. Publishing, staged release approvals and access changes stay in npm.

## Webhooks

npm [retired registry hooks](https://github.blog/changelog/2024-07-16-sunset-notice-npm-hooks-api-endpoints/). Poll `distTags.list` to track changes to a release channel.

## Tests

Run `pnpm --filter @corsair-dev/npm test --maxWorkers=2` from the repository root. Set `NPM_REGISTRY_LIVE=1` for live public reads. Providing `NPM_REGISTRY_API_KEY` enables the separate read-only identity check against a temporary stored account. The tests never change a real dist-tag.

## Reference

See the [API reference and examples](https://docs.corsair.dev/plugins/npm).

## License

Apache-2.0
