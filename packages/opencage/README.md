# @corsair-dev/opencage

Geocode addresses and places, or look up an address from latitude and longitude.

## Install

```bash
pnpm add @corsair-dev/opencage
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `geocoding.lookup` | `opencage.api.geocoding.lookup` | `read` | request a JSON geocoding response. |
| `geocoding.lookupGeoJson` | `opencage.api.geocoding.lookupGeoJson` | `read` | request a GeoJSON geocoding response. |
| `geocoding.lookupGoogleCompatible` | `opencage.api.geocoding.lookupGoogleCompatible` | `read` | Return a forward lookup in the Google-compatible JSON format. |
| `geocoding.lookupXml` | `opencage.api.geocoding.lookupXml` | `read` | request an XML geocoding response. |
| `health.ping` | `opencage.api.health.ping` | `read` | check API health and connectivity. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/opencage

## License

Apache-2.0
