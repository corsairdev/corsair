# @corsair-dev/fireworks

Run Fireworks inference and manage models, deployments, jobs, and account resources with 88 operations.

## Install

```bash
pnpm add @corsair-dev/fireworks
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accelerators.getUsage` | `fireworks.api.accelerators.getUsage` | `read` | Get Accelerator Usage. |
| `accounts.get` | `fireworks.api.accounts.get` | `read` | Get Account through the Fireworks API. |
| `accounts.list` | `fireworks.api.accounts.list` | `read` | List Accounts through the Fireworks API. |
| `auditLogs.list` | `fireworks.api.auditLogs.list` | `read` | List User Audit Logs. |
| `batchInferenceJobs.create` | `fireworks.api.batchInferenceJobs.create` | `destructive` | Create Batch Inference Job. |
| `batchInferenceJobs.delete` | `fireworks.api.batchInferenceJobs.delete` | `destructive` | Delete Batch Inference Job. |
| `batchInferenceJobs.get` | `fireworks.api.batchInferenceJobs.get` | `read` | Get Batch Inference Job. |
| `batchInferenceJobs.list` | `fireworks.api.batchInferenceJobs.list` | `read` | List Batch Inference Jobs. |
| `billing.getSummary` | `fireworks.api.billing.getSummary` | `read` | Get billing summary information for an account. |
| `billing.getUsage` | `fireworks.api.billing.getUsage` | `read` | Get Account Usage through the Fireworks API. |
| `billing.queryCosts` | `fireworks.api.billing.queryCosts` | `read` | Query grouped usage cost subtotals for an account. |
| `datasets.delete` | `fireworks.api.datasets.delete` | `destructive` | Delete Dataset through the Fireworks API. |
| `datasets.get` | `fireworks.api.datasets.get` | `read` | Get Dataset through the Fireworks API. |
| `datasets.list` | `fireworks.api.datasets.list` | `read` | List Datasets through the Fireworks API. |
| `deployments.create` | `fireworks.api.deployments.create` | `destructive` | Create Deployment through the Fireworks API. |
| `deployments.delete` | `fireworks.api.deployments.delete` | `destructive` | Delete Deployment through the Fireworks API. |
| `deployments.get` | `fireworks.api.deployments.get` | `read` | Get Deployment through the Fireworks API. |
| `deployments.list` | `fireworks.api.deployments.list` | `read` | List Deployments through the Fireworks API. |
| `deployments.scale` | `fireworks.api.deployments.scale` | `destructive` | Scale Deployment to a specific number of replicas or to zero. |
| `deployments.undelete` | `fireworks.api.deployments.undelete` | `destructive` | Undelete Deployment through the Fireworks API. |
| `deployments.update` | `fireworks.api.deployments.update` | `destructive` | Update Deployment through the Fireworks API. |
| `deploymentShapes.get` | `fireworks.api.deploymentShapes.get` | `read` | Get Deployment Shape. |
| `deploymentShapes.versions.get` | `fireworks.api.deploymentShapes.versions.get` | `read` | Get Deployment Shape Version. |
| `deploymentShapes.versions.list` | `fireworks.api.deploymentShapes.versions.list` | `read` | List Deployment Shapes Versions. |
| `deploymentShapes.versions.match` | `fireworks.api.deploymentShapes.versions.match` | `read` | Match Deployment Shape Versions. |
| `dpoJobs.create` | `fireworks.api.dpoJobs.create` | `destructive` | Start a direct preference optimization job. |
| `dpoJobs.delete` | `fireworks.api.dpoJobs.delete` | `destructive` | Delete a direct preference optimization job. |
| `dpoJobs.get` | `fireworks.api.dpoJobs.get` | `destructive` | Get a direct preference optimization job and its available signed log URL. |
| `dpoJobs.getMetricsUrl` | `fireworks.api.dpoJobs.getMetricsUrl` | `destructive` | Get the signed metrics URL for a direct preference optimization job. |
| `dpoJobs.list` | `fireworks.api.dpoJobs.list` | `destructive` | List direct preference optimization jobs and their available signed log URLs. |
| `dpoJobs.resume` | `fireworks.api.dpoJobs.resume` | `destructive` | Resume Dpo Job through the Fireworks API. |
| `embeddings.create` | `fireworks.api.embeddings.create` | `destructive` | Create embeddings through the Fireworks API. |
| `fineTuningJobs.create` | `fireworks.api.fineTuningJobs.create` | `destructive` | Create Supervised Fine-tuning Job. |
| `fineTuningJobs.delete` | `fireworks.api.fineTuningJobs.delete` | `destructive` | Delete Supervised Fine-tuning Job. |
| `fineTuningJobs.get` | `fireworks.api.fineTuningJobs.get` | `destructive` | Get Supervised Fine-tuning Job. |
| `fineTuningJobs.list` | `fireworks.api.fineTuningJobs.list` | `destructive` | List Supervised Fine-tuning Jobs. |
| `fineTuningJobs.resume` | `fireworks.api.fineTuningJobs.resume` | `destructive` | Resume Supervised Fine-tuning Job. |
| `inference.generateChat` | `fireworks.api.inference.generateChat` | `destructive` | Create Chat Completion. |
| `inference.generateMessage` | `fireworks.api.inference.generateMessage` | `destructive` | Create a Message through the Fireworks API. |
| `inference.generateText` | `fireworks.api.inference.generateText` | `destructive` | Create Completion through the Fireworks API. |
| `loraAdapters.create` | `fireworks.api.loraAdapters.create` | `destructive` | Load LoRA through the Fireworks API. |
| `loraAdapters.delete` | `fireworks.api.loraAdapters.delete` | `destructive` | Unload LoRA through the Fireworks API. |
| `loraAdapters.get` | `fireworks.api.loraAdapters.get` | `read` | Get LoRA through the Fireworks API. |
| `loraAdapters.list` | `fireworks.api.loraAdapters.list` | `read` | List LoRAs through the Fireworks API. |
| `loraAdapters.update` | `fireworks.api.loraAdapters.update` | `destructive` | Update LoRA through the Fireworks API. |
| `models.create` | `fireworks.api.models.create` | `write` | Create Model through the Fireworks API. |
| `models.delete` | `fireworks.api.models.delete` | `destructive` | Delete Model through the Fireworks API. |
| `models.get` | `fireworks.api.models.get` | `read` | Get Model through the Fireworks API. |
| `models.getDownloadUrl` | `fireworks.api.models.getDownloadUrl` | `destructive` | Get Model Download Endpoint. |
| `models.getUploadUrl` | `fireworks.api.models.getUploadUrl` | `destructive` | Get Model Upload Endpoint. |
| `models.list` | `fireworks.api.models.list` | `read` | List Models through the Fireworks API. |
| `models.prepare` | `fireworks.api.models.prepare` | `destructive` | Prepare Model for different precisions. |
| `models.update` | `fireworks.api.models.update` | `write` | Update Model through the Fireworks API. |
| `models.validateUpload` | `fireworks.api.models.validateUpload` | `write` | Start server-side validation of an uploaded model. |
| `policy.get` | `fireworks.api.policy.get` | `read` | Returns the singleton PolicySettings for the given account. |
| `policy.update` | `fireworks.api.policy.update` | `destructive` | Updates the per-account PolicySettings singleton. |
| `quotas.get` | `fireworks.api.quotas.get` | `read` | Get Quota through the Fireworks API. |
| `quotas.list` | `fireworks.api.quotas.list` | `read` | List Quotas through the Fireworks API. |
| `quotas.update` | `fireworks.api.quotas.update` | `destructive` | Update Quota through the Fireworks API. |
| `reinforcementJobs.create` | `fireworks.api.reinforcementJobs.create` | `destructive` | Create Reinforcement Fine-tuning Step. |
| `reinforcementJobs.delete` | `fireworks.api.reinforcementJobs.delete` | `destructive` | Delete Reinforcement Fine-tuning Step. |
| `reinforcementJobs.get` | `fireworks.api.reinforcementJobs.get` | `read` | Get Reinforcement Fine-tuning Step. |
| `reinforcementJobs.list` | `fireworks.api.reinforcementJobs.list` | `read` | List Reinforcement Fine-tuning Steps. |
| `reinforcementJobs.resume` | `fireworks.api.reinforcementJobs.resume` | `destructive` | Resume Rlor Trainer Job. |
| `reranking.run` | `fireworks.api.reranking.run` | `destructive` | Rerank documents through the Fireworks API. |
| `reservations.get` | `fireworks.api.reservations.get` | `read` | Get Reservation through the Fireworks API. |
| `reservations.list` | `fireworks.api.reservations.list` | `read` | List Reservations through the Fireworks API. |
| `responses.create` | `fireworks.api.responses.create` | `destructive` | Create Response through the Fireworks API. |
| `responses.delete` | `fireworks.api.responses.delete` | `destructive` | Delete Response through the Fireworks API. |
| `responses.get` | `fireworks.api.responses.get` | `read` | Get Response through the Fireworks API. |
| `responses.list` | `fireworks.api.responses.list` | `read` | List Responses through the Fireworks API. |
| `routers.create` | `fireworks.api.routers.create` | `destructive` | Create Router through the Fireworks API. |
| `routers.delete` | `fireworks.api.routers.delete` | `destructive` | Delete Router through the Fireworks API. |
| `routers.get` | `fireworks.api.routers.get` | `read` | CRUD APIs for routers. Get Router. |
| `routers.list` | `fireworks.api.routers.list` | `read` | List Routers through the Fireworks API. |
| `routers.update` | `fireworks.api.routers.update` | `destructive` | Update Router through the Fireworks API. |
| `secrets.create` | `fireworks.api.secrets.create` | `destructive` | Create a Fireworks account secret. |
| `secrets.delete` | `fireworks.api.secrets.delete` | `destructive` | Delete a Fireworks account secret. |
| `secrets.get` | `fireworks.api.secrets.get` | `destructive` | Get Secret through the Fireworks API. |
| `secrets.list` | `fireworks.api.secrets.list` | `read` | List Secrets through the Fireworks API. |
| `secrets.update` | `fireworks.api.secrets.update` | `destructive` | Update a Fireworks account secret. |
| `users.apiKeys.create` | `fireworks.api.users.apiKeys.create` | `destructive` | Create API Key through the Fireworks API. |
| `users.apiKeys.delete` | `fireworks.api.users.apiKeys.delete` | `destructive` | Delete API Key through the Fireworks API. |
| `users.apiKeys.list` | `fireworks.api.users.apiKeys.list` | `read` | List API Keys through the Fireworks API. |
| `users.create` | `fireworks.api.users.create` | `destructive` | Create User through the Fireworks API. |
| `users.get` | `fireworks.api.users.get` | `read` | Get User through the Fireworks API. |
| `users.list` | `fireworks.api.users.list` | `read` | List Users through the Fireworks API. |
| `users.update` | `fireworks.api.users.update` | `destructive` | Update User through the Fireworks API. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fireworks

## License

Apache-2.0
