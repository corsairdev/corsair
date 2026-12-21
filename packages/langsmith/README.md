# @corsair-dev/langsmith

Inspect tracing projects and runs, manage evaluation datasets and feedback, and browse annotation queues.

## Install

```bash
pnpm add @corsair-dev/langsmith
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotationQueues.get` | `langsmith.api.annotationQueues.get` | `read` | Get annotation queue settings |
| `annotationQueues.list` | `langsmith.api.annotationQueues.list` | `read` | Find annotation queues and their sizes |
| `datasets.create` | `langsmith.api.datasets.create` | `write` | Create an evaluation dataset |
| `datasets.diff` | `langsmith.api.datasets.diff` | `read` | Compare example membership between versions |
| `datasets.get` | `langsmith.api.datasets.get` | `read` | Inspect a dataset |
| `datasets.getVersion` | `langsmith.api.datasets.getVersion` | `read` | Look up a dataset version by tag or timestamp |
| `datasets.list` | `langsmith.api.datasets.list` | `read` | List datasets by name or data type |
| `datasets.splits` | `langsmith.api.datasets.splits` | `read` | List dataset split names |
| `datasets.update` | `langsmith.api.datasets.update` | `write` | Edit a dataset name, description or metadata |
| `datasets.versions` | `langsmith.api.datasets.versions` | `read` | Search version history for a dataset |
| `examples.count` | `langsmith.api.examples.count` | `read` | Count examples matching the given filters |
| `examples.create` | `langsmith.api.examples.create` | `write` | Add inputs and reference outputs to a dataset |
| `examples.get` | `langsmith.api.examples.get` | `read` | Read one dataset example |
| `examples.list` | `langsmith.api.examples.list` | `read` | List examples by dataset, split and filter |
| `feedback.create` | `langsmith.api.feedback.create` | `write` | Record feedback without extending trace retention |
| `feedback.get` | `langsmith.api.feedback.get` | `read` | Read a feedback score and comment |
| `feedback.list` | `langsmith.api.feedback.list` | `read` | List feedback by run, session or key |
| `feedback.update` | `langsmith.api.feedback.update` | `write` | Revise a feedback score, value or comment |
| `projects.create` | `langsmith.api.projects.create` | `write` | Create a tracing project |
| `projects.delete` | `langsmith.api.projects.delete` | `destructive` | Delete a project including associated traces and feedback |
| `projects.get` | `langsmith.api.projects.get` | `read` | Get tracing project details and optional statistics |
| `projects.list` | `langsmith.api.projects.list` | `read` | List projects and experiments with optional statistics |
| `projects.update` | `langsmith.api.projects.update` | `write` | Rename or describe a tracing project |
| `runs.get` | `langsmith.api.runs.get` | `read` | Get selected run fields in a project |
| `runs.query` | `langsmith.api.runs.query` | `read` | Query a page of runs with selected fields |

## Auth

Use a LangSmith API key and include a workspace ID for a multi-workspace key. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/langsmith

## License

Apache-2.0
