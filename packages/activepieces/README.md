# @corsair-dev/activepieces

Inspect Activepieces Cloud flows, diagnose failed runs and check connection health.

## Install

```bash
pnpm add @corsair-dev/activepieces
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `connections.get` | `activepieces.api.connections.get` | `read` | Inspect one connection by ID. |
| `connections.list` | `activepieces.api.connections.list` | `read` | Page through connections using the next cursor. |
| `flows.get` | `activepieces.api.flows.get` | `read` | Inspect one flow by ID. |
| `flows.list` | `activepieces.api.flows.list` | `read` | Page through flows using the next cursor. |
| `projects.list` | `activepieces.api.projects.list` | `read` | Page through projects using the next cursor. |
| `runs.countByStatus` | `activepieces.api.runs.countByStatus` | `read` | Count project runs by status in a time window. |
| `runs.get` | `activepieces.api.runs.get` | `read` | Inspect one run by ID. |
| `runs.list` | `activepieces.api.runs.list` | `read` | Page through runs using the next cursor. |
| `tables.get` | `activepieces.api.tables.get` | `read` | Inspect one table by ID. |
| `tables.list` | `activepieces.api.tables.list` | `read` | Page through tables using the next cursor. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/activepieces

## License

Apache-2.0
