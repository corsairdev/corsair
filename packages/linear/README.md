# @corsair-dev/linear

Linear plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/linear
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.create` | `linear.api.comments.create` | `write` | Post a comment on an issue |
| `comments.delete` | `linear.api.comments.delete` | `destructive` | Delete a comment |
| `comments.list` | `linear.api.comments.list` | `read` | Comments on one issue; issueId is the UUID or an identifier such as "ENG-123". |
| `comments.update` | `linear.api.comments.update` | `write` | Update a comment |
| `cycles.list` | `linear.api.cycles.list` | `read` | List cycles, optionally by team, with their dates and IDs for issue assignment. |
| `issueLabels.list` | `linear.api.issueLabels.list` | `read` | List issue labels across the workspace or for a single team. |
| `issueRelations.create` | `linear.api.issueRelations.create` | `write` | Link two issues. For blocks, issueId blocks relatedIssueId. For duplicate, issueId is the duplicate. |
| `issueRelations.list` | `linear.api.issueRelations.list` | `read` | List outgoing or incoming relations for one issue. For blocks, the source blocks the target. |
| `issues.create` | `linear.api.issues.create` | `write` | Create a new issue |
| `issues.delete` | `linear.api.issues.delete` | `destructive` | Permanently delete an issue [DESTRUCTIVE · IRREVERSIBLE] |
| `issues.get` | `linear.api.issues.get` | `read` | Reads one issue; id is the UUID or an identifier such as "ENG-123". |
| `issues.list` | `linear.api.issues.list` | `read` | Lists issues, newest created first, across the workspace or one team. Search with structured fields (keywords, assignee, creator, stateName, stateType, teamKey, label, priority, createdAfter, updatedAfter, ...) or a raw filter; no GraphQL needed. |
| `issues.update` | `linear.api.issues.update` | `write` | Update an existing issue |
| `projects.create` | `linear.api.projects.create` | `write` | Create a new project |
| `projects.delete` | `linear.api.projects.delete` | `destructive` | Permanently delete a project [DESTRUCTIVE · IRREVERSIBLE] |
| `projects.get` | `linear.api.projects.get` | `read` | Get a specific project |
| `projects.list` | `linear.api.projects.list` | `read` | Lists every project in the workspace; there is no team filter, so check each project's teams. Page with after. |
| `projects.update` | `linear.api.projects.update` | `write` | Update an existing project |
| `teams.get` | `linear.api.teams.get` | `read` | Get a specific team |
| `teams.list` | `linear.api.teams.list` | `read` | List teams in the workspace |
| `users.get` | `linear.api.users.get` | `read` | Get a specific user |
| `users.list` | `linear.api.users.list` | `read` | List users in the workspace |
| `workflowStates.list` | `linear.api.workflowStates.list` | `read` | List workflow states, optionally by team, with IDs usable in issues.update. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/linear

## License

Apache-2.0
