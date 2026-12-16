# @corsair-dev/ipstack

Look up regional, time zone and currency data for IPv4 and IPv6 addresses with IPstack.

## Install

```bash
pnpm add @corsair-dev/ipstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.bulk` | `ipstack.api.addresses.bulk` | `destructive` | Look up two to fifty addresses in one request. |
| `addresses.lookup` | `ipstack.api.addresses.lookup` | `read` | Look up the location and available plan data for one IP address. |
| `addresses.requester` | `ipstack.api.addresses.requester` | `read` | Read the public IP address of the runtime making the request. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ipstack

## License

Apache-2.0
