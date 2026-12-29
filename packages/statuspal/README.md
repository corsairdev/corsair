# @corsair-dev/statuspal

Check StatusPal Next service health, investigate incident timelines and track recurring maintenance.

## Install

```bash
pnpm add @corsair-dev/statuspal
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `containers.get` | `statuspal.api.containers.get` | `read` | Read a container. |
| `containers.list` | `statuspal.api.containers.list` | `read` | List containers for a status page. |
| `groups.get` | `statuspal.api.groups.get` | `read` | Read a service group. |
| `groups.list` | `statuspal.api.groups.list` | `read` | List service groups for a status page. |
| `maintenance.get` | `statuspal.api.maintenance.get` | `read` | Read a recurring maintenance schedule. |
| `maintenance.list` | `statuspal.api.maintenance.list` | `read` | List recurring maintenance schedules for a status page. |
| `notices.get` | `statuspal.api.notices.get` | `read` | Read a notice and its update history. |
| `notices.list` | `statuspal.api.notices.list` | `read` | List notices by page. |
| `pages.get` | `statuspal.api.pages.get` | `read` | Read a status page. |
| `pages.list` | `statuspal.api.pages.list` | `read` | List status pages by page. |
| `services.get` | `statuspal.api.services.get` | `read` | Read a service. |
| `services.list` | `statuspal.api.services.list` | `read` | List services for a status page. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/statuspal

## License

Apache-2.0
