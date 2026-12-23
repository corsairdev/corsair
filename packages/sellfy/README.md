# @corsair-dev/sellfy

Sellfy plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/sellfy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `licenses.activateLicense` | `sellfy.api.licenses.activateLicense` | `destructive` | Activate a license key |
| `licenses.deactivateLicense` | `sellfy.api.licenses.deactivateLicense` | `destructive` | Deactivate a license key activation |
| `licenses.revokeLicense` | `sellfy.api.licenses.revokeLicense` | `destructive` | Revoke a license key |
| `licenses.validateLicense` | `sellfy.api.licenses.validateLicense` | `read` | Validate a license key |
| `orders.getOrder` | `sellfy.api.orders.getOrder` | `read` | Get an order |
| `ping.ping` | `sellfy.api.ping.ping` | `read` | Ping the API |
| `storefront.addCartItem` | `sellfy.api.storefront.addCartItem` | `write` | Add an item to a cart |
| `storefront.applyCartDiscount` | `sellfy.api.storefront.applyCartDiscount` | `write` | Apply a discount code to a cart |
| `storefront.createCart` | `sellfy.api.storefront.createCart` | `write` | Create a cart |
| `storefront.getCart` | `sellfy.api.storefront.getCart` | `read` | Get a cart |
| `storefront.getProduct` | `sellfy.api.storefront.getProduct` | `read` | Get a product |
| `storefront.getStore` | `sellfy.api.storefront.getStore` | `read` | Get the store |
| `storefront.listCategories` | `sellfy.api.storefront.listCategories` | `read` | List categories |
| `storefront.listProductReviews` | `sellfy.api.storefront.listProductReviews` | `read` | List the reviews of a product |
| `storefront.listProducts` | `sellfy.api.storefront.listProducts` | `read` | List products |
| `storefront.removeCartItem` | `sellfy.api.storefront.removeCartItem` | `destructive` | Remove a cart line |
| `storefront.updateCartItem` | `sellfy.api.storefront.updateCartItem` | `write` | Change the quantity of a cart line |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sellfy

## License

Apache-2.0
