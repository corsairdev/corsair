# @corsair-dev/cronitor

Inspect Monitor.io jobs and uptime, manage incidents, environments and notification lists, and verify signed alerts.

## Install

```bash
pnpm add @corsair-dev/cronitor
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `components.create` | `cronitor.api.components.create` | `destructive` | Create a component. |
| `components.get` | `cronitor.api.components.get` | `read` | Fetch a component by key. |
| `components.list` | `cronitor.api.components.list` | `read` | List components. |
| `components.remove` | `cronitor.api.components.remove` | `destructive` | Remove a component by key. |
| `components.replace` | `cronitor.api.components.replace` | `destructive` | Replace a component. |
| `environments.create` | `cronitor.api.environments.create` | `write` | Create a environment. |
| `environments.get` | `cronitor.api.environments.get` | `read` | Retrieve one environment by key. |
| `environments.list` | `cronitor.api.environments.list` | `read` | List environments with pagination. |
| `environments.remove` | `cronitor.api.environments.remove` | `destructive` | Delete a environment by key. |
| `environments.update` | `cronitor.api.environments.update` | `destructive` | Update a environment by key. |
| `errorApps.get` | `cronitor.api.errorApps.get` | `read` | Fetch an error app by key. |
| `errorApps.list` | `cronitor.api.errorApps.list` | `read` | List error apps. |
| `errors.get` | `cronitor.api.errors.get` | `read` | Fetch an error by key. |
| `errors.list` | `cronitor.api.errors.list` | `read` | List errors. |
| `errors.update` | `cronitor.api.errors.update` | `destructive` | Update an error. |
| `groups.create` | `cronitor.api.groups.create` | `write` | Create a group. |
| `groups.get` | `cronitor.api.groups.get` | `read` | Retrieve one group by key. |
| `groups.list` | `cronitor.api.groups.list` | `read` | List groups with pagination. |
| `groups.pause` | `cronitor.api.groups.pause` | `destructive` | Pause monitoring for an entire group indefinitely. |
| `groups.pauseFor` | `cronitor.api.groups.pauseFor` | `destructive` | Pause monitoring for an entire group for a number of hours, or resume with zero. |
| `groups.remove` | `cronitor.api.groups.remove` | `destructive` | Delete a group by key. |
| `groups.update` | `cronitor.api.groups.update` | `write` | Update a group by key. |
| `integrations.list` | `cronitor.api.integrations.list` | `read` | List configured integrations without receiver URLs or credentials. |
| `integrations.services` | `cronitor.api.integrations.services` | `read` | List available integrations and their supported connection methods. |
| `issues.bulk` | `cronitor.api.issues.bulk` | `destructive` | Apply an action to a batch of issues. |
| `issues.create` | `cronitor.api.issues.create` | `destructive` | Create an issue. |
| `issues.get` | `cronitor.api.issues.get` | `read` | Fetch an issue by key. |
| `issues.list` | `cronitor.api.issues.list` | `read` | List issues. |
| `issues.remove` | `cronitor.api.issues.remove` | `destructive` | Remove an issue by key. |
| `issues.replace` | `cronitor.api.issues.replace` | `destructive` | Replace an issue. |
| `maintenance.create` | `cronitor.api.maintenance.create` | `destructive` | Create a maintenance window. |
| `maintenance.get` | `cronitor.api.maintenance.get` | `read` | Fetch a maintenance window by key. |
| `maintenance.list` | `cronitor.api.maintenance.list` | `read` | List maintenance windows. |
| `maintenance.remove` | `cronitor.api.maintenance.remove` | `destructive` | Remove a maintenance window by key. |
| `maintenance.update` | `cronitor.api.maintenance.update` | `destructive` | Update a maintenance window. |
| `metrics.aggregates` | `cronitor.api.metrics.aggregates` | `read` | Aggregate monitor counts, durations, uptime and downtime over a time range. |
| `metrics.series` | `cronitor.api.metrics.series` | `read` | Read time series for built-in or custom monitor metrics, or discover metric names. |
| `monitors.create` | `cronitor.api.monitors.create` | `destructive` | Create a heartbeat or job monitor. |
| `monitors.get` | `cronitor.api.monitors.get` | `read` | Fetch a monitor by key. |
| `monitors.list` | `cronitor.api.monitors.list` | `read` | List monitors. |
| `monitors.pause` | `cronitor.api.monitors.pause` | `destructive` | Pause a monitor indefinitely. |
| `monitors.pauseFor` | `cronitor.api.monitors.pauseFor` | `destructive` | Pause a monitor for a specified number of hours, or resume with zero. |
| `monitors.remove` | `cronitor.api.monitors.remove` | `destructive` | Remove a monitor by key. |
| `notifications.create` | `cronitor.api.notifications.create` | `destructive` | Create a notification list. |
| `notifications.get` | `cronitor.api.notifications.get` | `read` | Retrieve one notification list by key. |
| `notifications.list` | `cronitor.api.notifications.list` | `read` | List notification lists with pagination. |
| `notifications.remove` | `cronitor.api.notifications.remove` | `destructive` | Delete a notification list by key. |
| `notifications.update` | `cronitor.api.notifications.update` | `destructive` | Update a notification list by key. |
| `reports.get` | `cronitor.api.reports.get` | `read` | Fetch a report subscription by key. |
| `reports.list` | `cronitor.api.reports.list` | `read` | List report subscriptions. |
| `siteErrors.get` | `cronitor.api.siteErrors.get` | `read` | Fetch a site error by key. |
| `siteErrors.list` | `cronitor.api.siteErrors.list` | `read` | List site errors. |
| `sites.create` | `cronitor.api.sites.create` | `write` | Create a site. |
| `sites.get` | `cronitor.api.sites.get` | `read` | Fetch a site by key. |
| `sites.list` | `cronitor.api.sites.list` | `read` | List sites. |
| `sites.remove` | `cronitor.api.sites.remove` | `destructive` | Remove a site by key. |
| `sites.replace` | `cronitor.api.sites.replace` | `destructive` | Replace a site. |
| `statusPages.create` | `cronitor.api.statusPages.create` | `destructive` | Create a status page. |
| `statusPages.get` | `cronitor.api.statusPages.get` | `read` | Fetch a status page by key. |
| `statusPages.list` | `cronitor.api.statusPages.list` | `read` | List status pages. |
| `statusPages.remove` | `cronitor.api.statusPages.remove` | `destructive` | Remove a status page by key. |
| `statusPages.replace` | `cronitor.api.statusPages.replace` | `destructive` | Replace a status page. |

## Auth

Store a Cronitor API key for each tenant or account before its first call.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cronitor

## License

Apache-2.0
