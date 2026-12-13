# @corsair-dev/seatable

Inspect SeaTable Cloud tables and views, read paginated rows and receive signed base updates.

## Install

```bash
pnpm add @corsair-dev/seatable
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `base.get` | `seatable.api.base.get` | `read` | Identify the connected base without returning the temporary token. |
| `base.getMetadata` | `seatable.api.base.getMetadata` | `read` | Discover tables, columns and views in the connected base. |
| `columns.list` | `seatable.api.columns.list` | `read` | List columns with an optional view filter. |
| `rows.get` | `seatable.api.rows.get` | `read` | Read a row by its ID. |
| `rows.list` | `seatable.api.rows.list` | `read` | Read rows by offset, optionally using column names as keys. |
| `views.list` | `seatable.api.views.list` | `read` | List views in a table. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/seatable

## License

Apache-2.0
