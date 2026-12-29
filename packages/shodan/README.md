# @corsair-dev/shodan

Review Shodan Monitor alerts, check account capacity, and look up network ownership for one observed IP address.

## Install

```bash
pnpm add @corsair-dev/shodan
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.info` | `shodan.api.account.info` | `read` | Check plan and remaining query credits |
| `alerts.get` | `shodan.api.alerts.get` | `read` | Read one network alert |
| `alerts.list` | `shodan.api.alerts.list` | `read` | List active network alerts |
| `alerts.triggers` | `shodan.api.alerts.triggers` | `read` | List available network alert triggers |
| `hosts.attribution` | `shodan.api.hosts.attribution` | `read` | Read network ownership for an observed IP |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/shodan

## License

Apache-2.0
