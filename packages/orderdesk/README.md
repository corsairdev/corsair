# @corsair-dev/orderdesk

Manage Order Desk orders, line items, shipments, folders and inventory.

## Install

```bash
pnpm add @corsair-dev/orderdesk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `inventory.create` | `orderdesk.api.inventory.create` | `write` | Create a SKU in inventory. |
| `inventory.delete` | `orderdesk.api.inventory.delete` | `destructive` | Delete an inventory record. |
| `inventory.get` | `orderdesk.api.inventory.get` | `read` | Get a single inventory record. |
| `inventory.list` | `orderdesk.api.inventory.list` | `read` | Search inventory by SKU, location or keyword. |
| `items.create` | `orderdesk.api.items.create` | `destructive` | Add an order item and recalculate totals. |
| `items.delete` | `orderdesk.api.items.delete` | `destructive` | Delete a recorded item from the order. |
| `items.get` | `orderdesk.api.items.get` | `read` | Get one item for an order. |
| `items.list` | `orderdesk.api.items.list` | `read` | List items for an order. |
| `orders.addHistory` | `orderdesk.api.orders.addHistory` | `destructive` | Append a permanent note to the order history. |
| `orders.create` | `orderdesk.api.orders.create` | `destructive` | Create an order with shipping details. This may incur order fees and trigger fulfillment. |
| `orders.delete` | `orderdesk.api.orders.delete` | `destructive` | Delete an order. |
| `orders.get` | `orderdesk.api.orders.get` | `read` | Read an order by internal ID. |
| `orders.list` | `orderdesk.api.orders.list` | `read` | Search orders by folder or external source. |
| `orders.move` | `orderdesk.api.orders.move` | `destructive` | Move orders to a folder and trigger its rules. |
| `shipments.batch` | `orderdesk.api.shipments.batch` | `destructive` | Record multiple shipments and potentially trigger notifications. Inspect each result. |
| `shipments.create` | `orderdesk.api.shipments.create` | `destructive` | Record a shipment. This may trigger notifications. |
| `shipments.delete` | `orderdesk.api.shipments.delete` | `destructive` | Delete a recorded parcel from the order. |
| `shipments.get` | `orderdesk.api.shipments.get` | `read` | Get one parcel for an order. |
| `shipments.list` | `orderdesk.api.shipments.list` | `read` | List shipments for an order. |
| `store.get` | `orderdesk.api.store.get` | `read` | Read store identity and folder IDs. |
| `store.verify` | `orderdesk.api.store.verify` | `read` | Verify the connection and get the current server time. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Create an Order Desk store and enable its API key under Store Settings → API. Save the store ID and API key on the same Corsair account with `set_store_id` and `set_api_key`. In Rule Builder, choose a trigger such as shipment added or order moved to Closed and select [Post Order JSON](https://help.orderdesk.com/guided-walkthroughs/rules-and-automations/how-to-post-order-information-to-a-custom-script).

For direct requests, require one `X-Order-Desk-Store-ID` and one `X-Order-Desk-Hash` before normalizing headers. Read exactly one string field with `(await request.formData()).getAll("order")`. Pass `{ order: value }` to `processWebhook` without parsing or reformatting the field. Order Desk signs that string with HMAC-SHA256 using the store API key. For verified Hub dispatch, only the trusted adapter may supply `hubVerified`, plugin, tenant and selected account. A supplied store header must still match.

`webhookHooks.orders.posted.after` receives only the internal order `id` in the event data. The rule determines the trigger. Avoid logging the original form or SDK body, which can include customer details. Return HTTP 200 on success and handle retries idempotently.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/orderdesk

## License

Apache-2.0
