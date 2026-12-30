# @corsair-dev/opik

Trace Opik Cloud runs across projects and spans, then inspect datasets, experiments and prompt metadata.

## Install

```bash
pnpm add @corsair-dev/opik
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `datasets.get` | `opik.api.datasets.get` | `read` | Inspect dataset metadata by UUID. |
| `datasets.list` | `opik.api.datasets.list` | `read` | Find datasets by page and size. |
| `experiments.get` | `opik.api.experiments.get` | `read` | Inspect experiment metadata by UUID. |
| `experiments.list` | `opik.api.experiments.list` | `read` | Find experiments by page and size. |
| `projects.get` | `opik.api.projects.get` | `read` | Inspect project metadata by UUID. |
| `projects.list` | `opik.api.projects.list` | `read` | Find projects by page and size. |
| `prompts.get` | `opik.api.prompts.get` | `read` | Inspect prompt metadata by UUID. |
| `prompts.list` | `opik.api.prompts.list` | `read` | Find prompts by page and size. |
| `spans.get` | `opik.api.spans.get` | `read` | Inspect span metadata by UUID. |
| `spans.list` | `opik.api.spans.list` | `read` | Find spans by page and size. |
| `traces.get` | `opik.api.traces.get` | `read` | Inspect trace metadata by UUID. |
| `traces.list` | `opik.api.traces.list` | `read` | Find traces by page and size. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/opik

## License

Apache-2.0
