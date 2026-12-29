# @corsair-dev/appwrite

Manage Appwrite Cloud databases, tables, rows, storage, functions, users, teams and webhooks.

## Install

```bash
pnpm add @corsair-dev/appwrite
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `buckets.create` | `appwrite.api.buckets.create` | `destructive` | Create bucket. |
| `buckets.delete` | `appwrite.api.buckets.delete` | `destructive` | Delete bucket. |
| `buckets.get` | `appwrite.api.buckets.get` | `read` | Get bucket. |
| `buckets.list` | `appwrite.api.buckets.list` | `read` | List buckets. |
| `buckets.update` | `appwrite.api.buckets.update` | `destructive` | Update bucket. |
| `columns.createBigInt` | `appwrite.api.columns.createBigInt` | `write` | Create a BigInt column. Pass large signed int64 settings as decimal strings. |
| `columns.createBoolean` | `appwrite.api.columns.createBoolean` | `write` | Create boolean column. |
| `columns.createDatetime` | `appwrite.api.columns.createDatetime` | `write` | Create datetime column. |
| `columns.createEmail` | `appwrite.api.columns.createEmail` | `write` | Create email column. |
| `columns.createEnum` | `appwrite.api.columns.createEnum` | `write` | Create enum column. |
| `columns.createFloat` | `appwrite.api.columns.createFloat` | `write` | Create float column. |
| `columns.createInteger` | `appwrite.api.columns.createInteger` | `write` | Create integer column. |
| `columns.createIp` | `appwrite.api.columns.createIp` | `write` | Create IP address column. |
| `columns.createLine` | `appwrite.api.columns.createLine` | `write` | Create line column. |
| `columns.createLongtext` | `appwrite.api.columns.createLongtext` | `write` | Create longtext column. |
| `columns.createMediumtext` | `appwrite.api.columns.createMediumtext` | `write` | Create mediumtext column. |
| `columns.createPoint` | `appwrite.api.columns.createPoint` | `write` | Create point column. |
| `columns.createPolygon` | `appwrite.api.columns.createPolygon` | `write` | Create polygon column. |
| `columns.createRelationship` | `appwrite.api.columns.createRelationship` | `write` | Create relationship column. |
| `columns.createText` | `appwrite.api.columns.createText` | `write` | Create text column. |
| `columns.createUrl` | `appwrite.api.columns.createUrl` | `write` | Create URL column. |
| `columns.createVarchar` | `appwrite.api.columns.createVarchar` | `write` | Create varchar column. |
| `columns.delete` | `appwrite.api.columns.delete` | `destructive` | Delete column. |
| `columns.get` | `appwrite.api.columns.get` | `read` | Get column. |
| `columns.list` | `appwrite.api.columns.list` | `read` | List columns. |
| `columns.updateBigInt` | `appwrite.api.columns.updateBigInt` | `destructive` | Update a BigInt column. Pass large signed int64 settings as decimal strings. |
| `columns.updateBoolean` | `appwrite.api.columns.updateBoolean` | `destructive` | Update boolean column. |
| `columns.updateDatetime` | `appwrite.api.columns.updateDatetime` | `destructive` | Update datetime column. |
| `columns.updateEmail` | `appwrite.api.columns.updateEmail` | `destructive` | Update email column. |
| `columns.updateEnum` | `appwrite.api.columns.updateEnum` | `destructive` | Update enum column. |
| `columns.updateFloat` | `appwrite.api.columns.updateFloat` | `destructive` | Update float column. |
| `columns.updateInteger` | `appwrite.api.columns.updateInteger` | `destructive` | Update integer column. |
| `columns.updateIp` | `appwrite.api.columns.updateIp` | `destructive` | Update IP address column. |
| `columns.updateLine` | `appwrite.api.columns.updateLine` | `destructive` | Update line column. |
| `columns.updateLongtext` | `appwrite.api.columns.updateLongtext` | `destructive` | Update longtext column. |
| `columns.updateMediumtext` | `appwrite.api.columns.updateMediumtext` | `destructive` | Update mediumtext column. |
| `columns.updatePoint` | `appwrite.api.columns.updatePoint` | `destructive` | Update point column. |
| `columns.updatePolygon` | `appwrite.api.columns.updatePolygon` | `destructive` | Update polygon column. |
| `columns.updateRelationship` | `appwrite.api.columns.updateRelationship` | `destructive` | Update relationship column. |
| `columns.updateText` | `appwrite.api.columns.updateText` | `destructive` | Update text column. |
| `columns.updateUrl` | `appwrite.api.columns.updateUrl` | `destructive` | Update URL column. |
| `columns.updateVarchar` | `appwrite.api.columns.updateVarchar` | `destructive` | Update varchar column. |
| `databases.create` | `appwrite.api.databases.create` | `write` | Create database. |
| `databases.delete` | `appwrite.api.databases.delete` | `destructive` | Delete database. |
| `databases.get` | `appwrite.api.databases.get` | `read` | Get database. |
| `databases.list` | `appwrite.api.databases.list` | `read` | List databases. |
| `databases.update` | `appwrite.api.databases.update` | `write` | Update database. |
| `executions.create` | `appwrite.api.executions.create` | `destructive` | Create execution. |
| `executions.delete` | `appwrite.api.executions.delete` | `destructive` | Delete execution. |
| `executions.get` | `appwrite.api.executions.get` | `read` | Get execution. |
| `executions.list` | `appwrite.api.executions.list` | `read` | List executions. |
| `files.delete` | `appwrite.api.files.delete` | `destructive` | Delete file. |
| `files.get` | `appwrite.api.files.get` | `read` | Get file. |
| `files.list` | `appwrite.api.files.list` | `read` | List files. |
| `files.update` | `appwrite.api.files.update` | `destructive` | Update file. |
| `functions.create` | `appwrite.api.functions.create` | `destructive` | Create function. |
| `functions.delete` | `appwrite.api.functions.delete` | `destructive` | Delete function. |
| `functions.deleteDeployment` | `appwrite.api.functions.deleteDeployment` | `destructive` | Delete deployment. |
| `functions.get` | `appwrite.api.functions.get` | `read` | Get function. |
| `functions.getDeployment` | `appwrite.api.functions.getDeployment` | `read` | Get deployment. |
| `functions.list` | `appwrite.api.functions.list` | `read` | List functions. |
| `functions.listDeployments` | `appwrite.api.functions.listDeployments` | `read` | List deployments. |
| `functions.listRuntimes` | `appwrite.api.functions.listRuntimes` | `read` | List runtimes. |
| `functions.update` | `appwrite.api.functions.update` | `destructive` | Update function. |
| `functions.updateFunctionDeployment` | `appwrite.api.functions.updateFunctionDeployment` | `destructive` | Update function's deployment. |
| `indexes.create` | `appwrite.api.indexes.create` | `write` | Create index. |
| `indexes.delete` | `appwrite.api.indexes.delete` | `destructive` | Delete index. |
| `indexes.get` | `appwrite.api.indexes.get` | `read` | Get index. |
| `indexes.list` | `appwrite.api.indexes.list` | `read` | List indexes. |
| `memberships.create` | `appwrite.api.memberships.create` | `destructive` | Create team membership. |
| `memberships.delete` | `appwrite.api.memberships.delete` | `destructive` | Delete team membership. |
| `memberships.get` | `appwrite.api.memberships.get` | `read` | Get team membership. |
| `memberships.list` | `appwrite.api.memberships.list` | `read` | List team memberships. |
| `memberships.update` | `appwrite.api.memberships.update` | `destructive` | Update team membership. |
| `rows.create` | `appwrite.api.rows.create` | `write` | Create row. |
| `rows.decrement` | `appwrite.api.rows.decrement` | `destructive` | Decrement row column. |
| `rows.delete` | `appwrite.api.rows.delete` | `destructive` | Delete row. |
| `rows.deleteMany` | `appwrite.api.rows.deleteMany` | `destructive` | Apply a bulk deletion to rows matching at least one required row filter. Pagination alone is insufficient. |
| `rows.get` | `appwrite.api.rows.get` | `read` | Get row. |
| `rows.increment` | `appwrite.api.rows.increment` | `destructive` | Increment row column. |
| `rows.list` | `appwrite.api.rows.list` | `read` | List rows. |
| `rows.query` | `appwrite.api.rows.query` | `read` | Query rows with filters in the request body. |
| `rows.update` | `appwrite.api.rows.update` | `write` | Update row. |
| `rows.updateMany` | `appwrite.api.rows.updateMany` | `destructive` | Apply a bulk update to rows matching at least one required row filter. Pagination alone is insufficient. |
| `rows.upsert` | `appwrite.api.rows.upsert` | `write` | Upsert a row. |
| `rows.upsertMany` | `appwrite.api.rows.upsertMany` | `destructive` | Upsert rows. |
| `tables.create` | `appwrite.api.tables.create` | `write` | Create table. |
| `tables.delete` | `appwrite.api.tables.delete` | `destructive` | Delete table. |
| `tables.get` | `appwrite.api.tables.get` | `read` | Get table. |
| `tables.list` | `appwrite.api.tables.list` | `read` | List tables. |
| `tables.update` | `appwrite.api.tables.update` | `destructive` | Update table. |
| `teams.create` | `appwrite.api.teams.create` | `write` | Create team. |
| `teams.delete` | `appwrite.api.teams.delete` | `destructive` | Delete team. |
| `teams.get` | `appwrite.api.teams.get` | `read` | Get team. |
| `teams.list` | `appwrite.api.teams.list` | `read` | List teams. |
| `teams.updateName` | `appwrite.api.teams.updateName` | `write` | Update name. |
| `transactions.create` | `appwrite.api.transactions.create` | `write` | Create transaction. |
| `transactions.delete` | `appwrite.api.transactions.delete` | `destructive` | Delete transaction. |
| `transactions.get` | `appwrite.api.transactions.get` | `read` | Get transaction. |
| `transactions.list` | `appwrite.api.transactions.list` | `read` | List transactions. |
| `transactions.update` | `appwrite.api.transactions.update` | `destructive` | Update transaction. |
| `users.create` | `appwrite.api.users.create` | `write` | Create user. |
| `users.delete` | `appwrite.api.users.delete` | `destructive` | Delete user. |
| `users.get` | `appwrite.api.users.get` | `read` | Get user. |
| `users.list` | `appwrite.api.users.list` | `read` | List users. |
| `users.listMemberships` | `appwrite.api.users.listMemberships` | `read` | List user memberships. |
| `users.updateLabels` | `appwrite.api.users.updateLabels` | `write` | Update user labels. |
| `users.updateName` | `appwrite.api.users.updateName` | `write` | Update name. |
| `users.updateStatus` | `appwrite.api.users.updateStatus` | `destructive` | Update user status. |
| `webhooks.create` | `appwrite.api.webhooks.create` | `destructive` | Register an HTTPS endpoint using the account signing secret. |
| `webhooks.delete` | `appwrite.api.webhooks.delete` | `destructive` | Delete webhook. |
| `webhooks.get` | `appwrite.api.webhooks.get` | `read` | Get webhook. |
| `webhooks.list` | `appwrite.api.webhooks.list` | `read` | List webhooks. |
| `webhooks.update` | `appwrite.api.webhooks.update` | `destructive` | Update webhook. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/appwrite

## License

Apache-2.0
