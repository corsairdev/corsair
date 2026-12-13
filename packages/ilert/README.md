# @corsair-dev/ilert

Review ilert incidents, services and on-call schedules, then accept or resolve an alert.

## Install

```bash
pnpm add @corsair-dev/ilert
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.accept` | `ilert.api.alerts.accept` | `destructive` | Accept an alert |
| `alerts.get` | `ilert.api.alerts.get` | `read` | Get one alert |
| `alerts.list` | `ilert.api.alerts.list` | `read` | List alerts |
| `alerts.resolve` | `ilert.api.alerts.resolve` | `destructive` | Resolve an alert |
| `incidents.create` | `ilert.api.incidents.create` | `destructive` | Declare an incident |
| `incidents.get` | `ilert.api.incidents.get` | `read` | Get one incident |
| `incidents.list` | `ilert.api.incidents.list` | `read` | List incidents |
| `policies.get` | `ilert.api.policies.get` | `read` | Get one escalation policy |
| `policies.list` | `ilert.api.policies.list` | `read` | List escalation policies |
| `schedules.get` | `ilert.api.schedules.get` | `read` | Get one schedule |
| `schedules.list` | `ilert.api.schedules.list` | `read` | List schedules |
| `services.get` | `ilert.api.services.get` | `read` | Get one service |
| `services.list` | `ilert.api.services.list` | `read` | List services |
| `statusPages.get` | `ilert.api.statusPages.get` | `read` | Get one status page |
| `statusPages.list` | `ilert.api.statusPages.list` | `read` | List status pages |
| `teams.get` | `ilert.api.teams.get` | `read` | Get one team |
| `teams.list` | `ilert.api.teams.list` | `read` | List teams |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ilert

## License

Apache-2.0
