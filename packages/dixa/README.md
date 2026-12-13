# @corsair-dev/dixa

Check support coverage in Dixa by matching queue assignments to teams, agent presence and business hours.

## Install

```bash
pnpm add @corsair-dev/dixa
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.get` | `dixa.api.agents.get` | `read` | Read an agent profile without contact details. |
| `agents.list` | `dixa.api.agents.list` | `read` | List agents and their roles by page. |
| `agents.presence` | `dixa.api.agents.presence` | `read` | Check one agent’s current connection and active channels. |
| `agents.teams` | `dixa.api.agents.teams` | `read` | Find the teams an agent belongs to. |
| `hours.list` | `dixa.api.hours.list` | `read` | List the organization’s business hours schedules. |
| `hours.status` | `dixa.api.hours.status` | `read` | Check whether support is open now or at a specified timestamp. |
| `queues.get` | `dixa.api.queues.get` | `read` | Read a queue’s routing settings. |
| `queues.list` | `dixa.api.queues.list` | `read` | List support queues and routing priorities. |
| `queues.members` | `dixa.api.queues.members` | `read` | List agents assigned to a queue with their priorities. |
| `teams.get` | `dixa.api.teams.get` | `read` | Look up a team by ID. |
| `teams.list` | `dixa.api.teams.list` | `read` | List all support teams. |
| `teams.members` | `dixa.api.teams.members` | `read` | List agents and administrators on the team. |
| `teams.presence` | `dixa.api.teams.presence` | `read` | Check team availability and active channels by page. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dixa

## License

Apache-2.0
