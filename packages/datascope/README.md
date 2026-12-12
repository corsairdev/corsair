# @corsair-dev/datascope

Collect field forms and manage asset records.

## Install

```bash
pnpm add @corsair-dev/datascope
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `answers.changeStatus` | `datascope.api.answers.changeStatus` | `destructive` | Set the status of a form answer by form name and answer code. |
| `answers.list` | `datascope.api.answers.list` | `read` | Page through form answers with optional custom fields. |
| `answers.listFlat` | `datascope.api.answers.listFlat` | `read` | List form answers with question names as result fields. |
| `answers.listStatuses` | `datascope.api.answers.listStatuses` | `read` | List account-defined answers statuses. |
| `answers.listWithMetadata` | `datascope.api.answers.listWithMetadata` | `read` | List form answers and nested question metadata. |
| `answers.updateQuestion` | `datascope.api.answers.updateQuestion` | `write` | Change an answer to a named form question. |
| `assets.create` | `datascope.api.assets.create` | `write` | Create an asset. |
| `assets.get` | `datascope.api.assets.get` | `read` | Get an asset. |
| `assets.list` | `datascope.api.assets.list` | `read` | List assets. |
| `assets.update` | `datascope.api.assets.update` | `destructive` | Update an asset. |
| `forms.getResponseSchema` | `datascope.api.forms.getResponseSchema` | `read` | Get the response schema for a form. |
| `forms.list` | `datascope.api.forms.list` | `read` | List forms available to this connection. |
| `listItems.create` | `datascope.api.listItems.create` | `write` | Create a list element. |
| `listItems.get` | `datascope.api.listItems.get` | `read` | Get one element of a named list. |
| `listItems.list` | `datascope.api.listItems.list` | `read` | List elements in a named list. |
| `listItems.update` | `datascope.api.listItems.update` | `write` | Update a list element. |
| `lists.create` | `datascope.api.lists.create` | `write` | Create a reference list. |
| `lists.replaceItems` | `datascope.api.lists.replaceItems` | `destructive` | Replace list elements and deactivate omitted entries. |
| `lists.update` | `datascope.api.lists.update` | `write` | Update a reference list. |
| `locations.create` | `datascope.api.locations.create` | `write` | Create a location. |
| `locations.list` | `datascope.api.locations.list` | `read` | List locations visible to the connection. |
| `locations.update` | `datascope.api.locations.update` | `write` | Update a location. |
| `measurements.create` | `datascope.api.measurements.create` | `write` | Register a measurement. |
| `measurements.list` | `datascope.api.measurements.list` | `read` | List the measurements of an asset. |
| `signatures.list` | `datascope.api.signatures.list` | `read` | Page through signature request status and signer progress. |
| `tasks.assign` | `datascope.api.tasks.assign` | `destructive` | Schedule a form task for a user. |
| `tasks.get` | `datascope.api.tasks.get` | `read` | Get a task assignment by its internal ID. |
| `tasks.list` | `datascope.api.tasks.list` | `read` | List task assignments by date and status. |
| `tickets.create` | `datascope.api.tickets.create` | `destructive` | Create a ticket and assign users. |
| `tickets.get` | `datascope.api.tickets.get` | `read` | Get a ticket by its document ID. |
| `tickets.list` | `datascope.api.tickets.list` | `read` | List tickets by date or associated asset. |
| `tickets.listTypes` | `datascope.api.tickets.listTypes` | `read` | List available ticket types. |
| `users.list` | `datascope.api.users.list` | `read` | List users visible to the connection. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/datascope

## License

Apache-2.0
