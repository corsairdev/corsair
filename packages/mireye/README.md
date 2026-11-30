# @corsair-dev/mireye

Mireye plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mireye
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `fields.list` | `mireye.api.fields.list` | `read` | List the available Fetch fields, presets, sources, and pricing. |
| `locations.fetch` | `mireye.api.locations.fetch` | `read` | Fetch source-cited data for a US address or coordinate. |
| `locations.geocode` | `mireye.api.locations.geocode` | `read` | Resolve a US street address to coordinates and inspect its match accuracy. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mireye

## License

Apache-2.0
