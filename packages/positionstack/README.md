# @corsair-dev/positionstack

Geocode addresses and reverse geocode coordinates with Positionstack.

## Install

```bash
pnpm add @corsair-dev/positionstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `geocoding.forward` | `positionstack.api.geocoding.forward` | `read` | Find coordinates and matching addresses for a place. |
| `geocoding.forwardBatch` | `positionstack.api.geocoding.forwardBatch` | `destructive` | Find coordinates and matching addresses for a place in a batch of up to 100 queries. |
| `geocoding.reverse` | `positionstack.api.geocoding.reverse` | `read` | Look up nearby addresses by coordinates or IP address. |
| `geocoding.reverseBatch` | `positionstack.api.geocoding.reverseBatch` | `destructive` | Look up nearby addresses by coordinates or IP address in a batch of up to 100 queries. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/positionstack

## License

Apache-2.0
