# @corsair-dev/taskade

Taskade API plugin for Corsair for workspaces, projects, tasks, AI agents and signed webhooks.

## Install

```bash
pnpm add @corsair-dev/taskade
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.list` | `taskade.api.agents.list` | `read` | List the AI agents in a Taskade workspace |
| `agents.prompt` | `taskade.api.agents.prompt` | `destructive` | Send a prompt to a Taskade AI agent and return the agent's reply |
| `projects.archive` | `taskade.api.projects.archive` | `write` | Archive a Taskade project (projects.restore undoes it) |
| `projects.create` | `taskade.api.projects.create` | `write` | Create a Taskade project from Markdown |
| `projects.get` | `taskade.api.projects.get` | `read` | Get a Taskade project by ID |
| `projects.list` | `taskade.api.projects.list` | `read` | List the projects in a Taskade workspace |
| `projects.restore` | `taskade.api.projects.restore` | `write` | Restore an archived Taskade project |
| `tasks.complete` | `taskade.api.tasks.complete` | `write` | Mark a Taskade task as complete |
| `tasks.create` | `taskade.api.tasks.create` | `write` | Create 1 to 20 tasks in a Taskade project |
| `tasks.list` | `taskade.api.tasks.list` | `read` | List the tasks in a Taskade project, with cursor pagination and field filters |
| `tasks.uncomplete` | `taskade.api.tasks.uncomplete` | `write` | Mark a Taskade task as incomplete |
| `tasks.update` | `taskade.api.tasks.update` | `write` | Replace a Taskade task's text |
| `webhooks.create` | `taskade.api.webhooks.create` | `write` | Register a signed Taskade webhook for one or more events (Pro plan or higher) |
| `webhooks.delete` | `taskade.api.webhooks.delete` | `destructive` | Delete a signed Taskade webhook by its target URL |
| `webhooks.list` | `taskade.api.webhooks.list` | `read` | List the signed Taskade webhooks of the account |
| `workspaces.list` | `taskade.api.workspaces.list` | `read` | List the Taskade workspaces the token can reach |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/taskade

## License

Apache-2.0
