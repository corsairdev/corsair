# @corsair-dev/instatus

Track status pages, uptime and maintenance, publish incident updates and verify page notifications.

## Install

```bash
pnpm add @corsair-dev/instatus
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `components.delete` | `instatus.api.components.delete` | `destructive` | Delete a record from components |
| `components.get` | `instatus.api.components.get` | `read` | Get a component |
| `components.list` | `instatus.api.components.list` | `read` | List page components |
| `incidents.create` | `instatus.api.incidents.create` | `destructive` | Create an incident with explicit publishing and notification choices |
| `incidents.delete` | `instatus.api.incidents.delete` | `destructive` | Delete a record from incidents |
| `incidents.get` | `instatus.api.incidents.get` | `read` | Get an incident |
| `incidents.list` | `instatus.api.incidents.list` | `read` | List page incidents |
| `maintenances.delete` | `instatus.api.maintenances.delete` | `destructive` | Delete a record from maintenances |
| `maintenances.get` | `instatus.api.maintenances.get` | `read` | Get a maintenance |
| `maintenances.list` | `instatus.api.maintenances.list` | `read` | List page maintenances |
| `pages.list` | `instatus.api.pages.list` | `read` | List status pages |
| `pages.uptime` | `instatus.api.pages.uptime` | `read` | Read uptime by component |
| `updates.create` | `instatus.api.updates.create` | `destructive` | Post an incident update or resolution |
| `updates.delete` | `instatus.api.updates.delete` | `destructive` | Delete a record from updates |
| `updates.get` | `instatus.api.updates.get` | `read` | Get one incident update |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/instatus

## License

Apache-2.0
