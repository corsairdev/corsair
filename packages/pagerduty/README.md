# @corsair-dev/pagerduty

Pagerduty plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/pagerduty
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `escalationPolicies.get` | `pagerduty.api.escalationPolicies.get` | `read` | Get an escalation policy and who it notifies by ID |
| `escalationPolicies.list` | `pagerduty.api.escalationPolicies.list` | `read` | List escalation policies, or find one by name |
| `incidentNotes.create` | `pagerduty.api.incidentNotes.create` | `write` | Add a note to an incident |
| `incidentNotes.list` | `pagerduty.api.incidentNotes.list` | `read` | List notes for an incident |
| `incidents.create` | `pagerduty.api.incidents.create` | `write` | Create a new incident |
| `incidents.get` | `pagerduty.api.incidents.get` | `read` | Get a single incident by ID |
| `incidents.list` | `pagerduty.api.incidents.list` | `read` | List incidents with optional filters |
| `incidents.update` | `pagerduty.api.incidents.update` | `write` | Update an incident (acknowledge, resolve, reassign) |
| `logEntries.get` | `pagerduty.api.logEntries.get` | `read` | Get a single log entry by ID |
| `logEntries.list` | `pagerduty.api.logEntries.list` | `read` | List log entries |
| `onCalls.list` | `pagerduty.api.onCalls.list` | `read` | List who is on call now, or in a time range |
| `schedules.get` | `pagerduty.api.schedules.get` | `read` | Get an on-call schedule and its shifts by ID |
| `schedules.list` | `pagerduty.api.schedules.list` | `read` | List on-call schedules, or find one by name |
| `schedules.listUsers` | `pagerduty.api.schedules.listUsers` | `read` | List the users on call on a schedule in a time range |
| `services.get` | `pagerduty.api.services.get` | `read` | Get a service by ID |
| `services.list` | `pagerduty.api.services.list` | `read` | List services, or find one by name. An incident is created on a service |
| `users.get` | `pagerduty.api.users.get` | `read` | Get a user by ID |
| `users.getCurrent` | `pagerduty.api.users.getCurrent` | `read` | Get the user who connected PagerDuty. Fails with an account API key |
| `users.list` | `pagerduty.api.users.list` | `read` | List users, or find one by name |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pagerduty

## License

Apache-2.0
