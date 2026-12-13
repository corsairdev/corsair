# @corsair-dev/braintrust

Manage Braintrust projects, datasets and experiments and compare evaluation summaries.

## Install

```bash
pnpm add @corsair-dev/braintrust
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `datasets.create` | `braintrust.api.datasets.create` | `write` | Create or find dataset by name |
| `datasets.delete` | `braintrust.api.datasets.delete` | `destructive` | Delete one dataset |
| `datasets.get` | `braintrust.api.datasets.get` | `read` | Get one dataset |
| `datasets.list` | `braintrust.api.datasets.list` | `read` | List datasets |
| `datasets.summarize` | `braintrust.api.datasets.summarize` | `read` | Summarize dataset results |
| `datasets.update` | `braintrust.api.datasets.update` | `write` | Rename or describe one dataset |
| `experiments.create` | `braintrust.api.experiments.create` | `destructive` | Create or find experiment by name |
| `experiments.delete` | `braintrust.api.experiments.delete` | `destructive` | Delete one experiment |
| `experiments.get` | `braintrust.api.experiments.get` | `read` | Get one experiment |
| `experiments.list` | `braintrust.api.experiments.list` | `read` | List experiments |
| `experiments.summarize` | `braintrust.api.experiments.summarize` | `read` | Summarize experiment results |
| `experiments.update` | `braintrust.api.experiments.update` | `write` | Rename or describe one experiment |
| `projects.create` | `braintrust.api.projects.create` | `write` | Create or find project by name |
| `projects.delete` | `braintrust.api.projects.delete` | `destructive` | Delete one project |
| `projects.get` | `braintrust.api.projects.get` | `read` | Get one project |
| `projects.list` | `braintrust.api.projects.list` | `read` | List projects |
| `projects.update` | `braintrust.api.projects.update` | `write` | Rename or describe one project |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/braintrust

## License

Apache-2.0
