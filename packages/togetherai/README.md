# @corsair-dev/togetherai

Run Together AI inference and inspect your projects, models, files, batches and training jobs.

## Install

```bash
pnpm add @corsair-dev/togetherai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.identity` | `togetherai.api.account.identity` | `read` | Identify the caller |
| `batches.cancelABatchJob` | `togetherai.api.batches.cancelABatchJob` | `destructive` | Cancel a batch job |
| `batches.createABatchJob` | `togetherai.api.batches.createABatchJob` | `destructive` | Create a batch job |
| `batches.getABatchJob` | `togetherai.api.batches.getABatchJob` | `read` | Get a batch job |
| `batches.listBatchJobs` | `togetherai.api.batches.listBatchJobs` | `read` | List batch jobs |
| `chat.complete` | `togetherai.api.chat.complete` | `destructive` | Create chat completion |
| `completions.create` | `togetherai.api.completions.create` | `destructive` | Create completion |
| `compute.capacityServiceCheckCapacity` | `togetherai.api.compute.capacityServiceCheckCapacity` | `read` | Check GPU cluster capacity |
| `compute.gPUClusterServiceGet` | `togetherai.api.compute.gPUClusterServiceGet` | `read` | Get GPU cluster by cluster ID |
| `compute.gPUClusterServiceList` | `togetherai.api.compute.gPUClusterServiceList` | `read` | List all GPU clusters |
| `compute.healthCheckServiceListPassiveHealthCheckAlerts` | `togetherai.api.compute.healthCheckServiceListPassiveHealthCheckAlerts` | `read` | List passive health check alerts |
| `compute.instanceClusterAddOnServiceGet` | `togetherai.api.compute.instanceClusterAddOnServiceGet` | `read` | compute.instanceClusterAddOnServiceGet |
| `compute.instanceClusterAddOnServiceList` | `togetherai.api.compute.instanceClusterAddOnServiceList` | `read` | compute.instanceClusterAddOnServiceList |
| `compute.regionServiceList` | `togetherai.api.compute.regionServiceList` | `read` | List regions and corresponding supported driver versions |
| `compute.sharedVolumeServiceGet` | `togetherai.api.compute.sharedVolumeServiceGet` | `read` | Get a shared volume by ID |
| `compute.sharedVolumeServiceList` | `togetherai.api.compute.sharedVolumeServiceList` | `read` | List all shared volumes |
| `embeddings.embeddings` | `togetherai.api.embeddings.embeddings` | `destructive` | Create embedding |
| `files.deleteAFile` | `togetherai.api.files.deleteAFile` | `destructive` | Delete a file |
| `files.listAllFiles` | `togetherai.api.files.listAllFiles` | `read` | List all files |
| `files.retrieveFileMetadata` | `togetherai.api.files.retrieveFileMetadata` | `read` | Retrieve file metadata |
| `fineTunes.cancelJob` | `togetherai.api.fineTunes.cancelJob` | `destructive` | Cancel job |
| `fineTunes.getMetrics` | `togetherai.api.fineTunes.getMetrics` | `read` | Get metrics |
| `fineTunes.getModelLimits` | `togetherai.api.fineTunes.getModelLimits` | `read` | Get model limits |
| `fineTunes.listAllJobs` | `togetherai.api.fineTunes.listAllJobs` | `read` | List all jobs |
| `fineTunes.listCheckpoints` | `togetherai.api.fineTunes.listCheckpoints` | `read` | List checkpoints |
| `fineTunes.listJob` | `togetherai.api.fineTunes.listJob` | `read` | List job |
| `fineTunes.listJobEvents` | `togetherai.api.fineTunes.listJobEvents` | `read` | List job events |
| `fineTunes.listSupportedModels` | `togetherai.api.fineTunes.listSupportedModels` | `read` | List supported models |
| `images.createImage` | `togetherai.api.images.createImage` | `destructive` | Create image |
| `projects.aBExperimentServiceGetABExperiment` | `togetherai.api.projects.aBExperimentServiceGetABExperiment` | `read` | Get an A/B experiment |
| `projects.aBExperimentServiceListABExperiments` | `togetherai.api.projects.aBExperimentServiceListABExperiments` | `read` | List A/B experiments |
| `projects.endpointServiceGetEndpoint` | `togetherai.api.projects.endpointServiceGetEndpoint` | `read` | Get an endpoint |
| `projects.endpointServiceGetEndpointAnalytics` | `togetherai.api.projects.endpointServiceGetEndpointAnalytics` | `read` | Get endpoint analytics |
| `projects.endpointServiceListEndpointEvents` | `togetherai.api.projects.endpointServiceListEndpointEvents` | `read` | List endpoint events |
| `projects.endpointServiceListEndpoints` | `togetherai.api.projects.endpointServiceListEndpoints` | `read` | List endpoints |
| `projects.list` | `togetherai.api.projects.list` | `read` | List available projects |
| `projects.placementProfileServiceGetPlacementProfile` | `togetherai.api.projects.placementProfileServiceGetPlacementProfile` | `read` | Get a placement profile |
| `projects.placementProfileServiceListPlacementProfiles` | `togetherai.api.projects.placementProfileServiceListPlacementProfiles` | `read` | List placement profiles |
| `projects.rolloutServiceGetRollout` | `togetherai.api.projects.rolloutServiceGetRollout` | `read` | Get a rollout |
| `projects.rolloutServiceListRollouts` | `togetherai.api.projects.rolloutServiceListRollouts` | `read` | List endpoint rollouts |
| `projects.shadowExperimentServiceGetShadowExperiment` | `togetherai.api.projects.shadowExperimentServiceGetShadowExperiment` | `read` | Get a shadow experiment |
| `projects.shadowExperimentServiceGetTarget` | `togetherai.api.projects.shadowExperimentServiceGetTarget` | `read` | Get a shadow experiment target |
| `projects.shadowExperimentServiceListShadowExperiments` | `togetherai.api.projects.shadowExperimentServiceListShadowExperiments` | `read` | List shadow experiments |
| `projects.shadowExperimentServiceListTargets` | `togetherai.api.projects.shadowExperimentServiceListTargets` | `read` | List shadow experiment targets |
| `projects.volumeServiceGetModel` | `togetherai.api.projects.volumeServiceGetModel` | `read` | Get a model |
| `projects.volumeServiceGetRevisionByModelType` | `togetherai.api.projects.volumeServiceGetRevisionByModelType` | `read` | Get a model volume revision |
| `projects.volumeServiceListModelRevisions` | `togetherai.api.projects.volumeServiceListModelRevisions` | `read` | List model revisions |
| `projects.volumeServiceListModels` | `togetherai.api.projects.volumeServiceListModels` | `read` | List project models |
| `public.endpointServiceListPublicEndpoints` | `togetherai.api.public.endpointServiceListPublicEndpoints` | `read` | List public endpoints |
| `public.instanceTypeServiceGetInferenceInstanceType` | `togetherai.api.public.instanceTypeServiceGetInferenceInstanceType` | `read` | Get an inference instance type |
| `public.instanceTypeServiceListInferenceInstanceTypes` | `togetherai.api.public.instanceTypeServiceListInferenceInstanceTypes` | `read` | List inference instance types |
| `queue.getQueueJobStatus` | `togetherai.api.queue.getQueueJobStatus` | `read` | Get job status |
| `queue.getQueueMetrics` | `togetherai.api.queue.getQueueMetrics` | `read` | Get queue metrics |
| `rerank.rerank` | `togetherai.api.rerank.rerank` | `destructive` | Create a rerank request |
| `responses.create` | `togetherai.api.responses.create` | `destructive` | Create response |
| `rl.getCheckpoint` | `togetherai.api.rl.getCheckpoint` | `read` | Get checkpoint |
| `rl.getModelResources` | `togetherai.api.rl.getModelResources` | `read` | Get model resources |
| `rl.getTrainingSession` | `togetherai.api.rl.getTrainingSession` | `read` | Get training session |
| `rl.listCheckpoints` | `togetherai.api.rl.listCheckpoints` | `read` | List checkpoints |
| `rl.listModelResources` | `togetherai.api.rl.listModelResources` | `read` | List model resources |
| `rl.listSupportedModels` | `togetherai.api.rl.listSupportedModels` | `read` | List supported models |
| `rl.listTrainingSessions` | `togetherai.api.rl.listTrainingSessions` | `read` | List training sessions |
| `shaping.getShapingEvents` | `togetherai.api.shaping.getShapingEvents` | `read` | List shaping job events |
| `shaping.getShapingJob` | `togetherai.api.shaping.getShapingJob` | `read` | Get shaping job |
| `shaping.listShapingJobs` | `togetherai.api.shaping.listShapingJobs` | `read` | List shaping jobs |
| `supportedModels.supportedModelsServiceGetSupportedModel` | `togetherai.api.supportedModels.supportedModelsServiceGetSupportedModel` | `read` | Get a supported model |
| `supportedModels.supportedModelsServiceListSupportedModels` | `togetherai.api.supportedModels.supportedModelsServiceListSupportedModels` | `read` | List supported models |
| `videos.createVideo` | `togetherai.api.videos.createVideo` | `destructive` | Create video |
| `videos.retrieveVideo` | `togetherai.api.videos.retrieveVideo` | `read` | Fetch video metadata |
| `voices.fetchVoices` | `togetherai.api.voices.fetchVoices` | `read` | Fetch available voices for each model |

## Auth

API key from Together AI project settings.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/togetherai

## License

Apache-2.0
