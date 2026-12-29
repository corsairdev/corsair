# @corsair-dev/frigade

Manage Frigade Engage flows, progress, users, groups and tracking events.

## Install

```bash
pnpm add @corsair-dev/frigade
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `flows.delete` | `frigade.api.flows.delete` | `destructive` | Delete a flow by numeric ID. |
| `flows.get` | `frigade.api.flows.get` | `read` | Read one flow by slug. |
| `flows.list` | `frigade.api.flows.list` | `read` | List flows with their slugs and numeric IDs. |
| `flows.update` | `frigade.api.flows.update` | `destructive` | Change flow content, targeting or availability. |
| `flowStates.get` | `frigade.api.flowStates.get` | `read` | Read flow eligibility and progress for a user. |
| `flowStates.update` | `frigade.api.flowStates.update` | `write` | Record a user action on a flow or step. |
| `groups.delete` | `frigade.api.groups.delete` | `destructive` | Delete a group by external ID. |
| `groups.get` | `frigade.api.groups.get` | `read` | Read a group and its membership count. |
| `groups.upsert` | `frigade.api.groups.upsert` | `destructive` | Create or update a group and optionally append tracking events. |
| `users.delete` | `frigade.api.users.delete` | `destructive` | Delete a user by external ID. |
| `users.get` | `frigade.api.users.get` | `read` | Look up a user and their flow history. |
| `users.upsert` | `frigade.api.users.upsert` | `destructive` | Create or update a user and optionally append tracking events. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/frigade

## License

Apache-2.0
