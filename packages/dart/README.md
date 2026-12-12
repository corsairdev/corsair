# @corsair-dev/dart

Manage Dart tasks, docs, comments, workspace agents and skills, and webhooks.

## Install

```bash
pnpm add @corsair-dev/dart
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCurrent` | `dart.api.account.getCurrent` | `read` | Check the current public API authentication token and return the authenticated user. |
| `agents.create` | `dart.api.agents.create` | `destructive` | Create a new agent in the workspace with a name and optional description or instructions. |
| `agents.delete` | `dart.api.agents.delete` | `destructive` | Delete an agent by its ID. |
| `agents.get` | `dart.api.agents.get` | `read` | Retrieve an existing agent by its ID, including its name and current description or instructions. |
| `agents.list` | `dart.api.agents.list` | `read` | List all agents in the workspace. Agents are AI assistants that can be assigned tasks and have customizable instructions. |
| `agents.update` | `dart.api.agents.update` | `destructive` | Update an existing agent.  Use the same ID as the path id; omitted top-level fields keep their current values. |
| `comments.create` | `dart.api.comments.create` | `write` | Record a new comment that the user intends to add to a given task. This will save the comment in Dart for later access, search, etc. |
| `comments.list` | `dart.api.comments.list` | `read` | List comments for a task with filtering options. Filter by author, text content, or date range. Sort by date or hierarchical thread order. Task ID required. Supports pagination. |
| `dartboards.get` | `dart.api.dartboards.get` | `read` | Retrieve an existing dartboard. This will return the dartboard's information, including the title and description. |
| `docs.create` | `dart.api.docs.create` | `write` | Record a new doc that the user intends to write down. This will save the doc in Dart for later access, search, etc. By default the created doc will be in the Docs folder. More information can be included in the text. |
| `docs.delete` | `dart.api.docs.delete` | `destructive` | Move an existing doc to the trash, where it can be recovered if needed. Nothing else about the doc will be changed. |
| `docs.get` | `dart.api.docs.get` | `read` | Retrieve an existing doc. This will return the doc's information, including the title, folder, text and others. |
| `docs.list` | `dart.api.docs.list` | `read` | List docs with filtering and search capabilities. Filter by folder, title, text content, or use full-text search. Sort by creation/update date or title. Supports pagination. |
| `docs.update` | `dart.api.docs.update` | `destructive` | Update certain properties of an existing doc. This will save the doc in Dart for later access, search, etc. Any properties that are not specified will not be changed. |
| `docs.updateText` | `dart.api.docs.updateText` | `destructive` | Apply targeted text updates to a doc's content; use instead of updateDoc when only the text body changes. Each update is one of: "replace" (swap oldText for newText), "insert_before" / "insert_after" (insert newText relative to anchorText), or "delete" (remove oldText), applied in order and atomically. When occurrence is omitted, the target text must be unique; otherwise specify occurrence (1-indexed). Preferred over a full update for long content: fewer tokens, and no risk of rewriting unrelated text. |
| `folders.get` | `dart.api.folders.get` | `read` | Retrieve an existing folder. This will return the folder's information, including the title, description, all docs within it, and others. |
| `helpCenter.search` | `dart.api.helpCenter.search` | `read` | Search for up to two help center articles by their semantic similarity to a short (1-5 word) query. |
| `skills.create` | `dart.api.skills.create` | `write` | Create a new custom skill with a title and instructions in markdown. The skill will be available to all workspace members. |
| `skills.delete` | `dart.api.skills.delete` | `destructive` | Delete a skill by its ID. The skill will be permanently removed from the workspace. |
| `skills.get` | `dart.api.skills.get` | `read` | Retrieve an existing skill by its ID. Returns the skill's title and instructions. |
| `skills.getByTitle` | `dart.api.skills.getByTitle` | `read` | Retrieve a skill by its title. Skills are user-defined instructions or templates for performing specific task types in the workspace. Returns the skill's title and instructions if found. |
| `skills.list` | `dart.api.skills.list` | `read` | List all skills in the workspace. Skills are user-defined instructions or templates for performing specific task types. |
| `skills.update` | `dart.api.skills.update` | `write` | Update an existing skill's title and/or instructions. Only the fields provided will be updated. The skill is identified by its ID in the URL. |
| `tasks.addAttachmentFromUrl` | `dart.api.tasks.addAttachmentFromUrl` | `destructive` | Attach a file from a provided URL to a task. The file will be downloaded and attached asynchronously. This operation may take a few moments to complete. |
| `tasks.addTimeTracking` | `dart.api.tasks.addTimeTracking` | `write` | Record an additional time tracking entry on a task and return the updated task with refreshed time tracking. |
| `tasks.create` | `dart.api.tasks.create` | `write` | Record a new task that the user intends to do. By default the task will be assigned to the current user, have an unstarted status, have no parent, and be in the default dartboard. More information can be included in the description. |
| `tasks.delete` | `dart.api.tasks.delete` | `destructive` | Move an existing task to the trash, where it can be recovered if needed. Nothing else about the task will be changed. |
| `tasks.get` | `dart.api.tasks.get` | `read` | Retrieve an existing task. This will return the task's information, including the title, dartboard, status, description and others. |
| `tasks.list` | `dart.api.tasks.list` | `read` | List tasks with powerful filtering options. Filter by dartboard, status, assignee, tags, priority, dates, completion state, view, and more. Supports pagination with limit/offset. |
| `tasks.move` | `dart.api.tasks.move` | `write` | Move a task to a specific position within results sorted by the order field. Use afterTaskId to place the task after a specific task, or beforeTaskId to place it before one. |
| `tasks.update` | `dart.api.tasks.update` | `write` | Update properties of an existing task. For customProperties, use property NAME (not ID) as key. Get property names from workspace config. Example: {"customTextProperty": "Some text"}. Fields not provided are unchanged. |
| `tasks.updateDescription` | `dart.api.tasks.updateDescription` | `destructive` | Apply targeted text updates to a task's description; use instead of updateTask when only the description changes. Each update is one of: "replace" (swap oldText for newText), "insert_before" / "insert_after" (insert newText relative to anchorText), or "delete" (remove oldText), applied in order and atomically. When occurrence is omitted, the target text must be unique; otherwise specify occurrence (1-indexed). Preferred over a full update for long content: fewer tokens, and no risk of rewriting unrelated text. |
| `views.get` | `dart.api.views.get` | `read` | Retrieve an existing view. This will return the view's information, including the title, description, and others. |
| `webhooks.create` | `dart.api.webhooks.create` | `destructive` | Create a new webhook that sends selected workspace events to a URL. |
| `webhooks.delete` | `dart.api.webhooks.delete` | `destructive` | Delete a webhook by its ID. |
| `webhooks.get` | `dart.api.webhooks.get` | `read` | Retrieve an existing webhook by its ID. |
| `webhooks.list` | `dart.api.webhooks.list` | `read` | List all webhooks in the workspace. |
| `webhooks.update` | `dart.api.webhooks.update` | `destructive` | Update an existing webhook. Only the fields provided will be updated. |
| `workspace.getConfig` | `dart.api.workspace.getConfig` | `read` | Get information about the user's space, including all of the possible values that can be provided to other endpoints. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dart

## License

Apache-2.0
