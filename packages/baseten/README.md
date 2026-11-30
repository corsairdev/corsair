# @corsair-dev/baseten

Baseten plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/baseten
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `chainDeployments.get` | `baseten.api.chainDeployments.get` | `read` | Gets a chain deployment by ID |
| `chainDeployments.list` | `baseten.api.chainDeployments.list` | `read` | Gets all chain deployments |
| `chains.get` | `baseten.api.chains.get` | `read` | Gets a chain by ID |
| `chains.list` | `baseten.api.chains.list` | `read` | Gets all chains |
| `deployments.activate` | `baseten.api.deployments.activate` | `destructive` | Activates a deployment |
| `deployments.deactivate` | `baseten.api.deployments.deactivate` | `destructive` | Deactivates a deployment |
| `deployments.get` | `baseten.api.deployments.get` | `read` | Get deployment status, active replicas, and autoscaling settings. |
| `deployments.getConfig` | `baseten.api.deployments.getConfig` | `read` | Gets a deployment's config |
| `deployments.getDevelopment` | `baseten.api.deployments.getDevelopment` | `read` | Gets a model's development deployment |
| `deployments.getLogs` | `baseten.api.deployments.getLogs` | `read` | Gets logs for a Loops trainer deployment |
| `deployments.getProduction` | `baseten.api.deployments.getProduction` | `read` | Gets a model's production deployment |
| `deployments.list` | `baseten.api.deployments.list` | `read` | List deployments for a model, optionally by exact name. |
| `inference.chatCompletions` | `baseten.api.inference.chatCompletions` | `destructive` | Create a chat completion |
| `inference.messages` | `baseten.api.inference.messages` | `destructive` | Create a message |
| `inference.responses` | `baseten.api.inference.responses` | `destructive` | Create a response |
| `modelApis.get` | `baseten.api.modelApis.get` | `read` | Gets a Model API |
| `modelApis.list` | `baseten.api.modelApis.list` | `read` | Page through visible Model APIs and their team details. |
| `models.delete` | `baseten.api.models.delete` | `destructive` | Deletes a model by ID |
| `models.get` | `baseten.api.models.get` | `read` | Get a model and its production and development deployment IDs. |
| `models.list` | `baseten.api.models.list` | `read` | List models in the organization, optionally by exact name. |
| `models.listTeam` | `baseten.api.models.listTeam` | `read` | Gets all models |
| `models.update` | `baseten.api.models.update` | `write` | Updates a model by ID |
| `regions.list` | `baseten.api.regions.list` | `read` | Lists regions available to the organization |
| `replicas.get` | `baseten.api.replicas.get` | `read` | Gets a replica in a deployment |
| `replicas.list` | `baseten.api.replicas.list` | `read` | Lists replicas for a deployment |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/baseten

## License

Apache-2.0
