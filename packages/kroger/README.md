# @corsair-dev/kroger

Search Kroger products and stores, read a shopper profile, and add products to a connected Kroger cart.

## Install

```bash
pnpm add @corsair-dev/kroger
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `cart.add` | `kroger.api.cart.add` | `write` | Add products to the authenticated shopper’s cart. |
| `chains.exists` | `kroger.api.chains.exists` | `read` | Check if the specified Kroger chain exists. |
| `chains.get` | `kroger.api.chains.get` | `read` | Read details for a Kroger chain. |
| `chains.list` | `kroger.api.chains.list` | `read` | List chains owned by The Kroger Co. |
| `departments.exists` | `kroger.api.departments.exists` | `read` | Check if the specified Kroger department exists. |
| `departments.get` | `kroger.api.departments.get` | `read` | Read the details of a Kroger department. |
| `departments.list` | `kroger.api.departments.list` | `read` | List departments across Kroger chains. |
| `identity.getProfile` | `kroger.api.identity.getProfile` | `read` | Read the profile ID for the authenticated shopper. |
| `locations.exists` | `kroger.api.locations.exists` | `read` | Check if the specified Kroger location exists. |
| `locations.get` | `kroger.api.locations.get` | `read` | Read the details of a Kroger location. |
| `locations.list` | `kroger.api.locations.list` | `read` | Find Kroger locations using a ZIP code, coordinates, chain, or departments. |
| `products.get` | `kroger.api.products.get` | `read` | Read Kroger product details using its product ID or UPC. |
| `products.list` | `kroger.api.products.list` | `read` | Search Kroger products and return prices and availability when a store is supplied. |

## Auth

Auth: OAuth 2.0, API key, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kroger

## License

Apache-2.0
