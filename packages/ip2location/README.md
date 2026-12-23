# @corsair-dev/ip2location

IP2Location.io plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/ip2location
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `ip.lookup` | `ip2location.api.ip.lookup` | `read` | Look up the location, network and proxy data for an IPv4 or IPv6 address, or for the caller if no address is given. Works without an API key (1,000 lookups a day). |
| `ip.lookupBulk` | `ip2location.api.ip.lookupBulk` | `read` | Look up up to 1,000 IP addresses in one call. Needs an API key on a paid plan. |

## Auth

Auth: API key, optional for `ip.lookup` and required for `ip.lookupBulk`.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ip2location

## License

Apache-2.0
