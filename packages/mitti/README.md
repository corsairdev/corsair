# @corsair-dev/mitti

Find equipment in Mitti by SafetyCulture and check asset types, status options and inspection dates.

## Install

```bash
pnpm add @corsair-dev/mitti
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.byCode` | `mitti.api.assets.byCode` | `read` | Look up a single asset by its user-defined code. |
| `assets.get` | `mitti.api.assets.get` | `read` | Check asset details, status and inspection date by ID. |
| `assets.list` | `mitti.api.assets.list` | `read` | Search the assets accessible to this account. |
| `fields.list` | `mitti.api.fields.list` | `read` | Find the asset field definitions available to this organization. |
| `statusGroups.get` | `mitti.api.statusGroups.get` | `read` | Read the allowed options for a status group. |
| `statusGroups.list` | `mitti.api.statusGroups.list` | `read` | List status options and associated asset types. |
| `types.get` | `mitti.api.types.get` | `read` | Read an asset type by its system ID. |
| `types.list` | `mitti.api.types.list` | `read` | List asset types matching a search term. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mitti

## License

Apache-2.0
