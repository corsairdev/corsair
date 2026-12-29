# @corsair-dev/anydb

Manage AnyDB teams, workspaces, records, files and webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/anydb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.validate` | `anydb.api.account.validate` | `write` | Check whether the currently configured API key and account email are accepted. |
| `files.download` | `anydb.api.files.download` | `read` | Download a file from a record cell. Corsair retrieves and uses the private storage URL internally. |
| `files.upload` | `anydb.api.files.upload` | `destructive` | Upload a file to an existing record cell. Corsair gets the private upload grant, streams the file to storage, then completes the upload. |
| `records.copy` | `anydb.api.records.copy` | `write` | Duplicate a record into a selected parent or workspace, using the documented copy options. |
| `records.create` | `anydb.api.records.create` | `write` | Create a record in the selected workspace. Provide any parent references or template values the record needs. |
| `records.get` | `anydb.api.records.get` | `read` | Retrieve one record and its cells using its team, workspace, and record IDs. |
| `records.list` | `anydb.api.records.list` | `read` | Browse records with optional parent, template, grouping, cell preview and cursor settings. |
| `records.removeFromParents` | `anydb.api.records.removeFromParents` | `destructive` | Remove a record from the specified parents. Depending on the workspace and links, this can permanently remove a record that has no parents. |
| `records.search` | `anydb.api.records.search` | `read` | Find records matching a text search in the selected workspace. |
| `records.update` | `anydb.api.records.update` | `write` | Update the supplied record metadata or cell values in its workspace. |
| `shares.create` | `anydb.api.shares.create` | `destructive` | Share a record with the recipient or group and access role selected by the caller. |
| `shares.remove` | `anydb.api.shares.remove` | `destructive` | Remove a share and revoke the share-based access to the record. |
| `teams.list` | `anydb.api.teams.list` | `read` | List the teams accessible to the authenticated account. |
| `webhooks.delete` | `anydb.api.webhooks.delete` | `destructive` | Permanently remove the webhook and stop sending its subscriptions. |
| `webhooks.subscribe` | `anydb.api.webhooks.subscribe` | `destructive` | Subscribe the registered webhook to a record creation, update, or deletion event. |
| `webhooks.unsubscribe` | `anydb.api.webhooks.unsubscribe` | `destructive` | Unsubscribe a registered webhook from a single record event. |
| `webhooks.update` | `anydb.api.webhooks.update` | `destructive` | Change the callback metadata, endpoint, or delivery settings for a registered webhook. |
| `workspaces.list` | `anydb.api.workspaces.list` | `read` | List the databases and workspaces available in the selected team. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/anydb

## License

Apache-2.0
