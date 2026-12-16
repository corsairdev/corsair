# @corsair-dev/twentycrm

Manage people, companies, opportunities, notes and tasks in a Twenty workspace.

## Install

```bash
pnpm add @corsair-dev/twentycrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.create` | `twentycrm.api.companies.create` | `write` | Create a company using standard Twenty fields. |
| `companies.delete` | `twentycrm.api.companies.delete` | `destructive` | Delete a company by UUID. This removes the record from active results. |
| `companies.get` | `twentycrm.api.companies.get` | `read` | Read a company by its Twenty record UUID. |
| `companies.list` | `twentycrm.api.companies.list` | `read` | List companies in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page. |
| `companies.restore` | `twentycrm.api.companies.restore` | `write` | Restore a company that was soft-deleted in Twenty. |
| `companies.update` | `twentycrm.api.companies.update` | `write` | Update a company using standard Twenty fields. |
| `fields.get` | `twentycrm.api.fields.get` | `read` | Read a workspace field definition by UUID. |
| `fields.list` | `twentycrm.api.fields.list` | `read` | List workspace field definitions with cursor pagination. |
| `notes.create` | `twentycrm.api.notes.create` | `write` | Create a note using standard Twenty fields. |
| `notes.delete` | `twentycrm.api.notes.delete` | `destructive` | Delete a note by UUID. This removes the record from active results. |
| `notes.get` | `twentycrm.api.notes.get` | `read` | Read a note by its Twenty record UUID. |
| `notes.list` | `twentycrm.api.notes.list` | `read` | List notes in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page. |
| `notes.restore` | `twentycrm.api.notes.restore` | `write` | Restore a note that was soft-deleted in Twenty. |
| `notes.update` | `twentycrm.api.notes.update` | `write` | Update a note using standard Twenty fields. |
| `objects.get` | `twentycrm.api.objects.get` | `read` | Read a workspace object definition by UUID. |
| `objects.list` | `twentycrm.api.objects.list` | `read` | List workspace object definitions with cursor pagination. |
| `opportunities.create` | `twentycrm.api.opportunities.create` | `write` | Create an opportunity using standard Twenty fields. |
| `opportunities.delete` | `twentycrm.api.opportunities.delete` | `destructive` | Delete an opportunity by UUID. This removes the record from active results. |
| `opportunities.get` | `twentycrm.api.opportunities.get` | `read` | Read an opportunity by its Twenty record UUID. |
| `opportunities.list` | `twentycrm.api.opportunities.list` | `read` | List opportunities in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page. |
| `opportunities.restore` | `twentycrm.api.opportunities.restore` | `write` | Restore an opportunity that was soft-deleted in Twenty. |
| `opportunities.update` | `twentycrm.api.opportunities.update` | `write` | Update an opportunity using standard Twenty fields. |
| `people.create` | `twentycrm.api.people.create` | `write` | Create a person using standard Twenty fields. |
| `people.delete` | `twentycrm.api.people.delete` | `destructive` | Delete a person by UUID. This removes the record from active results. |
| `people.get` | `twentycrm.api.people.get` | `read` | Read a person by its Twenty record UUID. |
| `people.list` | `twentycrm.api.people.list` | `read` | List people in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page. |
| `people.restore` | `twentycrm.api.people.restore` | `write` | Restore a person that was soft-deleted in Twenty. |
| `people.update` | `twentycrm.api.people.update` | `write` | Update a person using standard Twenty fields. |
| `tasks.create` | `twentycrm.api.tasks.create` | `write` | Create a task using standard Twenty fields. |
| `tasks.delete` | `twentycrm.api.tasks.delete` | `destructive` | Delete a task by UUID. This removes the record from active results. |
| `tasks.get` | `twentycrm.api.tasks.get` | `read` | Read a task by its Twenty record UUID. |
| `tasks.list` | `twentycrm.api.tasks.list` | `read` | List tasks in the workspace. Pass pageInfo.endCursor as starting_after to fetch another page. |
| `tasks.restore` | `twentycrm.api.tasks.restore` | `write` | Restore a task that was soft-deleted in Twenty. |
| `tasks.update` | `twentycrm.api.tasks.update` | `write` | Update a task using standard Twenty fields. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/twentycrm

## License

Apache-2.0
