# @corsair-dev/headout

Headout plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/headout
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `categories.list` | `headout.api.categories.list` | `read` | List categories for a city |
| `cities.list` | `headout.api.cities.list` | `read` | List cities |
| `collections.list` | `headout.api.collections.list` | `read` | List collections for a city |
| `inventory.list` | `headout.api.inventory.list` | `read` | List inventory slots for a variant |
| `products.byCategory` | `headout.api.products.byCategory` | `read` | List products in a category |
| `products.get` | `headout.api.products.get` | `read` | Read one product by id |
| `products.list` | `headout.api.products.list` | `read` | List products for a city |
| `subcategories.list` | `headout.api.subcategories.list` | `read` | List subcategories for a city |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/headout

## License

Apache-2.0
