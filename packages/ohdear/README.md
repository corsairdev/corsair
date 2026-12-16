# @corsair-dev/ohdear

Manage Oh Dear monitors and review uptime and incidents.

## Install

```bash
pnpm add @corsair-dev/ohdear
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `availability.downtime` | `ohdear.api.availability.downtime` | `read` | List downtime intervals in UTC. Ongoing outages have a null end time. |
| `availability.uptime` | `ohdear.api.availability.uptime` | `read` | Read uptime percentages by UTC hour, day or month. |
| `checks.runs` | `ohdear.api.checks.runs` | `read` | List check runs, optionally filtering by result and start time. |
| `checks.summary` | `ohdear.api.checks.summary` | `read` | Read the latest result for a check. Disabled checks return null. |
| `maintenance.list` | `ohdear.api.maintenance.list` | `read` | List maintenance windows in the team timezone. |
| `monitors.create` | `ohdear.api.monitors.create` | `write` | Create an HTTP monitor for a team. |
| `monitors.delete` | `ohdear.api.monitors.delete` | `destructive` | Delete a monitor and stop its checks. |
| `monitors.get` | `ohdear.api.monitors.get` | `read` | Read the latest monitor result and enabled checks. |
| `monitors.list` | `ohdear.api.monitors.list` | `read` | List visible monitors, optionally filtered by tag or comma-separated team IDs. |
| `monitors.update` | `ohdear.api.monitors.update` | `write` | Change the URL, name, group or tags of a monitor. |
| `statusPages.get` | `ohdear.api.statusPages.get` | `read` | Read the status and recent updates for one page. |
| `statusPages.list` | `ohdear.api.statusPages.list` | `read` | List visible status pages and their current status. |
| `statusPages.updates` | `ohdear.api.statusPages.updates` | `read` | List update titles, timestamps, severity and pinned state. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 15 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ohdear

## License

Apache-2.0
