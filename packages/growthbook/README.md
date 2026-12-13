# @corsair-dev/growthbook

Inspect GrowthBook Cloud projects, environments, feature flags and experiment outcomes.

## Install

```bash
pnpm add @corsair-dev/growthbook
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `environments.list` | `growthbook.api.environments.list` | `read` | Identify production environments and the projects using them. |
| `experiments.get` | `growthbook.api.experiments.get` | `read` | Read the experiment status and any recorded result by internal ID. |
| `experiments.list` | `growthbook.api.experiments.list` | `read` | Find experiments by project, tracking key or status. |
| `features.get` | `growthbook.api.features.get` | `read` | Inspect one flag by key, including the active revision date. |
| `features.keys` | `growthbook.api.features.keys` | `read` | List feature keys, optionally scoped to one project. |
| `features.list` | `growthbook.api.features.list` | `read` | List flags with their published revision and enabled state in each environment. Set archived to true to also include archived flags. |
| `projects.get` | `growthbook.api.projects.get` | `read` | Read one project and its access settings. |
| `projects.list` | `growthbook.api.projects.list` | `read` | List projects accessible to this key. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/growthbook

## License

Apache-2.0
