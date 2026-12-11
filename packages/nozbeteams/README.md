# @corsair-dev/nozbeteams

Nozbe Teams REST API v1 plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/nozbeteams
```

## Authentication

Create an API token in Nozbe Teams **Settings → API tokens**, then store it as the plugin's `api_key`. Every operation sends the token in the documented format:

```http
Authorization: apikey <API_token>
```

The API host is `https://api4.nozbe.com/v1/api`. Nozbe API tokens can be scoped to one space or configured as global tokens; choose the scope appropriate for the tenant.

## Operations

All operations use the v1 API. The provider reference is the [interactive API reference](https://api4.nozbe.com/v1/api); the [OpenAPI document](https://api4.nozbe.com/v1/api/openapi.yaml) is the source for route and schema details.

| Operation | Method and path | Risk |
| --- | --- | --- |
| `teams.list.get` | `GET /teams` | read |
| `teams.getById.get` | `GET /teams/{id}` | read |
| `teams.update.put` | `PUT /teams/{id}` | write |
| `projects.list.get` | `GET /projects` | read |
| `projects.create.post` | `POST /projects` | write |
| `projects.getById.get` | `GET /projects/{id}` | read |
| `projects.update.put` | `PUT /projects/{id}` | write |
| `projects.delete.delete` | `DELETE /projects/{id}` | destructive |
| `projects.fromTemplate.post` | `POST /projects/from_template/{id}` | write |
| `tasks.pollNew.get` | `GET /poll/tasks/new` | read |
| `tasks.pollUpdated.get` | `GET /poll/tasks/updated` | read |
| `tasks.list.get` | `GET /tasks` | read |
| `tasks.create.post` | `POST /tasks` | write |
| `tasks.getById.get` | `GET /tasks/{id}` | read |
| `tasks.update.put` | `PUT /tasks/{id}` | write |
| `tasks.delete.delete` | `DELETE /tasks/{id}` | destructive |
| `taskEvents.list.get` | `GET /task_events` | read |
| `taskEvents.getById.get` | `GET /task_events/{id}` | read |
| `comments.list.get` | `GET /comments` | read |
| `comments.create.post` | `POST /comments` | write |
| `comments.getById.get` | `GET /comments/{id}` | read |
| `comments.update.put` | `PUT /comments/{id}` | write |
| `comments.delete.delete` | `DELETE /comments/{id}` | destructive |
| `attachments.getById.get` | `GET /comments/{comment_id}/attachments/{file_id}` | read |
| `attachments.delete.delete` | `DELETE /comments/{comment_id}/attachments/{file_id}` | destructive |
| `attachments.list.get` | `GET /comments/{comment_id}/attachments` | read |
| `attachments.create.post` | `POST /comments/{comment_id}/attachments` | write |
| `reminders.list.get` | `GET /reminders` | read |
| `reminders.create.post` | `POST /reminders` | write |
| `reminders.getById.get` | `GET /reminders/{id}` | read |
| `reminders.delete.delete` | `DELETE /reminders/{id}` | destructive |
| `taskRecurrences.list.get` | `GET /task_recurrences` | read |
| `taskRecurrences.create.post` | `POST /task_recurrences` | write |
| `taskRecurrences.getById.get` | `GET /task_recurrences/{id}` | read |
| `taskRecurrences.update.put` | `PUT /task_recurrences/{id}` | write |
| `taskRecurrences.delete.delete` | `DELETE /task_recurrences/{id}` | destructive |
| `projectAccesses.list.get` | `GET /project_accesses` | read |
| `projectAccesses.create.post` | `POST /project_accesses` | write |
| `projectAccesses.getById.get` | `GET /project_accesses/{id}` | read |
| `projectAccesses.update.put` | `PUT /project_accesses/{id}` | write |
| `projectAccesses.delete.delete` | `DELETE /project_accesses/{id}` | destructive |
| `projectSections.list.get` | `GET /project_sections` | read |
| `projectSections.create.post` | `POST /project_sections` | write |
| `projectSections.getById.get` | `GET /project_sections/{id}` | read |
| `projectSections.update.put` | `PUT /project_sections/{id}` | write |
| `projectSections.delete.delete` | `DELETE /project_sections/{id}` | destructive |
| `tags.list.get` | `GET /tags` | read |
| `tags.create.post` | `POST /tags` | write |
| `tags.getById.get` | `GET /tags/{id}` | read |
| `tags.update.put` | `PUT /tags/{id}` | write |
| `tagAssignments.list.get` | `GET /tag_assignments` | read |
| `tagAssignments.create.post` | `POST /tag_assignments` | write |
| `tagAssignments.getById.get` | `GET /tag_assignments/{id}` | read |
| `tagAssignments.delete.delete` | `DELETE /tag_assignments/{id}` | destructive |
| `projectGroups.list.get` | `GET /project_groups` | read |
| `projectGroups.create.post` | `POST /project_groups` | write |
| `projectGroups.getById.get` | `GET /project_groups/{id}` | read |
| `projectGroups.update.put` | `PUT /project_groups/{id}` | write |
| `projectGroups.delete.delete` | `DELETE /project_groups/{id}` | destructive |
| `groupAssignments.list.get` | `GET /group_assignments` | read |
| `groupAssignments.create.post` | `POST /group_assignments` | write |
| `groupAssignments.getById.get` | `GET /group_assignments/{id}` | read |
| `groupAssignments.delete.delete` | `DELETE /group_assignments/{id}` | destructive |
| `teamMembers.list.get` | `GET /team_members` | read |
| `teamMembers.create.post` | `POST /team_members` | write |
| `teamMembers.getById.get` | `GET /team_members/{id}` | read |
| `teamMembers.update.put` | `PUT /team_members/{id}` | write |
| `teamMembers.delete.delete` | `DELETE /team_members/{id}` | destructive |
| `users.list.get` | `GET /users` | read |
| `users.create.post` | `POST /users` | write |
| `users.getById.get` | `GET /users/{id}` | read |
| `users.update.put` | `PUT /users/{id}` | write |
| `csv.import.post` | `POST /csv` | write |
| `businesses.list.get` | `GET /businesses` | read |
| `businesses.getById.get` | `GET /businesses/{id}` | read |
| `businessMembers.list.get` | `GET /business_members` | read |
| `businessMembers.getById.get` | `GET /business_members/{id}` | read |
| `businessMembers.update.put` | `PUT /business_members/{id}` | write |

## Pagination, errors, and data handling

Collection routes that publish pagination accept `query.limit` (1–10,000; provider default 100), `query.offset` (0 or greater; provider default 0), `query.sortBy`, and `query.fields`. The plugin only exposes query filters documented on the specific route. Path IDs are validated as 16-character alphanumeric strings and URL-encoded as path parameters. For `tasks.list.get`, `query.project_id` also accepts Nozbe's documented `task_me` selector; it is not a path ID.

The OpenAPI document does not publish rate limits or a structured error-body contract. HTTP 429 responses retain `Retry-After` information from Corsair's shared transport; this plugin does not add a second retry loop. Error messages omit provider bodies and original request payloads to avoid exposing task, comment, or user data. Successful calls log only the operation name and an empty, non-sensitive event payload.

## Deliberate exclusions

The API reference defines no successful response body or media type for attachment-content download, and the two multipart attachment-content upload operations likewise have no documented success response contract. They are not exposed rather than assuming byte formats, response values, or required file fields. The provider OpenAPI document contains no inbound webhook operations. Generic JSON update routes are exposed as JSON objects because the official schema does not enumerate writable fields; their inputs are not narrowed to guessed properties.

## References

- [Nozbe Teams API v1 interactive reference](https://api4.nozbe.com/v1/api)
- [Nozbe Teams API v1 OpenAPI](https://api4.nozbe.com/v1/api/openapi.yaml)
- [REST API and API token help](https://nozbe.help/advancedfeatures/api)
