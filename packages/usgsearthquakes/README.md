# @corsair-dev/usgsearthquakes

Search the USGS earthquake catalog, count matching events, get event products and read real-time GeoJSON feeds.

## Install

```bash
pnpm add @corsair-dev/usgsearthquakes
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `catalogs.list` | `usgsearthquakes.api.catalogs.list` | `read` | List available catalog codes for filtering USGS searches. |
| `contributors.list` | `usgsearthquakes.api.contributors.list` | `read` | List contributing networks and organizations by code. |
| `events.count` | `usgsearthquakes.api.events.count` | `read` | Count matching events before requesting the catalog and check the service limit. |
| `events.get` | `usgsearthquakes.api.events.get` | `read` | Read a single event with contributing products and links to associated files by event ID. |
| `events.search` | `usgsearthquakes.api.events.search` | `read` | Search the earthquake catalog by time, area, magnitude, depth, intensity, contributor or product with one-based pagination. |
| `feeds.summary` | `usgsearthquakes.api.feeds.summary` | `read` | Get the USGS real-time summary feed for the past hour, day, week or 30 days by magnitude or significance. |
| `service.version` | `usgsearthquakes.api.service.version` | `read` | Read the full version number of the USGS FDSN event service. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/usgsearthquakes

## License

Apache-2.0
