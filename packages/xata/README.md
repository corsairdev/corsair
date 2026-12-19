# @corsair-dev/xata

Xata plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/xata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `catalog.extensions` | `xata.api.catalog.extensions` | `read` | List Xata extensions for an image |
| `catalog.images` | `xata.api.catalog.images` | `read` | List Xata database images |
| `catalog.instanceTypes` | `xata.api.catalog.instanceTypes` | `read` | List Xata instance types |
| `catalog.regions` | `xata.api.catalog.regions` | `read` | List Xata regions |
| `organizations.get` | `xata.api.organizations.get` | `read` | Get a Xata organization |
| `organizations.keys` | `xata.api.organizations.keys` | `read` | List Xata organization API keys |
| `organizations.limits` | `xata.api.organizations.limits` | `read` | Get Xata project resource limits |
| `organizations.update` | `xata.api.organizations.update` | `write` | Rename a Xata organization |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/xata

## License

Apache-2.0
