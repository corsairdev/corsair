# @corsair-dev/quickbase

Explore Quickbase apps, tables, fields and reports, then query records by field ID.

## Install

```bash
pnpm add @corsair-dev/quickbase
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apps.get` | `quickbase.api.apps.get` | `read` | Read an application by its database ID. |
| `fields.get` | `quickbase.api.fields.get` | `read` | Read one field definition. |
| `fields.list` | `quickbase.api.fields.list` | `read` | List field IDs, labels and types for a table. |
| `records.query` | `quickbase.api.records.query` | `read` | Select and filter records using Quickbase field IDs. Page with options.skip and options.top. |
| `reports.get` | `quickbase.api.reports.get` | `read` | Read one saved report definition. |
| `reports.list` | `quickbase.api.reports.list` | `read` | List saved reports in a table. |
| `tables.get` | `quickbase.api.tables.get` | `read` | Read one table and identify its key field. |
| `tables.list` | `quickbase.api.tables.list` | `read` | List all tables in an application. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/quickbase

## License

Apache-2.0
