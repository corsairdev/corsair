# @corsair-dev/hexpm

Explore Erlang, Elixir and Gleam packages on Hex.pm, inspect releases, downloads and ownership, and read repository, team and staging details.

## Install

```bash
pnpm add corsair @corsair-dev/hexpm
```

```ts
import { createCorsair } from 'corsair/core';
import { hexpm } from '@corsair-dev/hexpm';

const corsair = createCorsair({ plugins: [hexpm()] });
const result = await corsair.hexpm.api.packages.get({"name": "phoenix"});
```

Start with `hexpm()` for public metadata. For private repositories, account data and organization membership, use a [personal API key](https://hex.pm/docs/keys) with only `api:read`. Set `hexpm({ key: process.env.HEXPM_API_KEY })` for a single account. The connection check calls `account.me`. Organization keys and interactive device OAuth are outside this connection flow.

Package calls use the public registry by default. Set `repository` to a private organization's repository name to send the resolved key with those requests. Repository discovery includes the public repository and any accessible private repositories when a key is present. Organization SSO can restrict the repositories visible to a key.

Search accepts field filters such as `name:phoenix*` and `description:web`. Start package and audit lists at page 1. They return up to 100 entries per page. Use `releases.list` to page within one package. For download history, pass `downloads: "month"` or `"day"` to `releases.get` with optional date bounds.

The [Hex API](https://hexpm.github.io/hexpm/) limits anonymous reads to 100 per minute per IP and authenticated reads to 500 per minute per user or organization. Decoded responses are capped at 16 MiB. Audit views return action names only. The plugin omits email addresses, approval checksums and raw audit payloads. It never publishes, retrieves package binaries, changes membership or approves a staged release. Poll for release changes. There is no webhook receiver.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.audit` | `hexpm.api.account.audit` | `read` | List the current user’s audit actions, excluding raw parameters and user agents. |
| `account.me` | `hexpm.api.account.me` | `read` | Check the personal API key and get the current profile, visible packages and organization roles. |
| `organizations.audit` | `hexpm.api.organizations.audit` | `read` | List organization audit action names with numbered pages. |
| `organizations.get` | `hexpm.api.organizations.get` | `read` | Inspect a visible organization including its active status and seat count. |
| `organizations.list` | `hexpm.api.organizations.list` | `read` | List organizations available to the connected user. |
| `organizations.member` | `hexpm.api.organizations.member` | `read` | Read one organization member and their role. |
| `organizations.members` | `hexpm.api.organizations.members` | `read` | List organization members and their roles. |
| `owners.get` | `hexpm.api.owners.get` | `read` | Check the ownership level of a named user for a package. |
| `owners.list` | `hexpm.api.owners.list` | `read` | List package owners and their permission levels. |
| `packages.audit` | `hexpm.api.packages.audit` | `read` | Get one page of package audit action names, newest first. Excludes user agents and action parameters. |
| `packages.get` | `hexpm.api.packages.get` | `read` | Read one package with its latest release, owners, licenses, download totals and retired versions. |
| `packages.list` | `hexpm.api.packages.list` | `read` | Browse packages by name, search filter, download count or date. Select a repository to narrow the results. |
| `releases.get` | `hexpm.api.releases.get` | `read` | Inspect a release checksum, dependencies, build tools, retirement status and aggregate or time-series downloads. |
| `releases.list` | `hexpm.api.releases.list` | `read` | Page through the releases of one package. Filter for documentation or retired versions before paging. |
| `repositories.get` | `hexpm.api.repositories.get` | `read` | Read repository timestamps and identity. Private repositories require an API key. |
| `repositories.list` | `hexpm.api.repositories.list` | `read` | List the public repository and any private repositories accessible to the current account. |
| `staging.docs` | `hexpm.api.staging.docs` | `read` | Read the status and expiry of a staged documentation upload without approving it. |
| `staging.release` | `hexpm.api.staging.release` | `read` | Read the status and expiry of a staged package release without approving it. |
| `users.get` | `hexpm.api.users.get` | `read` | Look up a public user profile with links to their packages. |

## Auth

Public packages require no key. Connect a personal API key with the `api:read` permission for account data and private repositories.

## Webhooks

No webhooks.

## Testing

Run `pnpm --filter @corsair-dev/hexpm test --maxWorkers=1` in a Corsair checkout. Set `HEXPM_LIVE=1` to include read-only public registry calls. Also set `HEXPM_API_KEY` to test the connected user.

## Reference

[Full docs, types and examples](https://docs.corsair.dev/plugins/hexpm)

## License

Apache-2.0
