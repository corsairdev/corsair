# @corsair-dev/shipday

Shipday plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/shipday
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `carriers.create` | `shipday.api.carriers.create` | `write` | Add a new carrier (driver) to the Shipday company |
| `carriers.list` | `shipday.api.carriers.list` | `read` | Retrieve all carriers (drivers) configured in the company |
| `onDemand.assign` | `shipday.api.onDemand.assign` | `destructive` | Assign an order to a specific 3rd-party on-demand delivery service provider |
| `onDemand.availability` | `shipday.api.onDemand.availability` | `read` | Check availability and delivery fee estimates from 3rd-party on-demand delivery providers |
| `orders.create` | `shipday.api.orders.create` | `write` | Insert a new delivery order in Shipday |
| `orders.list` | `shipday.api.orders.list` | `read` | Retrieve all active delivery orders that are not delivered, failed, or incomplete |
| `orders.progress` | `shipday.api.orders.progress` | `read` | Retrieve real-time delivery progress and ETA by tracking ID (rate-limited to 3 req/min per trackingId) |
| `orders.unassign` | `shipday.api.orders.unassign` | `write` | Unassign a delivery order from its currently assigned driver |
| `orders.update` | `shipday.api.orders.update` | `write` | Edit an existing delivery order by order ID |
| `pickupOrders.create` | `shipday.api.pickupOrders.create` | `write` | Insert a new pickup (takeout) order in Shipday |
| `pickupOrders.delete` | `shipday.api.pickupOrders.delete` | `destructive` | Permanently delete a pickup (takeout) order by order ID |
| `pickupOrders.get` | `shipday.api.pickupOrders.get` | `read` | Retrieve pickup (takeout) order details by order ID |
| `pickupOrders.update` | `shipday.api.pickupOrders.update` | `write` | Edit an existing pickup (takeout) order by order ID |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/shipday

## License

Apache-2.0
