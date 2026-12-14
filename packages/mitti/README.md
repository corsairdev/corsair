# @corsair-dev/mitti

Manage Mitti assets and inspect fields, types and status groups.

## Install

```bash
pnpm add @corsair-dev/mitti
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.archive` | `mitti.api.assets.archive` | `write` | Archive an asset while preserving its data. A hierarchy change can return an asynchronous operation ID. |
| `assets.byCode` | `mitti.api.assets.byCode` | `read` | Look up a single asset by its user-defined code. |
| `assets.create` | `mitti.api.assets.create` | `write` | Create an asset with a unique code and assign at most one initial status. |
| `assets.delete` | `mitti.api.assets.delete` | `destructive` | Permanently delete an asset and its associated data. |
| `assets.get` | `mitti.api.assets.get` | `read` | Check asset details, status and inspection date by ID. |
| `assets.list` | `mitti.api.assets.list` | `read` | Search the assets accessible to this account. |
| `assets.restore` | `mitti.api.assets.restore` | `write` | Restore an archived asset for use in inspections. |
| `assets.updateFields` | `mitti.api.assets.updateFields` | `write` | Change selected text, timestamp or monetary fields without clearing unrelated fields. |
| `fields.list` | `mitti.api.fields.list` | `read` | Find the asset field definitions available to this organization. |
| `statusGroups.get` | `mitti.api.statusGroups.get` | `read` | Read the allowed options for a status group. |
| `statusGroups.list` | `mitti.api.statusGroups.list` | `read` | List status options and associated asset types. |
| `types.get` | `mitti.api.types.get` | `read` | Read an asset type by its system ID. |
| `types.list` | `mitti.api.types.list` | `read` | List asset types matching a search term. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mitti

## License

Apache-2.0
