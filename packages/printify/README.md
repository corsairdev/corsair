# @corsair-dev/printify

Browse Printify blueprints, prepare products, quote shipping and manage production orders.

## Install

```bash
pnpm add @corsair-dev/printify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `catalog.blueprint` | `printify.api.catalog.blueprint` | `read` | Get a blueprint by ID. |
| `catalog.blueprints` | `printify.api.catalog.blueprints` | `read` | List available blueprints. |
| `catalog.productionTime` | `printify.api.catalog.productionTime` | `read` | Get production time and decoration methods. |
| `catalog.provider` | `printify.api.catalog.provider` | `read` | Get a provider and its available blueprints. |
| `catalog.providers` | `printify.api.catalog.providers` | `read` | List print providers. |
| `catalog.providersForBlueprint` | `printify.api.catalog.providersForBlueprint` | `read` | Find providers for a blueprint. |
| `catalog.shipping` | `printify.api.catalog.shipping` | `read` | Get standard shipping costs and handling time. |
| `catalog.sizeGuide` | `printify.api.catalog.sizeGuide` | `read` | Get size ranges for a blueprint. |
| `catalog.variants` | `printify.api.catalog.variants` | `read` | List variants, optionally including out of stock items. |
| `orders.cancel` | `printify.api.orders.cancel` | `destructive` | Cancel an eligible order. |
| `orders.create` | `printify.api.orders.create` | `destructive` | Place an order for existing variants. Automatic approval may charge production and shipping costs and send notifications. |
| `orders.get` | `printify.api.orders.get` | `read` | Get a single order. |
| `orders.list` | `printify.api.orders.list` | `read` | List orders by page. |
| `orders.produce` | `printify.api.orders.produce` | `destructive` | Send to production and charge the merchant for fulfillment and shipping. |
| `orders.quote` | `printify.api.orders.quote` | `read` | Calculate shipping costs without placing an order. |
| `products.delete` | `printify.api.products.delete` | `destructive` | Delete a product. |
| `products.get` | `printify.api.products.get` | `read` | Get a single product. |
| `products.list` | `printify.api.products.list` | `read` | List products by page. |
| `products.mockups` | `printify.api.products.mockups` | `read` | List selected and disabled mockup IDs. |
| `products.publish` | `printify.api.products.publish` | `destructive` | Publish selected fields to the connected channel. Custom shops must report the outcome to unlock the product. |
| `products.published` | `printify.api.products.published` | `destructive` | Report publishing success for a custom shop. |
| `products.publishFailed` | `printify.api.products.publishFailed` | `destructive` | Report publishing failure for a custom shop. |
| `products.unpublish` | `printify.api.products.unpublish` | `destructive` | Remove a published listing from its channel. |
| `products.update` | `printify.api.products.update` | `destructive` | Change the product title and optionally replace its description and tags. |
| `shops.list` | `printify.api.shops.list` | `read` | List shops and their sales channels. |
| `uploads.archive` | `printify.api.uploads.archive` | `destructive` | Archive the uploaded image. |
| `uploads.create` | `printify.api.uploads.create` | `write` | Upload an image using base64 contents. |
| `uploads.get` | `printify.api.uploads.get` | `read` | Get a single upload. |
| `uploads.list` | `printify.api.uploads.list` | `read` | List uploads by page. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Create a Printify account and register a webhook for each shop with a unique secret. Store the numeric shop ID using `set_webhook_shop_id` even for Hub deliveries. Direct callbacks require `set_webhook_signing_secret` and the original body for `X-Pfy-Signature` verification. Deduplicate by `id`.

`events.receive` accepts `product:created`, `product:updated`, `product:deleted`, `product:publish:started`, `order:created`, `order:updated`, `order:line-item:canceled`, `order:sent-to-production`, `order:shipment:created` and `order:shipment:delivered` with a matching shop ID.

Reject duplicate signature headers before SDK normalization. Only the verified Hub adapter may set `hubVerified` with a trusted plugin ID, tenant and selected account. It skips local HMAC verification. Use `webhookHooks.events.receive.after` for the validated event.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/printify

## License

Apache-2.0
