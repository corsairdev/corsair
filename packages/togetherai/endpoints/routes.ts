export const routes = {
	'projects.listEndpoints': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints',
		description:
			'Lists the dedicated inference endpoints owned by the specified project.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getEndpoint': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{id}',
		description:
			'Retrieves an endpoint and lightweight summaries of the deployments attached to it.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listRollouts': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts',
		description: 'Lists rollout histories for an endpoint.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getRollout': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts/{id}',
		description:
			"Retrieves a rollout's strategy, lifecycle state, current traffic percentage, step history, and metric-gate results.",
		riskLevel: 'read',
		empty: false,
	},
	'projects.listAbExperiments': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/abExperiments',
		description:
			'Lists the managed live-traffic experiments configured for an endpoint.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getAbExperiment': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/abExperiments/{id}',
		description:
			'Retrieves an A/B experiment and its participating deployments, roles, and traffic percentages.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listShadowExperiments': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments',
		description:
			'Lists experiments that mirror sampled endpoint traffic to target deployments without affecting client responses.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getShadowExperiment': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments/{id}',
		description:
			'Retrieves a shadow experiment, including its sampling strategy and target deployments.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listTargets': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments/{experimentId}/targets',
		description:
			'Lists the deployments that receive mirrored requests from a shadow experiment.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getTarget': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments/{experimentId}/targets/{id}',
		description:
			'Retrieves one target configured to receive mirrored requests from a shadow experiment.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getEndpointAnalytics': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{id}/analytics',
		description:
			'Returns aggregated request, token, latency, throughput, error, and resource-utilization metrics for an endpoint over a time range.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listEndpointEvents': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{id}/events',
		description: "Lists an endpoint's audit and lifecycle events newest first.",
		riskLevel: 'read',
		empty: false,
	},
	'projects.listModels': {
		method: 'GET',
		path: '/v2/projects/{projectId}/models',
		description: 'Lists custom model resources owned by the specified project.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getModel': {
		method: 'GET',
		path: '/v2/projects/{projectId}/models/{id}',
		description:
			"Retrieves a custom model's metadata, visibility, weight information, and base-model relationship.",
		riskLevel: 'read',
		empty: false,
	},
	'projects.listPlacementProfiles': {
		method: 'GET',
		path: '/v2/projects/{projectId}/placement-profiles',
		description:
			'Lists reusable, project-visible placement policies that control the regions where deployments may be scheduled.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getPlacementProfile': {
		method: 'GET',
		path: '/v2/projects/{projectId}/placement-profiles/{id}',
		description:
			'Retrieves a reusable placement profile and its ordered region preferences.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listModelRevisions': {
		method: 'GET',
		path: '/v2/projects/{projectId}/models/{id}/revisions',
		description:
			'Lists the immutable file revisions available for a custom model, newest first.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getRevisionByModelType': {
		method: 'GET',
		path: '/v2/projects/{projectId}/models/{id}/revisions/{revisionId}',
		description:
			"Retrieves metadata for one immutable revision of a custom model's files.",
		riskLevel: 'read',
		empty: false,
	},
	'public.listEndpoints': {
		method: 'GET',
		path: '/v2/public/endpoints',
		description:
			'Lists endpoints that are publicly visible across Together projects.',
		riskLevel: 'read',
		empty: false,
	},
	'public.listInferenceInstanceTypes': {
		method: 'GET',
		path: '/v2/public/inference-instance-types',
		description:
			'Lists hardware instance types currently available to inference deployments, including GPU resources, pricing, regions, and best-effort capacity headroom.',
		riskLevel: 'read',
		empty: false,
	},
	'public.getInferenceInstanceType': {
		method: 'GET',
		path: '/v2/public/inference-instance-types/{id}',
		description:
			'Retrieves the GPU resources, pricing, regional availability, and best-effort capacity headroom for one inference instance type.',
		riskLevel: 'read',
		empty: false,
	},
	'supportedModels.list': {
		method: 'GET',
		path: '/v2/supported-models',
		description:
			'Lists Together-hosted base models that can be deployed for dedicated inference, together with their capabilities and certified deployment profiles.',
		riskLevel: 'read',
		empty: false,
	},
	'supportedModels.get': {
		method: 'GET',
		path: '/v2/supported-models/{id}',
		description:
			'Retrieves a Together-hosted base model and the certified model, configuration, hardware, and performance profiles available for deployment.',
		riskLevel: 'read',
		empty: false,
	},
	'voices.list': {
		method: 'GET',
		path: '/v1/voices',
		description: 'Fetch available voices for each model.',
		riskLevel: 'read',
		empty: false,
	},
	'videos.get': {
		method: 'GET',
		path: '/v2/videos/{id}',
		description: 'Fetch video metadata.',
		riskLevel: 'read',
		empty: false,
	},
	'videos.create': {
		method: 'POST',
		path: '/v2/videos',
		description: 'Start a paid video generation and return the job ID.',
		riskLevel: 'destructive',
		empty: false,
	},
	'chat.complete': {
		method: 'POST',
		path: '/v1/chat/completions',
		description: 'Generate a model response for a given chat conversation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'responses.create': {
		method: 'POST',
		path: '/v1/responses',
		description:
			'Create a model response using the OpenAI Responses API format, supporting streaming, function calling, custom tools, client-side tool_search, structured outputs, and reasoning.',
		riskLevel: 'destructive',
		empty: false,
	},
	'completions.create': {
		method: 'POST',
		path: '/v1/completions',
		description:
			'Generate text completions for a given prompt using a language, code, or image model.',
		riskLevel: 'destructive',
		empty: false,
	},
	'embeddings.create': {
		method: 'POST',
		path: '/v1/embeddings',
		description: 'Generate vector embeddings for one or more text inputs.',
		riskLevel: 'destructive',
		empty: false,
	},
	'images.create': {
		method: 'POST',
		path: '/v1/images/generations',
		description: 'Use an image model to generate an image for a given prompt.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.list': {
		method: 'GET',
		path: '/v1/files',
		description: 'List the metadata for all uploaded data files.',
		riskLevel: 'read',
		empty: false,
	},
	'files.get': {
		method: 'GET',
		path: '/v1/files/{id}',
		description: 'Retrieve the metadata for a single uploaded data file.',
		riskLevel: 'read',
		empty: false,
	},
	'files.delete': {
		method: 'DELETE',
		path: '/v1/files/{id}',
		description: 'Delete a previously uploaded data file.',
		riskLevel: 'destructive',
		empty: false,
	},
	'fineTunes.list': {
		method: 'GET',
		path: '/v1/fine-tunes',
		description: 'List the metadata for all fine-tuning jobs.',
		riskLevel: 'read',
		empty: false,
	},
	'fineTunes.get': {
		method: 'GET',
		path: '/v1/fine-tunes/{id}',
		description: 'List the metadata for a single fine-tuning job.',
		riskLevel: 'read',
		empty: false,
	},
	'fineTunes.listJobEvents': {
		method: 'GET',
		path: '/v1/fine-tunes/{id}/events',
		description: 'List the events for a single fine-tuning job.',
		riskLevel: 'read',
		empty: false,
	},
	'fineTunes.listCheckpoints': {
		method: 'GET',
		path: '/v1/fine-tunes/{id}/checkpoints',
		description: 'List the checkpoints for a single fine-tuning job.',
		riskLevel: 'read',
		empty: false,
	},
	'fineTunes.cancelJob': {
		method: 'POST',
		path: '/v1/fine-tunes/{id}/cancel',
		description: 'Cancel a currently running fine-tuning job.',
		riskLevel: 'destructive',
		empty: false,
	},
	'fineTunes.getMetrics': {
		method: 'GET',
		path: '/v1/fine-tunes/{id}/metrics',
		description:
			'Retrieves recorded training metrics for a fine-tuning job in chronological order.',
		riskLevel: 'read',
		empty: false,
	},
	'fineTunes.listSupportedModels': {
		method: 'GET',
		path: '/v1/fine-tunes/models/supported',
		description: 'List models supported for fine-tuning.',
		riskLevel: 'read',
		empty: false,
	},
	'fineTunes.getModelLimits': {
		method: 'GET',
		path: '/v1/fine-tunes/models/limits',
		description: 'Get model limits for a specific fine-tuning model.',
		riskLevel: 'read',
		empty: false,
	},
	'shaping.listJobs': {
		method: 'GET',
		path: '/v1/shaping',
		description: "List shaping jobs owned by the caller's project.",
		riskLevel: 'read',
		empty: false,
	},
	'shaping.getJob': {
		method: 'GET',
		path: '/v1/shaping/{id}',
		description: "Retrieve a shaping job owned by the caller's project.",
		riskLevel: 'read',
		empty: false,
	},
	'shaping.getEvents': {
		method: 'GET',
		path: '/v1/shaping/{id}/events',
		description: "List events for a shaping job owned by the caller's project.",
		riskLevel: 'read',
		empty: false,
	},
	'rerank.rank': {
		method: 'POST',
		path: '/v1/rerank',
		description: 'Rerank a list of documents by relevance to a query.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.listClusters': {
		method: 'GET',
		path: '/v1/compute/clusters',
		description: 'List all GPU clusters.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.getCluster': {
		method: 'GET',
		path: '/v1/compute/clusters/{cluster_id}',
		description: 'Retrieve information about a specific GPU cluster.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.checkCapacity': {
		method: 'GET',
		path: '/v1/compute/clusters/capacity/check',
		description:
			'Check whether a GPU cluster of a given size fits on available capacity before you create or resize it.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.listRegions': {
		method: 'GET',
		path: '/v1/compute/regions',
		description: 'List regions and corresponding supported driver versions.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.listVolumes': {
		method: 'GET',
		path: '/v1/compute/clusters/storage/volumes',
		description: 'List all shared volumes.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.getVolume': {
		method: 'GET',
		path: '/v1/compute/clusters/storage/volumes/{volume_id}',
		description: 'Retrieve information about a specific shared volume.',
		riskLevel: 'read',
		empty: false,
	},
	'batches.list': {
		method: 'GET',
		path: '/v1/batches',
		description: 'List all batch jobs for the authenticated user.',
		riskLevel: 'read',
		empty: false,
	},
	'batches.create': {
		method: 'POST',
		path: '/v1/batches',
		description:
			'Create a new batch job with the given input file and endpoint.',
		riskLevel: 'destructive',
		empty: false,
	},
	'batches.get': {
		method: 'GET',
		path: '/v1/batches/{id}',
		description: 'Get details of a batch job by ID.',
		riskLevel: 'read',
		empty: false,
	},
	'batches.cancel': {
		method: 'POST',
		path: '/v1/batches/{id}/cancel',
		description: 'Cancel a batch job by ID.',
		riskLevel: 'destructive',
		empty: false,
	},
	'queue.getMetrics': {
		method: 'GET',
		path: '/v1/queue/metrics',
		description:
			'Get the current queue statistics for a model, including pending and running job counts.',
		riskLevel: 'read',
		empty: false,
	},
	'queue.getJobStatus': {
		method: 'GET',
		path: '/v1/queue/status',
		description: 'Poll the current status of a previously submitted job.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.listModelResources': {
		method: 'GET',
		path: '/v1/rl/model-resources',
		description: "Lists the caller's model resources.",
		riskLevel: 'read',
		empty: false,
	},
	'rl.getModelResources': {
		method: 'GET',
		path: '/v1/rl/model-resources/{model_resources_id}',
		description: 'Gets a model resource by its ID and returns its details.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.listTrainingSessions': {
		method: 'GET',
		path: '/v1/rl/training-sessions',
		description: 'Lists all training sessions.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.listSupportedModels': {
		method: 'GET',
		path: '/v1/rl/supported-models',
		description:
			'Returns the models supported by the RL service and their limits for training/sampling operations.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.getTrainingSession': {
		method: 'GET',
		path: '/v1/rl/training-sessions/{session_id}',
		description: 'Gets a training session by its ID and returns its details.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.listCheckpoints': {
		method: 'GET',
		path: '/v1/rl/checkpoints',
		description:
			'Lists training and inference checkpoints owned by the caller, newest first.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.getCheckpoint': {
		method: 'GET',
		path: '/v1/rl/checkpoints/{id}',
		description:
			'Returns metadata for a checkpoint: type, base model, LoRA rank, step, and owning session.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.listAddons': {
		method: 'GET',
		path: '/v1/compute/clusters/{cluster_id}/addons',
		description: 'List addons for compute.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.getAddon': {
		method: 'GET',
		path: '/v1/compute/clusters/{cluster_id}/addons/{addon_id}',
		description: 'Get addon for compute.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.listPassiveHealthCheckAlerts': {
		method: 'GET',
		path: '/v1/compute/passive_health_check_alerts',
		description: 'Lists passive health check alerts.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.list': {
		method: 'GET',
		path: '/v1/projects',
		description: 'Retrieve a list of accessible projects.',
		riskLevel: 'read',
		empty: false,
	},
	'account.getIdentity': {
		method: 'GET',
		path: '/v3/whoami',
		description: 'Returns identity information for the authenticated caller.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listEndpoints': {
		method: 'GET',
		path: '/v2/organizations/{organizationId}/endpoints',
		description:
			'Lists endpoints shared with every project in the specified organization.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listModels': {
		method: 'GET',
		path: '/v2/organizations/{organizationId}/models',
		description:
			'Lists custom models shared with every project in the specified organization.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getModel': {
		method: 'GET',
		path: '/v2/organizations/{organizationId}/models/{modelId}',
		description:
			'Retrieves a custom model shared with every project in the specified organization, regardless of which project owns it.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.createEndpoint': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints',
		description: 'Creates a stable, inference-addressable endpoint.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.updateEndpoint': {
		method: 'PATCH',
		path: '/v2/projects/{projectId}/endpoints/{id}',
		description:
			'Updates mutable endpoint fields such as its endpoint string, visibility, or deployment traffic split.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.deleteEndpoint': {
		method: 'DELETE',
		path: '/v2/projects/{projectId}/endpoints/{id}',
		description: 'Permanently deletes an endpoint.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.listDeployments': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments',
		description:
			'Lists the deployments attached to an endpoint, including their model, configuration, scaling settings, placement, and current status.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.createDeployment': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments',
		description: 'Creates a model deployment under an endpoint.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.updateDeployment': {
		method: 'PATCH',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments/{id}',
		description:
			'Updates mutable deployment fields such as its model, configuration, autoscaling bounds, or LoRA support.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.getDeployment': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments/{id}',
		description:
			"Retrieves a deployment's desired configuration, placement, runtime information, and current provisioning status.",
		riskLevel: 'read',
		empty: false,
	},
	'projects.deleteDeployment': {
		method: 'DELETE',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments/{id}',
		description: 'Permanently deletes a deployment from its endpoint.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.listAdapters': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments/{deploymentId}/adapters',
		description:
			'Lists LoRA adapters attached to a deployment with per-cluster load state.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.addAdapter': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments/{deploymentId}/adapters',
		description: 'Attaches a LoRA adapter to a deployment.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.getAdapter': {
		method: 'GET',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments/{deploymentId}/adapters/{id}',
		description:
			'Gets an adapter attachment by its dad_ id and returns its per-cluster load state.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.removeAdapter': {
		method: 'DELETE',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments/{deploymentId}/adapters/{id}',
		description:
			'Detaches an adapter attachment by its dad_ id using its row-level etag for optimistic concurrency.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.updateAdapter': {
		method: 'PATCH',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/deployments/{deploymentId}/adapters/{id}',
		description:
			'Updates the pinned revision of an adapter attachment by its dad_ id using its row-level etag for optimistic concurrency.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.createRollout': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts',
		description:
			'Creates a rollout in the pending state without shifting traffic.',
		riskLevel: 'write',
		empty: false,
	},
	'projects.previewRolloutDefaults': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts/preview-defaults',
		description:
			'Returns the values a create request would pick for any field left unset, plus the capacity context needed to display them, without creating a rollout.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.deleteRollout': {
		method: 'DELETE',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts/{id}',
		description: 'Deletes a rollout record.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.startRollout': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts/{id}/start',
		description:
			'Starts a pending rollout and begins its configured traffic-shifting workflow.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.pauseRollout': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts/{id}/pause',
		description:
			'Requests a running or stabilizing rollout to pause and records an optional reason.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.resumeRollout': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts/{id}/resume',
		description:
			'Resumes a pausing, paused, or system-paused rollout from its current step and traffic split.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.cancelRollout': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts/{id}/cancel',
		description:
			'Cancels a running, pausing, paused, system-paused, or stabilizing rollout by freezing the current traffic split into standing weights.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.promoteRollout': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/rollouts/{id}/promote',
		description:
			'Completes a running or paused rollout immediately by sending all live traffic to the target deployment.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.createAbExperiment': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/abExperiments',
		description:
			'Creates a managed control/variant split across two to 20 deployments under the same endpoint.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.updateAbExperiment': {
		method: 'PATCH',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/abExperiments/{id}',
		description:
			"Updates an experiment's description or member traffic percentages.",
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.deleteAbExperiment': {
		method: 'DELETE',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/abExperiments/{id}',
		description:
			'Deletes an A/B experiment and removes its managed traffic split.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.createShadowExperiment': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments',
		description:
			'Creates an experiment that mirrors a sampled portion of endpoint traffic to one or more target deployments without returning their responses to clients.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.updateShadowExperiment': {
		method: 'PATCH',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments/{id}',
		description:
			"Updates a shadow experiment's description or source sampling strategy.",
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.deleteShadowExperiment': {
		method: 'DELETE',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments/{id}',
		description: 'Deletes a shadow experiment and its target records.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.createTarget': {
		method: 'POST',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments/{experimentId}/targets',
		description:
			'Adds a deployment under the same endpoint as a target for mirrored requests.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.updateTarget': {
		method: 'PATCH',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments/{experimentId}/targets/{id}',
		description: "Updates a shadow target's name, deployment, or description.",
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.deleteTarget': {
		method: 'DELETE',
		path: '/v2/projects/{projectId}/endpoints/{endpointId}/shadowExperiments/{experimentId}/targets/{id}',
		description:
			'Removes a target from a shadow experiment without deleting the underlying deployment.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.createModel': {
		method: 'POST',
		path: '/v2/projects/{projectId}/models',
		description: 'Registers a custom model resource in the project.',
		riskLevel: 'write',
		empty: false,
	},
	'projects.deleteModel': {
		method: 'DELETE',
		path: '/v2/projects/{projectId}/models/{id}',
		description: 'Permanently deletes a custom model resource.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.updateModel': {
		method: 'PATCH',
		path: '/v2/projects/{projectId}/models/{id}',
		description:
			'Updates mutable model metadata such as its inference name, description, base model, or visibility.',
		riskLevel: 'write',
		empty: false,
	},
	'projects.listModelFiles': {
		method: 'GET',
		path: '/v2/projects/{projectId}/models/{id}/files',
		description:
			'Lists files in the latest or specified revision of a model, including paths, sizes, and content hashes.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listRemoteModelUploads': {
		method: 'GET',
		path: '/v2/projects/{projectId}/models/uploads',
		description:
			'Lists asynchronous jobs that import model files from Hugging Face or a presigned remote URL.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.createRemoteModelUpload': {
		method: 'POST',
		path: '/v2/projects/{projectId}/models/uploads',
		description:
			'Starts an asynchronous job that imports model files from Hugging Face or a presigned URL into a registered model and creates a model revision when the import completes.',
		riskLevel: 'write',
		empty: false,
	},
	'projects.getRemoteModelUpload': {
		method: 'GET',
		path: '/v2/projects/{projectId}/models/uploads/{id}',
		description:
			'Retrieves the status, progress details, retry counts, and timestamps for a remote model import job.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listRemoteModelUploadEvents': {
		method: 'GET',
		path: '/v2/projects/{projectId}/models/uploads/{id}/events',
		description:
			'Lists progress and diagnostic events for a remote model import job.',
		riskLevel: 'read',
		empty: false,
	},
	'deployments.listVolumes': {
		method: 'GET',
		path: '/v1/deployments/storage/volumes',
		description: 'Retrieve all volumes in your project.',
		riskLevel: 'read',
		empty: false,
	},
	'deployments.createVolume': {
		method: 'POST',
		path: '/v1/deployments/storage/volumes',
		description: 'Create a new volume to preload files in deployments.',
		riskLevel: 'destructive',
		empty: false,
	},
	'deployments.deleteVolume': {
		method: 'DELETE',
		path: '/v1/deployments/storage/volumes/{id}',
		description: 'Delete an existing volume.',
		riskLevel: 'destructive',
		empty: false,
	},
	'deployments.getVolume': {
		method: 'GET',
		path: '/v1/deployments/storage/volumes/{id}',
		description: 'Retrieve details of a specific volume by its ID or name.',
		riskLevel: 'read',
		empty: false,
	},
	'deployments.updateVolume': {
		method: 'PATCH',
		path: '/v1/deployments/storage/volumes/{id}',
		description: "Update an existing volume's configuration or contents.",
		riskLevel: 'destructive',
		empty: false,
	},
	'files.download': {
		method: 'GET',
		path: '/v1/files/{id}/content',
		description: 'Get the contents of a single uploaded data file.',
		riskLevel: 'read',
		empty: false,
	},
	'files.upload': {
		method: 'POST',
		path: '/v1/files/upload',
		description:
			'Upload a file with specified purpose, file name, and file type.',
		riskLevel: 'write',
		empty: false,
	},
	'fineTunes.createJob': {
		method: 'POST',
		path: '/v1/fine-tunes',
		description:
			'Create a fine-tuning job with the provided model and training data.',
		riskLevel: 'destructive',
		empty: false,
	},
	'fineTunes.estimatePrice': {
		method: 'POST',
		path: '/v1/fine-tunes/estimate-price',
		description: 'Estimate the price of a fine-tuning job.',
		riskLevel: 'read',
		empty: false,
	},
	'fineTunes.previewTokenizedData': {
		method: 'POST',
		path: '/v1/fine-tunes/preview',
		description:
			'Preview how sampled rows from a fine-tuning training file will be tokenized before packing.',
		riskLevel: 'read',
		empty: false,
	},
	'fineTunes.delete': {
		method: 'DELETE',
		path: '/v1/fine-tunes/{id}',
		description: 'Delete a fine-tuning job.',
		riskLevel: 'destructive',
		empty: false,
	},
	'fineTunes.downloadTokenizedDataset': {
		method: 'GET',
		path: '/v1/fine-tunes/{id}/download-tokenized-dataset',
		description:
			'Get a presigned URL for the tokenized dataset archive generated for a fine-tune job.',
		riskLevel: 'read',
		empty: false,
	},
	'shaping.createQuantizationJob': {
		method: 'POST',
		path: '/v1/shaping/prepare-for-fp4-inference',
		description:
			'Prepares a fine-tuned model for FP4 inference: an adapter is merged into its base model and the result quantized to FP4; a full model is quantized as it is.',
		riskLevel: 'destructive',
		empty: false,
	},
	'shaping.estimateQuantizationJob': {
		method: 'POST',
		path: '/v1/shaping/prepare-for-fp4-inference/estimate',
		description:
			'Reports the price and expected wall-clock time for preparing the model named by model_object_id or the deprecated adapter_object_id without creating a job.',
		riskLevel: 'read',
		empty: false,
	},
	'shaping.cancelJob': {
		method: 'POST',
		path: '/v1/shaping/{id}/cancel',
		description:
			"Request cancellation of a shaping job owned by the caller's project.",
		riskLevel: 'destructive',
		empty: false,
	},
	'audio.synthesizeSpeech': {
		method: 'POST',
		path: '/v1/audio/speech',
		description: 'Generate audio from input text.',
		riskLevel: 'destructive',
		empty: false,
	},
	'audio.transcribe': {
		method: 'POST',
		path: '/v1/audio/transcriptions',
		description: 'Transcribes audio into text.',
		riskLevel: 'destructive',
		empty: false,
	},
	'audio.translate': {
		method: 'POST',
		path: '/v1/audio/translations',
		description: 'Translates audio into English.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.createCluster': {
		method: 'POST',
		path: '/v1/compute/clusters',
		description:
			"Create an Instant Cluster on Together's high-performance GPU clusters.",
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.updateCluster': {
		method: 'PUT',
		path: '/v1/compute/clusters/{cluster_id}',
		description: 'Update the configuration of an existing GPU cluster.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.deleteCluster': {
		method: 'DELETE',
		path: '/v1/compute/clusters/{cluster_id}',
		description: 'Delete a GPU cluster by cluster ID.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.updateVolume': {
		method: 'PUT',
		path: '/v1/compute/clusters/storage/volumes',
		description: 'Update the configuration of an existing shared volume.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.createVolume': {
		method: 'POST',
		path: '/v1/compute/clusters/storage/volumes',
		description:
			'Instant Clusters supports long-lived, resizable in-DC shared storage with user data persistence.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.deleteVolume': {
		method: 'DELETE',
		path: '/v1/compute/clusters/storage/volumes/{volume_id}',
		description: 'Permanently delete a shared volume and the data it holds.',
		riskLevel: 'destructive',
		empty: false,
	},
	'queue.cancelJob': {
		method: 'POST',
		path: '/v1/queue/cancel',
		description: 'Cancel the pending job before it runs.',
		riskLevel: 'destructive',
		empty: false,
	},
	'queue.clear': {
		method: 'POST',
		path: '/v1/queue/clear',
		description: 'Cancel all pending jobs for the given model.',
		riskLevel: 'destructive',
		empty: false,
	},
	'queue.submitJob': {
		method: 'POST',
		path: '/v1/queue/submit',
		description: 'Submit a new job to the queue for asynchronous processing.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.createModelResources': {
		method: 'POST',
		path: '/v1/rl/model-resources',
		description:
			'Provisions a standalone model resource that training sessions can attach to.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.estimateModelResourcesCost': {
		method: 'POST',
		path: '/v1/rl/model-resources/estimate-cost',
		description:
			"Estimates a model resource's on-demand hourly price without creating it.",
		riskLevel: 'read',
		empty: false,
	},
	'rl.stopModelResources': {
		method: 'POST',
		path: '/v1/rl/model-resources/{model_resources_id}/stop',
		description: 'Stops the model resource and releases its allocated compute.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.extendModelResourcesExpiry': {
		method: 'POST',
		path: '/v1/rl/model-resources/{model_resources_id}/extend-expiry',
		description:
			'Keeps a ready model resource from stopping for inactivity for at least the given number of seconds from now.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.estimateRollout': {
		method: 'POST',
		path: '/v1/rl/rollouts/estimate',
		description:
			'Estimates rollout-only time, generator GPU-hours, billed GPU-hours of the whole model resource, and price for a supported model and GPU type.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.startTrainingSession': {
		method: 'POST',
		path: '/v1/rl/training-sessions',
		description: 'Creates a training session and returns its details.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.updateTrainingSession': {
		method: 'PATCH',
		path: '/v1/rl/training-sessions/{session_id}',
		description:
			'Updates the display name or metadata associated with a training session.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.stopTrainingSession': {
		method: 'POST',
		path: '/v1/rl/training-sessions/{session_id}/stop',
		description: 'Stops a training session.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.getForwardBackwardOperation': {
		method: 'GET',
		path: '/v1/rl/training-sessions/{session_id}/operations/forward-backward/{operation_id}',
		description:
			'Retrieves the current status and result of a forward-backward operation.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.getOptimStepOperation': {
		method: 'GET',
		path: '/v1/rl/training-sessions/{session_id}/operations/optim-step/{operation_id}',
		description:
			'Retrieves the current status and result of an optim-step operation.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.getWeightsSyncOperation': {
		method: 'GET',
		path: '/v1/rl/training-sessions/{session_id}/operations/weights-sync/{operation_id}',
		description:
			'Retrieves the current status and result of a weights-sync operation.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.getSample': {
		method: 'GET',
		path: '/v1/rl/training-sessions/{session_id}/operations/sample/{operation_id}',
		description:
			'Retrieves the current status and result of a sample operation.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.forwardBackward': {
		method: 'POST',
		path: '/v1/rl/training-sessions/{session_id}/operations/forward-backward',
		description:
			'Submits a forward-backward pass operation that will asynchronously compute gradients via backpropagation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.customForwardBackward': {
		method: 'POST',
		path: '/v1/rl/training-sessions/{session_id}/operations/custom-forward-backward',
		description:
			'Submits a forward-backward pass driven by externally computed gradients of the loss with respect to per-token log-probabilities.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.getCustomForwardBackwardOperation': {
		method: 'GET',
		path: '/v1/rl/training-sessions/{session_id}/operations/custom-forward-backward/{operation_id}',
		description:
			'Retrieves the current status and result of a custom forward-backward operation.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.optimStep': {
		method: 'POST',
		path: '/v1/rl/training-sessions/{session_id}/operations/optim-step',
		description:
			'Submits an optimizer step operation that will asynchronously apply accumulated gradients to update model parameters.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.weightsSync': {
		method: 'POST',
		path: '/v1/rl/training-sessions/{session_id}/operations/weights-sync',
		description:
			"Submits a weights-sync operation that makes the session's current trained parameters available for sampling.",
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.sample': {
		method: 'POST',
		path: '/v1/rl/training-sessions/{session_id}/operations/sample',
		description:
			'Submits a sample operation that will asynchronously generate text completions with logprobs.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.createInferenceCheckpoint': {
		method: 'POST',
		path: '/v1/rl/training-sessions/{session_id}/operations/inference-checkpoint',
		description:
			'Submits an operation that will asynchronously save the current LoRA adapter as an inference checkpoint and upload it to object storage.',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.getInferenceCheckpointOperation': {
		method: 'GET',
		path: '/v1/rl/training-sessions/{session_id}/operations/inference-checkpoint/{operation_id}',
		description:
			'Retrieves the current status and result of an inference checkpoint operation.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.createTrainingCheckpoint': {
		method: 'POST',
		path: '/v1/rl/training-sessions/{session_id}/operations/training-checkpoint',
		description:
			'Submits an operation that will asynchronously save the full training state (adapter + optimizer + step).',
		riskLevel: 'destructive',
		empty: false,
	},
	'rl.getTrainingCheckpointOperation': {
		method: 'GET',
		path: '/v1/rl/training-sessions/{session_id}/operations/training-checkpoint/{operation_id}',
		description:
			'Retrieves the current status and result of a save training checkpoint operation.',
		riskLevel: 'read',
		empty: false,
	},
	'rl.downloadCheckpoint': {
		method: 'GET',
		path: '/v1/rl/checkpoints/{id}/download',
		description:
			"Returns presigned URLs for downloading a checkpoint's model files.",
		riskLevel: 'read',
		empty: false,
	},
	'compute.createAddon': {
		method: 'POST',
		path: '/v1/compute/clusters/{cluster_id}/addons',
		description: 'Create addon for compute.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.updateAddon': {
		method: 'PUT',
		path: '/v1/compute/clusters/{cluster_id}/addons/{addon_id}',
		description: 'Update addon for compute.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.deleteAddon': {
		method: 'DELETE',
		path: '/v1/compute/clusters/{cluster_id}/addons/{addon_id}',
		description: 'Delete addon for compute.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.listRemediations': {
		method: 'GET',
		path: '/v1/compute/clusters/{cluster_id}/instances/{instance_id}/remediations',
		description: 'Lists remediations for an instance or cluster.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.createRemediation': {
		method: 'POST',
		path: '/v1/compute/clusters/{cluster_id}/instances/{instance_id}/remediations',
		description: 'Creates a new remediation for an instance.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.getRemediation': {
		method: 'GET',
		path: '/v1/compute/clusters/{cluster_id}/instances/{instance_id}/remediations/{remediation_id}',
		description:
			'Retrieve the status of a specific remdiation on a specific instance in a specific cluster.',
		riskLevel: 'read',
		empty: false,
	},
	'compute.approveRemediation': {
		method: 'POST',
		path: '/v1/compute/clusters/{cluster_id}/instances/{instance_id}/remediations/{remediation_id}/approve',
		description: 'Approves a pending remediation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.cancelRemediation': {
		method: 'POST',
		path: '/v1/compute/clusters/{cluster_id}/instances/{instance_id}/remediations/{remediation_id}/cancel',
		description: 'Cancels a pending remediation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'compute.rejectRemediation': {
		method: 'POST',
		path: '/v1/compute/clusters/{cluster_id}/instances/{instance_id}/remediations/{remediation_id}/reject',
		description: 'Rejects a pending remediation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.getUsage': {
		method: 'GET',
		path: '/v1/billing/usage',
		description:
			'Returns billing usage for the project associated with the authentication token.',
		riskLevel: 'read',
		empty: false,
	},
	'org.getBillingUsage': {
		method: 'GET',
		path: '/v1/org/billing/usage',
		description:
			"Returns an organization's billing usage for a month as cost-annotated line items grouped into time windows.",
		riskLevel: 'read',
		empty: false,
	},
	'deployments.list': {
		method: 'GET',
		path: '/v1/deployments',
		description: 'Get a list of all deployments in your project.',
		riskLevel: 'read',
		empty: false,
	},
	'deployments.create': {
		method: 'POST',
		path: '/v1/deployments',
		description: 'Create a new deployment with specified configuration.',
		riskLevel: 'destructive',
		empty: false,
	},
	'deployments.delete': {
		method: 'DELETE',
		path: '/v1/deployments/{id}',
		description: 'Delete an existing deployment.',
		riskLevel: 'destructive',
		empty: false,
	},
	'deployments.get': {
		method: 'GET',
		path: '/v1/deployments/{id}',
		description: 'Retrieve details of a specific deployment by its ID or name.',
		riskLevel: 'read',
		empty: false,
	},
	'deployments.update': {
		method: 'PATCH',
		path: '/v1/deployments/{id}',
		description: 'Update an existing deployment configuration.',
		riskLevel: 'destructive',
		empty: false,
	},
	'deployments.listRevisions': {
		method: 'GET',
		path: '/v1/deployments/{id}/revisions',
		description:
			'Returns the revision history of the deployment, in descending order.',
		riskLevel: 'read',
		empty: false,
	},
	'deployments.getRevision': {
		method: 'GET',
		path: '/v1/deployments/{id}/revisions/{revisionIdentifier}',
		description:
			'Returns the deployment configuration defined by the specified revision.',
		riskLevel: 'read',
		empty: false,
	},
	'deployments.rollback': {
		method: 'POST',
		path: '/v1/deployments/{id}/rollback',
		description: 'Re-applies the spec of a previous revision.',
		riskLevel: 'destructive',
		empty: false,
	},
	'deployments.getDownloadUrl': {
		method: 'GET',
		path: '/v1/deployments/storage/{filename}/url',
		description:
			'Create a signed URL for downloading a deployment storage file.',
		riskLevel: 'read',
		empty: false,
	},
	'deployments.listLogs': {
		method: 'GET',
		path: '/v1/deployments/{id}/logs',
		description:
			'Retrieve the deployment’s logs, optionally filtered by replica, image version or revision.',
		riskLevel: 'read',
		empty: false,
	},
} as const;
