# @corsair-dev/mxtoolbox

MXToolbox plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mxtoolbox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `lookup.bimi` | `mxtoolbox.api.lookup.bimi` | `read` | Look up a BIMI record. Check details are not stored. |
| `lookup.blacklist` | `mxtoolbox.api.lookup.blacklist` | `read` | Look up blacklist status. Check details are not stored. |
| `lookup.dkim` | `mxtoolbox.api.lookup.dkim` | `read` | Look up DKIM. Pass the argument as domain:selector. Check details are not stored. |
| `lookup.dmarc` | `mxtoolbox.api.lookup.dmarc` | `read` | Look up a DMARC record. Check details are not stored. |
| `lookup.dns` | `mxtoolbox.api.lookup.dns` | `read` | Look up DNS records. Check details are not stored. |
| `lookup.http` | `mxtoolbox.api.lookup.http` | `read` | Look up HTTP for a host. Check details are not stored. |
| `lookup.mtaSts` | `mxtoolbox.api.lookup.mtaSts` | `read` | Look up an MTA-STS record. Check details are not stored. |
| `lookup.mx` | `mxtoolbox.api.lookup.mx` | `read` | Look up MX records. Check details are not stored. |
| `lookup.ping` | `mxtoolbox.api.lookup.ping` | `read` | Ping a host. Check details are not stored. |
| `lookup.smtp` | `mxtoolbox.api.lookup.smtp` | `read` | Look up SMTP. Check details are not stored. |
| `lookup.spf` | `mxtoolbox.api.lookup.spf` | `read` | Look up an SPF record. Check details are not stored. |
| `monitor.status` | `mxtoolbox.api.monitor.status` | `read` | Read monitor status. Check details are not stored. |
| `usage.get` | `mxtoolbox.api.usage.get` | `read` | Check API usage. Check details are not stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. The key is the Authorization header value.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mxtoolbox

## License

Apache-2.0
