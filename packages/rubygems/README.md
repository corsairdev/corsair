# @corsair-dev/rubygems

Search RubyGems.org, inspect releases, track downloads and verify gem push notifications.

## Install

```bash
pnpm add @corsair-dev/rubygems
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.latest` | `rubygems.api.activity.latest` | `read` | List 50 gems added to RubyGems.org for the first time. |
| `activity.updated` | `rubygems.api.activity.updated` | `read` | List 50 gems with recent updates. |
| `downloads.top` | `rubygems.api.downloads.top` | `read` | List the 50 most downloaded versions with download counts. |
| `downloads.total` | `rubygems.api.downloads.total` | `read` | Read the download count for the registry. |
| `downloads.version` | `rubygems.api.downloads.version` | `read` | Compare a release download count with the total for its gem. |
| `gems.autocomplete` | `rubygems.api.gems.autocomplete` | `read` | Suggest gem names matching a query. |
| `gems.get` | `rubygems.api.gems.get` | `read` | Read gem metadata, dependencies, licensing and project links. |
| `gems.mine` | `rubygems.api.gems.mine` | `read` | List the gems owned by the API key account. Requires index_rubygems. |
| `gems.reverseDependencies` | `rubygems.api.gems.reverseDependencies` | `read` | List gems that depend on this gem. Filter by runtime or development dependency. |
| `gems.search` | `rubygems.api.gems.search` | `read` | Search the registry in pages of 30. Stop at an empty page. |
| `owners.gems` | `rubygems.api.owners.gems` | `read` | List gems for an owner handle or numeric ID. |
| `owners.list` | `rubygems.api.owners.list` | `read` | List gem owners and maintainers. |
| `profiles.get` | `rubygems.api.profiles.get` | `read` | Read a public account profile by handle or numeric ID. |
| `subscriptions.create` | `rubygems.api.subscriptions.create` | `destructive` | Register an HTTPS endpoint for gem pushes. An asterisk subscribes to every gem. |
| `subscriptions.fire` | `rubygems.api.subscriptions.fire` | `destructive` | Send a test notification to an HTTPS receiver. RubyGems may deliver the test and then return HTTP 500. Check the receiver before retrying to avoid duplicate actions. |
| `subscriptions.list` | `rubygems.api.subscriptions.list` | `read` | List webhook failure counts grouped by gem. Receiver URLs stay private. |
| `subscriptions.remove` | `rubygems.api.subscriptions.remove` | `destructive` | Remove a subscription by gem name and exact receiver URL. |
| `versions.attestations` | `rubygems.api.versions.attestations` | `read` | Get the Sigstore bundles attached to a release. This retrieves the published data without verifying it. |
| `versions.contents` | `rubygems.api.versions.contents` | `read` | Read a file manifest with SHA-256 checksums. Older releases may have no manifest. |
| `versions.get` | `rubygems.api.versions.get` | `read` | Get release details for a version and optional platform or Ruby ABI. |
| `versions.latest` | `rubygems.api.versions.latest` | `read` | Look up the latest version. RubyGems returns unknown when no release exists. |
| `versions.list` | `rubygems.api.versions.list` | `read` | List published versions, platforms, Ruby requirements and download counts. |
| `versions.reverseDependencies` | `rubygems.api.versions.reverseDependencies` | `read` | Find the full names of published releases that depend on a gem. |
| `versions.timeframe` | `rubygems.api.versions.timeframe` | `read` | List releases within seven days, in pages of 30. Supply ISO timestamps with a timezone. |

## Auth

Public reads are anonymous. Configure a RubyGems API key to manage gems and subscriptions. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rubygems

## License

Apache-2.0
