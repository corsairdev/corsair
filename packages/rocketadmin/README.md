# @corsair-dev/rocketadmin

Manage Rocketadmin database connections, tables, and rows from Corsair.

## Install

```bash
pnpm add @corsair-dev/rocketadmin
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `connections.list` | `rocketadmin.api.connections.list` | `read` | List database connections visible to the API key holder. Returns connection metadata and access levels. |
| `rows.create` | `rocketadmin.api.rows.create` | `destructive` | Insert a row from a map of column values. Inserts can fire table actions configured by the connection owner. |
| `rows.delete` | `rocketadmin.api.rows.delete` | `destructive` | Delete a row identified by its full primary key. Deletion can fire table actions and cannot be undone in Rocketadmin. |
| `rows.deleteMany` | `rocketadmin.api.rows.deleteMany` | `destructive` | Permanently delete rows by explicit primary keys. Each composite key must include every primary-key column. |
| `rows.get` | `rocketadmin.api.rows.get` | `read` | Fetch a row by its primary key. Supply all primary-key columns for a composite key. |
| `rows.importCsv` | `rocketadmin.api.rows.importCsv` | `destructive` | Import CSV records into a table. Imported records can trigger table actions and may contain customer data. |
| `rows.list` | `rocketadmin.api.rows.list` | `read` | Read table rows with pagination, search, sorting, and optional column filters. Send page and perPage together. Look at pagination.lastPage to check for another page. |
| `rows.update` | `rocketadmin.api.rows.update` | `destructive` | Set column values on one row identified by its full primary key. An update can trigger configured table actions. |
| `rows.updateMany` | `rocketadmin.api.rows.updateMany` | `destructive` | Set the same column values on rows selected by explicit primary keys. Updates can fire configured table actions. |
| `tables.getStructure` | `rocketadmin.api.tables.getStructure` | `read` | Read column definitions and primary columns for a table. Set fresh to true to fetch directly from the database. |
| `tables.list` | `rocketadmin.api.tables.list` | `read` | List tables and their categories for a Rocketadmin connection. Set hidden to true to include hidden tables when permissions allow it. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rocketadmin

## License

Apache-2.0
