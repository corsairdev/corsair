# @corsair-dev/hexpm

Explore Erlang, Elixir and Gleam packages on Hex.pm, inspect releases and downloads, manage retirements and owners, and administer organization membership.

## Install

```bash
pnpm add @corsair-dev/hexpm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.audit` | `hexpm.api.account.audit` | `read` | List the current user’s audit actions, excluding raw parameters and user agents. |
| `account.me` | `hexpm.api.account.me` | `read` | Check the personal API key and get the current profile, visible packages and organization roles. |
| `organizations.audit` | `hexpm.api.organizations.audit` | `read` | List organization audit action names with numbered pages. |
| `organizations.get` | `hexpm.api.organizations.get` | `read` | Inspect a visible organization including its active status and seat count. |
| `organizations.inviteMember` | `hexpm.api.organizations.inviteMember` | `destructive` | Send an invitation to a Hex.pm user and return its role and expiration. Membership starts when they accept. |
| `organizations.list` | `hexpm.api.organizations.list` | `read` | List organizations available to the connected user. |
| `organizations.member` | `hexpm.api.organizations.member` | `read` | Read one organization member and their role. |
| `organizations.members` | `hexpm.api.organizations.members` | `read` | List organization members and their roles. |
| `organizations.removeMember` | `hexpm.api.organizations.removeMember` | `destructive` | Remove a member from the organization and revoke their ownership of its packages. |
| `organizations.updateMember` | `hexpm.api.organizations.updateMember` | `destructive` | Change an existing member’s organization role to read, write or admin. |
| `owners.get` | `hexpm.api.owners.get` | `read` | Check the ownership level of a named user for a package. |
| `owners.list` | `hexpm.api.owners.list` | `read` | List package owners and their permission levels. |
| `owners.remove` | `hexpm.api.owners.remove` | `destructive` | Revoke package ownership for a named user or organization. |
| `owners.set` | `hexpm.api.owners.set` | `destructive` | Add a package owner or change their access. Both levels can publish. Full owners can manage other owners. |
| `packages.audit` | `hexpm.api.packages.audit` | `read` | Get one page of package audit action names, newest first. Excludes user agents and action parameters. |
| `packages.get` | `hexpm.api.packages.get` | `read` | Read one package with its latest release, owners, licenses, advisories, download totals and retired versions. |
| `packages.list` | `hexpm.api.packages.list` | `read` | Browse packages by name, search filter, download count or date. Select a repository to narrow the results. |
| `packages.retireAll` | `hexpm.api.packages.retireAll` | `destructive` | Retire every release of a package. Set replace to true to overwrite previous retirement notices. |
| `releases.deleteDocs` | `hexpm.api.releases.deleteDocs` | `destructive` | Delete the published documentation for one version and keep the release. |
| `releases.get` | `hexpm.api.releases.get` | `read` | Inspect a release checksum, dependencies, build tools, retirement status, advisories and download history. |
| `releases.list` | `hexpm.api.releases.list` | `read` | Page through the releases of one package. Filter for documentation or retired versions before paging. |
| `releases.retire` | `hexpm.api.releases.retire` | `destructive` | Set or replace a retirement notice for one version. Clients can still fetch it and will see a warning. |
| `releases.revert` | `hexpm.api.releases.revert` | `destructive` | Delete a published release. Reverting the only release also deletes the package. |
| `releases.unretire` | `hexpm.api.releases.unretire` | `destructive` | Remove a retirement notice, including its reason and message, from one version. |
| `repositories.get` | `hexpm.api.repositories.get` | `read` | Read repository timestamps and identity. Private repositories require an API key. |
| `repositories.list` | `hexpm.api.repositories.list` | `read` | List the public repository and any private repositories accessible to the current account. |
| `staging.docs` | `hexpm.api.staging.docs` | `read` | Read the status and expiry of a staged documentation upload without approving it. |
| `staging.release` | `hexpm.api.staging.release` | `read` | Read the status and expiry of a staged package release without approving it. |
| `users.get` | `hexpm.api.users.get` | `read` | Look up a public user profile with links to their packages. |

## Auth

Public reads are anonymous. Use a scoped Hex API key for private reads and changes. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hexpm

## License

Apache-2.0
