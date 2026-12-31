# @corsair-dev/netapi

NetAPI plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/netapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `compromised.check` | `netapi.api.compromised.check` | `read` | Check a domain, host, URL or IPv4 address against the NetAPI compromised domain and IP feeds. No key needed. |
| `domains.lookup` | `netapi.api.domains.lookup` | `read` | Look up DNS, hosting IP and network, registrar, registration and expiry dates, Top 1M rank and compromised status of a domain. Needs a NetAPI token (a free account gives 50 lookups a day). |
| `domains.rank` | `netapi.api.domains.rank` | `read` | Read a domain's position in the NetAPI Top 1M and in its TLD. No key needed. |
| `ips.lookup` | `netapi.api.ips.lookup` | `read` | List the domains hosted on an IPv4 address (reverse IP) with registrar, dates, rank and compromised status, plus the network and /24. Needs a NetAPI token. |

## Auth

Auth: API key, optional for `compromised.check` and `domains.rank` and required for `domains.lookup` and `ips.lookup`.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/netapi

## License

Apache-2.0
