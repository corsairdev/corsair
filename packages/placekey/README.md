# @corsair-dev/placekey

Placekey plugin for Corsair: Placekeys, geocodes and match details for places, addresses and coordinates.

## Install

```bash
pnpm add @corsair-dev/placekey
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `geocode.fromAddress` | `placekey.api.geocode.fromAddress` | `read` | Get the Placekey plus latitude/longitude and precision (geocode.location, geocode.location_type) for an address. Uses two lookups. |
| `placekey.fromAddress` | `placekey.api.placekey.fromAddress` | `read` | Get the Placekey for a street address, optionally with a place name for a point of interest. Needs region and country plus city or postal code. |
| `placekey.fromCoordinates` | `placekey.api.placekey.fromCoordinates` | `read` | Get the Where part of a Placekey (the hexagon, e.g. @5vg-82n-kzz) for a latitude and longitude. |
| `placekey.get` | `placekey.api.placekey.get` | `read` | Get the Placekey for one place from any mix of name, address, coordinates and business details (phone, website, NAICS/MCC code, store id). fields adds address/building Placekeys, confidence, normalized address, geocode, parcel ids and GERS. A query that cannot be matched comes back with error instead of placekey. |
| `placekeys.bulk` | `placekey.api.placekeys.bulk` | `read` | Get Placekeys for up to 100 places in one request. Each query counts as a lookup; answers come back in order with query_id. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/placekey

## License

Apache-2.0
