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

Create an AfterShip Tracking account and add a tenant-specific webhook URL in the dashboard. Store that account's webhook secret with `set_webhook_signing_secret`. Pass the original body and `aftership-hmac-sha256` to `processWebhook` for direct verification. Deduplicate by `event_id`. With `multiTenancy` and `multiAccount` enabled, bind each receiver server-side to its tenant and Corsair account row ID. Pass the tenant as `query.tenantId` and set `options.accountId` and `options.accountRequired: true` in `processWebhook`. Never select an account from the payload or query string.

`events.receive` accepts `tracking_update`, `edd_revise` and `tracking_pending_time` with a shipment ID and tracking number.

Reject duplicate signature headers before SDK normalization. Only the verified Hub adapter may set `hubVerified` with a trusted plugin ID, tenant and selected account. It skips local HMAC verification. Use `webhookHooks.events.receive.after` for the validated event.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aftership

## License

Apache-2.0
