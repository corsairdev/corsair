# @corsair-dev/lookerstudio

Search Data Studio reports and data sources, manage access, and restore or delete assets.

## Install

```bash
pnpm add @corsair-dev/lookerstudio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.delete` | `lookerstudio.api.assets.delete` | `destructive` | Move the requested asset to the trash. |
| `assets.previewPurge` | `lookerstudio.api.assets.previewPurge` | `read` | Preview which asset the purge would delete. |
| `assets.purge` | `lookerstudio.api.assets.purge` | `destructive` | Permanently delete a single asset when force is true. |
| `assets.search` | `lookerstudio.api.assets.search` | `read` | Search the authorized user’s Data Studio assets and return one page. |
| `assets.undelete` | `lookerstudio.api.assets.undelete` | `write` | Restore an asset from the trash. |
| `permissions.addMembers` | `lookerstudio.api.permissions.addMembers` | `destructive` | Grant access to one or more members. |
| `permissions.get` | `lookerstudio.api.permissions.get` | `read` | Get the permissions for an asset. |
| `permissions.patch` | `lookerstudio.api.permissions.patch` | `destructive` | Update the permissions for an asset. |
| `permissions.revokeMembers` | `lookerstudio.api.permissions.revokeMembers` | `destructive` | Remove the specified members from an asset. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lookerstudio

## License

Apache-2.0
