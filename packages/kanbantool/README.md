# @corsair-dev/kanbantool

Find Kanban Tool boards, inspect tasks and changes, create cards and post comments.

## Install

```bash
pnpm add @corsair-dev/kanbantool
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `boards.get` | `kanbantool.api.boards.get` | `read` | Read board settings and workflow stages without tasks. |
| `boards.getDetails` | `kanbantool.api.boards.getDetails` | `read` | Load a board with its current tasks. |
| `boards.listChanges` | `kanbantool.api.boards.listChanges` | `read` | List changes by changelog ID. Supply at least one of before or after. |
| `comments.create` | `kanbantool.api.comments.create` | `destructive` | Post a comment on a task. |
| `tasks.create` | `kanbantool.api.tasks.create` | `destructive` | Create a card on a board. |
| `tasks.get` | `kanbantool.api.tasks.get` | `read` | Get a task with comments. |
| `tasks.search` | `kanbantool.api.tasks.search` | `read` | Search tasks by query and comma-separated board IDs. Pass page for pagination. |
| `users.current` | `kanbantool.api.users.current` | `read` | Identify the connected user and list accessible boards. |
| `users.get` | `kanbantool.api.users.get` | `read` | Get a collaborator by ID. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kanbantool

## License

Apache-2.0
