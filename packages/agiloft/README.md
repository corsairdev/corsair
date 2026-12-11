# @corsair-dev/agiloft

Manage Agiloft CLM records, schema metadata, saved searches and authenticated webhook deliveries.

## Install

```bash
pnpm add @corsair-dev/agiloft
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.run` | `agiloft.api.actions.run` | `destructive` | Run an action button asynchronously. It can trigger configured workflows and returns a callback ID for jobs.get. |
| `attachments.list` | `agiloft.api.attachments.list` | `read` | List attachment filenames, byte sizes and field positions for a record. |
| `jobs.get` | `agiloft.api.jobs.get` | `read` | Read the status of an asynchronous action by its callback ID. |
| `locks.acquire` | `agiloft.api.locks.acquire` | `destructive` | Lock a record to prevent other users from editing it. |
| `locks.get` | `agiloft.api.locks.get` | `read` | Read the lock status of a record. |
| `locks.release` | `agiloft.api.locks.release` | `destructive` | Release the current user’s lock on a record. |
| `records.create` | `agiloft.api.records.create` | `destructive` | Create one record using the logical field names defined on the table. Record rules can run. |
| `records.delete` | `agiloft.api.records.delete` | `destructive` | Permanently delete the supplied records. The deletion rule determines how dependent records are handled. |
| `records.get` | `agiloft.api.records.get` | `read` | Read the fields of a record by its ID. |
| `records.search` | `agiloft.api.records.search` | `read` | Search records by query, saved search label, or both. Pagination is zero-based. Keep the same filters while paging and finish one search per session before starting another. |
| `records.update` | `agiloft.api.records.update` | `destructive` | Update the supplied fields of one record. Record rules can run. |
| `records.upsert` | `agiloft.api.records.upsert` | `destructive` | Create a record or update the single record that matches the query. Use a unique external field. Multiple matches fail. |
| `tables.getChoiceId` | `agiloft.api.tables.getChoiceId` | `read` | Get the internal ID of a choice field value. |
| `tables.list` | `agiloft.api.tables.list` | `read` | List accessible tables and their field metadata, optionally for a single logical table. |
| `tables.listSavedSearches` | `agiloft.api.tables.listSavedSearches` | `read` | List a table’s saved search labels, names and IDs. |
| `webhookSubscriptions.list` | `agiloft.api.webhookSubscriptions.list` | `read` | List webhook configurations and filter by status, event type, table or field. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/agiloft

## License

Apache-2.0
