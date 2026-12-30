# @corsair-dev/optimoroute

Reconcile OptimoRoute orders, schedules, dispatch status and driver events.

## Install

```bash
pnpm add @corsair-dev/optimoroute
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `dispatch.get` | `optimoroute.api.dispatch.get` | `read` | Check dispatch status for live routes or a date. |
| `events.list` | `optimoroute.api.events.list` | `read` | Read up to 500 driver events. Pass the returned tag as after_tag. |
| `orders.getSchedule` | `optimoroute.api.orders.getSchedule` | `read` | Check whether an order has been scheduled by ID or order number. |
| `orders.search` | `optimoroute.api.orders.search` | `read` | Search orders by reference or date range and continue with after_tag. |
| `planning.get` | `optimoroute.api.planning.get` | `read` | Check progress for an existing planning job. |
| `routes.list` | `optimoroute.api.routes.list` | `read` | List route stops and scheduled times for a date. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/optimoroute

## License

Apache-2.0
