# @corsair-dev/trackingmore

Detect couriers, register shipments, track deliveries and look up air waybills in TrackingMore.

## Install

```bash
pnpm add @corsair-dev/trackingmore
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `airlines.list` | `trackingmore.api.airlines.list` | `read` | List airlines and cargo prefixes. |
| `couriers.detect` | `trackingmore.api.couriers.detect` | `read` | Find couriers matching a tracking number. |
| `couriers.list` | `trackingmore.api.couriers.list` | `read` | List supported couriers and required tracking fields. |
| `trackings.batch` | `trackingmore.api.trackings.batch` | `destructive` | Register up to 40 packages at one credit per new pair. Inspect the error array for partial failures. |
| `trackings.create` | `trackingmore.api.trackings.create` | `destructive` | Start tracking a package. Costs one credit per new tracking number and courier combination. |
| `trackings.delete` | `trackingmore.api.trackings.delete` | `destructive` | Permanently delete a tracking. Re-registering costs one credit. |
| `trackings.list` | `trackingmore.api.trackings.list` | `read` | List tracking results. Separate up to 40 tracking numbers with commas. |
| `trackings.retrack` | `trackingmore.api.trackings.retrack` | `destructive` | Resume an expired tracking. Check your credit balance before resubmitting. |
| `trackings.update` | `trackingmore.api.trackings.update` | `write` | Update order metadata for a tracking. |
| `waybills.create` | `trackingmore.api.waybills.create` | `destructive` | Create and track an air waybill for 50 credits. |
| `waybills.get` | `trackingmore.api.waybills.get` | `read` | Look up a registered air waybill. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/trackingmore

## License

Apache-2.0
