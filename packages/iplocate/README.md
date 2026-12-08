# @corsair-dev/iplocate

Look up geographic, network, and privacy data about IPv4 and IPv6 addresses.

## Install

```bash
pnpm add @corsair-dev/iplocate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `ip.filter` | `iplocate.api.ip.filter` | `read` | Returns filtered information about the provided IP. |
| `ip.filterSelf` | `iplocate.api.ip.filterSelf` | `read` | Returns filtered information about the current IP. |
| `ip.lookup` | `iplocate.api.ip.lookup` | `read` | Returns information about the provided IP. |
| `ip.lookupBatch` | `iplocate.api.ip.lookupBatch` | `read` | Performs bulk IP address lookups. |
| `ip.lookupSelf` | `iplocate.api.ip.lookupSelf` | `read` | Returns IP inforomation about the current IP. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/iplocate

## License

Apache-2.0
