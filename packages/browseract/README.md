# @corsair-dev/browseract

Run and monitor BrowserAct workflow tasks.

## Install

```bash
pnpm add @corsair-dev/browseract
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `tasks.get` | `browseract.api.tasks.get` | `read` | Get the status, output, and execution steps of a task. |
| `tasks.list` | `browseract.api.tasks.list` | `read` | List tasks with an optional workflow filter and pagination. |
| `tasks.resume` | `browseract.api.tasks.resume` | `destructive` | Resume execution of a paused task, which can consume credits. |
| `tasks.run` | `browseract.api.tasks.run` | `destructive` | Start an existing workflow. Workflow execution can consume account credits. |
| `tasks.status` | `browseract.api.tasks.status` | `read` | Read the current state of a task. |
| `tasks.stop` | `browseract.api.tasks.stop` | `destructive` | Permanently stop a running task. |
| `workflows.get` | `browseract.api.workflows.get` | `read` | Get a published workflow and its input parameter names. |
| `workflows.list` | `browseract.api.workflows.list` | `read` | List available workflows and their pagination totals. |

## Auth

Use an API key from your BrowserAct workspace. Provide it as the factory `key` or store it for the account. Publish a workflow in BrowserAct before starting a task through Corsair.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/browseract

## License

Apache-2.0
