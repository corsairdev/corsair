# @corsair-dev/helixdb

HelixDB plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/helixdb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `cypher.explain` | `helixdb.api.cypher.explain` | `read` | Plan a Cypher statement without running it |
| `cypher.run` | `helixdb.api.cypher.run` | `destructive` | Run one Cypher statement |
| `diagnostics.get` | `helixdb.api.diagnostics.get` | `read` | Read server setup checks |
| `health.gateway` | `helixdb.api.health.gateway` | `read` | Helix Cloud gateway liveness |
| `health.live` | `helixdb.api.health.live` | `read` | Local server liveness |
| `health.ready` | `helixdb.api.health.ready` | `read` | Server readiness |
| `query.run` | `helixdb.api.query.run` | `destructive` | Run a native HelixDB query |
| `sql.explain` | `helixdb.api.sql.explain` | `read` | Plan a SQL statement without running it |
| `sql.run` | `helixdb.api.sql.run` | `destructive` | Run one SQL statement |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/helixdb

## License

Apache-2.0
