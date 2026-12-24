# @corsair-dev/gelato

Find Gelato products and prices, quote shipping, create drafts and submit print orders.

## Install

```bash
pnpm add @corsair-dev/gelato
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `catalogs.get` | `gelato.api.catalogs.get` | `read` | Inspect supported attributes and values for a catalog. |
| `catalogs.list` | `gelato.api.catalogs.list` | `read` | List available print catalogs. |
| `orders.createDraft` | `gelato.api.orders.createDraft` | `write` | Save an editable draft with public artwork URLs. This does not submit it for production. |
| `orders.get` | `gelato.api.orders.get` | `read` | Get print order status and item references. |
| `orders.quote` | `gelato.api.orders.quote` | `read` | Quote shipment methods and prices without submitting an order. |
| `orders.search` | `gelato.api.orders.search` | `read` | Search orders by reference, type, store or destination. |
| `orders.submit` | `gelato.api.orders.submit` | `destructive` | Convert a draft to a live print order. Charges production, shipping and applicable taxes. |
| `products.availability` | `gelato.api.products.availability` | `read` | Check regional inventory for up to 250 products. |
| `products.cover` | `gelato.api.products.cover` | `read` | Calculate multipage cover dimensions for a page count. |
| `products.get` | `gelato.api.products.get` | `read` | Get a product and its attributes. |
| `products.prices` | `gelato.api.products.prices` | `read` | List quantity prices. Include pageCount for multipage products. |
| `products.search` | `gelato.api.products.search` | `read` | Find products by catalog attributes with limit and offset. |
| `shipping.methods` | `gelato.api.shipping.methods` | `read` | List international shipping methods. |
| `stores.getProduct` | `gelato.api.stores.getProduct` | `read` | Get a store product with its variants. externalId is the store's own product or variant ID, productUid the Gelato product a variant prints on, and connectionStatus whether it is connected. |
| `stores.list` | `gelato.api.stores.list` | `read` | List the online stores connected to the Gelato account. Each id is the storeId other calls take. |
| `stores.listProducts` | `gelato.api.stores.listProducts` | `read` | List the products of a connected store, up to 100 at a time. Gelato gives no total: raise offset until fewer than limit come back. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gelato

## License

Apache-2.0
