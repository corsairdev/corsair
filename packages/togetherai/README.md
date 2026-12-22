# @corsair-dev/togetherai

Run Together AI inference, exchange files, fine-tune models and manage endpoints, batches, compute and rollouts.

## Install

```bash
pnpm add @corsair-dev/togetherai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getIdentity` | `togetherai.api.account.getIdentity` | `read` | Returns identity information for the authenticated caller. |
| `audio.synthesizeSpeech` | `togetherai.api.audio.synthesizeSpeech` | `destructive` | Generate audio from input text. |
| `audio.transcribe` | `togetherai.api.audio.transcribe` | `destructive` | Transcribes audio into text. |
| `audio.translate` | `togetherai.api.audio.translate` | `destructive` | Translates audio into English. |
| `batches.cancel` | `togetherai.api.batches.cancel` | `destructive` | Cancel a batch job by ID. |
| `batches.create` | `togetherai.api.batches.create` | `destructive` | Create a new batch job with the given input file and endpoint. |
| `batches.get` | `togetherai.api.batches.get` | `read` | Get details of a batch job by ID. |
| `batches.list` | `togetherai.api.batches.list` | `read` | List all batch jobs for the authenticated user. |
| `billing.getUsage` | `togetherai.api.billing.getUsage` | `read` | Returns billing usage for the project associated with the authentication token. |
| `chat.complete` | `togetherai.api.chat.complete` | `destructive` | Generate a model response for a given chat conversation. |
| `completions.create` | `togetherai.api.completions.create` | `destructive` | Generate text completions for a given prompt using a language, code, or image model. |
| `compute.approveRemediation` | `togetherai.api.compute.approveRemediation` | `destructive` | Approves a pending remediation. |
| `compute.cancelRemediation` | `togetherai.api.compute.cancelRemediation` | `destructive` | Cancels a pending remediation. |
| `compute.checkCapacity` | `togetherai.api.compute.checkCapacity` | `read` | Check whether a GPU cluster of a given size fits on available capacity before you create or resize it. |
| `compute.createAddon` | `togetherai.api.compute.createAddon` | `destructive` | Create addon for compute. |
| `compute.createCluster` | `togetherai.api.compute.createCluster` | `destructive` | Create an Instant Cluster on Together's high-performance GPU clusters. |
| `compute.createRemediation` | `togetherai.api.compute.createRemediation` | `destructive` | Creates a new remediation for an instance. |
| `compute.createVolume` | `togetherai.api.compute.createVolume` | `destructive` | Instant Clusters supports long-lived, resizable in-DC shared storage with user data persistence. |
| `compute.deleteAddon` | `togetherai.api.compute.deleteAddon` | `destructive` | Delete addon for compute. |
| `compute.deleteCluster` | `togetherai.api.compute.deleteCluster` | `destructive` | Delete a GPU cluster by cluster ID. |
| `compute.deleteVolume` | `togetherai.api.compute.deleteVolume` | `destructive` | Permanently delete a shared volume and the data it holds. |
| `compute.getAddon` | `togetherai.api.compute.getAddon` | `read` | Get addon for compute. |
| `compute.getCluster` | `togetherai.api.compute.getCluster` | `read` | Retrieve information about a specific GPU cluster. |
| `compute.getRemediation` | `togetherai.api.compute.getRemediation` | `read` | Retrieve the status of a specific remdiation on a specific instance in a specific cluster. |
| `compute.getVolume` | `togetherai.api.compute.getVolume` | `read` | Retrieve information about a specific shared volume. |
| `compute.listAddons` | `togetherai.api.compute.listAddons` | `read` | List addons for compute. |
| `compute.listClusters` | `togetherai.api.compute.listClusters` | `read` | List all GPU clusters. |
| `compute.listPassiveHealthCheckAlerts` | `togetherai.api.compute.listPassiveHealthCheckAlerts` | `read` | Lists passive health check alerts. |
| `compute.listRegions` | `togetherai.api.compute.listRegions` | `read` | List regions and corresponding supported driver versions. |
| `compute.listRemediations` | `togetherai.api.compute.listRemediations` | `read` | Lists remediations for an instance or cluster. |
| `compute.listVolumes` | `togetherai.api.compute.listVolumes` | `read` | List all shared volumes. |
| `compute.rejectRemediation` | `togetherai.api.compute.rejectRemediation` | `destructive` | Rejects a pending remediation. |
| `compute.updateAddon` | `togetherai.api.compute.updateAddon` | `destructive` | Update addon for compute. |
| `compute.updateCluster` | `togetherai.api.compute.updateCluster` | `destructive` | Update the configuration of an existing GPU cluster. |
| `compute.updateVolume` | `togetherai.api.compute.updateVolume` | `destructive` | Update the configuration of an existing shared volume. |
| `deployments.create` | `togetherai.api.deployments.create` | `destructive` | Create a new deployment with specified configuration. |
| `deployments.createVolume` | `togetherai.api.deployments.createVolume` | `destructive` | Create a new volume to preload files in deployments. |
| `deployments.delete` | `togetherai.api.deployments.delete` | `destructive` | Delete an existing deployment. |
| `deployments.deleteVolume` | `togetherai.api.deployments.deleteVolume` | `destructive` | Delete an existing volume. |
| `deployments.get` | `togetherai.api.deployments.get` | `read` | Retrieve details of a specific deployment by its ID or name. |
| `deployments.getDownloadUrl` | `togetherai.api.deployments.getDownloadUrl` | `read` | Create a signed URL for downloading a deployment storage file. |
| `deployments.getRevision` | `togetherai.api.deployments.getRevision` | `read` | Returns the deployment configuration defined by the specified revision. |
| `deployments.getVolume` | `togetherai.api.deployments.getVolume` | `read` | Retrieve details of a specific volume by its ID or name. |
| `deployments.list` | `togetherai.api.deployments.list` | `read` | Get a list of all deployments in your project. |
| `deployments.listLogs` | `togetherai.api.deployments.listLogs` | `read` | Retrieve the deployment’s logs, optionally filtered by replica, image version or revision. |
| `deployments.listRevisions` | `togetherai.api.deployments.listRevisions` | `read` | Returns the revision history of the deployment, in descending order. |
| `deployments.listVolumes` | `togetherai.api.deployments.listVolumes` | `read` | Retrieve all volumes in your project. |
| `deployments.rollback` | `togetherai.api.deployments.rollback` | `destructive` | Re-applies the spec of a previous revision. |
| `deployments.update` | `togetherai.api.deployments.update` | `destructive` | Update an existing deployment configuration. |
| `deployments.updateVolume` | `togetherai.api.deployments.updateVolume` | `destructive` | Update an existing volume's configuration or contents. |
| `embeddings.create` | `togetherai.api.embeddings.create` | `destructive` | Generate vector embeddings for one or more text inputs. |
| `files.delete` | `togetherai.api.files.delete` | `destructive` | Delete a previously uploaded data file. |
| `files.download` | `togetherai.api.files.download` | `read` | Get the contents of a single uploaded data file. |
| `files.get` | `togetherai.api.files.get` | `read` | Retrieve the metadata for a single uploaded data file. |
| `files.list` | `togetherai.api.files.list` | `read` | List the metadata for all uploaded data files. |
| `files.upload` | `togetherai.api.files.upload` | `write` | Upload a file with specified purpose, file name, and file type. |
| `fineTunes.cancelJob` | `togetherai.api.fineTunes.cancelJob` | `destructive` | Cancel a currently running fine-tuning job. |
| `fineTunes.createJob` | `togetherai.api.fineTunes.createJob` | `destructive` | Create a fine-tuning job with the provided model and training data. |
| `fineTunes.delete` | `togetherai.api.fineTunes.delete` | `destructive` | Delete a fine-tuning job. |
| `fineTunes.downloadTokenizedDataset` | `togetherai.api.fineTunes.downloadTokenizedDataset` | `read` | Get a presigned URL for the tokenized dataset archive generated for a fine-tune job. |
| `fineTunes.estimatePrice` | `togetherai.api.fineTunes.estimatePrice` | `read` | Estimate the price of a fine-tuning job. |
| `fineTunes.get` | `togetherai.api.fineTunes.get` | `read` | List the metadata for a single fine-tuning job. |
| `fineTunes.getMetrics` | `togetherai.api.fineTunes.getMetrics` | `read` | Retrieves recorded training metrics for a fine-tuning job in chronological order. |
| `fineTunes.getModelLimits` | `togetherai.api.fineTunes.getModelLimits` | `read` | Get model limits for a specific fine-tuning model. |
| `fineTunes.list` | `togetherai.api.fineTunes.list` | `read` | List the metadata for all fine-tuning jobs. |
| `fineTunes.listCheckpoints` | `togetherai.api.fineTunes.listCheckpoints` | `read` | List the checkpoints for a single fine-tuning job. |
| `fineTunes.listJobEvents` | `togetherai.api.fineTunes.listJobEvents` | `read` | List the events for a single fine-tuning job. |
| `fineTunes.listSupportedModels` | `togetherai.api.fineTunes.listSupportedModels` | `read` | List models supported for fine-tuning. |
| `fineTunes.previewTokenizedData` | `togetherai.api.fineTunes.previewTokenizedData` | `read` | Preview how sampled rows from a fine-tuning training file will be tokenized before packing. |
| `images.create` | `togetherai.api.images.create` | `destructive` | Use an image model to generate an image for a given prompt. |
| `org.getBillingUsage` | `togetherai.api.org.getBillingUsage` | `read` | Returns an organization's billing usage for a month as cost-annotated line items grouped into time windows. |
| `organizations.getModel` | `togetherai.api.organizations.getModel` | `read` | Retrieves a custom model shared with every project in the specified organization, regardless of which project owns it. |
| `organizations.listEndpoints` | `togetherai.api.organizations.listEndpoints` | `read` | Lists endpoints shared with every project in the specified organization. |
| `organizations.listModels` | `togetherai.api.organizations.listModels` | `read` | Lists custom models shared with every project in the specified organization. |
| `projects.addAdapter` | `togetherai.api.projects.addAdapter` | `destructive` | Attaches a LoRA adapter to a deployment. |
| `projects.cancelRollout` | `togetherai.api.projects.cancelRollout` | `destructive` | Cancels a running, pausing, paused, system-paused, or stabilizing rollout by freezing the current traffic split into standing weights. |
| `projects.createAbExperiment` | `togetherai.api.projects.createAbExperiment` | `destructive` | Creates a managed control/variant split across two to 20 deployments under the same endpoint. |
| `projects.createDeployment` | `togetherai.api.projects.createDeployment` | `destructive` | Creates a model deployment under an endpoint. |
| `projects.createEndpoint` | `togetherai.api.projects.createEndpoint` | `destructive` | Creates a stable, inference-addressable endpoint. |
| `projects.createModel` | `togetherai.api.projects.createModel` | `write` | Registers a custom model resource in the project. |
| `projects.createRemoteModelUpload` | `togetherai.api.projects.createRemoteModelUpload` | `write` | Starts an asynchronous job that imports model files from Hugging Face or a presigned URL into a registered model and creates a model revision when the import completes. |
| `projects.createRollout` | `togetherai.api.projects.createRollout` | `write` | Creates a rollout in the pending state without shifting traffic. |
| `projects.createShadowExperiment` | `togetherai.api.projects.createShadowExperiment` | `destructive` | Creates an experiment that mirrors a sampled portion of endpoint traffic to one or more target deployments without returning their responses to clients. |
| `projects.createTarget` | `togetherai.api.projects.createTarget` | `destructive` | Adds a deployment under the same endpoint as a target for mirrored requests. |
| `projects.deleteAbExperiment` | `togetherai.api.projects.deleteAbExperiment` | `destructive` | Deletes an A/B experiment and removes its managed traffic split. |
| `projects.deleteDeployment` | `togetherai.api.projects.deleteDeployment` | `destructive` | Permanently deletes a deployment from its endpoint. |
| `projects.deleteEndpoint` | `togetherai.api.projects.deleteEndpoint` | `destructive` | Permanently deletes an endpoint. |
| `projects.deleteModel` | `togetherai.api.projects.deleteModel` | `destructive` | Permanently deletes a custom model resource. |
| `projects.deleteRollout` | `togetherai.api.projects.deleteRollout` | `destructive` | Deletes a rollout record. |
| `projects.deleteShadowExperiment` | `togetherai.api.projects.deleteShadowExperiment` | `destructive` | Deletes a shadow experiment and its target records. |
| `projects.deleteTarget` | `togetherai.api.projects.deleteTarget` | `destructive` | Removes a target from a shadow experiment without deleting the underlying deployment. |
| `projects.getAbExperiment` | `togetherai.api.projects.getAbExperiment` | `read` | Retrieves an A/B experiment and its participating deployments, roles, and traffic percentages. |
| `projects.getAdapter` | `togetherai.api.projects.getAdapter` | `read` | Gets an adapter attachment by its dad_ id and returns its per-cluster load state. |
| `projects.getDeployment` | `togetherai.api.projects.getDeployment` | `read` | Retrieves a deployment's desired configuration, placement, runtime information, and current provisioning status. |
| `projects.getEndpoint` | `togetherai.api.projects.getEndpoint` | `read` | Retrieves an endpoint and lightweight summaries of the deployments attached to it. |
| `projects.getEndpointAnalytics` | `togetherai.api.projects.getEndpointAnalytics` | `read` | Returns aggregated request, token, latency, throughput, error, and resource-utilization metrics for an endpoint over a time range. |
| `projects.getModel` | `togetherai.api.projects.getModel` | `read` | Retrieves a custom model's metadata, visibility, weight information, and base-model relationship. |
| `projects.getPlacementProfile` | `togetherai.api.projects.getPlacementProfile` | `read` | Retrieves a reusable placement profile and its ordered region preferences. |
| `projects.getRemoteModelUpload` | `togetherai.api.projects.getRemoteModelUpload` | `read` | Retrieves the status, progress details, retry counts, and timestamps for a remote model import job. |
| `projects.getRevisionByModelType` | `togetherai.api.projects.getRevisionByModelType` | `read` | Retrieves metadata for one immutable revision of a custom model's files. |
| `projects.getRollout` | `togetherai.api.projects.getRollout` | `read` | Retrieves a rollout's strategy, lifecycle state, current traffic percentage, step history, and metric-gate results. |
| `projects.getShadowExperiment` | `togetherai.api.projects.getShadowExperiment` | `read` | Retrieves a shadow experiment, including its sampling strategy and target deployments. |
| `projects.getTarget` | `togetherai.api.projects.getTarget` | `read` | Retrieves one target configured to receive mirrored requests from a shadow experiment. |
| `projects.list` | `togetherai.api.projects.list` | `read` | Retrieve a list of accessible projects. |
| `projects.listAbExperiments` | `togetherai.api.projects.listAbExperiments` | `read` | Lists the managed live-traffic experiments configured for an endpoint. |
| `projects.listAdapters` | `togetherai.api.projects.listAdapters` | `read` | Lists LoRA adapters attached to a deployment with per-cluster load state. |
| `projects.listDeployments` | `togetherai.api.projects.listDeployments` | `read` | Lists the deployments attached to an endpoint, including their model, configuration, scaling settings, placement, and current status. |
| `projects.listEndpointEvents` | `togetherai.api.projects.listEndpointEvents` | `read` | Lists an endpoint's audit and lifecycle events newest first. |
| `projects.listEndpoints` | `togetherai.api.projects.listEndpoints` | `read` | Lists the dedicated inference endpoints owned by the specified project. |
| `projects.listModelFiles` | `togetherai.api.projects.listModelFiles` | `read` | Lists files in the latest or specified revision of a model, including paths, sizes, and content hashes. |
| `projects.listModelRevisions` | `togetherai.api.projects.listModelRevisions` | `read` | Lists the immutable file revisions available for a custom model, newest first. |
| `projects.listModels` | `togetherai.api.projects.listModels` | `read` | Lists custom model resources owned by the specified project. |
| `projects.listPlacementProfiles` | `togetherai.api.projects.listPlacementProfiles` | `read` | Lists reusable, project-visible placement policies that control the regions where deployments may be scheduled. |
| `projects.listRemoteModelUploadEvents` | `togetherai.api.projects.listRemoteModelUploadEvents` | `read` | Lists progress and diagnostic events for a remote model import job. |
| `projects.listRemoteModelUploads` | `togetherai.api.projects.listRemoteModelUploads` | `read` | Lists asynchronous jobs that import model files from Hugging Face or a presigned remote URL. |
| `projects.listRollouts` | `togetherai.api.projects.listRollouts` | `read` | Lists rollout histories for an endpoint. |
| `projects.listShadowExperiments` | `togetherai.api.projects.listShadowExperiments` | `read` | Lists experiments that mirror sampled endpoint traffic to target deployments without affecting client responses. |
| `projects.listTargets` | `togetherai.api.projects.listTargets` | `read` | Lists the deployments that receive mirrored requests from a shadow experiment. |
| `projects.pauseRollout` | `togetherai.api.projects.pauseRollout` | `destructive` | Requests a running or stabilizing rollout to pause and records an optional reason. |
| `projects.previewRolloutDefaults` | `togetherai.api.projects.previewRolloutDefaults` | `read` | Returns the values a create request would pick for any field left unset, plus the capacity context needed to display them, without creating a rollout. |
| `projects.promoteRollout` | `togetherai.api.projects.promoteRollout` | `destructive` | Completes a running or paused rollout immediately by sending all live traffic to the target deployment. |
| `projects.removeAdapter` | `togetherai.api.projects.removeAdapter` | `destructive` | Detaches an adapter attachment by its dad_ id using its row-level etag for optimistic concurrency. |
| `projects.resumeRollout` | `togetherai.api.projects.resumeRollout` | `destructive` | Resumes a pausing, paused, or system-paused rollout from its current step and traffic split. |
| `projects.startRollout` | `togetherai.api.projects.startRollout` | `destructive` | Starts a pending rollout and begins its configured traffic-shifting workflow. |
| `projects.updateAbExperiment` | `togetherai.api.projects.updateAbExperiment` | `destructive` | Updates an experiment's description or member traffic percentages. |
| `projects.updateAdapter` | `togetherai.api.projects.updateAdapter` | `destructive` | Updates the pinned revision of an adapter attachment by its dad_ id using its row-level etag for optimistic concurrency. |
| `projects.updateDeployment` | `togetherai.api.projects.updateDeployment` | `destructive` | Updates mutable deployment fields such as its model, configuration, autoscaling bounds, or LoRA support. |
| `projects.updateEndpoint` | `togetherai.api.projects.updateEndpoint` | `destructive` | Updates mutable endpoint fields such as its endpoint string, visibility, or deployment traffic split. |
| `projects.updateModel` | `togetherai.api.projects.updateModel` | `write` | Updates mutable model metadata such as its inference name, description, base model, or visibility. |
| `projects.updateShadowExperiment` | `togetherai.api.projects.updateShadowExperiment` | `destructive` | Updates a shadow experiment's description or source sampling strategy. |
| `projects.updateTarget` | `togetherai.api.projects.updateTarget` | `destructive` | Updates a shadow target's name, deployment, or description. |
| `public.getInferenceInstanceType` | `togetherai.api.public.getInferenceInstanceType` | `read` | Retrieves the GPU resources, pricing, regional availability, and best-effort capacity headroom for one inference instance type. |
| `public.listEndpoints` | `togetherai.api.public.listEndpoints` | `read` | Lists endpoints that are publicly visible across Together projects. |
| `public.listInferenceInstanceTypes` | `togetherai.api.public.listInferenceInstanceTypes` | `read` | Lists hardware instance types currently available to inference deployments, including GPU resources, pricing, regions, and best-effort capacity headroom. |
| `queue.cancelJob` | `togetherai.api.queue.cancelJob` | `destructive` | Cancel the pending job before it runs. |
| `queue.clear` | `togetherai.api.queue.clear` | `destructive` | Cancel all pending jobs for the given model. |
| `queue.getJobStatus` | `togetherai.api.queue.getJobStatus` | `read` | Poll the current status of a previously submitted job. |
| `queue.getMetrics` | `togetherai.api.queue.getMetrics` | `read` | Get the current queue statistics for a model, including pending and running job counts. |
| `queue.submitJob` | `togetherai.api.queue.submitJob` | `destructive` | Submit a new job to the queue for asynchronous processing. |
| `rerank.rank` | `togetherai.api.rerank.rank` | `destructive` | Rerank a list of documents by relevance to a query. |
| `responses.create` | `togetherai.api.responses.create` | `destructive` | Create a model response using the OpenAI Responses API format, supporting streaming, function calling, custom tools, client-side tool_search, structured outputs, and reasoning. |
| `rl.createInferenceCheckpoint` | `togetherai.api.rl.createInferenceCheckpoint` | `destructive` | Submits an operation that will asynchronously save the current LoRA adapter as an inference checkpoint and upload it to object storage. |
| `rl.createModelResources` | `togetherai.api.rl.createModelResources` | `destructive` | Provisions a standalone model resource that training sessions can attach to. |
| `rl.createTrainingCheckpoint` | `togetherai.api.rl.createTrainingCheckpoint` | `destructive` | Submits an operation that will asynchronously save the full training state (adapter + optimizer + step). |
| `rl.customForwardBackward` | `togetherai.api.rl.customForwardBackward` | `destructive` | Submits a forward-backward pass driven by externally computed gradients of the loss with respect to per-token log-probabilities. |
| `rl.downloadCheckpoint` | `togetherai.api.rl.downloadCheckpoint` | `read` | Returns presigned URLs for downloading a checkpoint's model files. |
| `rl.estimateModelResourcesCost` | `togetherai.api.rl.estimateModelResourcesCost` | `read` | Estimates a model resource's on-demand hourly price without creating it. |
| `rl.estimateRollout` | `togetherai.api.rl.estimateRollout` | `read` | Estimates rollout-only time, generator GPU-hours, billed GPU-hours of the whole model resource, and price for a supported model and GPU type. |
| `rl.extendModelResourcesExpiry` | `togetherai.api.rl.extendModelResourcesExpiry` | `destructive` | Keeps a ready model resource from stopping for inactivity for at least the given number of seconds from now. |
| `rl.forwardBackward` | `togetherai.api.rl.forwardBackward` | `destructive` | Submits a forward-backward pass operation that will asynchronously compute gradients via backpropagation. |
| `rl.getCheckpoint` | `togetherai.api.rl.getCheckpoint` | `read` | Returns metadata for a checkpoint: type, base model, LoRA rank, step, and owning session. |
| `rl.getCustomForwardBackwardOperation` | `togetherai.api.rl.getCustomForwardBackwardOperation` | `read` | Retrieves the current status and result of a custom forward-backward operation. |
| `rl.getForwardBackwardOperation` | `togetherai.api.rl.getForwardBackwardOperation` | `read` | Retrieves the current status and result of a forward-backward operation. |
| `rl.getInferenceCheckpointOperation` | `togetherai.api.rl.getInferenceCheckpointOperation` | `read` | Retrieves the current status and result of an inference checkpoint operation. |
| `rl.getModelResources` | `togetherai.api.rl.getModelResources` | `read` | Gets a model resource by its ID and returns its details. |
| `rl.getOptimStepOperation` | `togetherai.api.rl.getOptimStepOperation` | `read` | Retrieves the current status and result of an optim-step operation. |
| `rl.getSample` | `togetherai.api.rl.getSample` | `read` | Retrieves the current status and result of a sample operation. |
| `rl.getTrainingCheckpointOperation` | `togetherai.api.rl.getTrainingCheckpointOperation` | `read` | Retrieves the current status and result of a save training checkpoint operation. |
| `rl.getTrainingSession` | `togetherai.api.rl.getTrainingSession` | `read` | Gets a training session by its ID and returns its details. |
| `rl.getWeightsSyncOperation` | `togetherai.api.rl.getWeightsSyncOperation` | `read` | Retrieves the current status and result of a weights-sync operation. |
| `rl.listCheckpoints` | `togetherai.api.rl.listCheckpoints` | `read` | Lists training and inference checkpoints owned by the caller, newest first. |
| `rl.listModelResources` | `togetherai.api.rl.listModelResources` | `read` | Lists the caller's model resources. |
| `rl.listSupportedModels` | `togetherai.api.rl.listSupportedModels` | `read` | Returns the models supported by the RL service and their limits for training/sampling operations. |
| `rl.listTrainingSessions` | `togetherai.api.rl.listTrainingSessions` | `read` | Lists all training sessions. |
| `rl.optimStep` | `togetherai.api.rl.optimStep` | `destructive` | Submits an optimizer step operation that will asynchronously apply accumulated gradients to update model parameters. |
| `rl.sample` | `togetherai.api.rl.sample` | `destructive` | Submits a sample operation that will asynchronously generate text completions with logprobs. |
| `rl.startTrainingSession` | `togetherai.api.rl.startTrainingSession` | `destructive` | Creates a training session and returns its details. |
| `rl.stopModelResources` | `togetherai.api.rl.stopModelResources` | `destructive` | Stops the model resource and releases its allocated compute. |
| `rl.stopTrainingSession` | `togetherai.api.rl.stopTrainingSession` | `destructive` | Stops a training session. |
| `rl.updateTrainingSession` | `togetherai.api.rl.updateTrainingSession` | `destructive` | Updates the display name or metadata associated with a training session. |
| `rl.weightsSync` | `togetherai.api.rl.weightsSync` | `destructive` | Submits a weights-sync operation that makes the session's current trained parameters available for sampling. |
| `shaping.cancelJob` | `togetherai.api.shaping.cancelJob` | `destructive` | Request cancellation of a shaping job owned by the caller's project. |
| `shaping.createQuantizationJob` | `togetherai.api.shaping.createQuantizationJob` | `destructive` | Prepares a fine-tuned model for FP4 inference: an adapter is merged into its base model and the result quantized to FP4; a full model is quantized as it is. |
| `shaping.estimateQuantizationJob` | `togetherai.api.shaping.estimateQuantizationJob` | `read` | Reports the price and expected wall-clock time for preparing the model named by model_object_id or the deprecated adapter_object_id without creating a job. |
| `shaping.getEvents` | `togetherai.api.shaping.getEvents` | `read` | List events for a shaping job owned by the caller's project. |
| `shaping.getJob` | `togetherai.api.shaping.getJob` | `read` | Retrieve a shaping job owned by the caller's project. |
| `shaping.listJobs` | `togetherai.api.shaping.listJobs` | `read` | List shaping jobs owned by the caller's project. |
| `supportedModels.get` | `togetherai.api.supportedModels.get` | `read` | Retrieves a Together-hosted base model and the certified model, configuration, hardware, and performance profiles available for deployment. |
| `supportedModels.list` | `togetherai.api.supportedModels.list` | `read` | Lists Together-hosted base models that can be deployed for dedicated inference, together with their capabilities and certified deployment profiles. |
| `videos.create` | `togetherai.api.videos.create` | `destructive` | Start a paid video generation and return the job ID. |
| `videos.get` | `togetherai.api.videos.get` | `read` | Fetch video metadata. |
| `voices.list` | `togetherai.api.voices.list` | `read` | Fetch available voices for each model. |

## Auth

API key from Together AI project settings.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/togetherai

## License

Apache-2.0
