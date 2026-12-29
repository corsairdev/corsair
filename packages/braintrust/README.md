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

Sign up at [Braintrust](https://www.braintrust.dev/). In the project's Alerts settings, select Webhook, open Webhook settings and add an encrypted `X-Braintrust-Token` header. Store the public project ID with `set_webhook_id` on the corresponding Corsair account. See [alert payloads and headers](https://docs.braintrust.dev/observe/alerts.md).

`events.received` accepts `logs` (including tests), version 1 `windowed` (scheduled, firing, recovery, renotify, evaluation_failed and evaluation_recovered), and `environment_update` (prompt or dataset update and delete). Results include IDs, event type and limited counts, times or state. Messages, queries and links are dropped. Loop runs using the windowed envelope omit output and failure details. For [Pattern alerts](https://docs.braintrust.dev/observe/patterns.md), configure the same destination under Patterns. Supported pattern_alert events are created, reactivated and severity_raised. Deduplicate these using Idempotency-Key.

Use an HTTPS endpoint and a fresh random alphanumeric header value per account. Save it with `set_webhook_secret`, separately from the API key. Reject duplicate headers before SDK normalization. This static token authenticates the sender without signing the body or preventing replay. Hub strips the credential header on retries. Trusted deliveries still require the matching account and a valid payload.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/braintrust

## License

Apache-2.0
