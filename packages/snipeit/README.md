# @corsair-dev/snipeit

Look up Snipe-IT assets by tag or serial number, then review models, locations and deployment status.

## Install

```bash
pnpm add @corsair-dev/snipeit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.bySerial` | `snipeit.api.assets.bySerial` | `read` | Page through assets matching a serial number. |
| `assets.byTag` | `snipeit.api.assets.byTag` | `read` | Find an asset by tag and handle duplicate matches. |
| `assets.get` | `snipeit.api.assets.get` | `read` | Read an asset by numeric ID. |
| `assets.list` | `snipeit.api.assets.list` | `read` | Search assets by offset and limit. |
| `categories.get` | `snipeit.api.categories.get` | `read` | Read a category by numeric ID. |
| `categories.list` | `snipeit.api.categories.list` | `read` | Search categories by offset and limit. |
| `locations.get` | `snipeit.api.locations.get` | `read` | Read a location by numeric ID. |
| `locations.list` | `snipeit.api.locations.list` | `read` | Search locations by offset and limit. |
| `models.get` | `snipeit.api.models.get` | `read` | Read a model by numeric ID. |
| `models.list` | `snipeit.api.models.list` | `read` | Search models by offset and limit. |
| `statuses.get` | `snipeit.api.statuses.get` | `read` | Read a status label by numeric ID. |
| `statuses.list` | `snipeit.api.statuses.list` | `read` | Search status labels by offset and limit. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/snipeit

## License

Apache-2.0
