# @corsair-dev/xata

Xata plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/xata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `catalog.extensions` | `xata.api.catalog.extensions` | `read` | List extensions for a database image |
| `catalog.images` | `xata.api.catalog.images` | `read` | List database images available to an organization |
| `catalog.instanceTypes` | `xata.api.catalog.instanceTypes` | `read` | List instance types in a region |
| `catalog.regions` | `xata.api.catalog.regions` | `read` | List regions available to an organization |
| `organizations.get` | `xata.api.organizations.get` | `read` | Read a Xata organization |
| `organizations.keys` | `xata.api.organizations.keys` | `read` | List organization API key names |
| `organizations.limits` | `xata.api.organizations.limits` | `read` | Read project resource limits |
| `organizations.update` | `xata.api.organizations.update` | `write` | Rename a Xata organization |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/xata

## License

Apache-2.0
