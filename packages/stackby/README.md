# @corsair-dev/stackby

Manage Stackby workspaces, stacks, tables, fields, rows, views, and attachments.

## Install

```bash
pnpm add @corsair-dev/stackby
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `fields.create` | `stackby.api.fields.create` | `write` | Add a column to a table. The field type determines which time, option or linked-table settings are required. |
| `fields.delete` | `stackby.api.fields.delete` | `destructive` | Delete the specified field and its cell data from a table view. |
| `fields.list` | `stackby.api.fields.list` | `read` | List field IDs, names, types, and configured type options for one table. |
| `files.upload` | `stackby.api.files.upload` | `destructive` | Upload an attachment to a table. Use the returned URL and filename when setting an attachment cell. |
| `rows.createMany` | `stackby.api.rows.createMany` | `write` | Append up to ten rows to a table. Each row specifies cell values by the exact column name. |
| `rows.delete` | `stackby.api.rows.delete` | `destructive` | Permanently delete the specified row from its table. |
| `rows.deleteMany` | `stackby.api.rows.deleteMany` | `destructive` | Delete up to ten rows identified by explicit row IDs from one table. |
| `rows.get` | `stackby.api.rows.get` | `read` | Retrieve one row and its cell values by stack, table and row ID. |
| `rows.list` | `stackby.api.rows.list` | `read` | List up to 100 rows from a table and optionally filter by view. Use the returned offset to get the next page. |
| `rows.listRecent` | `stackby.api.rows.listRecent` | `read` | Retrieve the newest rows in a saved view. Use maxRecord to limit the number returned. |
| `rows.update` | `stackby.api.rows.update` | `write` | Update only the supplied cells in a row. Send null for a column to clear it. |
| `rows.updateMany` | `stackby.api.rows.updateMany` | `write` | Patch up to ten rows in one call. Each record uses its row ID and the cells to change. |
| `stacks.create` | `stackby.api.stacks.create` | `write` | Create a stack in a workspace. Set skipDefaultColumns to True to omit the usual starter columns. |
| `stacks.delete` | `stackby.api.stacks.delete` | `destructive` | Delete a stack and its tables. Use the stack ID returned by stacks.list. |
| `stacks.list` | `stackby.api.stacks.list` | `write` | Retrieve the stacks in the specified workspace, including each stack’s initial table and view IDs. |
| `tables.create` | `stackby.api.tables.create` | `destructive` | Create a named table in a stack, with options for initial data and copying table structure or cells. |
| `tables.delete` | `stackby.api.tables.delete` | `destructive` | Delete a table from its stack, including the table’s rows. |
| `tables.list` | `stackby.api.tables.list` | `read` | Return the table IDs and names in the specified stack. |
| `views.list` | `stackby.api.views.list` | `read` | Return the saved grid, kanban, timeline and other views configured for a table. |
| `workspaces.create` | `stackby.api.workspaces.create` | `write` | Create a named workspace for the account that owns the credential. |
| `workspaces.get` | `stackby.api.workspaces.get` | `read` | Read details about a workspace owned by the current user, including its plan and user allowance. |
| `workspaces.list` | `stackby.api.workspaces.list` | `read` | List workspaces owned by the current user, with an optional case-insensitive name filter. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/stackby

## License

Apache-2.0
