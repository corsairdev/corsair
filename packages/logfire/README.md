# @corsair-dev/logfire

Query traces, logs and metrics, and manage alerts, dashboards and projects in Pydantic Logfire.

## Install

```bash
pnpm add @corsair-dev/logfire
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.create` | `logfire.api.alerts.create` | `destructive` | Create an alert that runs an SQL query again and again. It runs by itself and notifies the people behind its channels. With active false it waits until you turn it on. |
| `alerts.delete` | `logfire.api.alerts.delete` | `destructive` | Delete an alert. Nobody is told about the problem any more. |
| `alerts.get` | `logfire.api.alerts.get` | `read` | Read one alert with its query and channels, without the keys of the channels. |
| `alerts.list` | `logfire.api.alerts.list` | `read` | List the alerts of a project. Of their channels, keys are left out and only the host of each address shows. |
| `alerts.update` | `logfire.api.alerts.update` | `destructive` | Change an alert, or turn it on or off. Fields you leave out stay. To silence an alert, set active to false: an alert with routes still notifies the channels of its routes when channel_assignments is empty. It runs by itself and notifies the people behind its channels. |
| `channels.create` | `logfire.api.channels.create` | `destructive` | Create a channel. Alerts that use it send what they find to it, and that can be data of the app. |
| `channels.delete` | `logfire.api.channels.delete` | `destructive` | Delete a channel. Alerts that use it no longer reach anyone through it. |
| `channels.get` | `logfire.api.channels.get` | `read` | Read one notification channel, without its keys. |
| `channels.list` | `logfire.api.channels.list` | `read` | List the notification channels, such as Slack, email and webhooks. Keys are left out, and only the host of each address shows. |
| `channels.update` | `logfire.api.channels.update` | `destructive` | Change a channel, or turn it on or off. A config replaces the old one. While it is off, its alerts tell nobody. |
| `dashboards.create` | `logfire.api.dashboards.create` | `write` | Create a dashboard from a definition. |
| `dashboards.delete` | `logfire.api.dashboards.delete` | `destructive` | Delete a dashboard. |
| `dashboards.get` | `logfire.api.dashboards.get` | `read` | Read one dashboard with its panels and queries. |
| `dashboards.getVersion` | `logfire.api.dashboards.getVersion` | `read` | Read an earlier version of a dashboard. |
| `dashboards.list` | `logfire.api.dashboards.list` | `read` | List the dashboards of a project. |
| `dashboards.listVersions` | `logfire.api.dashboards.listVersions` | `read` | List the earlier versions of a dashboard. Logfire keeps at most 50. When one person saves several times within 5 minutes, only the version from before the first save stays. |
| `dashboards.restoreVersion` | `logfire.api.dashboards.restoreVersion` | `destructive` | Make an earlier version of a dashboard the current one. The present one stays in the versions. Saved panel positions are lost. |
| `dashboards.update` | `logfire.api.dashboards.update` | `destructive` | Change the name or the whole definition of a dashboard. A definition replaces the old one, also on a dashboard that Terraform or another tool manages. Send the version you read, so that you do not overwrite a newer one. dashboards.restoreVersion takes it back. |
| `invitations.create` | `logfire.api.invitations.create` | `destructive` | Make a link with which people can join the organization. Anyone who has it can use it, up to max_usage_count people. |
| `invitations.list` | `logfire.api.invitations.list` | `read` | List the open invitations. Their links are left out, because anyone who has one can join. |
| `members.list` | `logfire.api.members.list` | `read` | List the members of the organization with their role. |
| `members.remove` | `logfire.api.members.remove` | `destructive` | Remove a member from the organization. |
| `members.setRole` | `logfire.api.members.setRole` | `destructive` | Change the role of a member. An admin can do everything. |
| `notificationWindows.create` | `logfire.api.notificationWindows.create` | `write` | Create a notification window. It counts once an alert uses it. |
| `notificationWindows.delete` | `logfire.api.notificationWindows.delete` | `destructive` | Delete a notification window. Alerts that used it then notify at all times. |
| `notificationWindows.get` | `logfire.api.notificationWindows.get` | `read` | Read a notification window, the hours in which a channel may be used. Alerts show the IDs as schedule_id. |
| `notificationWindows.update` | `logfire.api.notificationWindows.update` | `destructive` | Change a notification window. Alerts outside the new hours do not notify through it. |
| `organization.get` | `logfire.api.organization.get` | `read` | Read the organization this connection belongs to. |
| `projects.create` | `logfire.api.projects.create` | `write` | Create a project. A public project can be seen by everyone in the organization, so say which one it is. |
| `projects.delete` | `logfire.api.projects.delete` | `destructive` | Delete a project with its data, alerts, dashboards and tokens. Apps that send data to it lose their target. |
| `projects.get` | `logfire.api.projects.get` | `read` | Read one project. |
| `projects.list` | `logfire.api.projects.list` | `read` | List the projects. |
| `projects.update` | `logfire.api.projects.update` | `destructive` | Rename a project, or change its description or who can see it. A new name changes its address. |
| `query.run` | `logfire.api.query.run` | `read` | Read traces, logs and metrics with SQL. The tables are records for spans and logs, and metrics. Write a query that reads, in the PostgreSQL style: anything that changes data is refused. It needs the read token of a project, or a key or sign-in for one project that may query telemetry. An organization-wide one cannot query. Each plan has a daily budget for queries, so keep the period short. Rows can hold what users of the app typed. |
| `readTokens.create` | `logfire.api.readTokens.create` | `destructive` | Make a token that can read all data of a project. The reply shows it once, and whoever has it can use it. |
| `readTokens.list` | `logfire.api.readTokens.list` | `read` | List the tokens that read all data of a project. The tokens themselves are not shown. |
| `readTokens.revoke` | `logfire.api.readTokens.revoke` | `destructive` | End a token at once. Everything that uses it stops working. |
| `slos.create` | `logfire.api.slos.create` | `destructive` | Create an SLO, a target such as 99.9 percent of requests without an error. It counts spans: one on metrics has to be made in Logfire. Logfire makes three alerts for it. It runs by itself and notifies the people behind its channels. |
| `slos.delete` | `logfire.api.slos.delete` | `destructive` | Delete an SLO with its alerts. |
| `slos.get` | `logfire.api.slos.get` | `read` | Read one SLO. |
| `slos.list` | `logfire.api.slos.list` | `read` | List the service level objectives (SLOs) of a project. |
| `slos.update` | `logfire.api.slos.update` | `destructive` | Change an SLO. Logfire makes its three alerts again. It runs by itself and notifies the people behind its channels. Fields you leave out stay. |
| `variables.create` | `logfire.api.variables.create` | `destructive` | Create a managed variable. An app whose code already asks for this name takes the value over the default in its code, at once when it is connected or at its next check. |
| `variables.delete` | `logfire.api.variables.delete` | `destructive` | Delete a managed variable. Apps that read it fall back to the value in their code. |
| `variables.get` | `logfire.api.variables.get` | `read` | Read one managed variable with its versions and rollout. |
| `variables.list` | `logfire.api.variables.list` | `read` | List the managed variables of a project, such as prompts and settings that running apps read. |
| `variables.setRollout` | `logfire.api.variables.setRollout` | `destructive` | Replace which versions of a variable apps get, and how often. Labels and a latest_weight that you leave out are gone. Without any share, every app falls back to the default in its code: that needs confirmReset. Running apps take it over at once when they are connected, otherwise at their next check, by default within a minute. |
| `writeTokens.create` | `logfire.api.writeTokens.create` | `destructive` | Make a token that can send data to a project. The reply shows it once, and whoever has it can use it. |
| `writeTokens.list` | `logfire.api.writeTokens.list` | `read` | List the tokens that send data to a project. The tokens themselves are not shown. |
| `writeTokens.revoke` | `logfire.api.writeTokens.revoke` | `destructive` | End a token at once. Everything that uses it stops working. Logfire refuses for the token of a frontend application. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/logfire

## License

Apache-2.0
