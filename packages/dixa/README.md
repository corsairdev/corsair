# @corsair-dev/dixa

Manage Dixa teams and agents and check queue coverage.

## Install

```bash
pnpm add @corsair-dev/dixa
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.create` | `dixa.api.agents.create` | `destructive` | Create an agent with access to the organization. |
| `agents.downgrade` | `dixa.api.agents.downgrade` | `destructive` | Downgrade an agent or admin to an end user. |
| `agents.get` | `dixa.api.agents.get` | `read` | Read an agent profile without contact details. |
| `agents.list` | `dixa.api.agents.list` | `read` | List agents and their roles by page. |
| `agents.presence` | `dixa.api.agents.presence` | `read` | Check one agent’s current connection and active channels. |
| `agents.teams` | `dixa.api.agents.teams` | `read` | Find the teams an agent belongs to. |
| `agents.update` | `dixa.api.agents.update` | `write` | Change the name of an agent or admin. |
| `hours.list` | `dixa.api.hours.list` | `read` | List the organization’s business hours schedules. |
| `hours.status` | `dixa.api.hours.status` | `read` | Check whether support is open now or at a specified timestamp. |
| `queues.addMembers` | `dixa.api.queues.addMembers` | `write` | Add agents to a queue and inspect individual outcomes. |
| `queues.create` | `dixa.api.queues.create` | `write` | Create a non-default queue. |
| `queues.get` | `dixa.api.queues.get` | `read` | Read a queue’s routing settings. |
| `queues.list` | `dixa.api.queues.list` | `read` | List support queues and routing priorities. |
| `queues.members` | `dixa.api.queues.members` | `read` | List agents assigned to a queue with their priorities. |
| `queues.removeMembers` | `dixa.api.queues.removeMembers` | `destructive` | Remove agents from a queue. |
| `teams.addAgents` | `dixa.api.teams.addAgents` | `write` | Add agents to a team. |
| `teams.create` | `dixa.api.teams.create` | `write` | Create a team. |
| `teams.delete` | `dixa.api.teams.delete` | `destructive` | Delete a team. |
| `teams.get` | `dixa.api.teams.get` | `read` | Look up a team by ID. |
| `teams.list` | `dixa.api.teams.list` | `read` | List all support teams. |
| `teams.members` | `dixa.api.teams.members` | `read` | List agents and administrators on the team. |
| `teams.presence` | `dixa.api.teams.presence` | `read` | Check team availability and active channels by page. |
| `teams.removeAgents` | `dixa.api.teams.removeAgents` | `destructive` | Remove agents from a team. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dixa

## License

Apache-2.0
