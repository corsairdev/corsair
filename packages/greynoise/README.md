# @corsair-dev/greynoise

Triage observed IP addresses using GreyNoise classifications, business service matches, callback history, tags and sensor profiles.

## Install

```bash
pnpm add @corsair-dev/greynoise
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.ping` | `greynoise.api.account.ping` | `read` | Verify API access |
| `ips.callback` | `greynoise.api.ips.callback` | `read` | Check whether an IP was observed in callback activity |
| `ips.community` | `greynoise.api.ips.community` | `read` | Check community reputation |
| `ips.lookup` | `greynoise.api.ips.lookup` | `read` | Check IP classification and business trust |
| `ips.services` | `greynoise.api.ips.services` | `read` | Match an IP to business service providers |
| `ips.timeline` | `greynoise.api.ips.timeline` | `read` | Read daily classification history |
| `profiles.list` | `greynoise.api.profiles.list` | `read` | List workspace sensor profiles |
| `tags.list` | `greynoise.api.tags.list` | `read` | Read tag descriptions and blocking recommendations |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/greynoise

## License

Apache-2.0
