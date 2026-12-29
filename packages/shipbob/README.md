# @corsair-dev/shipbob

Inspect ShipBob orders, shipments, inventory, returns and invoices and cancel eligible fulfillment requests.

## Install

```bash
pnpm add @corsair-dev/shipbob
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `billing.invoices` | `shipbob.api.billing.invoices` | `read` | List invoice totals and currencies for a date range. |
| `channels.list` | `shipbob.api.channels.list` | `read` | List sales channels accessible to the merchant. |
| `inventory.get` | `shipbob.api.inventory.get` | `read` | Get one inventory record. |
| `inventory.list` | `shipbob.api.inventory.list` | `read` | Search inventory by keyword. Use Cursor from the next page link. |
| `levels.get` | `shipbob.api.levels.get` | `read` | Get available and on-hand quantities by inventory ID. |
| `levels.list` | `shipbob.api.levels.list` | `read` | Search stock levels by keyword. Use Cursor from the next page link. |
| `locations.centers` | `shipbob.api.locations.centers` | `read` | Find fulfillment centers and time zones. |
| `locations.list` | `shipbob.api.locations.list` | `read` | List available fulfillment locations. |
| `orders.cancel` | `shipbob.api.orders.cancel` | `destructive` | Cancel eligible shipments for the order. Inspect partial success before retrying. |
| `orders.cancelled` | `shipbob.api.orders.cancelled` | `read` | Find cancelled orders for reconciliation. |
| `orders.get` | `shipbob.api.orders.get` | `read` | Get an order and its fulfillment status. |
| `orders.list` | `shipbob.api.orders.list` | `read` | Page through orders by creation date, last update or tracking availability. |
| `products.get` | `shipbob.api.products.get` | `read` | Get one product record. |
| `products.list` | `shipbob.api.products.list` | `read` | Search products by keyword. Use Cursor from the next page link. |
| `receiving.get` | `shipbob.api.receiving.get` | `read` | Get a warehouse receiving order. |
| `receiving.list` | `shipbob.api.receiving.list` | `read` | List warehouse receiving orders. |
| `returns.get` | `shipbob.api.returns.get` | `read` | Check a return status. |
| `returns.list` | `shipbob.api.returns.list` | `read` | List returns using a numeric page cursor. |
| `shipments.cancel` | `shipbob.api.shipments.cancel` | `destructive` | Cancel a shipment on an order. |
| `shipments.forOrder` | `shipbob.api.shipments.forOrder` | `read` | List shipments for an order. |
| `shipments.get` | `shipbob.api.shipments.get` | `read` | Get a shipment and its carrier tracking number. |
| `shipments.logs` | `shipbob.api.shipments.logs` | `read` | Get shipment logs with timestamps and event types. |
| `shipments.timeline` | `shipbob.api.shipments.timeline` | `read` | Get shipment timeline with timestamps and event types. |
| `shipping.methods` | `shipbob.api.shipping.methods` | `read` | List merchant shipping methods. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/shipbob

## License

Apache-2.0
