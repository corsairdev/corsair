# @corsair-dev/baseten

Baseten plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/baseten
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `deployments.get` | `baseten.api.deployments.get` | `read` | Get deployment status, active replicas, and autoscaling settings. |
| `deployments.list` | `baseten.api.deployments.list` | `read` | List deployments for a model, optionally by exact name. |
| `modelApis.list` | `baseten.api.modelApis.list` | `read` | Page through visible Model APIs and their team details. |
| `models.get` | `baseten.api.models.get` | `read` | Get a model and its production and development deployment IDs. |
| `models.list` | `baseten.api.models.list` | `read` | List models in the organization, optionally by exact name. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/baseten

## License

Apache-2.0
