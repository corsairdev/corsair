# @corsair-dev/databuddy

Databuddy plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/databuddy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.listQueryTypes` | `databuddy.api.analytics.listQueryTypes` | `read` | List available analytics query types and date presets. |
| `analytics.query` | `databuddy.api.analytics.query` | `read` | Run Databuddy analytics queries with date ranges, filters, and pagination. |
| `websites.list` | `databuddy.api.websites.list` | `read` | List websites the Databuddy API key can access. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/databuddy

## License

Apache-2.0
