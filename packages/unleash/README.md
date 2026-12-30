# @corsair-dev/unleash

Find Unleash Cloud flags and review their environments, rollout variants and project health.

## Install

```bash
pnpm add @corsair-dev/unleash
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `environments.get` | `unleash.api.environments.get` | `read` | Inspect an environment by name. |
| `environments.list` | `unleash.api.environments.list` | `read` | List all instance environments. |
| `flags.environment` | `unleash.api.flags.environment` | `read` | Check whether a flag is enabled in one environment. |
| `flags.search` | `unleash.api.flags.search` | `read` | Search flags by project, lifecycle, name or tag with offset pagination. |
| `flags.tags` | `unleash.api.flags.tags` | `read` | Inspect the tags on a flag. |
| `flags.types` | `unleash.api.flags.types` | `read` | Review flag types and expected lifetimes. |
| `flags.variants` | `unleash.api.flags.variants` | `read` | Read variant weights without exposing payloads. |
| `projects.environments` | `unleash.api.projects.environments` | `read` | List environments available to a project. |
| `projects.list` | `unleash.api.projects.list` | `read` | List projects with optional archive selection. |
| `projects.overview` | `unleash.api.projects.overview` | `read` | Review a project and its configured environments. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/unleash

## License

Apache-2.0
