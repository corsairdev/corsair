# @corsair-dev/growthbook

Manage GrowthBook projects and feature flags and inspect experiments.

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
| `features.create` | `growthbook.api.features.create` | `destructive` | Create a feature flag with a type-checked default value. |
| `features.delete` | `growthbook.api.features.delete` | `destructive` | Delete a feature flag. |
| `features.get` | `growthbook.api.features.get` | `read` | Inspect one flag by key, including the active revision date. |
| `features.keys` | `growthbook.api.features.keys` | `read` | List feature keys, optionally scoped to one project. |
| `features.list` | `growthbook.api.features.list` | `read` | List flags with their published revision and enabled state in each environment. Set archived to true to also include archived flags. |
| `features.update` | `growthbook.api.features.update` | `destructive` | Update a flag by key, including its default value or archive state. |
| `projects.create` | `growthbook.api.projects.create` | `write` | Create a GrowthBook project. |
| `projects.delete` | `growthbook.api.projects.delete` | `destructive` | Delete a project by ID. |
| `projects.get` | `growthbook.api.projects.get` | `read` | Read one project and its access settings. |
| `projects.list` | `growthbook.api.projects.list` | `read` | List projects accessible to this key. |
| `projects.update` | `growthbook.api.projects.update` | `write` | Update the name, description or targeting settings of a project. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/growthbook

## License

Apache-2.0
