# @corsair-dev/placekey

Placekey plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/placekey
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `geocode.fromAddress` | `placekey.api.geocode.fromAddress` | `read` | Get a Placekey and coordinates for a street address. The address is not stored. |
| `placekey.fromAddress` | `placekey.api.placekey.fromAddress` | `read` | Get a Placekey for a street address. The address is not stored. |
| `placekey.fromCoordinates` | `placekey.api.placekey.fromCoordinates` | `read` | Get a Placekey for a latitude and longitude. The coordinates are not stored. |
| `placekey.get` | `placekey.api.placekey.get` | `read` | Get a Placekey for an address, a location name, or coordinates. The query is not stored. |
| `placekeys.bulk` | `placekey.api.placekeys.bulk` | `read` | Get Placekeys for up to 100 queries. Queries are not stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. The key is sent in the apikey header.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/placekey

## License

Apache-2.0
