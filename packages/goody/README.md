# @corsair-dev/goody

Goody plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/goody
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `brands.list` | `goody.api.brands.list` | `read` | List active brands with brand sets and shipping pricing, optionally filtered by country_code |
| `cards.list` | `goody.api.cards.list` | `read` | List active digital greeting cards with pagination |
| `collections.get` | `goody.api.collections.get` | `read` | Retrieve a collection and its published categories and products by ID |
| `collections.list` | `goody.api.collections.list` | `read` | List curated gift collections across accessible workspaces with optional published filter |
| `commerceUserPaymentMethods.create` | `goody.api.commerceUserPaymentMethods.create` | `write` | Create a saved card payment method for a Commerce API end user from an interim card key |
| `currentUser.get` | `goody.api.currentUser.get` | `read` | Retrieve the authenticated user email or Commerce API public_app_id |
| `orderActivities.list` | `goody.api.orderActivities.list` | `read` | List order status change activities with optional pagination, after/before timestamps, and statuses filters |
| `orderBatches.calculatePrice` | `goody.api.orderBatches.calculatePrice` | `read` | Calculate estimated per-cart and total prices for an order batch before creating it |
| `orderBatches.create` | `goody.api.orderBatches.create` | `destructive` | Create and pay for an order batch, dispatching gifts or direct-send orders [DESTRUCTIVE · IRREVERSIBLE] |
| `orderBatches.get` | `goody.api.orderBatches.get` | `read` | Retrieve a single order batch by ID |
| `orderBatches.getOrders` | `goody.api.orderBatches.getOrders` | `read` | Paginate orders belonging to an order batch |
| `orderBatches.getRecipients` | `goody.api.orderBatches.getRecipients` | `read` | Paginate recipients belonging to an order batch |
| `orderBatches.list` | `goody.api.orderBatches.list` | `read` | List order batches with optional page, per_page, and customer_reference_id filter |
| `orders.cancel` | `goody.api.orders.cancel` | `destructive` | Cancel an unshipped order and transition it to canceled/failed status [DESTRUCTIVE · IRREVERSIBLE] |
| `orders.get` | `goody.api.orders.get` | `read` | Retrieve an individual order by ID with event_times |
| `orders.list` | `goody.api.orders.list` | `read` | List orders with optional pagination and created_at[after] / created_at[before] filters |
| `orders.updateExpiration` | `goody.api.orders.updateExpiration` | `write` | Update the expiration timestamp (ISO 8601) for an order |
| `paymentMethods.list` | `goody.api.paymentMethods.list` | `read` | List all payment methods available on the Goody account |
| `products.get` | `goody.api.products.get` | `read` | Retrieve a single product by ID |
| `products.list` | `goody.api.products.list` | `read` | List active products with optional pagination, country_code, and custom catalog filters |
| `workspaces.list` | `goody.api.workspaces.list` | `read` | List all workspaces accessible to the API key |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 10 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/goody

## License

Apache-2.0
