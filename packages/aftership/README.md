# @corsair-dev/aftership

Identify couriers and create, monitor, update and complete AfterShip shipments.

## Install

```bash
pnpm add @corsair-dev/aftership
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `connections.get` | `aftership.api.connections.get` | `read` | Get carrier connection metadata without credentials. |
| `connections.list` | `aftership.api.connections.list` | `read` | List connected carrier accounts without their credentials. |
| `couriers.detect` | `aftership.api.couriers.detect` | `read` | Identify candidate couriers for a tracking number. |
| `couriers.list` | `aftership.api.couriers.list` | `read` | List couriers and their required tracking fields. |
| `trackings.complete` | `aftership.api.trackings.complete` | `destructive` | Mark a shipment complete and stop automatic updates. |
| `trackings.create` | `aftership.api.trackings.create` | `destructive` | Start tracking a shipment. This can use quota and trigger notifications. |
| `trackings.delete` | `aftership.api.trackings.delete` | `destructive` | Delete tracking for this shipment. |
| `trackings.get` | `aftership.api.trackings.get` | `read` | Get shipment status and checkpoints. |
| `trackings.list` | `aftership.api.trackings.list` | `read` | Search shipments by carrier, number, order, status or time range. |
| `trackings.retrack` | `aftership.api.trackings.retrack` | `destructive` | Restart expired tracking. This may consume quota and is limited to three attempts. |
| `trackings.update` | `aftership.api.trackings.update` | `write` | Edit shipment metadata. An empty note clears it. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aftership

## License

Apache-2.0
