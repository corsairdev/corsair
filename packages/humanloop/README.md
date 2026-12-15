# @corsair-dev/humanloop

Humanloop plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/humanloop
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `experiments.list` | `humanloop.api.experiments.list` | `read` | List Humanloop experiments for a project |
| `projects.create` | `humanloop.api.projects.create` | `write` | Create a Humanloop project |
| `projects.delete` | `humanloop.api.projects.delete` | `destructive` | Delete a Humanloop project |
| `sessions.list` | `humanloop.api.sessions.list` | `read` | List Humanloop session ids for a project |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/humanloop

## License

Apache-2.0
