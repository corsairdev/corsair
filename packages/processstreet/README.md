# @corsair-dev/processstreet

Find Process Street workflows and audit active runs, tasks, approvals and comments.

## Install

```bash
pnpm add @corsair-dev/processstreet
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.list` | `processstreet.api.comments.list` | `read` | List comments for a run or a task in that run. |
| `folders.list` | `processstreet.api.folders.list` | `read` | Locate folders by name and parent. |
| `runs.get` | `processstreet.api.runs.get` | `read` | Get a workflow run and due date. |
| `runs.list` | `processstreet.api.runs.list` | `read` | List runs by workflow, status and update window. |
| `runs.listApprovals` | `processstreet.api.runs.listApprovals` | `read` | Review the approval state of tasks in a run. |
| `runs.listAssignees` | `processstreet.api.runs.listAssignees` | `read` | List assigned users for a workflow run. |
| `tasks.get` | `processstreet.api.tasks.get` | `read` | Get progress and completion details for one task. |
| `tasks.list` | `processstreet.api.tasks.list` | `read` | List tasks in workflow run order. |
| `workflows.get` | `processstreet.api.workflows.get` | `read` | Get a workflow by ID. |
| `workflows.list` | `processstreet.api.workflows.list` | `read` | List active workflows by name or folder. |
| `workflows.listTasks` | `processstreet.api.workflows.listTasks` | `read` | List task templates in a workflow. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/processstreet

## License

Apache-2.0
