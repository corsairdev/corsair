# @corsair-dev/checkly

Inspect check health, analyse response times and manage incidents, maintenance and alert groups.

## Install

```bash
pnpm add @corsair-dev/checkly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.current` | `checkly.api.accounts.current` | `read` | Fetch current account details. |
| `accounts.entitlements` | `checkly.api.accounts.entitlements` | `read` | Fetch current account entitlements. |
| `accounts.list` | `checkly.api.accounts.list` | `read` | Fetch user accounts. |
| `accounts.members` | `checkly.api.accounts.members` | `read` | List current account members and pending invites. |
| `alertChannels.get` | `checkly.api.alertChannels.get` | `read` | Retrieve an alert channel. |
| `alertChannels.list` | `checkly.api.alertChannels.list` | `read` | List all alert channels. |
| `alertGroups.acknowledge` | `checkly.api.alertGroups.acknowledge` | `destructive` | Acknowledge an alert group. |
| `alertGroups.alert` | `checkly.api.alertGroups.alert` | `read` | Retrieve an alert. |
| `alertGroups.alerts` | `checkly.api.alertGroups.alerts` | `read` | List an alert group's alerts. |
| `alertGroups.endSnooze` | `checkly.api.alertGroups.endSnooze` | `destructive` | End the snooze of an alert group. |
| `alertGroups.get` | `checkly.api.alertGroups.get` | `read` | Retrieve an alert group. |
| `alertGroups.list` | `checkly.api.alertGroups.list` | `read` | List alert groups. |
| `alertGroups.resolve` | `checkly.api.alertGroups.resolve` | `destructive` | Resolve an alert group. |
| `alertGroups.snooze` | `checkly.api.alertGroups.snooze` | `destructive` | Snooze an alert group. |
| `alertGroups.timeline` | `checkly.api.alertGroups.timeline` | `read` | List an alert group's timeline. |
| `alertSources.get` | `checkly.api.alertSources.get` | `read` | Retrieve an alert source. |
| `alertSources.list` | `checkly.api.alertSources.list` | `read` | List alert sources. |
| `analyses.get` | `checkly.api.analyses.get` | `read` | Retrieve a Root Cause Analysis. |
| `analytics.apiChecks` | `checkly.api.analytics.apiChecks` | `read` | API checks. |
| `analytics.batch` | `checkly.api.analytics.batch` | `read` | Get analytics summary for multiple checks. |
| `analytics.browserChecks` | `checkly.api.analytics.browserChecks` | `read` | Browser checks. |
| `analytics.dns` | `checkly.api.analytics.dns` | `read` | DNS monitors. |
| `analytics.heartbeatChecks` | `checkly.api.analytics.heartbeatChecks` | `read` | Heartbeat checks. |
| `analytics.icmp` | `checkly.api.analytics.icmp` | `read` | ICMP monitors. |
| `analytics.metrics` | `checkly.api.analytics.metrics` | `read` | List all available reporting metrics. |
| `analytics.multistepChecks` | `checkly.api.analytics.multistepChecks` | `read` | Multistep checks. |
| `analytics.playwrightChecks` | `checkly.api.analytics.playwrightChecks` | `read` | Playwright checks. |
| `analytics.ssl` | `checkly.api.analytics.ssl` | `read` | SSL monitors. |
| `analytics.tcpChecks` | `checkly.api.analytics.tcpChecks` | `read` | TCP checks. |
| `analytics.urlMonitors` | `checkly.api.analytics.urlMonitors` | `read` | URL Monitors. |
| `automationRules.get` | `checkly.api.automationRules.get` | `read` | Retrieve a single automation rule of a v3 status page. |
| `automationRules.list` | `checkly.api.automationRules.list` | `read` | List the automation rules of a v3 status page. |
| `billing.spendingCap` | `checkly.api.billing.spendingCap` | `read` | Get the spending cap. |
| `checkAlerts.get` | `checkly.api.checkAlerts.get` | `read` | List alerts for a specific check. |
| `checkAlerts.list` | `checkly.api.checkAlerts.list` | `read` | List all alerts for your account. |
| `checkGroups.check` | `checkly.api.checkGroups.check` | `read` | Retrieve one check in a specific group with group settings applied (V2). |
| `checkGroups.checks` | `checkly.api.checkGroups.checks` | `read` | Retrieve all checks in a specific group with group settings applied (V2). |
| `checkGroups.get` | `checkly.api.checkGroups.get` | `read` | Retrieve a check group. |
| `checkGroups.list` | `checkly.api.checkGroups.list` | `read` | List all check groups. |
| `checkResults.get` | `checkly.api.checkResults.get` | `read` | Retrieve a check result. |
| `checkResults.list` | `checkly.api.checkResults.list` | `read` | Lists all check results. |
| `checks.get` | `checkly.api.checks.get` | `read` | Retrieve a check. |
| `checks.list` | `checkly.api.checks.list` | `read` | List all checks. |
| `checks.remove` | `checkly.api.checks.remove` | `destructive` | Delete a check. |
| `checkSessions.completion` | `checkly.api.checkSessions.completion` | `read` | Await the completion of a check session. |
| `checkSessions.get` | `checkly.api.checkSessions.get` | `read` | Retrieve a check session. |
| `checkStatuses.get` | `checkly.api.checkStatuses.get` | `read` | Retrieve check status details. |
| `checkStatuses.list` | `checkly.api.checkStatuses.list` | `read` | List all check statuses. |
| `components.create` | `checkly.api.components.create` | `destructive` | Create a component on a v3 status page. |
| `components.get` | `checkly.api.components.get` | `read` | Retrieve a single component of a v3 status page. |
| `components.list` | `checkly.api.components.list` | `read` | List the components of a v3 status page. |
| `components.remove` | `checkly.api.components.remove` | `destructive` | Delete a component of a v3 status page. |
| `components.replace` | `checkly.api.components.replace` | `destructive` | Update a component of a v3 status page. |
| `dashboards.create` | `checkly.api.dashboards.create` | `write` | Create a dashboard. |
| `dashboards.get` | `checkly.api.dashboards.get` | `read` | Retrieve a dashboard. |
| `dashboards.list` | `checkly.api.dashboards.list` | `read` | List all dashboards. |
| `dashboards.remove` | `checkly.api.dashboards.remove` | `destructive` | Delete a dashboard. |
| `dashboards.replace` | `checkly.api.dashboards.replace` | `write` | Update a dashboard. |
| `errorGroups.byCheck` | `checkly.api.errorGroups.byCheck` | `read` | List all error groups for a specific check. |
| `errorGroups.get` | `checkly.api.errorGroups.get` | `read` | Retrieve one error group. |
| `errorGroups.list` | `checkly.api.errorGroups.list` | `read` | List all error groups in your account. |
| `errorGroups.update` | `checkly.api.errorGroups.update` | `write` | Update an error group. Mainly used for archiving error groups. |
| `escalationPolicies.get` | `checkly.api.escalationPolicies.get` | `read` | Retrieve an escalation policy. |
| `escalationPolicies.list` | `checkly.api.escalationPolicies.list` | `read` | List escalation policies. |
| `heartbeats.availability` | `checkly.api.heartbeats.availability` | `read` | Get heartbeat availability. |
| `heartbeats.event` | `checkly.api.heartbeats.event` | `read` | Get a specific Heartbeat event. |
| `heartbeats.events` | `checkly.api.heartbeats.events` | `read` | Get a list of events for a heartbeat. |
| `incidents.alertGroups` | `checkly.api.incidents.alertGroups` | `read` | List the alert groups of an incident. |
| `incidents.create` | `checkly.api.incidents.create` | `destructive` | Declare an incident. |
| `incidents.get` | `checkly.api.incidents.get` | `read` | Retrieve an incident. |
| `incidents.list` | `checkly.api.incidents.list` | `read` | List incidents. |
| `incidents.remove` | `checkly.api.incidents.remove` | `destructive` | Delete an incident. |
| `incidents.responders` | `checkly.api.incidents.responders` | `read` | List the responders of an incident. |
| `incidents.statusPage` | `checkly.api.incidents.statusPage` | `read` | Get the status page incident of an incident. |
| `incidents.timeline` | `checkly.api.incidents.timeline` | `read` | List the timeline of an incident. |
| `incidents.update` | `checkly.api.incidents.update` | `destructive` | Edit an incident. |
| `incidentUpdates.create` | `checkly.api.incidentUpdates.create` | `destructive` | Post an incident update. |
| `incidentUpdates.list` | `checkly.api.incidentUpdates.list` | `read` | List the updates of an incident. |
| `incidentUpdates.remove` | `checkly.api.incidentUpdates.remove` | `destructive` | Delete an incident update. |
| `incidentUpdates.update` | `checkly.api.incidentUpdates.update` | `destructive` | Edit an incident update. |
| `locations.list` | `checkly.api.locations.list` | `read` | Lists all supported locations. |
| `maintenances.get` | `checkly.api.maintenances.get` | `read` | Retrieve a maintenance. |
| `maintenances.list` | `checkly.api.maintenances.list` | `read` | List maintenances for a maintenance window. |
| `maintenances.remove` | `checkly.api.maintenances.remove` | `destructive` | Delete a maintenance. |
| `maintenances.update` | `checkly.api.maintenances.update` | `destructive` | Update maintenance dates. |
| `maintenanceUpdates.create` | `checkly.api.maintenanceUpdates.create` | `destructive` | Create a maintenance window status update. |
| `maintenanceUpdates.remove` | `checkly.api.maintenanceUpdates.remove` | `destructive` | Delete a maintenance window status update. |
| `maintenanceUpdates.replace` | `checkly.api.maintenanceUpdates.replace` | `destructive` | Update a maintenance window status update. |
| `maintenanceWindows.create` | `checkly.api.maintenanceWindows.create` | `destructive` | Create a maintenance window. |
| `maintenanceWindows.get` | `checkly.api.maintenanceWindows.get` | `read` | Retrieve a maintenance window. |
| `maintenanceWindows.list` | `checkly.api.maintenanceWindows.list` | `read` | List all maintenance windows. |
| `maintenanceWindows.remove` | `checkly.api.maintenanceWindows.remove` | `destructive` | Delete a maintenance window. |
| `maintenanceWindows.replace` | `checkly.api.maintenanceWindows.replace` | `destructive` | Update a maintenance window. |
| `notifications.list` | `checkly.api.notifications.list` | `read` | Lists all alert notifications. |
| `onCall.active` | `checkly.api.onCall.active` | `read` | List who is on call now on every active schedule. |
| `onCall.bySchedule` | `checkly.api.onCall.bySchedule` | `read` | Retrieve who is on call now on a schedule. |
| `onCall.current` | `checkly.api.onCall.current` | `read` | Retrieve whether the user of the API key is on call now, and on what. |
| `onCall.shifts` | `checkly.api.onCall.shifts` | `read` | List the shifts of an on-call schedule. |
| `overrides.list` | `checkly.api.overrides.list` | `read` | List the overrides of a schedule. |
| `pageIncidents.create` | `checkly.api.pageIncidents.create` | `destructive` | Open an incident on a v3 status page. |
| `pageIncidents.get` | `checkly.api.pageIncidents.get` | `read` | Retrieve an incident of a v3 status page. |
| `pageIncidents.list` | `checkly.api.pageIncidents.list` | `read` | List the incidents of a v3 status page. |
| `pageIncidents.remove` | `checkly.api.pageIncidents.remove` | `destructive` | Delete an incident of a v3 status page. |
| `pageIncidents.replace` | `checkly.api.pageIncidents.replace` | `destructive` | Update an incident of a v3 status page. |
| `pageIncidents.setImpacts` | `checkly.api.pageIncidents.setImpacts` | `destructive` | Replace an incident's component impact timeline. |
| `pageUpdates.create` | `checkly.api.pageUpdates.create` | `destructive` | Post an update to an incident. |
| `pageUpdates.get` | `checkly.api.pageUpdates.get` | `read` | Retrieve an incident update. |
| `pageUpdates.list` | `checkly.api.pageUpdates.list` | `read` | List the updates of an incident. |
| `pageUpdates.remove` | `checkly.api.pageUpdates.remove` | `destructive` | Delete an incident update. |
| `pageUpdates.replace` | `checkly.api.pageUpdates.replace` | `destructive` | Edit an incident update. |
| `privateLocations.get` | `checkly.api.privateLocations.get` | `read` | Retrieve a private location. |
| `privateLocations.list` | `checkly.api.privateLocations.list` | `read` | List all private locations. |
| `privateLocations.metrics` | `checkly.api.privateLocations.metrics` | `read` | Get private location health metrics from a window of time. |
| `reports.summary` | `checkly.api.reports.summary` | `read` | Generates a report with aggregate statistics for checks and check groups. |
| `routingRules.list` | `checkly.api.routingRules.list` | `read` | List routing rules. |
| `runtimes.get` | `checkly.api.runtimes.get` | `read` | Shows details for one specific runtime. |
| `runtimes.list` | `checkly.api.runtimes.list` | `read` | Lists all supported runtimes. |
| `schedules.get` | `checkly.api.schedules.get` | `read` | Retrieve an on-call schedule. |
| `schedules.list` | `checkly.api.schedules.list` | `read` | List on-call schedules. |
| `sessionErrors.byProject` | `checkly.api.sessionErrors.byProject` | `read` | List all test session error groups for a specific project. |
| `sessionErrors.get` | `checkly.api.sessionErrors.get` | `read` | Retrieve one test session error group. |
| `sessionErrors.list` | `checkly.api.sessionErrors.list` | `read` | List all test session error groups in your account. |
| `sessionErrors.update` | `checkly.api.sessionErrors.update` | `write` | Update a test session error group. Mainly used for archiving test session error groups. |
| `statusPages.create` | `checkly.api.statusPages.create` | `destructive` | Create a new v3 status page. |
| `statusPages.domains` | `checkly.api.statusPages.domains` | `read` | Retrieve custom domain verification details for a v3 status page. |
| `statusPages.get` | `checkly.api.statusPages.get` | `read` | Retrieve a single v3 status page by id. |
| `statusPages.list` | `checkly.api.statusPages.list` | `read` | List v3 status pages. |
| `statusPages.remove` | `checkly.api.statusPages.remove` | `destructive` | Delete a v3 status page. |
| `statusPages.replace` | `checkly.api.statusPages.replace` | `destructive` | Update an existing v3 status page. |
| `teams.get` | `checkly.api.teams.get` | `read` | Retrieve a team. |
| `teams.list` | `checkly.api.teams.list` | `read` | List teams. |
| `testSessions.completion` | `checkly.api.testSessions.completion` | `read` | Await the completion of a test session. |
| `testSessions.get` | `checkly.api.testSessions.get` | `read` | Retrieve a test session. |
| `testSessions.list` | `checkly.api.testSessions.list` | `read` | List test sessions. |
| `testSessions.result` | `checkly.api.testSessions.result` | `read` | Retrieve a test session result. |
| `usage.projections` | `checkly.api.usage.projections` | `read` | Get current usage projections. |
| `usage.series` | `checkly.api.usage.series` | `read` | Get usage series. |
| `usage.summary` | `checkly.api.usage.summary` | `read` | Get usage summary. |
| `usage.term` | `checkly.api.usage.term` | `read` | Get usage term. |
| `usage.terms` | `checkly.api.usage.terms` | `read` | Get usage terms. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/checkly

## License

Apache-2.0
