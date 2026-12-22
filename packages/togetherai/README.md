# @corsair-dev/togetherai

Run Together AI inference, exchange files, fine-tune models and manage endpoints, batches, compute and rollouts.

## Install

```bash
pnpm add @corsair-dev/togetherai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getIdentity` | `togetherai.api.account.getIdentity` | `read` | Identify the caller |
| `audio.synthesizeSpeech` | `togetherai.api.audio.synthesizeSpeech` | `destructive` | Create audio generation request |
| `audio.transcribe` | `togetherai.api.audio.transcribe` | `destructive` | Create audio transcription request |
| `audio.translate` | `togetherai.api.audio.translate` | `destructive` | Create audio translation request |
| `batches.cancel` | `togetherai.api.batches.cancel` | `destructive` | Cancel a batch job |
| `batches.create` | `togetherai.api.batches.create` | `destructive` | Create a batch job |
| `batches.get` | `togetherai.api.batches.get` | `read` | Get a batch job |
| `batches.list` | `togetherai.api.batches.list` | `read` | List batch jobs |
| `billing.getUsage` | `togetherai.api.billing.getUsage` | `read` | Get billing usage |
| `chat.complete` | `togetherai.api.chat.complete` | `destructive` | Create chat completion |
| `completions.create` | `togetherai.api.completions.create` | `destructive` | Create completion |
| `compute.approveRemediation` | `togetherai.api.compute.approveRemediation` | `destructive` | Remediation Service_Approve Remediation |
| `compute.cancelRemediation` | `togetherai.api.compute.cancelRemediation` | `destructive` | Remediation Service_Cancel Remediation |
| `compute.checkCapacity` | `togetherai.api.compute.checkCapacity` | `read` | Check GPU cluster capacity |
| `compute.createAddon` | `togetherai.api.compute.createAddon` | `destructive` | Instance Cluster Add On Service_Create |
| `compute.createCluster` | `togetherai.api.compute.createCluster` | `destructive` | Create a GPU cluster |
| `compute.createRemediation` | `togetherai.api.compute.createRemediation` | `destructive` | Remediation Service_Create Remediation |
| `compute.createVolume` | `togetherai.api.compute.createVolume` | `destructive` | Create a shared volume |
| `compute.deleteAddon` | `togetherai.api.compute.deleteAddon` | `destructive` | Instance Cluster Add On Service_Delete |
| `compute.deleteCluster` | `togetherai.api.compute.deleteCluster` | `destructive` | Delete GPU cluster by cluster ID |
| `compute.deleteVolume` | `togetherai.api.compute.deleteVolume` | `destructive` | Delete a shared volume by ID |
| `compute.getAddon` | `togetherai.api.compute.getAddon` | `read` | compute.instanceClusterAddOnServiceGet |
| `compute.getCluster` | `togetherai.api.compute.getCluster` | `read` | Get GPU cluster by cluster ID |
| `compute.getRemediation` | `togetherai.api.compute.getRemediation` | `read` | Remediation Service_Get Remediation |
| `compute.getVolume` | `togetherai.api.compute.getVolume` | `read` | Get a shared volume by ID |
| `compute.listAddons` | `togetherai.api.compute.listAddons` | `read` | compute.instanceClusterAddOnServiceList |
| `compute.listClusters` | `togetherai.api.compute.listClusters` | `read` | List all GPU clusters |
| `compute.listPassiveHealthCheckAlerts` | `togetherai.api.compute.listPassiveHealthCheckAlerts` | `read` | List passive health check alerts |
| `compute.listRegions` | `togetherai.api.compute.listRegions` | `read` | List regions and corresponding supported driver versions |
| `compute.listRemediations` | `togetherai.api.compute.listRemediations` | `read` | List remediations |
| `compute.listVolumes` | `togetherai.api.compute.listVolumes` | `read` | List all shared volumes |
| `compute.rejectRemediation` | `togetherai.api.compute.rejectRemediation` | `destructive` | Remediation Service_Reject Remediation |
| `compute.updateAddon` | `togetherai.api.compute.updateAddon` | `destructive` | Instance Cluster Add On Service_Update |
| `compute.updateCluster` | `togetherai.api.compute.updateCluster` | `destructive` | Update a GPU cluster |
| `compute.updateVolume` | `togetherai.api.compute.updateVolume` | `destructive` | Update a shared volume |
| `deployments.create` | `togetherai.api.deployments.create` | `destructive` | Create a new deployment |
| `deployments.createVolume` | `togetherai.api.deployments.createVolume` | `destructive` | Create a new volume |
| `deployments.delete` | `togetherai.api.deployments.delete` | `destructive` | Delete a deployment |
| `deployments.deleteVolume` | `togetherai.api.deployments.deleteVolume` | `destructive` | Delete a volume |
| `deployments.get` | `togetherai.api.deployments.get` | `read` | Get a deployment by ID or name |
| `deployments.getDownloadUrl` | `togetherai.api.deployments.getDownloadUrl` | `read` | Get a file download URL |
| `deployments.getRevision` | `togetherai.api.deployments.getRevision` | `read` | Get the full configuration of a specific revision |
| `deployments.getVolume` | `togetherai.api.deployments.getVolume` | `read` | Get a volume by ID or name |
| `deployments.list` | `togetherai.api.deployments.list` | `read` | Get the list of deployments |
| `deployments.listRevisions` | `togetherai.api.deployments.listRevisions` | `read` | List revision history events of a deployment |
| `deployments.listVolumes` | `togetherai.api.deployments.listVolumes` | `read` | Get the list of project volumes |
| `deployments.rollback` | `togetherai.api.deployments.rollback` | `destructive` | Roll back a deployment to a previous revision |
| `deployments.update` | `togetherai.api.deployments.update` | `destructive` | Update a deployment |
| `deployments.updateVolume` | `togetherai.api.deployments.updateVolume` | `destructive` | Update a volume |
| `embeddings.create` | `togetherai.api.embeddings.create` | `destructive` | Create embedding |
| `files.delete` | `togetherai.api.files.delete` | `destructive` | Delete a file |
| `files.download` | `togetherai.api.files.download` | `read` | Get file contents |
| `files.get` | `togetherai.api.files.get` | `read` | Retrieve file metadata |
| `files.list` | `togetherai.api.files.list` | `read` | List all files |
| `files.upload` | `togetherai.api.files.upload` | `write` | Upload a file |
| `finetune.downloadModel` | `togetherai.api.finetune.downloadModel` | `read` | Download model |
| `fineTunes.cancelJob` | `togetherai.api.fineTunes.cancelJob` | `destructive` | Cancel job |
| `fineTunes.createJob` | `togetherai.api.fineTunes.createJob` | `destructive` | Create job |
| `fineTunes.delete` | `togetherai.api.fineTunes.delete` | `destructive` | Delete a fine-tune job |
| `fineTunes.downloadTokenizedDataset` | `togetherai.api.fineTunes.downloadTokenizedDataset` | `read` | Download tokenized dataset |
| `fineTunes.estimatePrice` | `togetherai.api.fineTunes.estimatePrice` | `read` | Estimate price |
| `fineTunes.get` | `togetherai.api.fineTunes.get` | `read` | List job |
| `fineTunes.getMetrics` | `togetherai.api.fineTunes.getMetrics` | `read` | Get metrics |
| `fineTunes.getModelLimits` | `togetherai.api.fineTunes.getModelLimits` | `read` | Get model limits |
| `fineTunes.list` | `togetherai.api.fineTunes.list` | `read` | List all jobs |
| `fineTunes.listCheckpoints` | `togetherai.api.fineTunes.listCheckpoints` | `read` | List checkpoints |
| `fineTunes.listJobEvents` | `togetherai.api.fineTunes.listJobEvents` | `read` | List job events |
| `fineTunes.listSupportedModels` | `togetherai.api.fineTunes.listSupportedModels` | `read` | List supported models |
| `fineTunes.previewTokenizedData` | `togetherai.api.fineTunes.previewTokenizedData` | `read` | Preview tokenized data |
| `images.create` | `togetherai.api.images.create` | `destructive` | Create image |
| `org.getBillingUsage` | `togetherai.api.org.getBillingUsage` | `read` | Get organization billing usage |
| `organizations.getModel` | `togetherai.api.organizations.getModel` | `read` | Get organization model |
| `organizations.listEndpoints` | `togetherai.api.organizations.listEndpoints` | `read` | List organization endpoints |
| `organizations.listModels` | `togetherai.api.organizations.listModels` | `read` | List organization models |
| `projects.addAdapter` | `togetherai.api.projects.addAdapter` | `destructive` | Add a deployment adapter |
| `projects.cancelRollout` | `togetherai.api.projects.cancelRollout` | `destructive` | Cancel a rollout |
| `projects.createAbExperiment` | `togetherai.api.projects.createAbExperiment` | `destructive` | Create an A/B experiment |
| `projects.createDeployment` | `togetherai.api.projects.createDeployment` | `destructive` | Create a deployment |
| `projects.createEndpoint` | `togetherai.api.projects.createEndpoint` | `destructive` | Create an endpoint |
| `projects.createModel` | `togetherai.api.projects.createModel` | `write` | Create a model |
| `projects.createRemoteModelUpload` | `togetherai.api.projects.createRemoteModelUpload` | `write` | Create a remote model upload |
| `projects.createRollout` | `togetherai.api.projects.createRollout` | `write` | Create a rollout |
| `projects.createShadowExperiment` | `togetherai.api.projects.createShadowExperiment` | `destructive` | Create a shadow experiment |
| `projects.createTarget` | `togetherai.api.projects.createTarget` | `destructive` | Create a shadow experiment target |
| `projects.deleteAbExperiment` | `togetherai.api.projects.deleteAbExperiment` | `destructive` | Delete an A/B experiment |
| `projects.deleteDeployment` | `togetherai.api.projects.deleteDeployment` | `destructive` | Delete a deployment |
| `projects.deleteEndpoint` | `togetherai.api.projects.deleteEndpoint` | `destructive` | Delete an endpoint |
| `projects.deleteModel` | `togetherai.api.projects.deleteModel` | `destructive` | Delete a model |
| `projects.deleteRollout` | `togetherai.api.projects.deleteRollout` | `destructive` | Delete a rollout |
| `projects.deleteShadowExperiment` | `togetherai.api.projects.deleteShadowExperiment` | `destructive` | Delete a shadow experiment |
| `projects.deleteTarget` | `togetherai.api.projects.deleteTarget` | `destructive` | Delete a shadow experiment target |
| `projects.getAbExperiment` | `togetherai.api.projects.getAbExperiment` | `read` | Get an A/B experiment |
| `projects.getAdapter` | `togetherai.api.projects.getAdapter` | `read` | Get a deployment adapter |
| `projects.getDeployment` | `togetherai.api.projects.getDeployment` | `read` | Get a deployment |
| `projects.getEndpoint` | `togetherai.api.projects.getEndpoint` | `read` | Get an endpoint |
| `projects.getEndpointAnalytics` | `togetherai.api.projects.getEndpointAnalytics` | `read` | Get endpoint analytics |
| `projects.getModel` | `togetherai.api.projects.getModel` | `read` | Get a model |
| `projects.getPlacementProfile` | `togetherai.api.projects.getPlacementProfile` | `read` | Get a placement profile |
| `projects.getRemoteModelUpload` | `togetherai.api.projects.getRemoteModelUpload` | `read` | Get a remote model upload |
| `projects.getRevisionByModelType` | `togetherai.api.projects.getRevisionByModelType` | `read` | Get a model volume revision |
| `projects.getRollout` | `togetherai.api.projects.getRollout` | `read` | Get a rollout |
| `projects.getShadowExperiment` | `togetherai.api.projects.getShadowExperiment` | `read` | Get a shadow experiment |
| `projects.getTarget` | `togetherai.api.projects.getTarget` | `read` | Get a shadow experiment target |
| `projects.list` | `togetherai.api.projects.list` | `read` | List available projects |
| `projects.listAbExperiments` | `togetherai.api.projects.listAbExperiments` | `read` | List A/B experiments |
| `projects.listAdapters` | `togetherai.api.projects.listAdapters` | `read` | List deployment adapters |
| `projects.listDeployments` | `togetherai.api.projects.listDeployments` | `read` | List deployments |
| `projects.listEndpointEvents` | `togetherai.api.projects.listEndpointEvents` | `read` | List endpoint events |
| `projects.listEndpoints` | `togetherai.api.projects.listEndpoints` | `read` | List endpoints |
| `projects.listModelFiles` | `togetherai.api.projects.listModelFiles` | `read` | List model files |
| `projects.listModelRevisions` | `togetherai.api.projects.listModelRevisions` | `read` | List model revisions |
| `projects.listModels` | `togetherai.api.projects.listModels` | `read` | List project models |
| `projects.listPlacementProfiles` | `togetherai.api.projects.listPlacementProfiles` | `read` | List placement profiles |
| `projects.listRemoteModelUploadEvents` | `togetherai.api.projects.listRemoteModelUploadEvents` | `read` | List remote model upload events |
| `projects.listRemoteModelUploads` | `togetherai.api.projects.listRemoteModelUploads` | `read` | List remote model uploads |
| `projects.listRollouts` | `togetherai.api.projects.listRollouts` | `read` | List endpoint rollouts |
| `projects.listShadowExperiments` | `togetherai.api.projects.listShadowExperiments` | `read` | List shadow experiments |
| `projects.listTargets` | `togetherai.api.projects.listTargets` | `read` | List shadow experiment targets |
| `projects.pauseRollout` | `togetherai.api.projects.pauseRollout` | `destructive` | Pause a rollout |
| `projects.previewRolloutDefaults` | `togetherai.api.projects.previewRolloutDefaults` | `read` | Preview rollout defaults |
| `projects.promoteRollout` | `togetherai.api.projects.promoteRollout` | `destructive` | Promote a rollout |
| `projects.removeAdapter` | `togetherai.api.projects.removeAdapter` | `destructive` | Remove a deployment adapter |
| `projects.resumeRollout` | `togetherai.api.projects.resumeRollout` | `destructive` | Resume a rollout |
| `projects.startRollout` | `togetherai.api.projects.startRollout` | `destructive` | Start a rollout |
| `projects.updateAbExperiment` | `togetherai.api.projects.updateAbExperiment` | `destructive` | Update an A/B experiment |
| `projects.updateAdapter` | `togetherai.api.projects.updateAdapter` | `destructive` | Update a deployment adapter |
| `projects.updateDeployment` | `togetherai.api.projects.updateDeployment` | `destructive` | Update a deployment |
| `projects.updateEndpoint` | `togetherai.api.projects.updateEndpoint` | `destructive` | Update an endpoint |
| `projects.updateModel` | `togetherai.api.projects.updateModel` | `write` | Update a model |
| `projects.updateShadowExperiment` | `togetherai.api.projects.updateShadowExperiment` | `destructive` | Update a shadow experiment |
| `projects.updateTarget` | `togetherai.api.projects.updateTarget` | `destructive` | Update a shadow experiment target |
| `public.getInferenceInstanceType` | `togetherai.api.public.getInferenceInstanceType` | `read` | Get an inference instance type |
| `public.listEndpoints` | `togetherai.api.public.listEndpoints` | `read` | List public endpoints |
| `public.listInferenceInstanceTypes` | `togetherai.api.public.listInferenceInstanceTypes` | `read` | List inference instance types |
| `queue.cancelJob` | `togetherai.api.queue.cancelJob` | `destructive` | Cancel a queued job |
| `queue.clear` | `togetherai.api.queue.clear` | `destructive` | Clear a model's pending jobs |
| `queue.getJobStatus` | `togetherai.api.queue.getJobStatus` | `read` | Get job status |
| `queue.getMetrics` | `togetherai.api.queue.getMetrics` | `read` | Get queue metrics |
| `queue.submitJob` | `togetherai.api.queue.submitJob` | `destructive` | Submit a queued job |
| `rerank.rank` | `togetherai.api.rerank.rank` | `destructive` | Create a rerank request |
| `responses.create` | `togetherai.api.responses.create` | `destructive` | Create response |
| `rl.createInferenceCheckpoint` | `togetherai.api.rl.createInferenceCheckpoint` | `destructive` | Create inference checkpoint |
| `rl.createModelResources` | `togetherai.api.rl.createModelResources` | `destructive` | Create model resources |
| `rl.createTrainingCheckpoint` | `togetherai.api.rl.createTrainingCheckpoint` | `destructive` | Save training checkpoint |
| `rl.customForwardBackward` | `togetherai.api.rl.customForwardBackward` | `destructive` | Custom forward-backward pass |
| `rl.downloadCheckpoint` | `togetherai.api.rl.downloadCheckpoint` | `read` | Download checkpoint |
| `rl.estimateModelResourcesCost` | `togetherai.api.rl.estimateModelResourcesCost` | `read` | Estimate on-demand model resource cost |
| `rl.estimateRollout` | `togetherai.api.rl.estimateRollout` | `read` | Estimate rollout time and price |
| `rl.extendModelResourcesExpiry` | `togetherai.api.rl.extendModelResourcesExpiry` | `destructive` | Extend model resources expiry |
| `rl.forwardBackward` | `togetherai.api.rl.forwardBackward` | `destructive` | Forward-backward pass |
| `rl.getCheckpoint` | `togetherai.api.rl.getCheckpoint` | `read` | Get checkpoint |
| `rl.getCustomForwardBackwardOperation` | `togetherai.api.rl.getCustomForwardBackwardOperation` | `read` | Get custom forward-backward operation |
| `rl.getForwardBackwardOperation` | `togetherai.api.rl.getForwardBackwardOperation` | `read` | Get forward-backward operation |
| `rl.getInferenceCheckpointOperation` | `togetherai.api.rl.getInferenceCheckpointOperation` | `read` | Get inference checkpoint operation |
| `rl.getModelResources` | `togetherai.api.rl.getModelResources` | `read` | Get model resources |
| `rl.getOptimStepOperation` | `togetherai.api.rl.getOptimStepOperation` | `read` | Get optim-step operation |
| `rl.getSample` | `togetherai.api.rl.getSample` | `read` | Get sample operation |
| `rl.getTrainingCheckpointOperation` | `togetherai.api.rl.getTrainingCheckpointOperation` | `read` | Get save training checkpoint operation |
| `rl.getTrainingSession` | `togetherai.api.rl.getTrainingSession` | `read` | Get training session |
| `rl.getWeightsSyncOperation` | `togetherai.api.rl.getWeightsSyncOperation` | `read` | Get weights-sync operation |
| `rl.listCheckpoints` | `togetherai.api.rl.listCheckpoints` | `read` | List checkpoints |
| `rl.listModelResources` | `togetherai.api.rl.listModelResources` | `read` | List model resources |
| `rl.listSupportedModels` | `togetherai.api.rl.listSupportedModels` | `read` | List supported models |
| `rl.listTrainingSessions` | `togetherai.api.rl.listTrainingSessions` | `read` | List training sessions |
| `rl.optimStep` | `togetherai.api.rl.optimStep` | `destructive` | Optimizer step |
| `rl.sample` | `togetherai.api.rl.sample` | `destructive` | Sample |
| `rl.startTrainingSession` | `togetherai.api.rl.startTrainingSession` | `destructive` | Create training session |
| `rl.stopModelResources` | `togetherai.api.rl.stopModelResources` | `destructive` | Stop model resources |
| `rl.stopTrainingSession` | `togetherai.api.rl.stopTrainingSession` | `destructive` | Stop training session |
| `rl.updateTrainingSession` | `togetherai.api.rl.updateTrainingSession` | `destructive` | Update a training session |
| `rl.weightsSync` | `togetherai.api.rl.weightsSync` | `destructive` | Weights sync |
| `shaping.cancelJob` | `togetherai.api.shaping.cancelJob` | `destructive` | Cancel shaping job |
| `shaping.createQuantizationJob` | `togetherai.api.shaping.createQuantizationJob` | `destructive` | Prepare a fine-tuned model for FP4 inference |
| `shaping.estimateQuantizationJob` | `togetherai.api.shaping.estimateQuantizationJob` | `read` | Estimate FP4 preparation cost |
| `shaping.getEvents` | `togetherai.api.shaping.getEvents` | `read` | List shaping job events |
| `shaping.getJob` | `togetherai.api.shaping.getJob` | `read` | Get shaping job |
| `shaping.listJobs` | `togetherai.api.shaping.listJobs` | `read` | List shaping jobs |
| `supportedModels.get` | `togetherai.api.supportedModels.get` | `read` | Get a supported model |
| `supportedModels.list` | `togetherai.api.supportedModels.list` | `read` | List supported models |
| `videos.create` | `togetherai.api.videos.create` | `destructive` | Create video |
| `videos.get` | `togetherai.api.videos.get` | `read` | Fetch video metadata |
| `voices.list` | `togetherai.api.voices.list` | `read` | Fetch available voices for each model |

## Auth

API key from Together AI project settings.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/togetherai

## License

Apache-2.0
