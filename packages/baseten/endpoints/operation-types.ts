// Generated from Baseten's OpenAPI spec (https://api.baseten.co/v1/spec,
// fetched 2026-12-01); baseten-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type BasetenJsonValue =
	| null
	| boolean
	| number
	| string
	| BasetenJsonValue[]
	| { [key: string]: BasetenJsonValue | undefined };

export const BASETEN_OPERATION_IDS = [
	'access.assignments.create',
	'access.assignments.delete',
	'access.assignments.get',
	'access.assignments.list',
	'access.check',
	'access.identityProviders.create',
	'access.identityProviders.delete',
	'access.identityProviders.get',
	'access.identityProviders.list',
	'access.identityProviders.listPredefined',
	'access.identityProviders.update',
	'access.identityProviders.verify',
	'access.permissions.list',
	'access.roles.create',
	'access.roles.delete',
	'access.roles.get',
	'access.roles.list',
	'access.roles.update',
	'access.trustRules.create',
	'access.trustRules.delete',
	'access.trustRules.get',
	'access.trustRules.list',
	'access.trustRules.update',
	'access.trustRules.verify',
	'apiKeys.create',
	'apiKeys.delete',
	'apiKeys.list',
	'auditLogs.list',
	'billing.getModelApiCosts',
	'billing.getToolCallUsage',
	'billing.getUsageSummary',
	'blobs.getModelCredentials',
	'blobs.getTrainingCredentials',
	'chains.delete',
	'chains.deployments.deactivate',
	'chains.deployments.delete',
	'chains.deployments.get',
	'chains.deployments.getChainletLogs',
	'chains.deployments.list',
	'chains.environments.create',
	'chains.environments.get',
	'chains.environments.list',
	'chains.environments.promote',
	'chains.environments.update',
	'chains.environments.updateChainletAutoscaling',
	'chains.environments.updateChainletInstanceTypes',
	'chains.get',
	'chains.getAuditLogs',
	'chains.list',
	'deployments.activate',
	'deployments.create',
	'deployments.deactivate',
	'deployments.delete',
	'deployments.development.activate',
	'deployments.development.deactivate',
	'deployments.development.get',
	'deployments.development.promote',
	'deployments.development.retry',
	'deployments.development.updateAutoscaling',
	'deployments.get',
	'deployments.getConfig',
	'deployments.getDownloadUrl',
	'deployments.getHotLoad',
	'deployments.getLogs',
	'deployments.getMetrics',
	'deployments.getPatchState',
	'deployments.list',
	'deployments.production.activate',
	'deployments.production.deactivate',
	'deployments.production.get',
	'deployments.production.retry',
	'deployments.production.updateAutoscaling',
	'deployments.promote',
	'deployments.replicas.get',
	'deployments.replicas.list',
	'deployments.replicas.terminate',
	'deployments.retry',
	'deployments.setHotLoad',
	'deployments.signSshCertificate',
	'deployments.stagePatch',
	'deployments.startups.getSummary',
	'deployments.startups.list',
	'deployments.syncPatches',
	'deployments.update',
	'deployments.updateAutoscaling',
	'deployments.updateBackpressure',
	'environmentGroups.get',
	'environmentGroups.list',
	'environmentGroups.update',
	'environments.activate',
	'environments.cancelPromotion',
	'environments.create',
	'environments.deactivate',
	'environments.delete',
	'environments.forceCancelPromotion',
	'environments.forceRollForwardPromotion',
	'environments.get',
	'environments.getLogs',
	'environments.getMetrics',
	'environments.list',
	'environments.pausePromotion',
	'environments.promote',
	'environments.replicas.get',
	'environments.replicas.list',
	'environments.replicas.terminate',
	'environments.resumePromotion',
	'environments.startups.getSummary',
	'environments.startups.list',
	'environments.update',
	'explore.listModelMetadata',
	'gateway.endpoints.create',
	'gateway.endpoints.delete',
	'gateway.endpoints.get',
	'gateway.endpoints.list',
	'gateway.endpoints.update',
	'gateway.events.list',
	'gateway.groups.apiKeys.create',
	'gateway.groups.apiKeys.get',
	'gateway.groups.apiKeys.list',
	'gateway.groups.apiKeys.register',
	'gateway.groups.create',
	'gateway.groups.get',
	'gateway.groups.list',
	'gateway.groups.update',
	'grid.connections.create',
	'grid.connections.delete',
	'grid.connections.get',
	'grid.connections.list',
	'grid.connections.update',
	'grid.createToken',
	'grid.machineUsers.apiKeys.create',
	'grid.machineUsers.apiKeys.list',
	'grid.machineUsers.apiKeys.revoke',
	'grid.machineUsers.create',
	'grid.machineUsers.delete',
	'grid.machineUsers.get',
	'grid.machineUsers.list',
	'grid.machineUsers.update',
	'grid.routeClassifiers.get',
	'grid.routeClassifiers.list',
	'grid.routes.create',
	'grid.routes.delete',
	'grid.routes.get',
	'grid.routes.getUsage',
	'grid.routes.list',
	'grid.routes.update',
	'grid.teamSettings.get',
	'grid.teamSettings.update',
	'grid.teamSettings.users.get',
	'grid.teamSettings.users.list',
	'grid.teamSettings.users.update',
	'inference.chatCompletions',
	'inference.messages',
	'inference.responses',
	'instanceTypes.list',
	'instanceTypes.listPrices',
	'libraryListings.create',
	'libraryListings.delete',
	'libraryListings.get',
	'libraryListings.list',
	'libraryListings.update',
	'libraryListings.versions.create',
	'libraryListings.versions.delete',
	'libraryListings.versions.get',
	'libraryListings.versions.list',
	'libraryListings.versions.update',
	'llmModels.create',
	'llmModels.createDeployment',
	'loops.checkpoints.delete',
	'loops.checkpoints.deploy',
	'loops.checkpoints.getFiles',
	'loops.checkpoints.getSource',
	'loops.checkpoints.list',
	'loops.checkpoints.setTtl',
	'loops.checkpoints.validate',
	'loops.deployments.deactivate',
	'loops.deployments.get',
	'loops.deployments.getDebugArchiveFiles',
	'loops.deployments.getLogs',
	'loops.deployments.getMetrics',
	'loops.deployments.list',
	'loops.getCapabilities',
	'loops.runs.create',
	'loops.runs.deactivate',
	'loops.runs.delete',
	'loops.runs.get',
	'loops.runs.list',
	'loops.samplers.create',
	'loops.samplers.deactivate',
	'loops.samplers.get',
	'loops.samplers.list',
	'loops.sessions.create',
	'loops.sessions.get',
	'loops.trainers.create',
	'loops.userConfig.get',
	'loops.userConfig.update',
	'modelApis.get',
	'modelApis.getMetrics',
	'modelApis.getUsage',
	'modelApis.list',
	'models.create',
	'models.delete',
	'models.get',
	'models.getAuditLogs',
	'models.list',
	'models.prepareUpload',
	'models.update',
	'organization.get',
	'organization.update',
	'regions.list',
	'sandboxes.create',
	'sandboxes.createAccessToken',
	'sandboxes.delete',
	'sandboxes.get',
	'sandboxes.getConfiguration',
	'sandboxes.getLogs',
	'sandboxes.getMetrics',
	'sandboxes.images.cleanup',
	'sandboxes.images.delete',
	'sandboxes.images.get',
	'sandboxes.images.getBuildLogs',
	'sandboxes.images.list',
	'sandboxes.images.listLibrary',
	'sandboxes.images.push',
	'sandboxes.images.tags.delete',
	'sandboxes.images.tags.list',
	'sandboxes.list',
	'sandboxes.previews.create',
	'sandboxes.previews.delete',
	'sandboxes.previews.get',
	'sandboxes.previews.list',
	'sandboxes.previews.tokens.create',
	'sandboxes.previews.tokens.delete',
	'sandboxes.previews.tokens.list',
	'sandboxes.previews.update',
	'sandboxes.update',
	'sandboxes.volumes.create',
	'sandboxes.volumes.delete',
	'sandboxes.volumes.get',
	'sandboxes.volumes.list',
	'sandboxes.volumes.update',
	'secrets.delete',
	'secrets.list',
	'secrets.upsert',
	'serviceAccounts.create',
	'serviceAccounts.delete',
	'serviceAccounts.get',
	'serviceAccounts.getAccess',
	'serviceAccounts.list',
	'serviceAccounts.update',
	'teams.createApiKey',
	'teams.environmentGroups.get',
	'teams.environmentGroups.list',
	'teams.environmentGroups.update',
	'teams.get',
	'teams.list',
	'teams.llmModels.create',
	'teams.loops.runs.create',
	'teams.loops.runs.list',
	'teams.loops.samplers.create',
	'teams.loops.samplers.list',
	'teams.loops.sessions.create',
	'teams.loops.trainers.create',
	'teams.models.create',
	'teams.models.list',
	'teams.regions.list',
	'teams.secrets.delete',
	'teams.secrets.list',
	'teams.secrets.upsert',
	'teams.trainingProjects.upsert',
	'training.getCapacity',
	'training.jobs.create',
	'training.jobs.delete',
	'training.jobs.get',
	'training.jobs.getAuthCodes',
	'training.jobs.getCheckpointFiles',
	'training.jobs.getDownloadUrls',
	'training.jobs.getLogs',
	'training.jobs.getMetrics',
	'training.jobs.getQueueContext',
	'training.jobs.list',
	'training.jobs.listCheckpoints',
	'training.jobs.recreate',
	'training.jobs.search',
	'training.jobs.setCheckpointTtl',
	'training.jobs.signSshCertificate',
	'training.jobs.stop',
	'training.jobs.update',
	'training.jobs.updateInteractiveSession',
	'training.projects.delete',
	'training.projects.get',
	'training.projects.getCacheSummary',
	'training.projects.list',
	'training.projects.upsert',
	'training.setCapacity',
	'users.get',
	'users.getAccess',
	'users.getMe',
	'users.getMyAccess',
	'users.list',
	'volumes.createAccessToken',
	'volumes.delete',
	'volumes.get',
	'volumes.list',
	'volumes.listNamespaces',
	'volumes.syncs.cancel',
	'volumes.syncs.get',
	'volumes.syncs.list',
	'volumes.syncs.start',
	'volumes.tags.delete',
	'volumes.tags.set',
	'volumes.update',
	'volumes.versions.delete',
	'volumes.versions.get',
	'volumes.versions.list',
	'volumes.versions.restore',
] as const;

export type BasetenOperationId = (typeof BASETEN_OPERATION_IDS)[number];

/** Enum representing the category of an API key. */
export type BasetenAPIKeyCategoryInput =
	| 'PERSONAL'
	| 'GRID'
	| 'WORKSPACE_MANAGE_ALL'
	| 'WORKSPACE_EXPORT_METRICS'
	| 'WORKSPACE_INVOKE'
	| 'WORKSPACE_MANAGE_API_KEYS';

/** A permission to check: for the organization, in a team, or where a resource set selects. */
export type BasetenAccessCheckV1Input = {
	/** Name of the permission, such as `model.deployment.write` */
	permission: string;
	/** ID of a team to check the permission in. To check whether you can create a resource, check its write permission in the team you create it in. */
	team_id?: string | null;
	/** Where to check the permission, as a role assignment's resource set selects it: at most one resource and at most one environment, such as a model in `staging`. With `team_id`, an environment alone checks the team's models and chains there. Omit `team_id` and `resource_set` to check the permission… */
	resource_set?: Array<BasetenAccessResourceRequestV1Input>;
};

/** A resource to select or check: a resource, or an environment by name. */
export type BasetenAccessResourceRequestV1Input = {
	/** Type of the resource */
	type: BasetenAccessResourceTypeV1Input;
	/** Unique identifier of the resource, such as a model's ID, or the name of an environment, such as `production`, which needs no environment group */
	identifier: string;
};

/** A set of resources to assign a role on: what all of them match. */
export type BasetenAccessResourceSetRequestV1Input = {
	/** Resources the set matches together, every one of them: at most one resource and at most one environment, such as a model in `staging` */
	all_of: Array<BasetenAccessResourceRequestV1Input>;
};

/** Type of a resource a role assignment can select. */
export type BasetenAccessResourceTypeV1Input =
	| 'CHAIN'
	| 'ENVIRONMENT'
	| 'GATEWAY_ENDPOINT'
	| 'GATEWAY_GROUP'
	| 'GATEWAY_KEY'
	| 'GRID_CONNECTION'
	| 'GRID_ROUTE'
	| 'LIBRARY_LISTING'
	| 'MODEL'
	| 'MODEL_API'
	| 'SANDBOX'
	| 'SECRET'
	| 'SERVICE_ACCOUNT'
	| 'TRAINING_JOB'
	| 'TRAINING_LOOP'
	| 'TRAINING_PROJECT'
	| 'VOLUME'
	| 'WEBHOOK_SECRET';

/** Where a role is assigned. */
export type BasetenAccessRoleKindV1Input =
	| 'ORGANIZATION'
	| 'TEAM'
	| 'MEMBERSHIP';

/** Who holds a role. */
export type BasetenAccessSubjectTypeV1Input =
	| 'USER'
	| 'SERVICE_ACCOUNT'
	| 'DIRECTORY_GROUP';

/** Coarse grouping of event types, used to filter the audit log. */
export type BasetenAuditLogEventTypeGroupV1Input =
	| 'DEPLOYED'
	| 'PROMOTED'
	| 'ACTIVATED_DEACTIVATED'
	| 'AUTOSCALING_SETTINGS'
	| 'REQUEST_BACKPRESSURE_SETTINGS'
	| 'INSTANCE_TYPE_CHANGED'
	| 'ENVIRONMENT_SETTINGS'
	| 'REPLICA_TERMINATED'
	| 'DELETED'
	| 'METADATA'
	| 'SECRETS'
	| 'API_KEYS'
	| 'GATEWAY'
	| 'GRID'
	| 'WEBHOOK_SIGNING_SECRETS'
	| 'USER_MANAGEMENT'
	| 'DIRECTORY_GROUP_MANAGEMENT'
	| 'SSH'
	| 'TELEMETRY_EXPORT'
	| 'WORKLOAD_IDENTITY'
	| 'ACCESS_CONTROL';

/** Sort order of returned entries, by creation time. */
export type BasetenAuditLogSortDirectionV1Input = 'DESC' | 'ASC';

/** Surface that issued the audited action. */
export type BasetenAuditLogSourceV1Input =
	| 'UI'
	| 'API'
	| 'MCP'
	| 'SYSTEM'
	| 'OTHER';

export type BasetenAuthMethodInput =
	| 'CUSTOM_SECRET'
	| 'AWS_OIDC'
	| 'GCP_OIDC'
	| 'HUGGING_FACE_OIDC'
	| 'AWS_ASSUME_ROLE';

/** A complete set of raw autoscaling overrides for a schedule. */
export type BasetenAutoscalingScheduleSettingsRequestV1Input = {
	/** Minimum number of replicas */
	min_replica: number;
	/** Maximum number of replicas */
	max_replica: number;
	/** Timeframe of traffic considered for autoscaling decisions. Null stores no schedule override and follows the current environment value. */
	autoscaling_window: number | null;
	/** Waiting period before scaling down any active replica. Null stores no schedule override and follows the current environment value. */
	scale_down_delay: number | null;
	/** Number of requests per replica before scaling up. Null stores no schedule override and follows the current environment value. */
	concurrency_target: number | null;
	/** Target utilization percentage for scaling up/down. Null stores no schedule override and follows the current environment value. */
	target_utilization_percentage: number | null;
	/** Target number of in-flight tokens for autoscaling decisions. Null stores no schedule override and follows the current environment value. Early access only. */
	target_in_flight_tokens: number | null;
	/** Maximum percentage of replicas that can be removed per autoscaling window. Null stores no schedule override and follows the current environment value. */
	max_scale_down_rate: number | null;
};

/** A complete recurring schedule submitted for create or replacement. */
export type BasetenAutoscalingScheduleUpsertV1Input = {
	/** Stable schedule identifier. Omit this field to create a schedule. */
	id?: string | null;
	/** Name of the schedule */
	name: string;
	/** Whether the schedule is enabled */
	enabled: boolean;
	/** Complete raw autoscaling overrides for the schedule. Every field is required; nullable fields store no schedule override and follow the current environment value. */
	autoscaling_settings: BasetenAutoscalingScheduleSettingsRequestV1Input;
	/** Recurring schedule cadence */
	cadence: 'DAILY' | 'HOURLY';
	/** Weekdays on which the schedule runs */
	weekdays: Array<BasetenAutoscalingScheduleWeekdayV1Input>;
	/** Start hour in the environment schedule timezone. Omit for unrestricted HOURLY schedules. */
	start_hour?: number | null;
	/** Start minute of the schedule window */
	start_minute: number;
	/** End hour in the environment schedule timezone. Omit for unrestricted HOURLY schedules. */
	end_hour?: number | null;
	/** End minute of the schedule window */
	end_minute: number;
};

export type BasetenAutoscalingScheduleWeekdayV1Input =
	| 'SUNDAY'
	| 'MONDAY'
	| 'TUESDAY'
	| 'WEDNESDAY'
	| 'THURSDAY'
	| 'FRIDAY'
	| 'SATURDAY';

/** Capacity a training job or Loops trainer runs on. */
export type BasetenAvailabilityModelV1Input = 'standard' | 'spot';

/** AWS assume-role details for the registry. */
export type BasetenAwsAssumeRoleDockerAuthV1Input = {
	/** AWS IAM role ARN that Baseten assumes to pull from the registry. The role's trust policy must allow Baseten's AWS principal with your Baseten-provided external ID. */
	role_arn: string;
	/** AWS region of the registry */
	region: string;
};

/** AWS details for the registry. */
export type BasetenAwsIamDockerAuthV1Input = {
	/** Name of the access key secret */
	access_key_secret_ref: BasetenSecretReferenceV1Input;
	/** Name of the secret key secret */
	secret_access_key_secret_ref: BasetenSecretReferenceV1Input;
};

/** AWS OIDC details for the registry. */
export type BasetenAwsOidcDockerAuthV1Input = {
	/** AWS IAM role ARN for OIDC authentication */
	role_arn: string;
	/** AWS region for OIDC authentication */
	region: string;
};

export type BasetenBasetenLatestCheckpointConfigInput = {
	/** Name of the project to load the checkpoint from */
	project_name?: string | null;
	/** ID of the job to load the checkpoint from */
	job_id?: string | null;
	typ?: 'baseten_latest_checkpoint';
};

export type BasetenBasetenNamedCheckpointConfigInput = {
	/** Name of the checkpoint to load from */
	checkpoint_name: string;
	/** Name of the project to load the checkpoint from */
	project_name?: string | null;
	/** ID of the job to load the checkpoint from */
	job_id?: string | null;
	typ?: 'baseten_named_checkpoint';
};

export type BasetenBenchmarkSnapshotV1Input = {
	run_id: string;
	measured_at: string;
	llm?: BasetenLLMBenchmarkMetricsV1Input | null;
	tts?: BasetenTTSBenchmarkMetricsV1Input | null;
	embedding?: BasetenEmbeddingBenchmarkMetricsV1Input | null;
	replicas?: number | null;
	profile?: string | null;
};

export type BasetenBucketWidthInput = '1m' | '1h' | '1d';

/** The request to update the autoscaling settings for a chainlet. */
export type BasetenChainletEnvironmentAutoscalingSettingsUpdateV1Input = {
	/** Name of the chainlet */
	chainlet_name: string;
	/** Autoscaling settings for the chainlet */
	autoscaling_settings: BasetenUpdateAutoscalingSettingsV1Input;
};

/** A request to update the environment settings for a chainlet. */
export type BasetenChainletEnvironmentInstanceTypeUpdateV1Input = {
	/** Name of the chainlet */
	chainlet_name: string;
	/** Key of the instance type to use for the chainlet */
	instance_type_id: string;
};

/** Request to create environment settings for a chainlet. */
export type BasetenChainletEnvironmentSettingsRequestV1Input = {
	/** Name of the chainlet */
	chainlet_name: string;
	/** Autoscaling settings for the chainlet */
	autoscaling_settings?: BasetenUpdateAutoscalingSettingsV1Input | null;
	/** ID of the instance type to use for the chainlet */
	instance_type_id?: string;
};

/** Image content part for vision models. */
export type BasetenChatChatCompletionContentPartImageParamInput = {
	/** The content type, always `image_url`. */
	type: 'image_url';
	/** The image URL and detail settings. */
	image_url: BasetenChatImageURLInput;
};

/** Audio content part for audio-capable models. */
export type BasetenChatChatCompletionContentPartInputAudioParamInput = {
	/** The content type, always `input_audio`. */
	type: 'input_audio';
	/** The audio data and format. */
	input_audio: BasetenChatInputAudioInput;
};

/** Text content part. */
export type BasetenChatChatCompletionContentPartTextParamInput = {
	/** The content type, always `text`. */
	type: 'text';
	/** The text content. */
	text: string;
};

/** A message in the conversation. Supports roles: `system`, `user`, `assistant`, and `tool`. */
export type BasetenChatChatCompletionMessageInput = {
	/** The role of the message author: `system` (instructions), `user` (input), `assistant` (model response), or `tool` (tool result). */
	role: 'system' | 'user' | 'assistant' | 'tool';
	/** The message content. Can be a string or an array of content parts (text, image, audio) for multimodal inputs. */
	content?:
		| (
				| string
				| Array<
						| BasetenChatChatCompletionContentPartTextParamInput
						| BasetenChatChatCompletionContentPartImageParamInput
						| BasetenChatChatCompletionContentPartInputAudioParamInput
				  >
		  )
		| null;
	/** An optional name for the participant. Useful for distinguishing between multiple users or assistants. */
	name?: string;
	/** Tool calls generated by the model (for assistant messages). */
	tool_calls?: Array<BasetenChatChatCompletionMessageToolCallParamInput>;
	/** The ID of the tool call this message responds to (required for tool messages). */
	tool_call_id?: string;
};

/** A tool call in an assistant message. */
export type BasetenChatChatCompletionMessageToolCallParamInput = {
	/** The ID of the tool call. */
	id: string;
	/** The index of the tool call. */
	index?: number;
	/** The function that was called. */
	function: BasetenChatFunctionInput;
	/** The type, always `function`. */
	type: 'function';
};

/** Specifies a function to call by name. */
export type BasetenChatChatCompletionNamedFunctionInput = {
	/** The name of the function to call. */
	name: string;
};

/** Forces the model to call a specific function. */
export type BasetenChatChatCompletionNamedToolChoiceParamInput = {
	/** The function to call. */
	function: BasetenChatChatCompletionNamedFunctionInput;
	/** The type, always `function`. */
	type?: 'function';
};

/** A tool that the model can call. */
export type BasetenChatChatCompletionToolsParamInput = {
	/** The type of tool, always `function`. */
	type?: 'function';
	/** The function definition. */
	function: BasetenChatFunctionDefinitionInput;
};

/** Advanced parameters for disaggregated serving. Used internally. */
export type BasetenChatDisaggregatedParamsInput = {
	/** The type of disaggregated request. */
	request_type: string;
	/** First generation tokens for continuation. */
	first_gen_tokens?: Array<number>;
	/** Context request identifier. */
	ctx_request_id?: number;
	/** Opaque state for continuation. */
	opaque_state?: string;
	/** Draft tokens for speculative decoding. */
	draft_tokens?: Array<number>;
	/** Handles for multimodal embeddings. */
	multimodal_embedding_handles?: Array<Record<string, BasetenJsonValue>>;
	/** Hashes for multimodal content. */
	multimodal_hashes?: Array<Array<number>>;
};

/** The arguments to call the function with, as generated by the model in JSON format. The model may not always generate valid JSON and may hallucinate parameters not defined by your function schema. Validate the arguments in your code before calling your function. */
export type BasetenChatFunctionInput = {
	/** The function arguments as a JSON string or object. */
	arguments: string | Record<string, BasetenJsonValue>;
	/** The name of the function. */
	name: string;
};

/** A function definition that the model can call. */
export type BasetenChatFunctionDefinitionInput = {
	/** The name of the function. */
	name: string;
	/** A description of what the function does. */
	description?: string;
	/** The parameters the function accepts, as a JSON Schema object. */
	parameters?: Record<string, BasetenJsonValue>;
	/** If `true`, enables strict schema adherence. */
	strict?: boolean;
};

/** An image URL with optional detail settings. */
export type BasetenChatImageURLInput = {
	/** The URL of the image, or a base64-encoded data URL. */
	url: string;
	/** The detail level: `auto` (default), `low` (512px max), or `high` (full resolution). */
	detail?: 'auto' | 'low' | 'high';
};

/** Audio input data. */
export type BasetenChatInputAudioInput = {
	/** Base64-encoded audio data. */
	data: string;
	/** The audio format: `wav` or `mp3`. */
	format: 'wav' | 'mp3';
};

/** A JSON schema for structured output. */
export type BasetenChatJsonSchemaInput = {
	/** The name of the schema. */
	name: string;
	/** A description of the schema. */
	description?: string;
	/** The JSON Schema definition. */
	schema: Record<string, BasetenJsonValue>;
	/** If `true`, enables strict schema adherence. */
	strict?: true;
};

/** Grammar-based response format. */
export type BasetenChatResponseFormatGrammarInput = {
	/** The response format type, always `grammar`. */
	type: 'grammar';
	/** The grammar definition string. */
	grammar: string;
};

/** JSON schema response format for structured outputs. */
export type BasetenChatResponseFormatJsonInput = {
	/** The response format type, always `json_schema`. */
	type: 'json_schema';
	/** The JSON schema definition. */
	json_schema: BasetenChatJsonSchemaInput;
};

/** JSON object response format. */
export type BasetenChatResponseFormatJsonObjectInput = {
	/** The response format type, always `json_object`. */
	type: 'json_object';
};

/** Structural tag response format. */
export type BasetenChatResponseFormatStructuralTagInput = {
	/** The response format type, always `structural_tag`. */
	type: 'structural_tag';
	/** The structural tag definition. */
	structural_tag: string;
};

/** Plain text response format. */
export type BasetenChatResponseFormatTextInput = {
	/** The response format type, always `text`. */
	type: 'text';
};

/** Settings of the custom identity provider to add. */
export type BasetenCreateCustomIdentityProviderConfigV1Input = {
	/** The `iss` claim of the provider's tokens, matched exactly. https on port 443, without a query; unique in the organization. Can't be changed. */
	issuer_url: string;
	/** Where the provider's signing keys are */
	jwks: BasetenRequestIdentityProviderJwksV1Input;
};

export type BasetenCreateGridMachineUserAPIKeyRequestV1Input = {
	/** Name of the API key: lowercase letters, numbers, and hyphens, at most 255 characters, and unique among the machine user's active keys. Defaults to a name derived from the machine user's. */
	name?: string | null;
};

export type BasetenCreateGroupHierarchyV1Input = {
	/** Limit behavior. Child groups inherit their parent's behavior when omitted; root groups default to Independent for backwards compatibility. */
	limit_enforcement?: BasetenLimitEnforcementV1Input | null;
	parent_group_id?: string | null;
};

/** Weight source configuration for MDN (Model Distribution Network). Enables training jobs to mount external model weights from HuggingFace, S3, GCS, R2, or CoreWeave via MDN's caching and CSI mounting infrastructure. Weights are mirrored once and deduplicated across training jobs. */
export type BasetenCreateJobWeightConfigV1Input = {
	/** Weight source URI. Supported formats: hf://, s3://, gs://, r2://, cw:// */
	source: string;
	/** Path where weights will be mounted in the container */
	mount_location: string;
	/** File patterns to include (Unix-style shell patterns) */
	allow_patterns?: Array<string> | null;
	/** File patterns to exclude (Unix-style shell patterns) */
	ignore_patterns?: Array<string> | null;
	/** Name of the workspace secret for authentication (e.g., HuggingFace token) */
	auth_secret_name?: string | null;
	/** Authentication configuration for the weight source. */
	auth?: BasetenTrainingWeightAuthV1Input | null;
};

/** Settings of the predefined identity provider to add. */
export type BasetenCreatePredefinedIdentityProviderConfigV1Input = {
	/** Which predefined provider. Can't be changed. */
	kind: BasetenPredefinedIdentityProviderKindV1Input;
	/** The `iss` claim of the provider's tokens. When adding AWS IAM, Amazon EKS, Azure managed identity, or Azure Kubernetes Service, pass your issuer in the format the predefined identity providers endpoint shows; it's unique in the organization. Can't be passed for other providers, or changed.… */
	issuer_url?: string | null;
};

export type BasetenCreateTrainingJobAcceleratorV1Input = {
	/** GPU type for the training job. */
	accelerator: string;
	/** GPUs needed for the training job. */
	count: number;
};

export type BasetenCreateTrainingJobCacheConfigInput = {
	/** Whether to enable the legacy Hugging Face cache. */
	enable_legacy_hf_mount?: boolean;
	/** Whether to enable the read-write cache. */
	enabled?: boolean;
	/** Whether to require region affinity for the read-write cache. If False, the resulting job is not guaranteed to be deployed alongside the previous cache. */
	require_cache_affinity?: boolean;
	/** Mount base path for the cache directory. The project cache and team cache will be mounted under this path. */
	mount_base_path?: string;
	/** Whether to keep `$HOME` in a per-job directory on the project cache, so its contents outlive the job. Requires `enabled`. */
	persistent_home?: boolean;
};

export type BasetenCreateTrainingJobCheckpointingConfigInput = {
	/** Whether checkpointing is enabled. */
	enabled?: boolean;
	/** path where checkpoints will be saved. */
	checkpoint_path?: string | null;
	/** Size of the volume in gibibytes. If not provided, the default size will be used */
	volume_size_gib?: number | null;
};

/** Configuration to specify the compute for a training job. */
export type BasetenCreateTrainingJobComputeV1Input = {
	/** Number of nodes for the training job. */
	node_count?: number;
	/** Number of cpus for the training job. */
	cpu_count?: number;
	/** Memory for the training job. */
	memory?: string;
	/** GPU specification for the training job */
	accelerator?: BasetenCreateTrainingJobAcceleratorV1Input | null;
	/** Capacity guarantee for the job. Defaults to 'standard'. 'standard' runs on capacity that is not preempted. 'spot' runs on interruptible capacity that may be preempted; you are responsible for checkpointing your own progress. */
	availability_model?: BasetenAvailabilityModelV1Input;
};

/** Configuration to create a training job image. */
export type BasetenCreateTrainingJobImageV1Input = {
	/** Base image for the training job. */
	base_image: string;
	/** Docker authentication credentials */
	docker_auth?: BasetenDockerAuthV1Input | null;
};

/** Configuration to specify the runtime environment for a training job. */
export type BasetenCreateTrainingJobRuntimeV1Input = {
	/** Commands to execute when starting the runtime. */
	start_commands?: Array<string>;
	/** Environment variables to set in the runtime. */
	environment_variables?: {
		[key: string]: string | BasetenSecretReferenceV1Input;
	};
	/** Runtime artifacts for the training job. */
	artifacts?: Array<BasetenCreateTrainingJobS3ArtifactInput>;
	/** Deprecated. Use cache_config instead. */
	enable_cache?: boolean | null;
	/** Configuration for the read-write cache. */
	cache_config?: BasetenCreateTrainingJobCacheConfigInput | null;
	/** Configuration for checkpointing. */
	checkpointing_config?: BasetenCreateTrainingJobCheckpointingConfigInput;
	/** Configuration for loading checkpoints */
	load_checkpoint_config?: BasetenLoadCheckpointConfigInput | null;
};

export type BasetenCreateTrainingJobS3ArtifactInput = {
	/** S3 bucket of the uploaded runtime artifact. Use the `s3_bucket` returned by `GET /v1/blobs/credentials/train`. */
	s3_bucket: string;
	/** S3 key of the uploaded runtime artifact. Use the `s3_key` returned by `GET /v1/blobs/credentials/train`. */
	s3_key: string;
};

/** Configuration for a training job. */
export type BasetenCreateTrainingJobV1Input = {
	bdn?: BasetenTrainingBDNConfigV1Input;
	image: BasetenCreateTrainingJobImageV1Input;
	compute?: BasetenCreateTrainingJobComputeV1Input;
	/** Configuration for the runtime environment of the training job. */
	runtime?: BasetenCreateTrainingJobRuntimeV1Input;
	/** Name of the training job. */
	name?: string | null;
	/** Truss user environment information */
	truss_user_env?: BasetenTrussUserEnvInput | null;
	/** Configuration for interactive debugging sessions. */
	interactive_session?: BasetenInteractiveSessionConfigV1Input | null;
	/** MDN weight sources to mount in the training container. Weights are mirrored and cached for fast startup. */
	weights?: Array<BasetenCreateJobWeightConfigV1Input>;
	/** When enabled, uses /b10/workspace as the working directory instead of the image WORKDIR. */
	enable_baseten_workdir?: boolean;
	/** Queue priority. Higher values are dequeued first. Defaults to 0. */
	priority?: number | null;
};

/** Deployment-level fields for a model-archive push. Shared by every endpoint that creates a deployment from an uploaded archive: `POST /v1/prepare_model_upload`, the `model_archive` source on `POST /v1/models`, and `POST /v1/models/{model_id}/deployments`. */
export type BasetenDeploymentArchivePayloadV1Input = {
	/** Parsed model config as a JSON object. */
	config: Record<string, BasetenJsonValue>;
	/** Original config.yaml text, persisted as-is on the deployment. Best-effort: invalid raw configs are logged and dropped without failing the request. */
	raw_config?: string | null;
	/** Client environment metadata (e.g. client version, Python version). Validated server-side. */
	user_env?: Record<string, BasetenJsonValue> | null;
	/** Stable environment to push to (e.g. `production`). If unset, the deployment is created without environment selection. Caller must have push permission for the named environment. */
	environment_name?: string | null;
	/** Create the environment named by `environment_name` if it does not exist yet. If false, a push to an environment that does not exist is rejected. Only meaningful when `environment_name` is set to something other than `production`, which always exists. This field currently defaults to true, but… */
	create_environment_if_missing?: boolean;
	/** Region in which to deploy the model */
	region?: string | null;
	/** Retain the target environment's current instance type rather than the one in `config`. Only meaningful when `environment_name` is set and that environment already exists. */
	preserve_env_instance_type?: boolean;
	/** Deploy timeout in minutes; allowed range 10 to 1440. Server default applies if unset. */
	deploy_timeout_minutes?: number | null;
	/** Optional human-readable name for the deployment. */
	deployment_name?: string | null;
	/** User-provided key-value labels for the deployment. */
	labels?: Record<string, BasetenJsonValue> | null;
	/** If true, push as a development deployment: the model's single mutable dev slot, created if absent and overwritten in place otherwise. The following fields must be left at their defaults: `environment_name`, `preserve_env_instance_type`, `deployment_name`. */
	is_development?: boolean;
	/** Autoscaling settings for the new deployment. The new deployment starts from the settings of the environment named by `environment_name` with these changes applied, and the environment keeps the result when the promotion completes. Requires `environment_name`. */
	autoscaling_settings?: BasetenUpdateAutoscalingSettingsV1Input | null;
	/** Request backpressure settings for the new deployment, applied the same way as `autoscaling_settings`. */
	request_backpressure_settings?: BasetenUpdateRequestBackpressureSettingsV1Input | null;
	/** Autoscaling schedule changes for the environment named by `environment_name`, applied when the promotion completes. Requires `environment_name`. */
	autoscaling_schedule_settings?: BasetenUpdateAutoscalingScheduleSettingsV1Input | null;
	/** Promotion settings for promoting the new deployment into the environment named by `environment_name`, for this promotion only. Omitted fields keep the environment's values, and the environment's promotion settings are unchanged. Requires `environment_name`. */
	promotion_settings_override?: BasetenUpdatePromotionSettingsV1Input | null;
	/** Instance type for the new deployment, from `GET /v1/instance_types`, in place of the one in `config`. The environment named by `environment_name` takes it when the promotion completes. Requires `environment_name`. Cannot be set with `preserve_env_instance_type: true`. */
	instance_type_id?: string | null;
};

/** Add a deployment from an archive previously uploaded via the credentials issued by `POST /v1/prepare_model_upload`. */
export type BasetenDeploymentArchiveSourceV1Input = {
	kind?: 'model_archive';
	/** Deployment-level configuration. */
	deployment: BasetenDeploymentArchivePayloadV1Input;
	/** S3 key of the uploaded archive, from the credentials returned by `POST /v1/prepare_model_upload`. Omit for model formats that are not built from an archive (for example, BIS-LLM), where prepare issues no upload target. */
	s3_key?: string | null;
};

export type BasetenDeploymentConfigOutputFormatInput =
	| 'raw'
	| 'parsed'
	| 'both';

/** How a patch op changes its target. */
export type BasetenDeploymentPatchActionV1Input = 'ADD' | 'UPDATE' | 'REMOVE';

/** Replace the config when config.yaml changes. Config has no action: it is always a full replacement of the parsed config. Derived changes (environment variables, external data, requirements) are emitted as their own ops alongside this one. */
export type BasetenDeploymentPatchOpConfigV1Input = {
	type?: 'config';
	/** The full parsed config as a JSON object. */
	config: Record<string, BasetenJsonValue>;
	/** Config file path within the source. */
	path?: string;
};

/** Add, update, or remove a single environment variable. */
export type BasetenDeploymentPatchOpEnvVarV1Input = {
	type?: 'environment_variable';
	/** How this op changes the variable. */
	action: BasetenDeploymentPatchActionV1Input;
	/** The environment variable name. */
	name: string;
	/** The environment variable value. Required for add and update. */
	value?: string | null;
};

/** Add, update, or remove a single external data item. External data is referenced by config, not stored in the source. The backend only adds or removes it, where adding re-downloads (overwriting any existing file), so `update` is accepted and treated identically to `add`. */
export type BasetenDeploymentPatchOpExternalDataV1Input = {
	type?: 'external_data';
	/** How this op changes the item. `UPDATE` is treated identically to `ADD`. */
	action: BasetenDeploymentPatchActionV1Input;
	/** The single external data item descriptor. */
	item: { [key: string]: string };
};

/** Add, update, or remove a file under the model code directory. */
export type BasetenDeploymentPatchOpModelCodeV1Input = {
	type?: 'model_code';
	/** How this op changes the file. */
	action: BasetenDeploymentPatchActionV1Input;
	/** File path relative to the model code directory. */
	path: string;
	/** UTF-8 file content. Null for removals and binary files. */
	content?: string | null;
	/** Base64-encoded content for binary files. */
	content_bytes?: string | null;
	/** Whether the running server can pick up this change without a restart. */
	hot_reload?: boolean;
};

/** Add, update, or remove a file under the bundled packages directory. */
export type BasetenDeploymentPatchOpPackageV1Input = {
	type?: 'package';
	/** How this op changes the file. */
	action: BasetenDeploymentPatchActionV1Input;
	/** File path relative to the bundled packages directory. */
	path: string;
	/** UTF-8 file content. Null for removals and binary files. */
	content?: string | null;
	/** Base64-encoded content for binary files. */
	content_bytes?: string | null;
};

/** Add, update, or remove a single Python requirement. */
export type BasetenDeploymentPatchOpPythonRequirementV1Input = {
	type?: 'python_requirement';
	/** How this op changes the requirement. */
	action: BasetenDeploymentPatchActionV1Input;
	/** The requirement to apply. For removals this is the package name; otherwise the full requirements.txt-style line. */
	requirement: string;
};

/** A patch point: the source state the next patch is computed against. The content hash that identifies a point is derived from this state (see `DeploymentPatchPointWithHashV1.hash`), so a request only sends the state and the server stamps the hash. A previous point's hash plus the current local… */
export type BasetenDeploymentPatchPointV1Input = {
	/** Map of every non-ignored source path, relative and forward-slash, to its content hash: files map to the hex blake3 digest of their bytes, directories map to null. This is the full signature of the source tree and what the content hash is derived from. */
	content_hashes: { [key: string]: string | null };
	/** The verbatim config.yaml text for this source state. */
	config: string;
	/** Requirements resolved from the config's requirements file, when it points at one. Empty when requirements are declared inline in the config. */
	requirements?: Array<string>;
};

export type BasetenDeploymentReplicaStatusV1Input =
	| 'STARTING'
	| 'ACTIVE'
	| 'UNHEALTHY'
	| 'TERMINATING'
	| 'TERMINATED'
	| 'UNKNOWN';

export type BasetenDockerAuthTypeInput =
	| 'GCP_SERVICE_ACCOUNT_JSON'
	| 'AWS_IAM'
	| 'AWS_OIDC'
	| 'GCP_OIDC'
	| 'REGISTRY_SECRET'
	| 'AWS_ASSUME_ROLE';

/** Docker authentication credentials. */
export type BasetenDockerAuthV1Input = {
	/** Registry to authenticate with */
	registry: string;
	/** Method to authenticate with the registry */
	auth_method: BasetenDockerAuthTypeInput;
	/** GCP service account details for the registry */
	gcp_service_account_json_docker_auth?: BasetenGcpServiceAccountJsonDockerAuthV1Input | null;
	/** AWS details for the registry */
	aws_iam_docker_auth?: BasetenAwsIamDockerAuthV1Input | null;
	/** AWS OIDC details for the registry */
	aws_oidc_docker_auth?: BasetenAwsOidcDockerAuthV1Input | null;
	/** GCP OIDC details for the registry */
	gcp_oidc_docker_auth?: BasetenGcpOidcDockerAuthV1Input | null;
	/** Required when auth_method is REGISTRY_SECRET. Supports any Docker registry (Docker Hub, GHCR, NGC, etc.) via username:password credentials stored as a Baseten secret. */
	registry_secret_docker_auth?: BasetenRegistrySecretDockerAuthV1Input | null;
	/** Required when auth_method is AWS_ASSUME_ROLE. Baseten assumes the given IAM role with its own AWS principal and your organization's external ID, with no OIDC provider registration in your account. */
	aws_assume_role_docker_auth?: BasetenAwsAssumeRoleDockerAuthV1Input | null;
};

export type BasetenEgressRestrictionsV1Input = {
	/** Allowed outbound FQDNs; '*' wildcards are supported. */
	fqdn_allow_list?: Array<string> | null;
	/** Allowed outbound IPv4 addresses or CIDR ranges. */
	ip_allow_list?: Array<string> | null;
};

export type BasetenEmbeddingBenchmarkMetricsV1Input = {
	e2e_latency_ms_p50?: number | null;
	e2e_latency_ms_p99?: number | null;
	input_tokens_per_sec?: number | null;
	requests_per_sec?: number | null;
};

/** One desired upstream target. The customer picks a provider; Baseten owns the upstream host and protocol adapter. */
export type BasetenEndpointTargetRequestV1Input = {
	/** Upstream provider for this target. */
	provider: BasetenGatewayEndpointProviderV1Input;
	/** Secret holding the provider credential. Required for external providers. */
	secret_id?: string | null;
	/** Model name to send upstream. Required for external providers and optional for BASETEN targets. */
	target_model?: string | null;
	/** HTTPS base URL of the upstream OpenAI-compatible server. Must not include a port. Required for and only valid with OPENAI_COMPATIBLE. */
	base_url?: string | null;
	/** Baseten model to route to. Required for and only valid with BASETEN. */
	model_id?: string | null;
	/** Baseten model environment to route to. Only valid with BASETEN. Omit or pass `production` to target production. */
	environment_name?: string | null;
	/** Google Vertex configuration. Required for and only valid with VERTEX. */
	vertex_config?: BasetenVertexTargetConfigV1Input | null;
};

export type BasetenGatewayEndpointProviderV1Input =
	| 'ANTHROPIC'
	| 'OPENAI'
	| 'XAI'
	| 'BASETEN'
	| 'BASETEN_MODEL_API'
	| 'VERTEX'
	| 'OPENAI_COMPATIBLE';

/** GCP OIDC details for the registry. */
export type BasetenGcpOidcDockerAuthV1Input = {
	/** GCP service account name for OIDC authentication */
	service_account: string;
	/** GCP workload identity provider for OIDC authentication */
	workload_identity_provider: string;
};

/** GCP details for the registry. */
export type BasetenGcpServiceAccountJsonDockerAuthV1Input = {
	/** Name of the service account secret */
	service_account_json_secret_ref: BasetenSecretReferenceV1Input;
};

export type BasetenGitInfoInput = {
	latest_commit_sha: string;
	latest_tag: string | null;
	commits_since_tag: number | null;
	has_uncommitted_changes: boolean;
};

/** Upstream provider of a route target, named like the route target types. */
export type BasetenGridProviderV1Input =
	| 'BASETEN_MODEL_API'
	| 'OPENAI'
	| 'ANTHROPIC'
	| 'XAI'
	| 'VERTEX'
	| 'OPENAI_COMPATIBLE'
	| 'BEDROCK'
	| 'AZURE';

export type BasetenGridRouteUsageDimensionV1Input =
	| 'USER'
	| 'TEAM'
	| 'MODEL'
	| 'PROVIDER'
	| 'INTELLIGENT_ROUTE'
	| 'HARNESS'
	| 'API_KEY';

export type BasetenGridRouteUsageHarnessV1Input =
	| 'CLAUDE_CODE'
	| 'OPENCODE'
	| 'CODEX'
	| 'PI';

export type BasetenGroupMetadataV1Input = {
	/** Optional display name for the group. */
	name?: string | null;
	/** External-system identifier for this group. Unique within the caller's org. */
	external_entity_id: string;
};

/** The formats a delta snapshot is encoded with. */
export type BasetenHotLoadIncrementalSnapshotMetadataV1Input = {
	/** The delta's compression format. */
	compression_format: string;
	/** The delta's checksum format. */
	checksum_format: string;
};

/** How Baseten finds a custom identity provider's signing keys. */
export type BasetenIdentityProviderJwksTypeV1Input =
	| 'DISCOVERY'
	| 'EXPLICIT_URL'
	| 'INLINE';

export type BasetenIdentityProviderTypeV1Input = 'PREDEFINED' | 'CUSTOM';

/** Configuration for interactive debugging sessions on training jobs. */
export type BasetenInteractiveSessionConfigV1Input = {
	/** When to create the interactive session. 'on_startup' creates on job start, 'on_failure' creates on job failure, 'on_demand' bypasses automatic session creation. */
	trigger?: BasetenV1InteractiveSessionTriggerInput;
	/** Number of minutes before the interactive session times out. */
	timeout_minutes?: number;
	/** The IDE client for the interactive session. */
	session_provider?: BasetenV1InteractiveSessionProviderInput;
	/** The authentication provider for the interactive session. */
	auth_provider?: BasetenV1InteractiveSessionAuthProviderInput;
};

export type BasetenLLMBenchmarkMetricsV1Input = {
	ttft_ms_p50?: number | null;
	output_tokens_per_sec_per_user_p50?: number | null;
	max_concurrent_users_at_50ms_tpot?: number | null;
	requests_per_sec_p50?: number | null;
	cost_per_1m_tokens_usd?: number | null;
};

export type BasetenLLMRuntimeV1Input = {
	/** Runtime OIDC token mounting configuration */
	oidc?: BasetenRuntimeOidcV1Input | null;
};

export type BasetenLibraryListingMetadataV1Input = {
	parameter_count?: number | null;
	context_length?: number | null;
	input_modalities?: Array<BasetenLibraryListingModalityInput>;
	output_modalities?: Array<BasetenLibraryListingModalityInput>;
	license: string;
	variant?: string | null;
	base_model?: string | null;
	publisher?: string | null;
	model_api_slug?: string | null;
	release_date?: string | null;
	description?: string | null;
	trending?: boolean;
	model_family?: string | null;
};

export type BasetenLibraryListingModalityInput =
	| 'text'
	| 'image'
	| 'audio'
	| 'video'
	| 'embedding'
	| 'rerank'
	| 'decision';

/** Create a model by forking a library listing accessible to the caller's organization. */
export type BasetenLibraryListingSourceV1Input = {
	kind?: 'library_listing';
	/** Identifier of the publishing organization, as returned by `GET /v1/library_models`. */
	lab_display_name: string;
	/** Listing identifier within the publishing organization. */
	user_defined_listing_id: string;
	/** Optional name for the new deployed model. Defaults to the listing's configured name. */
	deployed_model_name?: string | null;
};

export type BasetenLimitEnforcementV1Input = 'CASCADING' | 'INDEPENDENT';

export type BasetenLimitTypeV1Input =
	| 'REQUEST'
	| 'TOKEN'
	| 'CONCURRENT_REQUEST'
	| 'UNCACHED_INPUT_TOKEN'
	| 'OUTPUT_TOKEN';

export type BasetenLoadCheckpointConfigInput = {
	/** Whether checkpoint loading is enabled */
	enabled?: boolean;
	/** Folder where checkpoints will be downloaded */
	download_folder?: string;
	/** List of checkpoint configurations */
	checkpoints?: Array<
		| BasetenBasetenLatestCheckpointConfigInput
		| BasetenBasetenNamedCheckpointConfigInput
		| BasetenLoopsCheckpointConfigInput
	>;
};

/** A log severity level. */
export type BasetenLogLevelV1Input = 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR';

export type BasetenLoopsCheckpointConfigInput = {
	/** ID of the Loops run to load the checkpoint from */
	run_id: string;
	/** Name of the checkpoint to load */
	checkpoint_name: string;
	/** Which checkpoint target to load: 'trainer' (full training state) or 'sampler' (inference weights) */
	target?: 'trainer' | 'sampler';
	typ?: 'loops_checkpoint';
};

/** Where a Loops run's trainer or a standalone sampler runs. */
export type BasetenLoopsPlacementScopeV1Input =
	| 'default'
	| 'serverless'
	| 'dedicated';

/** What the caller intends to run. Reinforcement learning runs a trainer and a sampler; supervised fine-tuning runs a trainer alone. A model can therefore be enabled for one and not the other, and the same model can support a longer sequence length for SFT than for RL. */
export type BasetenLoopsUseCaseV1Input = 'rl' | 'sft';

/** A message in the conversation. */
export type BasetenMessagesInputMessageInput = {
	/** The role of the message author. System prompts are passed via the top-level `system` field, not as a message. */
	role: 'user' | 'assistant';
	/** The message content. Pass a string for text-only messages or an array of content blocks for messages that include tool calls or tool results. */
	content:
		| string
		| Array<
				| BasetenMessagesTextBlockInput
				| BasetenMessagesToolUseBlockInput
				| BasetenMessagesToolResultBlockInput
		  >;
};

/** A text content block. */
export type BasetenMessagesTextBlockInput = {
	/** The block type, always `text`. */
	type: 'text';
	/** The text content. */
	text: string;
};

/** Controls which tool (if any) the model calls. */
export type BasetenMessagesToolChoiceInput =
	| {
			/** The model decides whether to call a tool. */
			type: 'auto';
			/** If `true`, restricts the model to calling at most one tool per response. */
			disable_parallel_tool_use?: boolean;
	  }
	| {
			/** The model must call a tool but may pick which one. */
			type: 'any';
	  }
	| {
			/** The model must call the named tool. */
			type: 'tool';
			/** The exact name of the tool to call. */
			name: string;
	  }
	| {
			/** The model must not call any tool. */
			type: 'none';
	  };

/** A tool the model can call. */
export type BasetenMessagesToolDefinitionInput = {
	/** A unique name for the tool. */
	name: string;
	/** A description of what the tool does. The model uses this to decide when to call it. */
	description?: string;
	/** A JSON Schema object describing the tool's expected input. */
	input_schema: Record<string, BasetenJsonValue>;
};

/** A tool result content block supplied by the user in response to a tool call. */
export type BasetenMessagesToolResultBlockInput = {
	/** The block type, always `tool_result`. */
	type: 'tool_result';
	/** The `id` of the `tool_use` block this result responds to. */
	tool_use_id: string;
	/** The tool's output. Pass a string for simple results or an array of text blocks for structured output. */
	content: string | Array<BasetenMessagesTextBlockInput>;
	/** Set to `true` if the tool call raised an error. */
	is_error?: boolean;
};

/** A tool use content block generated by the model. */
export type BasetenMessagesToolUseBlockInput = {
	/** The block type, always `tool_use`. */
	type: 'tool_use';
	/** A unique identifier for this tool call. Use this as `tool_use_id` in the matching tool result. */
	id: string;
	/** The name of the tool being called. */
	name: string;
	/** The arguments passed to the tool, matching the tool's `input_schema`. */
	input: Record<string, BasetenJsonValue>;
};

/** How metric values are aggregated over the request. */
export type BasetenMetricModeV1Input = 'CURRENT' | 'SUMMARY' | 'SERIES';

export type BasetenModelApiCostDimensionV1Input =
	| 'api_key_prefix'
	| 'user'
	| 'model'
	| 'service_tier'
	| 'team';

/** Create a model from an archive previously uploaded via the credentials issued by `POST /v1/prepare_model_upload`. */
export type BasetenModelArchiveSourceV1Input = {
	kind?: 'model_archive';
	/** Name of the new model. */
	name: string;
	/** Deployment-level configuration for the model's first deployment. */
	deployment: BasetenDeploymentArchivePayloadV1Input;
	/** S3 key of the uploaded archive, from the credentials returned by `POST /v1/prepare_model_upload`. Omit for model formats that are not built from an archive (for example, BIS-LLM), where prepare issues no upload target. */
	s3_key?: string | null;
	/** If true, the uploaded archive is not downloadable after creation. Locked at model creation; cannot be changed by subsequent deployments. */
	disable_archive_download?: boolean;
};

export type BasetenModelConfigV1Input = {
	/** Shared endpoint slug. */
	slug: string;
	rate_limits?: Array<BasetenRateLimitV1Input>;
	usage_limits?: Array<BasetenUsageLimitV1Input>;
};

/** A complete one-time schedule submitted for create or replacement. */
export type BasetenOneTimeAutoscalingScheduleUpsertV1Input = {
	/** Stable schedule identifier. Omit this field to create a schedule. */
	id?: string | null;
	/** Name of the schedule */
	name: string;
	/** Whether the schedule is enabled */
	enabled: boolean;
	/** Complete raw autoscaling overrides for the schedule. Every field is required; nullable fields store no schedule override and follow the current environment value. */
	autoscaling_settings: BasetenAutoscalingScheduleSettingsRequestV1Input;
	/** One-time schedule cadence */
	cadence: 'ONE_TIME';
	/** Inclusive start of the schedule window in ISO 8601 format. New schedules must start in the future. */
	start_at: string;
	/** Exclusive end of the schedule window in ISO 8601 format */
	end_at: string;
};

/** A request to order training jobs. */
export type BasetenOrderByV1Input = {
	/** The field to order by. */
	field: string;
	/** The direction to order by. */
	order: string;
};

/** An identity provider Baseten supports. */
export type BasetenPredefinedIdentityProviderKindV1Input =
	| 'GITHUB_ACTIONS'
	| 'GCP'
	| 'BASETEN'
	| 'AWS_IAM'
	| 'AWS_EKS'
	| 'AZURE_MANAGED_IDENTITY_V1'
	| 'AZURE_MANAGED_IDENTITY_V2'
	| 'AZURE_AKS';

/** The promotion cleanup strategy. */
export type BasetenPromotionCleanupStrategyV1Input =
	| 'KEEP'
	| 'SCALE_TO_ZERO'
	| 'DEACTIVATE';

/** Changes to an environment's settings, applied to a promoted deployment. */
export type BasetenPromotionEnvironmentSettingsUpdateV1Input = {
	/** Region for the promoted deployment, from `GET /v1/teams/{team_id}/regions`. Use an empty string for Global. If omitted, the deployment keeps its region. Regional environments only accept Global deployments. */
	region?: string | null;
	/** Instance type for the promoted deployment, from `GET /v1/instance_types`. A different instance type than the deployment's creates a new deployment on it. Cannot be set with `preserve_env_instance_type: true`. */
	instance_type_id?: string | null;
	/** Autoscaling settings for the promoted deployment. */
	autoscaling_settings?: BasetenUpdateAutoscalingSettingsV1Input | null;
	/** Request backpressure settings for the promoted deployment. A null policy clears it. */
	request_backpressure_settings?: BasetenUpdateRequestBackpressureSettingsV1Input | null;
	/** Autoscaling schedule changes for the environment, applied when the promotion completes. */
	autoscaling_schedule_settings?: BasetenUpdateAutoscalingScheduleSettingsV1Input | null;
	/** Promotion settings for the environment, also used for this promotion. */
	promotion_settings?: BasetenUpdatePromotionSettingsV1Input | null;
};

export type BasetenRateLimitUnitV1Input = 'SECOND' | 'MINUTE';

export type BasetenRateLimitV1Input = {
	/** The type of the rate limit */
	type: BasetenLimitTypeV1Input;
	/** The unit of the rate limit */
	unit: BasetenRateLimitUnitV1Input;
	/** The threshold for the rate limit */
	threshold: number;
};

/** Authentication via a Baseten secret for any Docker registry (Docker Hub, GHCR, NGC, etc.). The referenced secret must contain credentials in the format 'username:password'. For Docker Hub, set registry to 'https://index.docker.io/v1/'. For GHCR, use 'ghcr.io'. */
export type BasetenRegistrySecretDockerAuthV1Input = {
	/** Reference to a Baseten secret containing credentials in the format 'username:password' */
	secret_ref: BasetenSecretReferenceV1Input;
};

export type BasetenRequestBackpressurePolicyV1Input =
	| 'QUEUE_ON_FULL'
	| 'REJECT_ON_FULL';

/** Where the custom identity provider's signing keys are. */
export type BasetenRequestIdentityProviderJwksV1Input = {
	/** `DISCOVERY` reads the issuer's `/.well-known/openid-configuration` and follows its `jwks_uri`, re-reading it as keys are refreshed. `EXPLICIT_URL` fetches `url`. `INLINE` uses `keys`, for an issuer Baseten can't reach; update them when they rotate. */
	type: BasetenIdentityProviderJwksTypeV1Input;
	/** The JWK Set URL, for `EXPLICIT_URL` only: https on port 443, without a query, returning `application/json` or `application/jwk-set+json`. */
	url?: string | null;
	/** Public RSA or EC keys as JWKs, each with a different string `kid`, for `INLINE` only. Up to 10. */
	keys?: Array<Record<string, BasetenJsonValue>> | null;
};

export type BasetenResponsesFunctionCallInput = {
	type: 'function_call';
	id?: string;
	call_id: string;
	name: string;
	/** The function arguments, encoded as a JSON string. */
	arguments: string;
};

/** The result of an application function call. Match call_id to the function_call item and encode the result as a string. */
export type BasetenResponsesFunctionCallOutputInput = {
	type: 'function_call_output';
	call_id: string;
	output: string;
};

export type BasetenResponsesInputMessageInput = {
	role: 'user' | 'assistant' | 'system' | 'developer';
	content:
		| string
		| Array<{
				type: 'input_text' | 'output_text';
				text: string;
		  }>;
	type?: 'message';
};

export type BasetenResponsesReasoningItemInput = {
	type: 'reasoning';
	id: string;
	summary?: Array<Record<string, BasetenJsonValue>>;
	content?: Array<{
		type: 'reasoning_text';
		text: string;
	}>;
};

/** The rolling deploy strategy. */
export type BasetenRollingDeployStrategyV1Input = 'REPLICA';

export type BasetenRuntimeOidcV1Input = {
	/** If true, mounts an OIDC bearer token for the deployment to access at runtime. If unset, the platform default applies. */
	enabled?: boolean | null;
	/** BYOK configuration for envelope-encrypted BDN weights in BIS-LLM deployments. Requires runtime.oidc.enabled to be true. */
	byok?: Record<string, BasetenJsonValue> | null;
};

/** Delete at the specified absolute timestamp. */
export type BasetenSandboxDateExpirationPolicyV1Input = {
	action: 'DELETE';
	type: 'DATE';
	value: string;
};

/** Duration using seconds, minutes, hours, or composite durations such as 1h30m. Whole days and weeks are also supported, for example 7d or 2w, where d is 24h and w is 7 × 24h. Days and weeks cannot be combined with other units, so 1d12h is rejected; use 36h instead. Values are returned exactly as… */
export type BasetenSandboxDurationV1Input = string;

/** Environment variable with name and value */
export type BasetenSandboxEnvV1Input = {
	/** Name of the environment variable. Must start with a letter or underscore and contain only letters, digits and underscores (^[A-Za-z_][A-Za-z0-9_]*$); create and update reject other names. */
	name?: string;
	/** Whether the value is a secret. Defaults to true; secret values are returned as "****". Set false explicitly to return the original value. */
	secret?: boolean;
	/** Value of the environment variable */
	value?: string;
};

/** Expiration policy. The type determines whether value is a duration or an absolute timestamp. */
export type BasetenSandboxExpirationPolicyV1Input =
	| BasetenSandboxTTLIdleExpirationPolicyV1Input
	| BasetenSandboxTTLMaxAgeExpirationPolicyV1Input
	| BasetenSandboxDateExpirationPolicyV1Input;

/** Filesystem configuration of a sandbox. The sandbox filesystem is held in memory, so files written count against the sandbox memory. */
export type BasetenSandboxFilesystemV1Input = {
	/** Maximum memory the filesystem can use, as a percentage of the sandbox memory (e.g. "80%"), a size (e.g. "2Gi") or a number of Mi (e.g. 2048). Defaults to 50%. */
	max_memory_usage?: string | number;
};

/** Lifecycle configuration controlling automatic sandbox deletion based on idle time, max age, or specific dates */
export type BasetenSandboxLifecycleV1Input = {
	/** List of expiration policies. Multiple policies can be combined; whichever condition is met first triggers the action. */
	expiration_policies?: Array<BasetenSandboxExpirationPolicyV1Input>;
	/** Duration to keep the sandbox record after termination for log access (e.g., '1h', '24h', '7d'). Defaults to 5m. Subject to maximum quota limits. */
	terminated_retention?: BasetenSandboxDurationV1Input;
};

/** Key-value pairs for organizing and filtering resources. Labels can be used to categorize resources by environment, project, team, or any custom taxonomy. */
export type BasetenSandboxMetadataLabelsV1Input = { [key: string]: string };

export type BasetenSandboxMetricModeV1Input = 'CURRENT' | 'SUMMARY' | 'SERIES';

export type BasetenSandboxMetricNameV1Input =
	| 'baseten_sandbox_requests_total'
	| 'baseten_sandbox_cpu_usage_cores'
	| 'baseten_sandbox_memory_bytes';

/** A port for a resource */
export type BasetenSandboxPortV1Input = {
	/** The name of the port */
	name?: string;
	/** The protocol of the port */
	protocol?: 'HTTP' | 'TCP' | 'UDP' | 'TLS';
	/** The target port of the port */
	target: number;
};

/** Set of ports for a resource */
export type BasetenSandboxPortsV1Input = Array<BasetenSandboxPortV1Input>;

/** HTTP headers as name-value pairs. At most 20 headers and 8 KiB of names and values in total unless your quota allows more. */
export type BasetenSandboxPreviewHeadersV1Input = { [key: string]: string };

/** Lifetime counted from the request, using seconds, minutes, hours or composite durations such as 1h30m. Whole days are also supported, for example 7d; days cannot be combined with other units. The preview is deleted when it elapses. */
export type BasetenSandboxPreviewTtlV1Input = string;

/** Delete after the specified period of inactivity. */
export type BasetenSandboxTTLIdleExpirationPolicyV1Input = {
	action: 'DELETE';
	type: 'TTL_IDLE';
	value: BasetenSandboxDurationV1Input;
};

/** Delete after the specified total lifetime. */
export type BasetenSandboxTTLMaxAgeExpirationPolicyV1Input = {
	action: 'DELETE';
	type: 'TTL_MAX_AGE';
	value: BasetenSandboxDurationV1Input;
};

/** A persistent volume mounted in the sandbox. The volume must exist, be in the sandbox's region and not be mounted elsewhere. A sandbox mounts at most one persistent volume. */
export type BasetenSandboxVolumeAttachmentV1Input = {
	/** Name of the volume to mount. */
	name: string;
	/** Absolute path where the volume is mounted in the sandbox. */
	mount_path: string;
	/** Mount the volume read-only. Defaults to false. */
	read_only?: boolean;
};

/** Volume status, always uppercase. */
export type BasetenSandboxVolumeStatusV1Input =
	| 'DEPLOYING'
	| 'DEPLOYED'
	| 'FAILED'
	| 'DELETING';

export type BasetenSecretReferenceV1Input = {
	/** Name of the secret to reference. */
	name: string;
};

/** A service account's access, as sent. Omit a list for no restriction; never send it empty. */
export type BasetenServiceAccountPresetPermissionsRequestV1Input = {
	/** What the service account may do. WORKSPACE_MANAGE_API_KEYS is for organization-level accounts only; every other type needs a team. */
	type: BasetenServiceAccountPresetTypeV1Input;
	/** WORKSPACE_INVOKE and WORKSPACE_EXPORT_METRICS only. Models the account covers. Omit for every model in the team, including models added later. */
	model_ids?: Array<string> | null;
	/** WORKSPACE_INVOKE: environments the account may call; omit for all. With model_ids, each model must have each environment. WORKSPACE_MANAGE_ALL: restricted environments the account may also manage. */
	environment_names?: Array<string> | null;
	/** WORKSPACE_INVOKE_MODEL_APIS only. Model APIs the account may call; omit for all. */
	model_api_slugs?: Array<string> | null;
};

/** What a service account may do: the workspace API key categories, plus Model APIs. Temporary: mirrors API key access until fine-grained access control is available, and may be removed. */
export type BasetenServiceAccountPresetTypeV1Input =
	| 'WORKSPACE_MANAGE_ALL'
	| 'WORKSPACE_INVOKE'
	| 'WORKSPACE_EXPORT_METRICS'
	| 'WORKSPACE_MANAGE_API_KEYS'
	| 'WORKSPACE_INVOKE_MODEL_APIS';

export type BasetenSharedEndpointRegionV1Input = 'UNRESTRICTED' | 'EU';

export type BasetenSortOrderV1Input = 'asc' | 'desc';

/** Outcome of a whole startup attempt. */
export type BasetenStartupOutcomeV1Input = 'SUCCESS' | 'FAILED' | 'STALLED';

/** A stage of a replica startup. - ``SCHEDULING``: waiting for the replica to be placed on a node. - ``IMAGE_PULL``: pulling the container image. - ``WEIGHT_DOWNLOAD``: downloading model weights. - ``CONTAINER_CREATE``: creating and starting the model container, including ``CONTAINER_START`` and… */
export type BasetenStartupPhaseV1Input =
	| 'SCHEDULING'
	| 'IMAGE_PULL'
	| 'WEIGHT_DOWNLOAD'
	| 'CONTAINER_CREATE'
	| 'CONTAINER_START'
	| 'READINESS';

/** Field to sort startup attempts by. */
export type BasetenStartupSortFieldV1Input =
	| 'OUTCOME'
	| 'STARTED_AT'
	| 'READY_AT'
	| 'DURATION';

export type BasetenTTSBenchmarkMetricsV1Input = {
	ttft_ms_p50?: number | null;
	max_concurrent_streams_at_rtf1?: number | null;
	ttft_ms_p50_at_max_concurrency?: number | null;
	cost_per_audio_minute_usd?: number | null;
};

/** What a token minted by POST /v1/token grants access to. */
export type BasetenTokenScopeV1Input = 'sandboxes';

export type BasetenToolCallUsageDimensionV1Input = 'TEAM';

/** How a shadow rule picks which requests to shadow. RANDOM picks each request independently. USER_SESSION keeps a whole session together, so every request in a sampled session is shadowed. */
export type BasetenTrafficRoutingRuleShadowSamplingModeV1Input =
	| 'RANDOM'
	| 'USER_SESSION';

/** A complete rule to create or replace. */
export type BasetenTrafficRoutingRuleUpsertV1Input = {
	/** Omit to create a rule, or pass an existing rule's ID to replace it. A replace can't change the target: delete the rule and create a new one instead. */
	id?: string | null;
	/** Rule type. A shadow rule sends a copy of the environment's traffic to its target. */
	type: 'SHADOW';
	/** Where the rule sends traffic. Exactly one target. */
	targets: Array<BasetenTrafficRoutingTargetUpsertV1Input>;
	/** Percentage of the environment's traffic to shadow */
	percent_traffic: number;
	/** When the rule stops, in ISO 8601 format with a timezone, at most 7 days out */
	expires_at: string;
	/** How requests are picked for shadowing. Defaults to USER_SESSION. */
	sampling_mode?: BasetenTrafficRoutingRuleShadowSamplingModeV1Input;
	/** Whether a shadow request is cancelled when the original client disconnects */
	propagate_client_cancellation: boolean;
};

/** Where a rule sends traffic. Set exactly one of deployment_id and environment. */
export type BasetenTrafficRoutingTargetUpsertV1Input = {
	/** ID of the target deployment */
	deployment_id?: string | null;
	/** Name of the target environment. Traffic goes to whichever deployment the environment is serving. */
	environment?: string | null;
};

/** Read-only BDN mounts with the same reference semantics as inference. */
export type BasetenTrainingBDNConfigV1Input = {
	mounts?: Array<BasetenTrainingBDNMountV1Input>;
};

/** A requested read-only BDN dataset mount. */
export type BasetenTrainingBDNMountV1Input = {
	source: string;
	path: string;
	/** Relative glob patterns selecting files to mount; empty includes all files. */
	include?: Array<string>;
	/** Relative glob patterns excluding files from the mount; exclusions win. */
	exclude?: Array<string>;
};

/** Authentication configuration for a training weight source. */
export type BasetenTrainingWeightAuthV1Input = {
	/** Method used to authenticate the weight source. */
	auth_method: BasetenAuthMethodInput;
	/** Name of the workspace secret used for custom-secret authentication. */
	auth_secret_name?: string | null;
	/** AWS IAM role ARN used for OIDC authentication. */
	aws_oidc_role_arn?: string | null;
	/** AWS region used for OIDC authentication. */
	aws_oidc_region?: string | null;
	/** GCP service account used for OIDC authentication. */
	gcp_oidc_service_account?: string | null;
	/** GCP workload identity provider used for OIDC authentication. */
	gcp_oidc_workload_id_provider?: string | null;
	/** AWS IAM role ARN that Baseten assumes to access the weight source. */
	aws_assume_role_arn?: string | null;
	/** AWS region used for assume-role authentication. */
	aws_assume_role_region?: string | null;
};

/** This data models is used to flexibly store info alongside oracle versions. There is a corresponding data model in the truss client. In contrast, here all fields are optional for backwards compatibility with old clients. */
export type BasetenTrussUserEnvInput = {
	truss_client_version?: string | null;
	python_version?: string | null;
	pydantic_version?: string | null;
	mypy_version?: string | null;
	is_library_deployment?: boolean;
	is_frontend_deployment?: boolean;
	git_info?: BasetenGitInfoInput | null;
};

/** Partial mutation of an environment's autoscaling schedule collection. */
export type BasetenUpdateAutoscalingScheduleSettingsV1Input = {
	/** IANA timezone shared by the resulting collection. Omission preserves the current timezone; null is allowed only when deleting every schedule. */
	timezone?: string | null;
	/** Complete schedules to create or replace. Existing schedules omitted from this list are unchanged. */
	schedules?: Array<
		| BasetenAutoscalingScheduleUpsertV1Input
		| BasetenOneTimeAutoscalingScheduleUpsertV1Input
	>;
	/** Stable identifiers of schedules to delete. To clear all schedules, include every existing schedule identifier. */
	delete_schedules?: Array<string>;
};

/** A request to update autoscaling settings for a deployment. All fields are optional, and we only update ones passed in. */
export type BasetenUpdateAutoscalingSettingsV1Input = {
	/** Minimum number of replicas */
	min_replica?: number | null;
	/** Maximum number of replicas */
	max_replica?: number | null;
	/** Timeframe of traffic considered for autoscaling decisions */
	autoscaling_window?: number | null;
	/** Waiting period before scaling down any active replica */
	scale_down_delay?: number | null;
	/** Number of requests per replica before scaling up */
	concurrency_target?: number | null;
	/** Target utilization percentage for scaling up/down. */
	target_utilization_percentage?: number | null;
	/** Target number of in-flight tokens for autoscaling decisions. Early access only. */
	target_in_flight_tokens?: number | null;
	/** Maximum percentage of replicas that can be removed per autoscaling window (1–50). E.g. 20 means at most 20% of replicas are removed per window. */
	max_scale_down_rate?: number | null;
};

/** Settings of a custom identity provider to change. */
export type BasetenUpdateCustomIdentityProviderConfigV1Input = {
	/** Where the provider's signing keys are; checked like when adding it */
	jwks: BasetenRequestIdentityProviderJwksV1Input;
};

/** Manage-access settings to apply to an environment group. */
export type BasetenUpdateEnvironmentGroupManageAccessV1Input = {
	/** Whether to restrict this environment to a specific set of users. */
	is_restricted: boolean;
	/** IDs of users granted manage access while restricted. Only meaningful when is_restricted is true. */
	user_ids?: Array<string>;
};

export type BasetenUpdateGridHarnessDefaultsV1Input = {
	/** Route IDs for the model roles to change; roles left out are unchanged. Every route must belong to the team. Pass null to clear every role, or omit to leave the harness unchanged. */
	claude_code?: BasetenUpdateGridHarnessModelsV1Input | null;
	/** Route IDs for the model roles to change; roles left out are unchanged. Every route must belong to the team. Pass null to clear every role, or omit to leave the harness unchanged. */
	opencode?: BasetenUpdateGridHarnessModelsV1Input | null;
	/** Route IDs for the model roles to change; roles left out are unchanged. Every route must belong to the team. Pass null to clear every role, or omit to leave the harness unchanged. */
	codex?: BasetenUpdateGridHarnessModelsV1Input | null;
	/** Route IDs for the model roles to change; roles left out are unchanged. Every route must belong to the team. Pass null to clear every role, or omit to leave the harness unchanged. */
	pi?: BasetenUpdateGridHarnessModelsV1Input | null;
};

export type BasetenUpdateGridHarnessModelsV1Input = {
	/** Route ID for the primary model, which new sessions use. Omit to keep the current route, or pass null to use the team's default. */
	primary?: string | null;
	/** Route ID for background tasks, such as session titles. Omit to keep the current route, or pass null to use the team's default. */
	background?: string | null;
};

export type BasetenUpdateGridSpendLimitSettingV1Input = {
	/** Standing spend limit in USD for each UTC calendar month. Send null to remove the limit; omit to leave it unchanged. */
	user_monthly_limit_usd?: string | null;
	/** Spend limit in USD for the current UTC calendar month, which supersedes the standing limit. Send null to remove it; omit to leave it unchanged. */
	month_override_usd?: string | null;
};

export type BasetenUpdateGridTeamSpendLimitSettingV1Input = {
	/** Spend limit in USD for each UTC calendar month that applies to each member's Grid spend in this team, unless the member has a limit of their own. Send null to remove it; omit to leave it unchanged. */
	per_member_monthly_limit_usd?: string | null;
	/** Spend limit in USD for each UTC calendar month on the Grid spend of all members in this team together. Send null to remove it; omit to leave it unchanged. */
	team_wide_monthly_limit_usd?: string | null;
};

export type BasetenUpdateGroupMetadataV1Input = {
	/** Optional display name for the group. */
	name?: string | null;
};

/** Promotion settings to update for a model environment */
export type BasetenUpdateModelPromotionSettingsV1Input = {
	/** Whether to deploy on all promotions. Enabling this flag allows model code to safely handle environment-specific logic. When a deployment is promoted, a new deployment will be created with a copy of the image. */
	redeploy_on_promotion?: boolean | null;
	/** Whether the environment should rely on rolling deploy orchestration. */
	rolling_deploy?: boolean | null;
	/** The cleanup strategy to use after a promotion completes. */
	promotion_cleanup_strategy?: BasetenPromotionCleanupStrategyV1Input | null;
	/** Rolling deploy configuration for promotions */
	rolling_deploy_config?: BasetenUpdateRollingDeployConfigV1Input | null;
	/** Deprecated: models don't support canary promotions, and `true` is rejected. Use `rolling_deploy`. */
	ramp_up_while_promoting?: boolean | null;
	/** Deprecated: models don't support canary promotions. */
	ramp_up_duration_seconds?: number | null;
};

/** Promotion settings for model promotion */
export type BasetenUpdatePromotionSettingsV1Input = {
	/** Whether to deploy on all promotions. Enabling this flag allows model code to safely handle environment-specific logic. When a deployment is promoted, a new deployment will be created with a copy of the image. */
	redeploy_on_promotion?: boolean | null;
	/** Whether the environment should rely on rolling deploy orchestration. */
	rolling_deploy?: boolean | null;
	/** The cleanup strategy to use after a promotion completes. */
	promotion_cleanup_strategy?: BasetenPromotionCleanupStrategyV1Input | null;
	/** Rolling deploy configuration for promotions */
	rolling_deploy_config?: BasetenUpdateRollingDeployConfigV1Input | null;
	/** Whether to ramp up traffic while promoting */
	ramp_up_while_promoting?: boolean | null;
	/** Duration of the ramp up in seconds */
	ramp_up_duration_seconds?: number | null;
};

/** A request to update request backpressure settings. */
export type BasetenUpdateRequestBackpressureSettingsV1Input = {
	/** Backpressure policy to apply. Null indicates no policy (on update, clears an existing one). */
	policy?: BasetenRequestBackpressurePolicyV1Input | null;
};

/** Rolling deploy config for promoting chains and oracles */
export type BasetenUpdateRollingDeployConfigV1Input = {
	/** The rolling deploy strategy to use for promotions. */
	rolling_deploy_strategy?: BasetenRollingDeployStrategyV1Input | null;
	/** The maximum surge percentage for rolling deploys. */
	max_surge_percent?: number | null;
	/** The maximum unavailable percentage for rolling deploys. */
	max_unavailable_percent?: number | null;
	/** The stabilization time in seconds for rolling deploys. */
	stabilization_time_seconds?: number | null;
	/** The replica overhead percentage for rolling deploys. */
	replica_overhead_percent?: number | null;
};

/** Partial update of an environment's traffic routing rules. */
export type BasetenUpdateTrafficRoutingSettingsV1Input = {
	/** Complete rules to create or replace. Existing rules omitted here are unchanged. */
	rules?: Array<BasetenTrafficRoutingRuleUpsertV1Input>;
	/** IDs of rules to delete */
	delete_rules?: Array<string>;
};

export type BasetenUpsertGridConnectionBedrockAccessKeysAuthV1Input = {
	/** The secret holds the access keys of an IAM user, as the base64-encoded JSON object `{"AccessKeyId": "...", "SecretAccessKey": "..."}` */
	method: 'access_keys';
};

export type BasetenUpsertGridConnectionBedrockApiKeyAuthV1Input = {
	/** The secret holds a long-term Amazon Bedrock API key. */
	method: 'api_key';
};

export type BasetenUpsertGridConnectionConfigAnthropicV1Input = {
	/** Provider kind for Anthropic. */
	provider: 'ANTHROPIC';
	/** Name of an existing secret, owned by the same team, that holds the provider API key. */
	secret_name: string;
};

export type BasetenUpsertGridConnectionConfigAzureV1Input = {
	/** Provider kind for Microsoft Azure. Route targets name a deployment, which must be named after its Azure model. Claude models (`claude-*`) use the Anthropic Messages API, and other models use the OpenAI-compatible APIs. */
	provider: 'AZURE';
	/** Name of an existing secret, owned by the same team, that holds the provider API key. */
	secret_name: string;
	/** Name of the Azure AI Foundry or Azure OpenAI resource, the subdomain of `<resource_name>.openai.azure.com`. */
	resource_name: string;
};

export type BasetenUpsertGridConnectionConfigBedrockV1Input = {
	/** Provider kind for Amazon Bedrock. Claude models (`anthropic.*`) use the Anthropic Messages API, and other models use the OpenAI-compatible APIs. */
	provider: 'BEDROCK';
	/** Name of an existing secret, owned by the same team, that holds the provider API key. */
	secret_name: string;
	/** AWS Region of the Amazon Bedrock endpoint, for example `us-east-1`. */
	region: string;
	/** How the connection's secret authenticates with Amazon Bedrock. */
	auth:
		| BasetenUpsertGridConnectionBedrockApiKeyAuthV1Input
		| BasetenUpsertGridConnectionBedrockAccessKeysAuthV1Input;
};

export type BasetenUpsertGridConnectionConfigOpenAIV1Input = {
	/** Provider kind for OpenAI. */
	provider: 'OPENAI';
	/** Name of an existing secret, owned by the same team, that holds the provider API key. */
	secret_name: string;
	/** OpenAI region code for regional inference, for example `us`. Null or `all` uses global inference. */
	region?: string | null;
};

export type BasetenUpsertGridConnectionConfigVertexV1Input = {
	/** Provider kind for Google Vertex. */
	provider: 'VERTEX';
	/** Name of an existing secret, owned by the same team, that holds the provider API key. */
	secret_name: string;
	/** Google Cloud project ID or number of a project with Vertex AI enabled. */
	project_id: string;
	/** Google Cloud region that serves the Vertex AI models, for example `us-central1`. */
	location: string;
};

export type BasetenUpsertGridConnectionConfigXAIV1Input = {
	/** Provider kind for xAI. */
	provider: 'XAI';
	/** Name of an existing secret, owned by the same team, that holds the provider API key. */
	secret_name: string;
};

export type BasetenUpsertGridRouteTargetBasetenModelAPIV1Input = {
	/** Target kind for a Baseten Model API. */
	type: 'BASETEN_MODEL_API';
	/** Name of the target Model API. */
	model: string;
};

export type BasetenUpsertGridRouteTargetConnectionV1Input = {
	/** Target kind for a provider reached through a team connection. */
	type: 'CONNECTION';
	/** Model name sent to the provider. */
	model: string;
	/** Identifier of a connection owned by the route's team. Its provider serves the route. */
	connection_id: string;
};

export type BasetenUpsertGridRouteTargetIntelligentV1Input = {
	/** Target kind for an intelligent route: Baseten picks the model per request. */
	type: 'INTELLIGENT';
	/** Identifier of the route classifier that picks the model. List them with GET /v1/grid/route_classifiers. */
	route_classifier_id: string;
	/** How the classifier weighs cost against quality. Must be one of the classifier's supported tradeoffs. */
	tradeoff: 'cost' | 'balanced' | 'intelligence';
};

/** Fields that can be upserted on a training project. */
export type BasetenUpsertTrainingProjectV1Input = {
	/** Name of the training project. */
	name: string;
	/** Optional default GPU type for cache-enabled CPU job placement, such as H100. GPU jobs use their requested GPU type; uncached CPU jobs use normal CPU routing. Omitting this field preserves the stored default; providing a value updates it. Existing cache-affinity requirements still apply. */
	project_accelerator?: string | null;
};

export type BasetenUsageDimensionV1Input =
	| 'api_key'
	| 'user'
	| 'model'
	| 'team';

export type BasetenUsageLimitUnitV1Input = 'DAY';

export type BasetenUsageLimitV1Input = {
	/** The type of the usage limit */
	type: BasetenLimitTypeV1Input;
	/** The unit of the usage limit */
	unit: BasetenUsageLimitUnitV1Input;
	/** The threshold for the usage limit */
	threshold: number;
};

export type BasetenV1InteractiveSessionAuthProviderInput =
	| 'github'
	| 'microsoft';

export type BasetenV1InteractiveSessionProviderInput =
	| 'vs_code'
	| 'cursor'
	| 'ssh';

export type BasetenV1InteractiveSessionTriggerInput =
	| 'on_startup'
	| 'on_failure'
	| 'on_demand';

/** Settings of the custom identity provider to check. */
export type BasetenVerifyCustomIdentityProviderConfigV1Input = {
	/** The `iss` claim of the provider's tokens, matched exactly */
	issuer_url: string;
	/** Where the provider's signing keys are */
	jwks: BasetenRequestIdentityProviderJwksV1Input;
};

/** Settings of the predefined identity provider to check. */
export type BasetenVerifyPredefinedIdentityProviderConfigV1Input = {
	/** Which predefined provider */
	kind: BasetenPredefinedIdentityProviderKindV1Input;
	/** The issuer to check, for AWS IAM, Amazon EKS, Azure managed identity, and Azure Kubernetes Service, in the format the predefined identity providers endpoint shows */
	issuer_url?: string | null;
};

export type BasetenVertexTargetConfigV1Input = {
	/** Google Cloud project ID or project number. */
	project_id: string;
	/** Google Cloud location. */
	location: string;
};

/** Where volumes are stored. The same name under two hostings is two different volumes. - ``BASETEN_CLOUD``: Baseten's shared fleet. - ``SINGLE_TENANT``: your organization's single-tenant workload planes. - ``SELF_HOSTED``: workload planes in your own cloud account. */
export type BasetenVolumeHostingV1Input =
	| 'BASETEN_CLOUD'
	| 'SINGLE_TENANT'
	| 'SELF_HOSTED';

/** Authentication using an AWS IAM role assumed by Baseten. */
export type BasetenVolumeSyncAuthenticationAWSAssumeRoleV1Input = {
	/** AWS IAM role ARN to assume. */
	role_arn: string;
	/** AWS region for the assumed role session. */
	region: string;
};

/** Authentication using an AWS IAM role and Baseten workload identity. */
export type BasetenVolumeSyncAuthenticationAWSOIDCV1Input = {
	/** AWS IAM role ARN to assume through OIDC. */
	role_arn: string;
	/** AWS region for the OIDC role session. */
	region: string;
};

/** Authentication using GCP Workload Identity Federation. */
export type BasetenVolumeSyncAuthenticationGCPOIDCV1Input = {
	/** GCP service account to impersonate through OIDC. */
	service_account: string;
	/** Full resource name of the GCP workload identity provider. */
	workload_identity_provider: string;
};

/** Authentication using a Hugging Face trusted publisher and Baseten workload identity. */
export type BasetenVolumeSyncAuthenticationHuggingFaceOIDCV1Input = {
	/** Hugging Face username for an account CI/CD identity, or namespace/repository for a repository trusted publisher. Configure trust in Hugging Face before starting the sync. */
	resource: string;
};

/** BDN destination for a volume sync. */
export type BasetenVolumeSyncDestinationV1Input = {
	/** Destination as bdn:<namespace>/<volume> with an optional tag. */
	ref: string;
};

/** Azure Blob Storage source. */
export type BasetenVolumeSyncSourceAzureV1Input = {
	/** Remote source URI to materialize into the destination volume. */
	uri: string;
	/** Glob patterns selecting files to include. */
	include?: Array<string>;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string>;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Azure Blob Storage source type. */
	type: 'AZURE';
};

/** Baseten training artifact source. */
export type BasetenVolumeSyncSourceBasetenTrainingV1Input = {
	/** Remote source URI to materialize into the destination volume. */
	uri: string;
	/** Glob patterns selecting files to include. */
	include?: Array<string>;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string>;
	/** Baseten training artifact source type. */
	type: 'BASETEN_TRAINING';
};

/** CoreWeave object storage source. */
export type BasetenVolumeSyncSourceCoreWeaveV1Input = {
	/** Remote source URI to materialize into the destination volume. */
	uri: string;
	/** Glob patterns selecting files to include. */
	include?: Array<string>;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string>;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** CoreWeave object storage source type. */
	type: 'COREWEAVE';
};

/** Google Cloud Storage source. */
export type BasetenVolumeSyncSourceGCSV1Input = {
	/** Remote source URI to materialize into the destination volume. */
	uri: string;
	/** Glob patterns selecting files to include. */
	include?: Array<string>;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string>;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Google Cloud Storage source type. */
	type: 'GCS';
	/** GCP OIDC authentication for this source. Cannot be combined with auth_secret_name. */
	gcp_oidc?: BasetenVolumeSyncAuthenticationGCPOIDCV1Input | null;
};

/** Hugging Face source. */
export type BasetenVolumeSyncSourceHuggingFaceV1Input = {
	/** Remote source URI to materialize into the destination volume. */
	uri: string;
	/** Glob patterns selecting files to include. */
	include?: Array<string>;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string>;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Hugging Face source type. */
	type: 'HUGGING_FACE';
	/** Hugging Face OIDC authentication for this source. Cannot be combined with auth_secret_name. */
	hf_oidc?: BasetenVolumeSyncAuthenticationHuggingFaceOIDCV1Input | null;
};

/** Cloudflare R2 source. */
export type BasetenVolumeSyncSourceR2V1Input = {
	/** Remote source URI to materialize into the destination volume. */
	uri: string;
	/** Glob patterns selecting files to include. */
	include?: Array<string>;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string>;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Cloudflare R2 source type. */
	type: 'R2';
};

/** Amazon S3 source. */
export type BasetenVolumeSyncSourceS3V1Input = {
	/** Remote source URI to materialize into the destination volume. */
	uri: string;
	/** Glob patterns selecting files to include. */
	include?: Array<string>;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string>;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Amazon S3 source type. */
	type: 'S3';
	/** AWS AssumeRole authentication for this source. Cannot be combined with auth_secret_name. */
	aws_assume_role?: BasetenVolumeSyncAuthenticationAWSAssumeRoleV1Input | null;
	/** AWS OIDC authentication for this source. Cannot be combined with other authentication fields. */
	aws_oidc?: BasetenVolumeSyncAuthenticationAWSOIDCV1Input | null;
};

/** Capability a volume token grants. - ``PULL``: read volume data. - ``INSPECT``: read volume metadata without data access. - ``PUSH``: upload and commit volume versions. - ``TAG``: move or remove tags. */
export type BasetenVolumeTokenScopeV1Input =
	| 'PULL'
	| 'INSPECT'
	| 'PUSH'
	| 'TAG';

/** Enum representing the category of an API key. */
export type BasetenAPIKeyCategory = string;

/** Represents the metadata of an API key. */
export type BasetenAPIKeyInfoV1 = {
	/** The prefix of the API key */
	prefix?: string | null;
	/** Optional name for the API key */
	name?: string | null;
	/** Type of the API key. */
	type?: BasetenAPIKeyCategory | null;
	/** List of model IDs to scope the API key to, only present if type is 'WORKSPACE_EXPORT_METRICS' or 'WORKSPACE_INVOKE' */
	model_ids?: Array<string> | null;
	/** The name of the team associated with the API key */
	team_name?: string | null;
	/** Creation time in ISO 8601 format */
	created_at?: string | null;
	/** Expiry time in ISO 8601 format, or null if the key never expires. */
	expires_at?: string | null;
	/** Last recorded use in ISO 8601 format, or null if unavailable. Updates may be delayed. */
	last_used_at?: string | null;
	/** The user who owns the API key. Only present for personal API keys. */
	owner?: BasetenAPIKeyOwnerV1 | null;
};

/** The user who owns a personal API key. */
export type BasetenAPIKeyOwnerV1 = {
	/** Unique identifier for the user */
	user_id?: string | null;
	/** Email address of the user */
	email?: string | null;
	/** Display name of the user */
	name?: string | null;
};

/** An API key tombstone. */
export type BasetenAPIKeyTombstoneV1 = {
	/** Unique prefix of the API key */
	prefix?: string | null;
};

/** Represents an API key. */
export type BasetenAPIKeyV1 = {
	/** The API key string */
	api_key?: string | null;
};

/** A list of API keys. */
export type BasetenAPIKeysV1 = {
	/** A list of API key information */
	keys?: Array<BasetenAPIKeyInfoV1> | null;
};

/** AWS credentials */
export type BasetenAWSCredentialsV1 = {
	/** The AWS access key ID */
	aws_access_key_id?: string | null;
	/** The AWS secret access key */
	aws_secret_access_key?: string | null;
	/** The AWS session token */
	aws_session_token?: string | null;
};

/** A removed role assignment. */
export type BasetenAccessAssignmentTombstoneV1 = {
	/** Unique identifier of the removed role assignment */
	id?: string | null;
};

/** A role held by a user, service account, or directory group, for the organization or in a team. */
export type BasetenAccessAssignmentV1 = {
	/** Unique identifier of the role assignment. Null for a built-in role held through organization or team membership. */
	id?: string | null;
	/** `ASSIGNMENT` for a role assignment, or `MEMBERSHIP` for a built-in role held as an organization or team member */
	granted_via?: BasetenAccessGrantedViaV1 | null;
	/** ID of the role */
	role_id?: string | null;
	/** Name of the role */
	role_name?: string | null;
	/** Type of the subject that holds the role */
	subject_type?: BasetenAccessSubjectTypeV1 | null;
	/** ID of the user, service account, or directory group that holds the role */
	subject_id?: string | null;
	/** Name of the user, service account, or directory group that holds the role */
	subject_name?: string | null;
	/** ID of the team the role applies in. Null for the organization. */
	team_id?: string | null;
	/** Name of the team the role applies in. Null for the organization. */
	team_name?: string | null;
	/** Sets of resources the role applies to. It applies to what any set matches, and a set matches what every resource in its `all_of` matches. Empty for every resource where it applies. */
	resource_sets?: Array<BasetenAccessResourceSetV1> | null;
	/** ID of the user who assigned the role. Null for a role held through membership, or one no user assigned. */
	created_by?: string | null;
	/** Time the role was assigned. Null for a role held through membership. */
	created_at?: string | null;
};

/** A page of role assignments. */
export type BasetenAccessAssignmentsV1 = {
	/** Items in this page. */
	items?: Array<BasetenAccessAssignmentV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** Whether you hold a permission where a check asked about it. */
export type BasetenAccessCheckResultV1 = {
	/** Name of the permission */
	permission?: string | null;
	/** ID of the team it was checked in, if any */
	team_id?: string | null;
	/** Where it was checked, as the check named it; empty for a team or the organization */
	resource_set?: Array<BasetenAccessResourceV1> | null;
	/** Whether you hold the permission there */
	allowed?: boolean | null;
};

/** How a role is held. */
export type BasetenAccessGrantedViaV1 = string;

/** A group of related permissions, such as the permissions on model deployments. */
export type BasetenAccessPermissionCategoryV1 = {
	/** Name of the category, such as `model.deployment`. The names of its permissions start with it. */
	name?: string | null;
	/** Short human-readable name */
	display_name?: string | null;
	/** What the category covers */
	description?: string | null;
	/** Types of resource a role assignment can select for these permissions, such as `MODEL`. Empty when assignments can't select resources for them. */
	resource_types?: Array<BasetenAccessResourceTypeV1> | null;
	/** Whether a role assignment can limit these permissions to environments */
	supports_environments?: boolean | null;
};

/** A permission roles can grant. */
export type BasetenAccessPermissionV1 = {
	/** Name of the permission, such as `model.deployment.write`. It starts with its category's name. */
	name?: string | null;
	/** Name of the permission's category, such as `model.deployment` */
	category?: string | null;
	/** Short human-readable name */
	display_name?: string | null;
	/** What the permission allows */
	description?: string | null;
	/** Kinds of custom role that can hold it: `ORGANIZATION`, `TEAM`, or both */
	role_kinds?: Array<BasetenAccessRoleKindV1> | null;
	/** Whether the permission is reserved for built-in admin roles. Custom roles can't hold it. */
	reserved?: boolean | null;
	/** Whether your organization has the features the permission needs. Custom roles can hold a permission only when it's available and not reserved. */
	available?: boolean | null;
};

/** Every permission and permission category. */
export type BasetenAccessPermissionsV1 = {
	/** Every permission category */
	categories?: Array<BasetenAccessPermissionCategoryV1> | null;
	/** Every permission, including those for features your organization doesn't have. Only `available` differs between organizations. */
	permissions?: Array<BasetenAccessPermissionV1> | null;
};

/** A set of resources a role assignment applies to: what all of them match. */
export type BasetenAccessResourceSetV1 = {
	/** Resources the set matches together, every one of them: a resource, an environment of the team's models and chains, or a model or chain in an environment */
	all_of?: Array<BasetenAccessResourceV1> | null;
};

/** Type of a resource a role assignment can select. */
export type BasetenAccessResourceTypeV1 = string;

/** A resource in a resource set: a resource, or an environment by name. */
export type BasetenAccessResourceV1 = {
	/** Type of the resource */
	type?: BasetenAccessResourceTypeV1 | null;
	/** Unique identifier of the resource, such as a model's ID, or the name of the environment, such as `production` */
	identifier?: string | null;
};

/** A role, its permissions, and the built-in roles it includes. */
export type BasetenAccessRoleDetailV1 = {
	/** Unique identifier of the role. Built-in role IDs start with `baseten:`, such as `baseten:reader`. */
	id?: string | null;
	/** Name of the role */
	name?: string | null;
	/** Description of the role */
	description?: string | null;
	/** Whether Baseten defines the role. Built-in roles are read-only. */
	built_in?: boolean | null;
	/** Where the role is assigned: `ORGANIZATION` roles for the whole organization, and `TEAM` roles in a team. `MEMBERSHIP` roles are built-in roles held only through organization membership, such as Admin and Creator, and can't be assigned. */
	kind?: BasetenAccessRoleKindV1 | null;
	/** ID of the only team a team role can be assigned in. Null when any team can use it, and for other kinds of role. */
	team_id?: string | null;
	/** Name of the only team a team role can be assigned in */
	team_name?: string | null;
	/** Names of the role's own permissions */
	permissions?: Array<string> | null;
	/** Built-in roles whose permissions this role also grants, including permissions Baseten adds to them later, each with the roles it includes */
	include_roles?: Array<BasetenAccessRoleDetailV1> | null;
};

/** Where a role is assigned. */
export type BasetenAccessRoleKindV1 = string;

/** A deleted custom role. */
export type BasetenAccessRoleTombstoneV1 = {
	/** Unique identifier of the deleted role */
	id?: string | null;
};

/** A set of permissions you assign to users, service accounts, and directory groups. Baseten defines the built-in roles, and your organization defines its custom roles. */
export type BasetenAccessRoleV1 = {
	/** Unique identifier of the role. Built-in role IDs start with `baseten:`, such as `baseten:reader`. */
	id?: string | null;
	/** Name of the role */
	name?: string | null;
	/** Description of the role */
	description?: string | null;
	/** Whether Baseten defines the role. Built-in roles are read-only. */
	built_in?: boolean | null;
	/** Where the role is assigned: `ORGANIZATION` roles for the whole organization, and `TEAM` roles in a team. `MEMBERSHIP` roles are built-in roles held only through organization membership, such as Admin and Creator, and can't be assigned. */
	kind?: BasetenAccessRoleKindV1 | null;
	/** ID of the only team a team role can be assigned in. Null when any team can use it, and for other kinds of role. */
	team_id?: string | null;
	/** Name of the only team a team role can be assigned in */
	team_name?: string | null;
};

/** A page of roles. */
export type BasetenAccessRolesV1 = {
	/** Items in this page. */
	items?: Array<BasetenAccessRoleV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** Who holds a role. */
export type BasetenAccessSubjectTypeV1 = string;

/** Which tokens from an identity provider may act as a service account. */
export type BasetenAccessTrustRuleV1 = {
	/** Trust rule ID. Workloads pass it when they exchange a token. */
	id?: string | null;
	/** Name, unique in the organization */
	name?: string | null;
	/** Description */
	description?: string | null;
	/** The identity provider whose tokens it accepts */
	identity_provider_id?: string | null;
	/** Name of the identity provider */
	identity_provider_name?: string | null;
	/** The service account its tokens act as */
	service_account_id?: string | null;
	/** Name of the service account */
	service_account_name?: string | null;
	/** The service account's team. Null for an organization service account. */
	team_id?: string | null;
	/** Name of the service account's team. Null for an organization service account. */
	team_name?: string | null;
	/** A CEL expression over the token's `claims` that must evaluate to true. It must pin a specific `claims.sub` in a top-level `&&` clause, plus any provider-required checks. Up to 4,096 characters. */
	condition?: string | null;
	/** The token's `aud` must equal this, or contain it when `aud` is a list. Up to 1,024 characters. */
	audience?: string | null;
	/** Longest lifetime of a token the rule issues, in seconds */
	max_access_token_lifetime_seconds?: number | null;
	/** Last time a request authenticated with a token the rule issued, to within an hour. Null until the first. */
	last_used_at?: string | null;
	/** ID of the user who created the rule */
	created_by?: string | null;
	/** Time the rule was created */
	created_at?: string | null;
	/** Time the rule was last updated */
	updated_at?: string | null;
};

/** A page of trust rules. */
export type BasetenAccessTrustRulesV1 = {
	/** Items in this page. */
	items?: Array<BasetenAccessTrustRuleV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** The response to a request to activate a deployment. */
export type BasetenActivateResponseV1 = {
	/** Whether the deployment was successfully activated */
	success?: boolean | null;
	/** Whether the request did nothing because the deployment was already active or on its way to becoming active */
	no_op?: boolean | null;
};

/** One other job in the same (org, gpu_type) pool that was holding GPU capacity at the moment the target was submitted. */
export type BasetenActiveJobAtSubmitV1 = {
	/** Hashid of the other training job */
	training_job_id?: string | null;
	/** Other job's name */
	training_job_name?: string | null;
	/** Instance type of the other job */
	instance_type_name?: string | null;
	/** gpu_count * effective_node_count */
	total_gpus?: number | null;
	/** Workload plane the other job was on */
	workload_plane_name?: string | null;
	/** Other job's status as of submitted_at (one of ACTIVE_STATES) */
	status_at_submit?: string | null;
	/** When that status was set */
	status_set_at?: string | null;
};

/** A field's value before and after an update. */
export type BasetenAuditFieldChangeV1 = {
	/** The value before the update. */
	old?: BasetenJsonValue | null;
	/** The value after the update. */
	new?: BasetenJsonValue | null;
};

/** Kind of actor that performed an audited action. */
export type BasetenAuditLogActorTypeV1 = string;

/** The actor that performed an audited action. */
export type BasetenAuditLogActorV1 = {
	/** Kind of actor that performed the action. */
	type?: BasetenAuditLogActorTypeV1 | null;
	/** Email of the acting user, when the actor is a user. */
	email?: string | null;
	/** Prefix of the acting API key, when the actor is an API key. */
	api_key_prefix?: string | null;
	/** Display name of the acting API key, when the actor is an API key. */
	api_key_name?: string | null;
	/** ID of the acting service account, when the actor is a service account. */
	service_account_id?: string | null;
	/** Current name of the acting service account, when the actor is a service account. */
	service_account_name?: string | null;
	/** ID of the trust rule the acting workload identity federation token was exchanged through, when the actor is a service account. */
	trust_rule_id?: string | null;
};

/** Reason an API key was revoked. */
export type BasetenAuditLogApiKeyRevocationReasonV1 = string;

/** Type of API key recorded on an API-key event. */
export type BasetenAuditLogApiKeyTypeV1 = string;

/** A single audit-log entry. */
export type BasetenAuditLogEntryV1 = {
	/** Unique identifier of the audit-log entry. */
	id?: string | null;
	/** Time the action occurred, in ISO 8601 format. */
	created?: string | null;
	/** Type of action that was recorded. */
	event_type?: BasetenAuditLogEventTypeV1 | null;
	/** Structured details of the action, discriminated by `event_type`. */
	event_data?:
		| (
				| BasetenAuditLogEventModelDeployedV1
				| BasetenAuditLogEventModelDeploymentActivatedV1
				| BasetenAuditLogEventModelDeploymentDeactivatedV1
				| BasetenAuditLogEventModelDeploymentRetriedV1
				| BasetenAuditLogEventModelDeploymentPromotedV1
				| BasetenAuditLogEventModelDeploymentAutoscalingSettingsChangedV1
				| BasetenAuditLogEventModelDeploymentRequestBackpressureSettingsChangedV1
				| BasetenAuditLogEventModelDeploymentInstanceTypeChangedV1
				| BasetenAuditLogEventModelDeploymentDeletedV1
				| BasetenAuditLogEventModelDeletedV1
				| BasetenAuditLogEventModelRenamedV1
				| BasetenAuditLogEventChainDeployedV1
				| BasetenAuditLogEventChainDeploymentActivatedV1
				| BasetenAuditLogEventChainDeploymentDeactivatedV1
				| BasetenAuditLogEventChainDeploymentPromotedV1
				| BasetenAuditLogEventChainletAutoscalingSettingsChangedV1
				| BasetenAuditLogEventChainletInstanceTypeChangedV1
				| BasetenAuditLogEventChainDeploymentDeletedV1
				| BasetenAuditLogEventChainDeletedV1
				| BasetenAuditLogEventChainEnvironmentCreatedV1
				| BasetenAuditLogEventChainEnvironmentUpdatedV1
				| BasetenAuditLogEventSecretUpdatedV1
				| BasetenAuditLogEventSecretDeletedV1
				| BasetenAuditLogEventApiKeyCreatedV1
				| BasetenAuditLogEventApiKeyDeletedV1
				| BasetenAuditLogEventApiKeyLifetimeLimitsUpdatedV1
				| BasetenAuditLogEventOrganizationApiKeySettingsUpdatedV1
				| BasetenAuditLogEventGatewayEndpointCreatedV1
				| BasetenAuditLogEventGatewayEndpointUpdatedV1
				| BasetenAuditLogEventGatewayEndpointDeletedV1
				| BasetenAuditLogEventProviderConnectionCreatedV1
				| BasetenAuditLogEventProviderConnectionUpdatedV1
				| BasetenAuditLogEventProviderConnectionDeletedV1
				| BasetenAuditLogEventGridMachineUserCreatedV1
				| BasetenAuditLogEventGridMachineUserUpdatedV1
				| BasetenAuditLogEventGridMachineUserDeletedV1
				| BasetenAuditLogEventGridGuardrailCreatedV1
				| BasetenAuditLogEventGridGuardrailUpdatedV1
				| BasetenAuditLogEventGridGuardrailDeletedV1
				| BasetenAuditLogEventUserInvitedV1
				| BasetenAuditLogEventUserJoinedOrganizationV1
				| BasetenAuditLogEventWebhookSigningSecretCreatedV1
				| BasetenAuditLogEventWebhookSigningSecretRotatedV1
				| BasetenAuditLogEventWebhookSigningSecretDeletedV1
				| BasetenAuditLogEventUserRoleUpdatedV1
				| BasetenAuditLogEventUserTeamRoleUpdatedV1
				| BasetenAuditLogEventUserRemovedV1
				| BasetenAuditLogEventDirectoryGroupRoleUpdatedV1
				| BasetenAuditLogEventRequireGroupBasedAdminsEnabledV1
				| BasetenAuditLogEventEnvironmentCreatedV1
				| BasetenAuditLogEventEnvironmentUpdatedV1
				| BasetenAuditLogEventEnvironmentDeletedV1
				| BasetenAuditLogEventReplicaTerminatedV1
				| BasetenAuditLogEventModelPromotionControlActionV1
				| BasetenAuditLogEventSshCertificateSignedV1
				| BasetenAuditLogEventVolumeDeletedV1
				| BasetenAuditLogEventVolumeVersionDeletedV1
				| BasetenAuditLogEventVolumeVersionRestoredV1
				| BasetenAuditLogEventVolumeTagSetV1
				| BasetenAuditLogEventVolumeTagDeletedV1
				| BasetenAuditLogEventVolumeUpdatedV1
				| BasetenAuditLogEventTelemetryExportCreatedV1
				| BasetenAuditLogEventTelemetryExportUpdatedV1
				| BasetenAuditLogEventTelemetryExportDeletedV1
				| BasetenAuditLogEventServiceAccountCreatedV1
				| BasetenAuditLogEventServiceAccountUpdatedV1
				| BasetenAuditLogEventServiceAccountDeletedV1
				| BasetenAuditLogEventIdentityProviderCreatedV1
				| BasetenAuditLogEventIdentityProviderUpdatedV1
				| BasetenAuditLogEventIdentityProviderDeletedV1
				| BasetenAuditLogEventTrustRuleCreatedV1
				| BasetenAuditLogEventTrustRuleUpdatedV1
				| BasetenAuditLogEventTrustRuleDeletedV1
				| BasetenAuditLogEventCustomRoleCreatedV1
				| BasetenAuditLogEventCustomRoleUpdatedV1
				| BasetenAuditLogEventCustomRoleDeletedV1
				| BasetenAuditLogEventRoleAssignmentCreatedV1
				| BasetenAuditLogEventRoleAssignmentDeletedV1
				| BasetenAuditLogEventOrganizationAccessSettingsUpdatedV1
		  )
		| null;
	/** Surface that issued the action, if known. */
	source?: BasetenAuditLogSourceV1 | null;
	/** The actor that performed the action. */
	actor?: BasetenAuditLogActorV1 | null;
	/** Name of the client that issued the action, if known. */
	client_name?: string | null;
	/** Version of the client that issued the action, if known. */
	client_version?: string | null;
	/** Opaque identifier grouping actions from the same client session, if known. */
	client_session_id?: string | null;
};

/** An API key was created. */
export type BasetenAuditLogEventApiKeyCreatedV1 = {
	event_type?: string | null;
	api_key_id?: string | null;
	api_key_type?: BasetenAuditLogApiKeyTypeV1 | null;
	prefix?: string | null;
};

/** An API key was revoked. */
export type BasetenAuditLogEventApiKeyDeletedV1 = {
	event_type?: string | null;
	api_key_id?: string | null;
	api_key_type?: BasetenAuditLogApiKeyTypeV1 | null;
	prefix?: string | null;
	revocation_reason?: BasetenAuditLogApiKeyRevocationReasonV1 | null;
};

/** An administrator updated the organization's API key lifetime limits. */
export type BasetenAuditLogEventApiKeyLifetimeLimitsUpdatedV1 = {
	event_type?: string | null;
	organization_id?: string | null;
	previous_personal_limit_days?: number | null;
	new_personal_limit_days?: number | null;
	previous_team_limit_days?: number | null;
	new_team_limit_days?: number | null;
};

/** What an autoscaling change did to one schedule. */
export type BasetenAuditLogEventAutoscalingScheduleActionV1 = string;

/** What an autoscaling change did to one schedule, and the schedule on either side of it. `previous` is null on a create, `current` on a delete, and an unchanged schedule carries only `current`. Not itself a payload in the discriminated union. */
export type BasetenAuditLogEventAutoscalingScheduleChangeV1 = {
	action?: BasetenAuditLogEventAutoscalingScheduleActionV1 | null;
	schedule_id?: string | null;
	previous?: BasetenAuditLogEventAutoscalingScheduleSettingsV1 | null;
	current?: BasetenAuditLogEventAutoscalingScheduleSettingsV1 | null;
};

/** The autoscaling schedule changes a request asked for. Not itself a union payload. */
export type BasetenAuditLogEventAutoscalingScheduleOperationsV1 = {
	timezone?: string | null;
	schedules?: Array<BasetenAuditLogEventAutoscalingScheduleUpsertV1> | null;
	delete_schedule_ids?: Array<string> | null;
};

/** One autoscaling schedule's timing and autoscaling settings. Not itself a union payload. */
export type BasetenAuditLogEventAutoscalingScheduleSettingsV1 = {
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
	schedule_name?: string | null;
	enabled?: boolean | null;
	cadence?: string | null;
	timezone?: string | null;
	weekdays?: Array<string> | null;
	start_hour?: number | null;
	start_minute?: number | null;
	end_hour?: number | null;
	end_minute?: number | null;
	start_at?: string | null;
	end_at?: string | null;
};

/** One schedule a request creates (`schedule_id` null) or replaces. `timezone` is the request's, null when it keeps the environment's. Not itself a union payload. */
export type BasetenAuditLogEventAutoscalingScheduleUpsertV1 = {
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
	schedule_name?: string | null;
	enabled?: boolean | null;
	cadence?: string | null;
	timezone?: string | null;
	weekdays?: Array<string> | null;
	start_hour?: number | null;
	start_minute?: number | null;
	end_hour?: number | null;
	end_minute?: number | null;
	start_at?: string | null;
	end_at?: string | null;
	schedule_id?: string | null;
};

/** Autoscaling settings a request set, null where it left a setting unchanged. Not itself a payload in the discriminated union. */
export type BasetenAuditLogEventAutoscalingSettingsUpdateV1 = {
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
};

/** Autoscaling settings for a deployment or environment. */
export type BasetenAuditLogEventAutoscalingSettingsV1 = {
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
};

/** A chain was deleted. */
export type BasetenAuditLogEventChainDeletedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	chain_deployment_name?: string | null;
};

/** A chain deployment was created. */
export type BasetenAuditLogEventChainDeployedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	chain_deployment_id?: string | null;
	chain_deployment_name?: string | null;
	is_primary?: boolean | null;
	publish?: boolean | null;
};

/** A chain deployment was activated. */
export type BasetenAuditLogEventChainDeploymentActivatedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	chain_deployment_id?: string | null;
	chain_deployment_name?: string | null;
};

/** A chain deployment was deactivated. */
export type BasetenAuditLogEventChainDeploymentDeactivatedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	chain_deployment_id?: string | null;
	chain_deployment_name?: string | null;
};

/** A chain deployment was deleted. */
export type BasetenAuditLogEventChainDeploymentDeletedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	chain_deployment_id?: string | null;
	deployment_name?: string | null;
};

/** A chain deployment was promoted to an environment. */
export type BasetenAuditLogEventChainDeploymentPromotedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	chain_deployment_id?: string | null;
	chain_deployment_name?: string | null;
	environment_name?: string | null;
	environment_id?: string | null;
};

/** A chain environment was created. */
export type BasetenAuditLogEventChainEnvironmentCreatedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	environment_name?: string | null;
	redeploy_on_promotion?: boolean | null;
	ramp_up_while_promoting?: boolean | null;
	ramp_up_duration_seconds?: number | null;
};

/** A chain environment was updated. */
export type BasetenAuditLogEventChainEnvironmentUpdatedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	environment_name?: string | null;
	redeploy_on_promotion?: boolean | null;
	ramp_up_while_promoting?: boolean | null;
	ramp_up_duration_seconds?: number | null;
};

/** A chainlet's autoscaling settings were changed. */
export type BasetenAuditLogEventChainletAutoscalingSettingsChangedV1 = {
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	chain_deployment_id?: string | null;
	chain_deployment_name?: string | null;
	chainlet_name?: string | null;
	chainlet_id?: string | null;
	previous_settings?: BasetenAuditLogEventAutoscalingSettingsV1 | null;
};

/** A chainlet's instance type was changed. */
export type BasetenAuditLogEventChainletInstanceTypeChangedV1 = {
	event_type?: string | null;
	chain_id?: string | null;
	chain_name?: string | null;
	chain_deployment_id?: string | null;
	chain_deployment_name?: string | null;
	chainlet_name?: string | null;
	chainlet_id?: string | null;
	instance_type_name?: string | null;
};

/** Settings of a custom identity provider, as recorded on an identity provider event. Not itself an event payload. */
export type BasetenAuditLogEventCustomIdentityProviderConfigV1 = {
	/** The `iss` claim of the provider's tokens. */
	issuer_url?: string | null;
	/** Where the provider's signing keys are found. */
	jwks?: Record<string, BasetenJsonValue> | null;
};

/** A custom role was created. */
export type BasetenAuditLogEventCustomRoleCreatedV1 = {
	event_type?: string | null;
	role_id?: string | null;
	name?: string | null;
	/** Where the role can be assigned: `organization` or `team`. */
	kind?: string | null;
	/** The only team a team role can be assigned in. Null when any team can use it. */
	team_id?: string | null;
	/** Null when the role was created without one. */
	description?: string | null;
	/** The role's own permissions. */
	permissions?: Array<string> | null;
	/** IDs of the built-in roles whose permissions the role also grants. */
	includes?: Array<string> | null;
};

/** A custom role was deleted. */
export type BasetenAuditLogEventCustomRoleDeletedV1 = {
	event_type?: string | null;
	role_id?: string | null;
	name?: string | null;
};

/** A custom role was updated. */
export type BasetenAuditLogEventCustomRoleUpdatedV1 = {
	event_type?: string | null;
	role_id?: string | null;
	name?: string | null;
	/** The fields the update changed, keyed by field name. */
	changes?: { [key: string]: BasetenAuditFieldChangeV1 } | null;
};

/** A directory group's role was updated. */
export type BasetenAuditLogEventDirectoryGroupRoleUpdatedV1 = {
	event_type?: string | null;
	directory_group_id?: string | null;
	directory_group_name?: string | null;
	new_role_name?: string | null;
	team_id?: string | null;
	team_name?: string | null;
};

/** A model environment was created. */
export type BasetenAuditLogEventEnvironmentCreatedV1 = {
	redeploy_on_promotion?: boolean | null;
	rolling_deploy?: boolean | null;
	rolling_deploy_strategy?: string | null;
	max_unavailable_percent?: number | null;
	max_surge_percent?: number | null;
	stabilization_time_seconds?: number | null;
	replica_overhead_percent?: number | null;
	promotion_cleanup_strategy?: string | null;
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
	ramp_up_while_promoting?: boolean | null;
	ramp_up_duration_seconds?: number | null;
	ramp_up_step_size?: number | null;
	request_backpressure_policy?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	environment_name?: string | null;
	deployment_type?: string | null;
	event_type?: string | null;
};

/** A model environment was deleted. */
export type BasetenAuditLogEventEnvironmentDeletedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	environment_name?: string | null;
};

/** Full environment settings (autoscaling + rolling promotion + deprecated canary); shared base for the environment events and the type of their previous_settings snapshots. Not itself a payload in the discriminated union. */
export type BasetenAuditLogEventEnvironmentSettingsV1 = {
	redeploy_on_promotion?: boolean | null;
	rolling_deploy?: boolean | null;
	rolling_deploy_strategy?: string | null;
	max_unavailable_percent?: number | null;
	max_surge_percent?: number | null;
	stabilization_time_seconds?: number | null;
	replica_overhead_percent?: number | null;
	promotion_cleanup_strategy?: string | null;
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
	ramp_up_while_promoting?: boolean | null;
	ramp_up_duration_seconds?: number | null;
	ramp_up_step_size?: number | null;
	request_backpressure_policy?: string | null;
};

/** A model environment's settings were updated. */
export type BasetenAuditLogEventEnvironmentUpdatedV1 = {
	schedules?: Array<BasetenAuditLogEventAutoscalingScheduleChangeV1> | null;
	redeploy_on_promotion?: boolean | null;
	rolling_deploy?: boolean | null;
	rolling_deploy_strategy?: string | null;
	max_unavailable_percent?: number | null;
	max_surge_percent?: number | null;
	stabilization_time_seconds?: number | null;
	replica_overhead_percent?: number | null;
	promotion_cleanup_strategy?: string | null;
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
	ramp_up_while_promoting?: boolean | null;
	ramp_up_duration_seconds?: number | null;
	ramp_up_step_size?: number | null;
	request_backpressure_policy?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	environment_name?: string | null;
	deployment_type?: string | null;
	event_type?: string | null;
	previous_settings?: BasetenAuditLogEventEnvironmentSettingsV1 | null;
};

/** A Frontier Gateway endpoint was created. */
export type BasetenAuditLogEventGatewayEndpointCreatedV1 = {
	event_type?: string | null;
	gateway_endpoint_id?: string | null;
	slug?: string | null;
};

/** A Frontier Gateway endpoint was deleted. */
export type BasetenAuditLogEventGatewayEndpointDeletedV1 = {
	event_type?: string | null;
	gateway_endpoint_id?: string | null;
	slug?: string | null;
};

/** A Frontier Gateway endpoint was updated. */
export type BasetenAuditLogEventGatewayEndpointUpdatedV1 = {
	event_type?: string | null;
	gateway_endpoint_id?: string | null;
	slug?: string | null;
	previous_slug?: string | null;
};

/** A Grid guardrail was added to a team. */
export type BasetenAuditLogEventGridGuardrailCreatedV1 = {
	event_type?: string | null;
	grid_guardrail_id?: string | null;
	guardrail_name?: string | null;
	provider?: string | null;
	provider_guardrail_id?: string | null;
	provider_guardrail_version?: string | null;
	enabled?: boolean | null;
	team_id?: string | null;
	team_name?: string | null;
};

/** A Grid guardrail was removed from a team. */
export type BasetenAuditLogEventGridGuardrailDeletedV1 = {
	event_type?: string | null;
	grid_guardrail_id?: string | null;
	guardrail_name?: string | null;
	provider?: string | null;
	provider_guardrail_id?: string | null;
	provider_guardrail_version?: string | null;
	enabled?: boolean | null;
	team_id?: string | null;
	team_name?: string | null;
};

/** A Grid guardrail was renamed, reconfigured, or turned on or off. */
export type BasetenAuditLogEventGridGuardrailUpdatedV1 = {
	event_type?: string | null;
	grid_guardrail_id?: string | null;
	guardrail_name?: string | null;
	provider?: string | null;
	provider_guardrail_id?: string | null;
	provider_guardrail_version?: string | null;
	enabled?: boolean | null;
	team_id?: string | null;
	team_name?: string | null;
};

/** A Grid machine user was created. */
export type BasetenAuditLogEventGridMachineUserCreatedV1 = {
	event_type?: string | null;
	machine_user_id?: string | null;
	machine_user_name?: string | null;
	team_id?: string | null;
	team_name?: string | null;
};

/** A Grid machine user was deleted, revoking its API keys. */
export type BasetenAuditLogEventGridMachineUserDeletedV1 = {
	event_type?: string | null;
	machine_user_id?: string | null;
	machine_user_name?: string | null;
	team_id?: string | null;
	team_name?: string | null;
};

/** A Grid machine user was renamed. */
export type BasetenAuditLogEventGridMachineUserUpdatedV1 = {
	event_type?: string | null;
	machine_user_id?: string | null;
	machine_user_name?: string | null;
	previous_machine_user_name?: string | null;
	team_id?: string | null;
	team_name?: string | null;
};

/** An identity provider was added. */
export type BasetenAuditLogEventIdentityProviderCreatedV1 = {
	event_type?: string | null;
	identity_provider_id?: string | null;
	name?: string | null;
	/** Null when the provider was added without one. */
	description?: string | null;
	/** A predefined provider's settings, as the identity provider resource returns them. Null for a custom provider. */
	predefined?: BasetenAuditLogEventPredefinedIdentityProviderConfigV1 | null;
	/** A custom provider's settings, as the identity provider resource returns them. Null for a predefined provider. */
	custom?: BasetenAuditLogEventCustomIdentityProviderConfigV1 | null;
};

/** An identity provider was deleted. */
export type BasetenAuditLogEventIdentityProviderDeletedV1 = {
	event_type?: string | null;
	identity_provider_id?: string | null;
	name?: string | null;
};

/** An identity provider was updated. */
export type BasetenAuditLogEventIdentityProviderUpdatedV1 = {
	event_type?: string | null;
	identity_provider_id?: string | null;
	name?: string | null;
	/** The fields the update changed, keyed by field name. */
	changes?: { [key: string]: BasetenAuditFieldChangeV1 } | null;
};

/** A model was deleted. */
export type BasetenAuditLogEventModelDeletedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
};

/** A model deployment was created. */
export type BasetenAuditLogEventModelDeployedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
	scale_previous_to_zero?: boolean | null;
	trusted?: boolean | null;
	publish?: boolean | null;
	environment_name?: string | null;
	region_update?: string | null;
	instance_type_id_update?: string | null;
	promotion_settings_override?: BasetenAuditLogEventPromotionSettingsOverrideV1 | null;
	autoscaling_settings_update?: BasetenAuditLogEventAutoscalingSettingsUpdateV1 | null;
	request_backpressure_settings_update?: BasetenAuditLogEventRequestBackpressureSettingsUpdateV1 | null;
	autoscaling_schedule_settings_update?: BasetenAuditLogEventAutoscalingScheduleOperationsV1 | null;
};

/** A model deployment was activated. */
export type BasetenAuditLogEventModelDeploymentActivatedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
};

/** A model deployment's autoscaling settings were changed. */
export type BasetenAuditLogEventModelDeploymentAutoscalingSettingsChangedV1 = {
	schedules?: Array<BasetenAuditLogEventAutoscalingScheduleChangeV1> | null;
	min_replica?: number | null;
	max_replica?: number | null;
	concurrency_target?: number | null;
	autoscaling_window?: number | null;
	scale_down_delay?: number | null;
	target_utilization_percentage?: number | null;
	target_in_flight_tokens?: number | null;
	max_scale_down_rate?: number | null;
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
	deployment_type?: string | null;
	previous_settings?: BasetenAuditLogEventAutoscalingSettingsV1 | null;
};

/** A model deployment was deactivated. */
export type BasetenAuditLogEventModelDeploymentDeactivatedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
};

/** A model deployment was deleted. */
export type BasetenAuditLogEventModelDeploymentDeletedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
};

/** A model deployment's instance type was changed. */
export type BasetenAuditLogEventModelDeploymentInstanceTypeChangedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
	instance_type_name?: string | null;
};

/** A model deployment was promoted to an environment. */
export type BasetenAuditLogEventModelDeploymentPromotedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
	environment_name?: string | null;
	environment_id?: string | null;
	region_update?: string | null;
	instance_type_id_update?: string | null;
	promotion_settings_override?: BasetenAuditLogEventPromotionSettingsOverrideV1 | null;
	autoscaling_settings_update?: BasetenAuditLogEventAutoscalingSettingsUpdateV1 | null;
	request_backpressure_settings_update?: BasetenAuditLogEventRequestBackpressureSettingsUpdateV1 | null;
	autoscaling_schedule_settings_update?: BasetenAuditLogEventAutoscalingScheduleOperationsV1 | null;
};

/** A model deployment's request backpressure settings were changed. */
export type BasetenAuditLogEventModelDeploymentRequestBackpressureSettingsChangedV1 =
	{
		event_type?: string | null;
		model_id?: string | null;
		model_name?: string | null;
		deployment_id?: string | null;
		deployment_name?: string | null;
		policy?: string | null;
		previous_policy?: string | null;
	};

/** A model deployment build was retried. */
export type BasetenAuditLogEventModelDeploymentRetriedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
	retried?: boolean | null;
};

/** A user-initiated promotion control signal was sent to a rolling promotion. */
export type BasetenAuditLogEventModelPromotionControlActionV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
	environment_name?: string | null;
	environment_id?: string | null;
	action?: BasetenAuditLogPromotionControlActionV1 | null;
};

/** A model was renamed. `model_name` is the new name. */
export type BasetenAuditLogEventModelRenamedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	previous_name?: string | null;
};

/** An administrator changed whether team admins manage their team's custom roles. */
export type BasetenAuditLogEventOrganizationAccessSettingsUpdatedV1 = {
	event_type?: string | null;
	organization_id?: string | null;
	previous_allow_team_admins_to_manage_roles?: boolean | null;
	new_allow_team_admins_to_manage_roles?: boolean | null;
};

/** An administrator changed which classes of API key the organization allows creating. */
export type BasetenAuditLogEventOrganizationApiKeySettingsUpdatedV1 = {
	event_type?: string | null;
	organization_id?: string | null;
	previous_allow_personal_api_keys?: boolean | null;
	new_allow_personal_api_keys?: boolean | null;
	previous_allow_service_account_api_keys?: boolean | null;
	new_allow_service_account_api_keys?: boolean | null;
};

/** Settings of a predefined identity provider, as recorded on an identity provider event. Not itself an event payload. */
export type BasetenAuditLogEventPredefinedIdentityProviderConfigV1 = {
	/** Which predefined provider, for example `AWS_EKS`. */
	kind?: string | null;
	/** The `iss` claim of the provider's tokens. */
	issuer_url?: string | null;
};

/** Promotion settings overridden for one promotion. Null means the environment's value. Not itself a payload in the discriminated union. */
export type BasetenAuditLogEventPromotionSettingsOverrideV1 = {
	redeploy_on_promotion?: boolean | null;
	rolling_deploy?: boolean | null;
	rolling_deploy_strategy?: string | null;
	max_unavailable_percent?: number | null;
	max_surge_percent?: number | null;
	stabilization_time_seconds?: number | null;
	replica_overhead_percent?: number | null;
	promotion_cleanup_strategy?: string | null;
};

export type BasetenAuditLogEventProviderConnectionCreatedV1 = {
	event_type?: string | null;
	provider_connection_id?: string | null;
	provider?: string | null;
	secret_name?: string | null;
};

export type BasetenAuditLogEventProviderConnectionDeletedV1 = {
	event_type?: string | null;
	provider_connection_id?: string | null;
	provider?: string | null;
	secret_name?: string | null;
};

export type BasetenAuditLogEventProviderConnectionUpdatedV1 = {
	event_type?: string | null;
	provider_connection_id?: string | null;
	provider?: string | null;
	secret_name?: string | null;
};

/** A replica of a model deployment was terminated. */
export type BasetenAuditLogEventReplicaTerminatedV1 = {
	event_type?: string | null;
	model_id?: string | null;
	model_name?: string | null;
	deployment_id?: string | null;
	deployment_name?: string | null;
	replica_id?: string | null;
};

/** A request backpressure policy a request set; a null policy clears it. Not itself a payload in the discriminated union. */
export type BasetenAuditLogEventRequestBackpressureSettingsUpdateV1 = {
	policy?: string | null;
};

/** Group-based admin enforcement was enabled for the organization. */
export type BasetenAuditLogEventRequireGroupBasedAdminsEnabledV1 = {
	event_type?: string | null;
	organization_id?: string | null;
};

/** A role was assigned to a user or directory group. */
export type BasetenAuditLogEventRoleAssignmentCreatedV1 = {
	event_type?: string | null;
	role_assignment_id?: string | null;
	role_id?: string | null;
	role_name?: string | null;
	/** Who holds the role: `user` or `directory_group`. */
	subject_type?: string | null;
	/** ID of the user or directory group. */
	subject_id?: string | null;
	/** The team the role applies in. Null for organization roles. */
	team_id?: string | null;
	/** When set, the role applies only to what any of these sets matches. A set matches what every resource in its `all_of` matches. */
	resource_sets?: Array<BasetenAuditLogEventRoleAssignmentResourceSetV1> | null;
};

/** A role assignment was removed. */
export type BasetenAuditLogEventRoleAssignmentDeletedV1 = {
	event_type?: string | null;
	role_assignment_id?: string | null;
	role_id?: string | null;
	/** Who held the role: `user` or `directory_group`. */
	subject_type?: string | null;
	/** ID of the user or directory group. */
	subject_id?: string | null;
	/** The team the role applied in. Null for organization roles. */
	team_id?: string | null;
};

/** Resources a role assignment is limited to together. Not itself an event payload. */
export type BasetenAuditLogEventRoleAssignmentResourceSetV1 = {
	/** At most one resource and one environment, both of which a resource must match. */
	all_of?: Array<BasetenAuditLogEventRoleAssignmentResourceV1> | null;
};

/** A resource a role assignment is limited to. Not itself an event payload. */
export type BasetenAuditLogEventRoleAssignmentResourceV1 = {
	/** Type of the resource, for example `model`. */
	resource_type?: string | null;
	/** ID of the resource. */
	resource_id?: string | null;
};

/** A secret was deleted. */
export type BasetenAuditLogEventSecretDeletedV1 = {
	event_type?: string | null;
	secret_id?: string | null;
	secret_name?: string | null;
};

/** A secret was created or updated. */
export type BasetenAuditLogEventSecretUpdatedV1 = {
	event_type?: string | null;
	secret_id?: string | null;
	secret_name?: string | null;
};

/** A service account was created. */
export type BasetenAuditLogEventServiceAccountCreatedV1 = {
	event_type?: string | null;
	service_account_id?: string | null;
	name?: string | null;
	/** Null when the account was created without one. */
	description?: string | null;
	/** The team that owns the account. Null for an organization account. */
	owner_team_id?: string | null;
	preset_permissions?: BasetenAuditLogEventServiceAccountPresetPermissionsV1 | null;
};

/** A service account was deleted. */
export type BasetenAuditLogEventServiceAccountDeletedV1 = {
	event_type?: string | null;
	service_account_id?: string | null;
	name?: string | null;
};

/** A service account's access, as recorded on a service account event. Not itself an event payload. */
export type BasetenAuditLogEventServiceAccountPresetPermissionsV1 = {
	/** The API key type whose permissions the account has, as API key events record it. */
	api_key_type?: string | null;
	/** Models the access is limited to; empty for all. */
	model_ids?: Array<string> | null;
	/** Environments the access is limited to, or may also manage; empty for none. */
	environment_names?: Array<string> | null;
	/** Model APIs the access is limited to; empty for all. */
	model_api_slugs?: Array<string> | null;
};

/** A service account was updated. Disabling or enabling it is a change to `disabled`. */
export type BasetenAuditLogEventServiceAccountUpdatedV1 = {
	event_type?: string | null;
	service_account_id?: string | null;
	name?: string | null;
	/** The fields the update changed, keyed by field name. */
	changes?: { [key: string]: BasetenAuditFieldChangeV1 } | null;
};

/** An SSH certificate was signed for a workload. */
export type BasetenAuditLogEventSshCertificateSignedV1 = {
	event_type?: string | null;
	workload_type?: string | null;
	workload_id?: string | null;
	project_id?: string | null;
	replica_id?: string | null;
	proxy_address?: string | null;
	expires_at?: string | null;
};

/** A telemetry export configuration was created. */
export type BasetenAuditLogEventTelemetryExportCreatedV1 = {
	telemetry_export_configuration_id?: string | null;
	event_type?: string | null;
};

/** A telemetry export configuration was deleted. */
export type BasetenAuditLogEventTelemetryExportDeletedV1 = {
	telemetry_export_configuration_id?: string | null;
	event_type?: string | null;
};

/** A telemetry export configuration was updated. `enabled` is the new value when this update paused or resumed exporting and null when only the endpoint, protocol, headers, or credential changed; a pause whose actor is the Baseten system was Baseten's own. */
export type BasetenAuditLogEventTelemetryExportUpdatedV1 = {
	telemetry_export_configuration_id?: string | null;
	event_type?: string | null;
	credential_rotated?: boolean | null;
	enabled?: boolean | null;
};

/** A trust rule was created. */
export type BasetenAuditLogEventTrustRuleCreatedV1 = {
	event_type?: string | null;
	trust_rule_id?: string | null;
	name?: string | null;
	/** Null when the rule was created without one. */
	description?: string | null;
	identity_provider_id?: string | null;
	service_account_id?: string | null;
	/** The CEL expression a token's claims must satisfy. */
	condition?: string | null;
	/** The `aud` claim a token must carry. */
	audience?: string | null;
	/** The longest lifetime, in seconds, of an access token the rule issues. */
	max_access_token_lifetime_seconds?: number | null;
};

/** A trust rule was deleted. */
export type BasetenAuditLogEventTrustRuleDeletedV1 = {
	event_type?: string | null;
	trust_rule_id?: string | null;
	name?: string | null;
};

/** A trust rule was updated. */
export type BasetenAuditLogEventTrustRuleUpdatedV1 = {
	event_type?: string | null;
	trust_rule_id?: string | null;
	name?: string | null;
	/** The fields the update changed, keyed by field name. */
	changes?: { [key: string]: BasetenAuditFieldChangeV1 } | null;
};

/** Type of action recorded by an audit-log entry. */
export type BasetenAuditLogEventTypeV1 = string;

/** A user was invited to the organization. */
export type BasetenAuditLogEventUserInvitedV1 = {
	event_type?: string | null;
	invited_user_email?: string | null;
	role_name?: string | null;
};

/** A user joined the organization. */
export type BasetenAuditLogEventUserJoinedOrganizationV1 = {
	event_type?: string | null;
	new_user_email?: string | null;
	user_id?: string | null;
};

/** A user was removed from the organization. */
export type BasetenAuditLogEventUserRemovedV1 = {
	event_type?: string | null;
	removed_user_email?: string | null;
};

/** A user's organization role was updated. */
export type BasetenAuditLogEventUserRoleUpdatedV1 = {
	event_type?: string | null;
	user_id?: string | null;
	user_email?: string | null;
	new_role_name?: string | null;
};

/** A user's team role was updated. */
export type BasetenAuditLogEventUserTeamRoleUpdatedV1 = {
	event_type?: string | null;
	user_id?: string | null;
	user_email?: string | null;
	team_id?: string | null;
	team_name?: string | null;
	new_role_name?: string | null;
};

/** A volume was deleted, tombstoning every version it still held. */
export type BasetenAuditLogEventVolumeDeletedV1 = {
	volume_ref?: string | null;
	/** Where the volume is stored: BASETEN_CLOUD, SINGLE_TENANT, or SELF_HOSTED. The same volume_ref under two hostings names two different volumes. */
	hosting?: string | null;
	event_type?: string | null;
	namespace?: string | null;
	volume_name?: string | null;
	versions_deleted?: number | null;
};

/** Deleting a volume tag succeeded. `deleted` is false if the tag was already absent. */
export type BasetenAuditLogEventVolumeTagDeletedV1 = {
	volume_ref?: string | null;
	/** Where the volume is stored: BASETEN_CLOUD, SINGLE_TENANT, or SELF_HOSTED. The same volume_ref under two hostings names two different volumes. */
	hosting?: string | null;
	event_type?: string | null;
	tag?: string | null;
	deleted?: boolean | null;
};

/** A volume tag was set on a version. */
export type BasetenAuditLogEventVolumeTagSetV1 = {
	volume_ref?: string | null;
	/** Where the volume is stored: BASETEN_CLOUD, SINGLE_TENANT, or SELF_HOSTED. The same volume_ref under two hostings names two different volumes. */
	hosting?: string | null;
	event_type?: string | null;
	tag?: string | null;
	digest?: string | null;
};

/** A volume's settings were updated. */
export type BasetenAuditLogEventVolumeUpdatedV1 = {
	volume_ref?: string | null;
	/** Where the volume is stored: BASETEN_CLOUD, SINGLE_TENANT, or SELF_HOSTED. The same volume_ref under two hostings names two different volumes. */
	hosting?: string | null;
	event_type?: string | null;
	/** The volume's expiration time after the update, as an ISO 8601 string. Null when the update cleared it. */
	expires_at?: string | null;
	/** The expiration time the update replaced, as an ISO 8601 string. Null when the volume had none. */
	previous_expires_at?: string | null;
};

/** One version of a volume was deleted. */
export type BasetenAuditLogEventVolumeVersionDeletedV1 = {
	volume_ref?: string | null;
	/** Where the volume is stored: BASETEN_CLOUD, SINGLE_TENANT, or SELF_HOSTED. The same volume_ref under two hostings names two different volumes. */
	hosting?: string | null;
	event_type?: string | null;
	namespace?: string | null;
	volume_name?: string | null;
	version?: string | null;
	digest?: string | null;
};

/** A deleted version of a volume was restored. */
export type BasetenAuditLogEventVolumeVersionRestoredV1 = {
	volume_ref?: string | null;
	/** Where the volume is stored: BASETEN_CLOUD, SINGLE_TENANT, or SELF_HOSTED. The same volume_ref under two hostings names two different volumes. */
	hosting?: string | null;
	event_type?: string | null;
	namespace?: string | null;
	volume_name?: string | null;
	version?: string | null;
	digest?: string | null;
};

/** A webhook signing secret was created. */
export type BasetenAuditLogEventWebhookSigningSecretCreatedV1 = {
	event_type?: string | null;
	webhook_signing_secret_id?: string | null;
};

/** A webhook signing secret was deleted. */
export type BasetenAuditLogEventWebhookSigningSecretDeletedV1 = {
	event_type?: string | null;
	webhook_signing_secret_id?: string | null;
};

/** A webhook signing secret was rotated. */
export type BasetenAuditLogEventWebhookSigningSecretRotatedV1 = {
	event_type?: string | null;
	webhook_signing_secret_id?: string | null;
};

/** User-initiated promotion control signal recorded on a promotion-control event. */
export type BasetenAuditLogPromotionControlActionV1 = string;

/** Surface that issued the audited action. */
export type BasetenAuditLogSourceV1 = string;

/** Authentication code for a training job interactive session node. */
export type BasetenAuthCodeV1 = {
	/** Unique identifier of the interactive session. */
	session_id?: string | null;
	/** Replica identifier in gXXrY format (e.g., 'g00r0' for group 0, replica 0). */
	replica_id?: string | null;
	/** The device authentication code (e.g., '4F64-C0D9'). */
	auth_code?: string | null;
	/** URL where the user should enter the auth code (e.g., 'https://github.com/login/device'). */
	auth_url?: string | null;
	/** When the auth code was generated, in ISO 8601 format. */
	generated_at?: string | null;
	/** The name of the tunnel node. */
	tunnel_name?: string | null;
	/** When the session expires, in ISO 8601 format. */
	expires_at?: string | null;
	/** The working directory of the session. */
	working_directory?: string | null;
};

export type BasetenAutoscalingScheduleSettingsV1 = {
	/** Minimum number of replicas */
	min_replica?: number | null;
	/** Maximum number of replicas */
	max_replica?: number | null;
	/** Timeframe of traffic considered for autoscaling decisions. Null inherits the environment value. */
	autoscaling_window?: number | null;
	/** Waiting period before scaling down any active replica. Null inherits the environment value. */
	scale_down_delay?: number | null;
	/** Number of requests per replica before scaling up. Null inherits the environment value. */
	concurrency_target?: number | null;
	/** Target utilization percentage for scaling up/down. Null inherits the environment value. */
	target_utilization_percentage?: number | null;
	/** Target number of in-flight tokens for autoscaling decisions. Null inherits the environment value. Early access only. */
	target_in_flight_tokens?: number | null;
	/** Maximum percentage of replicas that can be removed per autoscaling window. Null inherits the environment value. */
	max_scale_down_rate?: number | null;
};

export type BasetenAutoscalingScheduleStateV1 = {
	/** Stable schedule identifier, or null when the baseline settings apply */
	schedule_id?: string | null;
	/** Autoscaling settings on the current serving deployment. In a PATCH response, this snapshot can precede asynchronous schedule reconciliation; poll the GET endpoint for the applied state. */
	autoscaling_settings?: BasetenAutoscalingSettingsV1 | null;
};

export type BasetenAutoscalingScheduleV1 = {
	/** Stable unique identifier of the schedule */
	id?: string | null;
	/** Name of the schedule */
	name?: string | null;
	/** Whether the schedule is enabled */
	enabled?: boolean | null;
	/** Raw autoscaling overrides applied during the schedule window */
	autoscaling_settings?: BasetenAutoscalingScheduleSettingsV1 | null;
	/** Cadence of the schedule. DAILY runs once per selected weekday; HOURLY repeats the minute window every hour on selected weekdays. */
	cadence?: string | null;
	/** Weekdays on which the schedule runs */
	weekdays?: Array<BasetenAutoscalingScheduleWeekdayV1> | null;
	/** Start hour in the environment schedule timezone. Omitted for unrestricted HOURLY schedules. */
	start_hour?: number | null;
	/** Start minute of the schedule window */
	start_minute?: number | null;
	/** End hour in the environment schedule timezone. Omitted for unrestricted HOURLY schedules. */
	end_hour?: number | null;
	/** End minute of the schedule window */
	end_minute?: number | null;
};

export type BasetenAutoscalingScheduleWeekdayV1 = string;

/** Autoscaling settings for a deployment. */
export type BasetenAutoscalingSettingsV1 = {
	/** Minimum number of replicas */
	min_replica?: number | null;
	/** Maximum number of replicas */
	max_replica?: number | null;
	/** Timeframe of traffic considered for autoscaling decisions */
	autoscaling_window?: number | null;
	/** Waiting period before scaling down any active replica */
	scale_down_delay?: number | null;
	/** Number of requests per replica before scaling up */
	concurrency_target?: number | null;
	/** Target utilization percentage for scaling up/down. */
	target_utilization_percentage?: number | null;
	/** Target number of in-flight tokens for autoscaling decisions. Early access only. */
	target_in_flight_tokens?: number | null;
	/** Maximum percentage of replicas that can be removed per autoscaling window (1–50). E.g. 20 means at most 20% of replicas are removed per window. */
	max_scale_down_rate?: number | null;
};

/** Capacity a training job or Loops trainer runs on. */
export type BasetenAvailabilityModelV1 = string;

/** AWS AssumeRole trust-policy inputs for the organization. */
export type BasetenAwsAssumeRoleV1 = {
	/** Baseten role ARN to allow in an IAM role's trust policy */
	baseten_role_arn?: string | null;
	/** sts:ExternalId Baseten presents when assuming the role */
	external_id?: string | null;
};

export type BasetenBenchmarkSnapshotV1 = {
	run_id?: string | null;
	measured_at?: string | null;
	llm?: BasetenLLMBenchmarkMetricsV1 | null;
	tts?: BasetenTTSBenchmarkMetricsV1 | null;
	embedding?: BasetenEmbeddingBenchmarkMetricsV1 | null;
	replicas?: number | null;
	profile?: string | null;
};

export type BasetenBillableResourceV1 = {
	/** Unique identifier of the resource */
	id?: string | null;
	/** Resource kind (MODEL_DEPLOYMENT, CHAINLET, TRAINING_JOB, LOOPS_TRAINER, LOOPS_SAMPLER, or LOOPS_RUN) */
	kind?: BasetenResourceKind | null;
	/** Name of the resource */
	name?: string | null;
	/** Unique identifier of the parent model for model deployments and chainlets */
	model_id?: string | null;
	/** Name of the parent resource (e.g., model name for model deployments, training project name for training jobs) */
	model_name?: string | null;
	/** Indicates if the resource has been deleted */
	is_deleted?: boolean | null;
	/** Instance type used */
	instance_type?: string | null;
	/** Base model used by this Loops run, trainer, or sampler */
	base_model?: string | null;
	/** Environment name (e.g., 'production', 'staging') */
	environment_name?: string | null;
	/** Chain metadata if this is a chainlet deployment */
	chain_metadata?: BasetenChainMetadataV1 | null;
	/** Unique identifier of the team that owns the resource. Only present for organizations with multiple teams enabled. */
	team_id?: string | null;
	/** Name of the team that owns the resource. Only present for organizations with multiple teams enabled. */
	team_name?: string | null;
};

/** The response to a request to cancel a promotion. */
export type BasetenCancelPromotionResponseV1 = {
	/** Status of the request to cancel a promotion. Can be CANCELED or RAMPING_DOWN. */
	status?: BasetenCancelPromotionStatusV1 | null;
	/** A message describing the status of the request to cancel a promotion */
	message?: string | null;
};

/** The status of a request to cancel a promotion. */
export type BasetenCancelPromotionStatusV1 = string;

/** A GPU capacity row as it stands now, with ``last_modified`` so callers can judge whether the value matches what the dequeue gate saw at submit time. Capacity rows are not historicized: edits overwrite in place. Compare ``last_modified`` against the response's ``submitted_at`` — if it's later,… */
export type BasetenCapacityAtSubmitV1 = {
	/** GPU type identifier (e.g. H100, A100-40GB) */
	gpu_type?: string | null;
	/** Current max concurrent GPUs of this type */
	max_gpus?: number | null;
	/** Current baseline GPU allocation, if configured */
	min_gpus?: number | null;
	/** When the capacity row was last modified */
	last_modified?: string | null;
};

/** A chain deployment tombstone. */
export type BasetenChainDeploymentTombstoneV1 = {
	/** Unique identifier of the chain deployment */
	id?: string | null;
	/** Whether the chain deployment was deleted */
	deleted?: boolean | null;
	/** Unique identifier of the chain */
	chain_id?: string | null;
};

/** A deployment of a chain. */
export type BasetenChainDeploymentV1 = {
	/** Unique identifier of the chain deployment */
	id?: string | null;
	/** Time the chain deployment was created in ISO 8601 format */
	created_at?: string | null;
	/** Unique identifier of the chain */
	chain_id?: string | null;
	/** Environment the chain deployment is deployed in */
	environment?: string | null;
	/** Chainlets in the chain deployment */
	chainlets?: Array<BasetenChainletV1> | null;
	/** Status of the chain deployment */
	status?: BasetenDeploymentStatusV1 | null;
};

/** A list of chain deployments. */
export type BasetenChainDeploymentsV1 = {
	/** A list of chain deployments */
	deployments?: Array<BasetenChainDeploymentV1> | null;
};

/** Environment for oracles. */
export type BasetenChainEnvironmentV1 = {
	/** Name of the environment */
	name?: string | null;
	/** Time the environment was created in ISO 8601 format */
	created_at?: string | null;
	/** Unique identifier of the chain */
	chain_id?: string | null;
	/** Promotion settings for the environment */
	promotion_settings?: BasetenPromotionSettingsV1 | null;
	/** Environment settings for the chainlets */
	chainlet_settings?: Array<BasetenChainletEnvironmentSettingsV1> | null;
	/** Current chain deployment of the environment */
	current_deployment?: BasetenChainDeploymentV1 | null;
	/** Candidate chain deployment being promoted to the environment, if a promotion is in progress */
	candidate_deployment?: BasetenChainDeploymentV1 | null;
	/** Details of the in-progress promotion, if any */
	in_progress_promotion?: BasetenInProgressPromotionV1 | null;
};

export type BasetenChainMetadataV1 = {
	/** Unique identifier of the chain */
	chain_id?: string | null;
	/** Name of the chain */
	chain_name?: string | null;
	/** Unique identifier of the chain deployment */
	chain_deployment_id?: string | null;
};

/** A chain tombstone. */
export type BasetenChainTombstoneV1 = {
	/** Unique identifier of the chain */
	id?: string | null;
	/** Whether the chain was deleted */
	deleted?: boolean | null;
};

/** A chain. */
export type BasetenChainV1 = {
	/** Unique identifier of the chain */
	id?: string | null;
	/** Time the chain was created in ISO 8601 format */
	created_at?: string | null;
	/** Name of the chain */
	name?: string | null;
	/** Number of deployments of the chain */
	deployments_count?: number | null;
	/** Name of the team associated with the chain */
	team_name?: string | null;
};

/** Environment settings for a chainlet. */
export type BasetenChainletEnvironmentSettingsV1 = {
	/** Name of the chainlet */
	chainlet_name?: string | null;
	/** Autoscaling settings for the chainlet. If null, it has not finished deploying */
	autoscaling_settings?: BasetenAutoscalingSettingsV1 | null;
	/** Instance type for the chainlet */
	instance_type?: BasetenInstanceTypeV1 | null;
};

/** A chainlet in a chain deployment. */
export type BasetenChainletV1 = {
	/** Unique identifier of the chainlet */
	id?: string | null;
	/** Name of the chainlet */
	name?: string | null;
	/** Autoscaling settings for the chainlet. If null, it has not finished deploying */
	autoscaling_settings?: BasetenAutoscalingSettingsV1 | null;
	/** Name of the instance type the chainlet is deployed on */
	instance_type_name?: string | null;
	/** Number of active replicas */
	active_replica_count?: number | null;
	/** Status of the chainlet */
	status?: BasetenDeploymentStatusV1 | null;
};

/** A list of chains. */
export type BasetenChainsV1 = {
	chains?: Array<BasetenChainV1> | null;
};

/** One chat completion choice of a non-streaming reply. */
export type BasetenChatChatCompletionChoice = {
	index?: number | null;
	/** The message the model generated. */
	message?: {
		role?: string | null;
		content?: string | null;
		/** The reasoning text of a reasoning model, when it returns one. */
		reasoning_content?: string | null;
		tool_calls?: Array<BasetenChatToolCall> | null;
	} | null;
	finish_reason?: string | null;
	stop_reason?: (string | number) | null;
	logprobs?: BasetenChatChatCompletionLogProbs | null;
};

/** Log probability information for a token. */
export type BasetenChatChatCompletionLogProb = {
	/** The token string. */
	token?: string | null;
	/** The log probability of the token. */
	logprob?: number | null;
	/** The UTF-8 byte representation of the token. */
	bytes?: Array<number> | null;
};

/** Log probability information for the completion. */
export type BasetenChatChatCompletionLogProbs = {
	/** A list of log probability information for each token in the content. */
	content?: Array<BasetenChatChatCompletionLogProbsContent> | null;
};

/** Log probability information for a token in the content. */
export type BasetenChatChatCompletionLogProbsContent = {
	/** The token string. */
	token?: string | null;
	/** The log probability of the token. */
	logprob?: number | null;
	/** The UTF-8 byte representation of the token. */
	bytes?: Array<number> | null;
	/** List of the most likely tokens and their log probabilities at this position. */
	top_logprobs?: Array<BasetenChatChatCompletionLogProb> | null;
};

/** A chat completion response returned by the model. */
export type BasetenChatChatCompletionResponse = {
	/** A unique identifier for the chat completion. */
	id?: string | null;
	/** The object type, always `chat.completion` or `chat.completion.chunk` for streaming. */
	object?: string | null;
	/** The Unix timestamp (in seconds) of when the completion was created. */
	created?: number | null;
	/** The model used for the completion. */
	model?: string | null;
	/** A list of chat completion choices. */
	choices?: Array<BasetenChatChatCompletionChoice> | null;
	/** Token usage statistics for the request. Only present when streaming with `stream_options.include_usage: true`. */
	usage?: BasetenChatUsageInfo | null;
};

/** Breakdown of tokens used in the completion. */
export type BasetenChatCompletionTokensDetails = {
	/** Number of tokens in accepted predictions (for speculative decoding). */
	accepted_prediction_tokens?: number | null;
	/** Number of audio tokens generated. */
	audio_tokens?: number | null;
	/** Number of tokens used for reasoning (for models that support extended thinking). */
	reasoning_tokens?: number | null;
	/** Number of tokens in rejected predictions (for speculative decoding). */
	rejected_prediction_tokens?: number | null;
};

/** The name and arguments of a function that should be called, as generated by the model. */
export type BasetenChatFunctionCall = {
	/** The name of the function to call. */
	name?: string | null;
	/** The arguments to call the function with, as a JSON string. */
	arguments?: string | null;
};

/** Breakdown of tokens used in the prompt. */
export type BasetenChatPromptTokensDetails = {
	/** Number of audio tokens in the prompt. */
	audio_tokens?: number | null;
	/** Number of tokens retrieved from cache. */
	cached_tokens?: number | null;
};

/** A tool call generated by the model. */
export type BasetenChatToolCall = {
	/** The index of this tool call in the list of tool calls. */
	index?: number | null;
	/** A unique identifier for this tool call. */
	id?: string | null;
	/** The type of tool call (always `function`). */
	type?: string | null;
	/** The function that the model called. */
	function?: BasetenChatFunctionCall | null;
};

/** Token usage statistics for the request. */
export type BasetenChatUsageInfo = {
	/** Number of tokens in the generated completion. */
	completion_tokens?: number | null;
	/** Number of tokens in the prompt. */
	prompt_tokens?: number | null;
	/** Total number of tokens used (prompt + completion). */
	total_tokens?: number | null;
	/** Breakdown of completion token usage. */
	completion_tokens_details?: BasetenChatCompletionTokensDetails | null;
	/** Breakdown of prompt token usage. */
	prompt_tokens_details?: BasetenChatPromptTokensDetails | null;
};

/** Answers to permission checks. */
export type BasetenCheckAccessResponseV1 = {
	/** One result per check, in the order you sent them */
	results?: Array<BasetenAccessCheckResultV1> | null;
};

export type BasetenCheckpointFile = {
	url?: string | null;
	relative_file_name?: string | null;
	node_rank?: number | null;
	size_bytes?: number | null;
	last_modified?: string | null;
};

/** Lifecycle state for the checkpoint uploader. */
export type BasetenCheckpointSyncStatus = string;

/** Result of cleaning up unused sandbox images. */
export type BasetenCleanupSandboxImagesResponseV1 = {
	/** Number of image versions removed. */
	deleted?: number | null;
	/** Human-readable cleanup result. */
	message?: string | null;
	/** Number of unused image versions left for a next call. */
	remaining?: number | null;
	/** True when the cleanup stopped on its time limit before every unused version was removed. Call it again to continue. */
	has_more?: boolean | null;
};

export type BasetenCreateApiKeyForGroupResponseV1 = {
	/** Plaintext key string, returned exactly once. */
	api_key?: string | null;
	/** Key prefix (the part before the dot). */
	prefix?: string | null;
	/** Display name of the key. */
	name?: string | null;
};

/** The created patch, represented by the patch point it produced. */
export type BasetenCreateDeploymentPatchResponseV1 = {
	/** The resulting patch point the staged patch produced; matches the pending point a subsequent state read returns. */
	patch_point?: BasetenDeploymentPatchPointWithHashV1 | null;
};

export type BasetenCreateLoopsRunResponseV1 = {
	run?: BasetenLoopsRunV1 | null;
};

export type BasetenCreateLoopsSamplerResponseV1 = {
	sampler?: BasetenLoopsSamplerV1 | null;
};

export type BasetenCreateLoopsSessionResponseV1 = {
	session?: BasetenLoopsSessionV1 | null;
};

/** A response to creating a training job. */
export type BasetenCreateTrainingJobResponseV1 = {
	/** The created training job. */
	training_job?: BasetenTrainingJobV1 | null;
};

export type BasetenCreateVolumeTokenResponseV1 = {
	/** Volume access token. Pass as a bearer token to the volume APIs. */
	token?: string | null;
	/** Token expiry in ISO 8601 format. Tokens cannot be renewed; exchange again for a fresh token. */
	expires_at?: string | null;
	/** Effective capabilities granted. */
	scopes?: Array<BasetenVolumeTokenScopeV1> | null;
	/** Effective namespaces granted, in canonical lowercase form. */
	namespaces?: Array<string> | null;
	/** Effective volume names granted, in canonical lowercase form. */
	volumes?: Array<string> | null;
	/** Where the granted volumes are stored. */
	hosting?: BasetenVolumeHostingV1 | null;
	/** Base URL of the volume API this token authenticates against. Null when the environment does not expose a public volume API yet. */
	bdn_endpoint?: string | null;
};

export type BasetenCreatedGridMachineUserV1 = {
	/** Stable machine user identifier. Grid usage and settings identify the machine user by this ID as its `user_id`. */
	id?: string | null;
	/** Name of the machine user, unique within its team. */
	name?: string | null;
	/** Identifier of the team that owns the machine user. */
	team_id?: string | null;
	/** Name of the team that owns the machine user. */
	team_name?: string | null;
	/** ID of the user who created the machine user. Null when unknown. */
	created_by?: string | null;
	/** Creation time, ISO 8601. */
	created_at?: string | null;
	/** The first API key, returned only once. Null unless the request set `api_key`. */
	api_key?: string | null;
};

/** A newly created deployment and its model. */
export type BasetenCreatedModelDeploymentV1 = {
	/** The model the deployment belongs to. May have been created by this call. */
	model?: BasetenModelV1 | null;
	/** The newly created deployment. */
	deployment?: BasetenDeploymentV1 | null;
};

/** Settings of an identity provider an organization defines itself. */
export type BasetenCustomIdentityProviderConfigV1 = {
	/** The `iss` claim of the provider's tokens, matched exactly. https on port 443, without a query; unique in the organization. Can't be changed. */
	issuer_url?: string | null;
	/** Where the provider's signing keys are */
	jwks?: BasetenIdentityProviderJwksV1 | null;
};

export type BasetenDailyDedicatedUsageV1 = {
	/** Date of the usage */
	date?: string | null;
	/** Subtotal cost incurred on this date in dollars */
	subtotal?: (number | string) | null;
	/** Compute cost incurred on this date in dollars */
	compute_cost?: (number | string) | null;
	/** Model distribution surcharge incurred on this date in dollars */
	surcharge_cost?: (number | string) | null;
	/** Minutes used on this date */
	minutes?: number | null;
	/** Number of inference requests on this date */
	inference_requests?: number | null;
};

export type BasetenDailyLoopsUsageV1 = {
	/** Cost in dollars across all four meters */
	subtotal?: (number | string) | null;
	/** Prompt tokens that missed the prefix cache */
	uncached_prefill?: BasetenLoopsMeterUsageV1 | null;
	/** Prompt tokens served from the prefix cache */
	cached_prefill?: BasetenLoopsMeterUsageV1 | null;
	/** Tokens generated by sampling */
	sample?: BasetenLoopsMeterUsageV1 | null;
	/** Tokens processed by forward and forward-backward training calls */
	train?: BasetenLoopsMeterUsageV1 | null;
	/** Date of the usage */
	date?: string | null;
};

export type BasetenDailyModelApiUsageV1 = {
	/** Date of the usage */
	date?: string | null;
	/** Subtotal cost incurred on this date in dollars */
	subtotal?: (number | string) | null;
	/** Number of input tokens on this date */
	input_tokens?: number | null;
	/** Number of output tokens on this date */
	output_tokens?: number | null;
	/** Number of cached input tokens on this date */
	cached_input_tokens?: number | null;
};

export type BasetenDailyTrainingUsageV1 = {
	/** Date of the usage */
	date?: string | null;
	/** Subtotal cost incurred on this date in dollars */
	subtotal?: (number | string) | null;
	/** Minutes used on this date */
	minutes?: number | null;
};

/** Response for ``POST /v1/loops/deployments/<deployment_id>/deactivate``. */
export type BasetenDeactivateLoopsDeploymentResponseV1 = {
	/** The deactivated Loops deployment ID. */
	id?: string | null;
	/** The base model whose Loops deployment was deactivated. */
	base_model?: string | null;
	/** The user who owned the Loops deployment. */
	user?: BasetenUserV1 | null;
};

/** Response for ``POST /v1/loops/runs/<run_id>/deactivate``. */
export type BasetenDeactivateLoopsRunResponseV1 = {
	/** The deactivated Loops run ID. */
	id?: string | null;
	/** The base model whose Loops run was deactivated. */
	base_model?: string | null;
	/** The user who owns the Loops run. */
	user?: BasetenUserV1 | null;
};

/** Response for ``POST /v1/loops/samplers/<sampler_id>/deactivate``. */
export type BasetenDeactivateLoopsSamplerResponseV1 = {
	/** The deactivated Loops sampler ID. */
	id?: string | null;
	/** The base model the deactivated sampler was serving. */
	base_model?: string | null;
	/** The user who owns the Loops sampler. */
	user?: BasetenUserV1 | null;
};

/** The response to a request to deactivate a deployment. */
export type BasetenDeactivateResponseV1 = {
	/** Whether the deployment was successfully deactivated */
	success?: boolean | null;
	/** Whether the request did nothing because the deployment was already inactive */
	no_op?: boolean | null;
};

export type BasetenDedicatedItemV1 = {
	/** The model deployment resource */
	billable_resource?: BasetenBillableResourceV1 | null;
	/** Subtotal cost in dollars for this billable resource */
	subtotal?: (number | string) | null;
	/** Compute cost in dollars for this billable resource */
	compute_cost?: (number | string) | null;
	/** Model distribution surcharge in dollars for this billable resource */
	surcharge_cost?: (number | string) | null;
	/** Total minutes used for this billable resource */
	minutes?: number | null;
	/** Total inference requests for this billable resource */
	inference_requests?: number | null;
	/** Daily usage breakdown */
	daily?: Array<BasetenDailyDedicatedUsageV1> | null;
};

export type BasetenDedicatedUsageV1 = {
	/** Usage charges in dollars before applying credits */
	subtotal?: (number | string) | null;
	/** Credits applied in dollars */
	credits_used?: (number | string) | null;
	/** Total cost in dollars */
	total?: (number | string) | null;
	/** Total minutes used */
	minutes?: number | null;
	/** Per-deployment usage breakdown */
	breakdown?: Array<BasetenDedicatedItemV1> | null;
};

/** A Loops run whose delete was accepted. */
export type BasetenDeleteLoopsRunResponseV1 = {
	/** The deleted Loops run ID. */
	id?: string | null;
	/** The run's checkpoints that were not deleted because something still uses them, such as a deployment. They stay usable until that stops. */
	kept_checkpoints?: Array<BasetenLoopsCheckpointV1> | null;
};

export type BasetenDeleteVolumeResponseV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	name?: string | null;
	/** Number of versions this request deleted. Zero when the volume had no live versions left, which is not an error. */
	versions_deleted?: number | null;
	/** Revision of the volume after the delete. */
	volume_sequence?: number | null;
};

export type BasetenDeleteVolumeTagResponseV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	volume?: string | null;
	/** Tag name from the request, with its original capitalization. */
	tag?: string | null;
	/** Whether the tag existed and was deleted. False when the volume had no tag by that name, which is not an error. */
	deleted?: boolean | null;
	/** Revision of the volume after the delete. */
	volume_sequence?: number | null;
};

export type BasetenDeleteVolumeVersionResponseV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	volume?: string | null;
	/** Full address of the deleted version, as `bdn:<namespace>/<volume>@<digest>`. */
	version_ref?: string | null;
	/** Content digest of the deleted version, as `b3:<hex>`. */
	digest?: string | null;
	/** Lifecycle state of the version after the delete. */
	lifecycle?: string | null;
	/** When the version stops being restorable, in ISO 8601 format. Until then it can be returned to service. */
	delete_after?: string | null;
	/** Revision of the volume after the delete. */
	volume_sequence?: number | null;
};

export type BasetenDeletedAccessTrustRuleV1 = {
	/** ID of the deleted trust rule */
	id?: string | null;
	/** Always true */
	deleted?: boolean | null;
};

export type BasetenDeletedIdentityProviderV1 = {
	/** ID of the deleted identity provider */
	id?: string | null;
	/** Always true */
	deleted?: boolean | null;
};

export type BasetenDeletedServiceAccountV1 = {
	/** ID of the deleted service account */
	id?: string | null;
	/** Always true */
	deleted?: boolean | null;
};

export type BasetenDeployLoopsCheckpointResponseV1 = {
	/** ID of the created or updated model. */
	model_id?: string | null;
	/** ID of the created model version deployment. */
	deployment_id?: string | null;
};

/** The config of a deployment. Fields are populated per `output_format`. */
export type BasetenDeploymentConfigResponseV1 = {
	/** The parsed config of the deployment. */
	config?: Record<string, BasetenJsonValue> | null;
	/** The original config.yaml text — preserves comments, ordering, formatting. */
	raw_config?: string | null;
};

/** A patch point plus its server-assigned content hash, returned in responses. Requests omit the hash (the server derives it from the source state); responses include it so the watch client can echo it back as the next patch's `prev_patch_hash` without having to recompute the fold itself. */
export type BasetenDeploymentPatchPointWithHashV1 = {
	/** Map of every non-ignored source path, relative and forward-slash, to its content hash: files map to the hex blake3 digest of their bytes, directories map to null. This is the full signature of the source tree and what the content hash is derived from. */
	content_hashes?: { [key: string]: string | null } | null;
	/** The verbatim config.yaml text for this source state. */
	config?: string | null;
	/** Requirements resolved from the config's requirements file, when it points at one. Empty when requirements are declared inline in the config. */
	requirements?: Array<string> | null;
	/** Content hash identifying this exact source state, and the link patches build on. It is derived deterministically from `content_hashes`, so a request need not send it - the server derives it. It is derived by sorting the `content_hashes` keys as paths, splitting each key on '/' into its path… */
	hash?: string | null;
};

export type BasetenDeploymentReplicaStatusV1 = string;

export type BasetenDeploymentReplicaV1 = {
	/** Pod-name suffix used for replica lookup and termination, usually five characters. */
	id?: string | null;
	/** ID of the replica's deployment. */
	deployment_id?: string | null;
	/** Name of the replica's deployment. */
	deployment_name?: string | null;
	/** Current replica lifecycle status. */
	status?: BasetenDeploymentReplicaStatusV1 | null;
	/** Replica creation time in ISO 8601 format. */
	created_at?: string | null;
	/** Observed termination completion time in ISO 8601 format, or null if unavailable. */
	terminated_at?: string | null;
	/** Age in seconds since creation, frozen at termination. */
	age_seconds?: number | null;
	/** Model container lifetime restart count, or null if unavailable. */
	restart_count?: number | null;
};

export type BasetenDeploymentReplicasV1 = {
	/** Items in this page. */
	items?: Array<BasetenDeploymentReplicaV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** The status of a deployment. */
export type BasetenDeploymentStatusV1 = string;

/** A model deployment tombstone. */
export type BasetenDeploymentTombstoneV1 = {
	/** Unique identifier of the deployment */
	id?: string | null;
	/** Whether the deployment was deleted */
	deleted?: boolean | null;
	/** Unique identifier of the model */
	model_id?: string | null;
};

/** A deployment of a model. */
export type BasetenDeploymentV1 = {
	/** Unique identifier of the deployment */
	id?: string | null;
	/** Time the deployment was created in ISO 8601 format */
	created_at?: string | null;
	/** Name of the deployment */
	name?: string | null;
	/** Unique identifier of the model */
	model_id?: string | null;
	/** Whether the deployment is the production deployment of the model */
	is_production?: boolean | null;
	/** Whether the deployment is the development deployment of the model */
	is_development?: boolean | null;
	/** Status of the deployment */
	status?: BasetenDeploymentStatusV1 | null;
	/** Number of active replicas */
	active_replica_count?: number | null;
	/** Autoscaling settings for the deployment. If null, the model has not finished deploying */
	autoscaling_settings?: BasetenAutoscalingSettingsV1 | null;
	/** Name of the instance type the model deployment is running on */
	instance_type_name?: string | null;
	/** The environment associated with the deployment */
	environment?: string | null;
	/** User-provided key-value labels for the deployment */
	labels?: Record<string, BasetenJsonValue> | null;
	/** The selected region for the deployment, if any */
	region?: BasetenRegionV1 | null;
	/** Effective request backpressure settings for the deployment. */
	request_backpressure_settings?: BasetenRequestBackpressureSettingsV1 | null;
	/** Why the deployment failed. Set only when the status is DEPLOY_FAILED; null otherwise. */
	failure_reason?: string | null;
};

/** A list of deployments of a model. */
export type BasetenDeploymentsV1 = {
	/** A list of deployments of a model */
	deployments?: Array<BasetenDeploymentV1> | null;
};

/** The response to a request to download a deployment's truss. */
export type BasetenDownloadDeploymentResponseV1 = {
	/** Presigned URL to download the truss tar file */
	download_url?: string | null;
};

/** A response with presigned URLs for a training job's artifacts. */
export type BasetenDownloadTrainingJobResponseV1 = {
	/** Presigned URLs for the job's uploaded artifacts. */
	artifact_presigned_urls?: Array<string> | null;
};

/** A place a permission is held: the organization, a team, or in it what one resource set selects. */
export type BasetenEffectiveAccessGrantV1 = {
	/** ID of the team. Null for the organization. */
	team_id?: string | null;
	/** Name of the team. Null for the organization. */
	team_name?: string | null;
	/** The resource, environment, or resource in an environment the grant is limited to. Empty when it isn't limited. */
	resource_set?: Array<BasetenAccessResourceV1> | null;
};

/** A permission a user or service account holds, and where. */
export type BasetenEffectiveAccessPermissionV1 = {
	/** Name of the permission, such as `model.deployment.write` */
	name?: string | null;
	/** Short human-readable name */
	display_name?: string | null;
	/** Name of the permission's category, such as `model.deployment` */
	category?: string | null;
	/** Where it's held, one entry for each place a role grants it */
	grants?: Array<BasetenEffectiveAccessGrantV1> | null;
};

/** The roles a user or service account holds, and the permissions they grant it. */
export type BasetenEffectiveAccessV1 = {
	/** `USER` or `SERVICE_ACCOUNT` */
	subject_type?: BasetenAccessSubjectTypeV1 | null;
	/** ID of the user or service account */
	subject_id?: string | null;
	/** Name of the user or service account */
	subject_name?: string | null;
	/** Every role held: assigned to the user or service account, or to a directory group it is in, or held through organization or team membership */
	assignments?: Array<BasetenAccessAssignmentV1> | null;
	/** Every permission held, and where. Null until fine-grained authorization decides your organization's requests. */
	permissions?: Array<BasetenEffectiveAccessPermissionV1> | null;
};

export type BasetenEffectiveModelConfigV1 = {
	/** Shared endpoint slug. */
	slug?: string | null;
	rate_limits?: Array<BasetenEffectiveRateLimitV1> | null;
	usage_limits?: Array<BasetenEffectiveUsageLimitV1> | null;
};

export type BasetenEffectiveRateLimitV1 = {
	/** The type of the rate limit */
	type?: BasetenLimitTypeV1 | null;
	/** The unit of the rate limit */
	unit?: BasetenRateLimitUnitV1 | null;
	/** The threshold for the rate limit */
	threshold?: number | null;
	/** ID of the group in the hierarchy this limit is anchored to. */
	source_group?: string | null;
};

export type BasetenEffectiveUsageLimitV1 = {
	/** The type of the usage limit */
	type?: BasetenLimitTypeV1 | null;
	/** The unit of the usage limit */
	unit?: BasetenUsageLimitUnitV1 | null;
	/** The threshold for the usage limit */
	threshold?: number | null;
	/** ID of the group in the hierarchy this limit is anchored to. */
	source_group?: string | null;
};

export type BasetenEmbeddingBenchmarkMetricsV1 = {
	e2e_latency_ms_p50?: number | null;
	e2e_latency_ms_p99?: number | null;
	input_tokens_per_sec?: number | null;
	requests_per_sec?: number | null;
};

/** Why a supported model is not enabled for this workspace. */
export type BasetenEnablementDetailsV1 = {
	/** Machine-readable reason the model is not enabled. Currently one of 'needs_approval', 'sequence_length_unsupported' or 'loops_not_enabled'. Deliberately not a closed enum: values are added as the check learns to distinguish cases that call for a different action, so treat an unrecognized value as… */
	reason?: string | null;
	/** Human-readable explanation of the reason. */
	reason_detail?: string | null;
	/** Human-readable next step to enable the model. */
	remediation?: string | null;
};

/** One configured upstream target of an endpoint. */
export type BasetenEndpointTargetV1 = {
	/** Upstream provider. */
	provider?: BasetenGatewayEndpointProviderV1 | null;
	/** Referenced secret, if any. */
	secret_id?: string | null;
	/** Upstream model name, if any. */
	target_model?: string | null;
	/** Custom OpenAI-compatible base URL, if any. */
	base_url?: string | null;
	/** Baseten model, if any. */
	model_id?: string | null;
	/** Baseten model environment, if non-production. */
	environment_name?: string | null;
	/** Google Vertex configuration, if any. */
	vertex_config?: BasetenVertexTargetConfigV1 | null;
};

export type BasetenEndpointTombstoneV1 = {
	/** Identifier of the deleted endpoint. */
	id?: string | null;
	/** Slug of the deleted endpoint. */
	slug?: string | null;
};

/** A Gateway endpoint: a slug and its priority-ordered targets (index 0 tried first). */
export type BasetenEndpointV1 = {
	/** Stable identifier for the endpoint. */
	id?: string | null;
	/** Globally-unique routing slug. */
	slug?: string | null;
	/** Region this endpoint's routing serves. */
	region?: BasetenSharedEndpointRegionV1 | null;
	/** Creation time, ISO 8601. */
	created_at?: string | null;
	/** Last update time, ISO 8601. */
	updated_at?: string | null;
	/** The endpoint's upstream targets. Exactly one target is supported at this time. */
	targets?: Array<BasetenEndpointTargetV1> | null;
};

export type BasetenEndpointsResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenEndpointV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenEnvironmentAutoscalingSchedulesV1 = {
	/** IANA timezone shared by all schedules. Omitted when no schedules exist. */
	timezone?: string | null;
	/** Autoscaling schedules ordered by creation time and stable identifier */
	schedules?: Array<
		BasetenAutoscalingScheduleV1 | BasetenOneTimeAutoscalingScheduleV1
	> | null;
	/** Autoscaling state on the current serving deployment, or null when no deployment exists */
	applied_state?: BasetenAutoscalingScheduleStateV1 | null;
};

/** Who is allowed to manage an environment group. */
export type BasetenEnvironmentGroupManageAccessV1 = {
	/** Whether the environment is restricted to a specific set of users. */
	is_restricted?: boolean | null;
	/** Users who can manage the environment while it is restricted, including organization and team admins who always have access. Empty when the environment is unrestricted. */
	users?: Array<BasetenEnvironmentGroupUserV1> | null;
};

/** A user referenced by an environment group's manage access. */
export type BasetenEnvironmentGroupUserV1 = {
	/** Unique identifier for the user. */
	user_id?: string | null;
	/** Email address of the user. */
	email?: string | null;
	/** Display name of the user. */
	name?: string | null;
};

/** A team-scoped grouping of same-named environments (e.g. "production", "staging"). Restricting an environment group limits who can manage the environment of that name across every model and chain in the team. */
export type BasetenEnvironmentGroupV1 = {
	/** Name of the environment group, matching the environment name it governs. */
	name?: string | null;
	/** Unique identifier of the team the environment group belongs to. */
	team_id?: string | null;
	/** Name of the team the environment group belongs to. */
	team_name?: string | null;
	/** Settings controlling who can manage this environment group. */
	manage_access?: BasetenEnvironmentGroupManageAccessV1 | null;
};

/** A page of environment groups. */
export type BasetenEnvironmentGroupsV1 = {
	/** Items in this page. */
	items?: Array<BasetenEnvironmentGroupV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** An environment tombstone. */
export type BasetenEnvironmentTombstoneV1 = {
	/** Name of the environment */
	name?: string | null;
	/** Unique identifier of the model */
	model_id?: string | null;
	/** Whether the environment was deleted */
	deleted?: boolean | null;
};

export type BasetenEnvironmentTrafficRoutingV1 = {
	/** The environment's active rules */
	rules?: Array<BasetenTrafficRoutingRuleV1> | null;
};

/** Environment for oracles. */
export type BasetenEnvironmentV1 = {
	/** Name of the environment */
	name?: string | null;
	/** Time the environment was created in ISO 8601 format */
	created_at?: string | null;
	/** Unique identifier of the model */
	model_id?: string | null;
	/** Current deployment of the environment */
	current_deployment?: BasetenDeploymentV1 | null;
	/** Candidate deployment being promoted to the environment, if a promotion is in progress */
	candidate_deployment?: BasetenDeploymentV1 | null;
	/** Details of the in-progress promotion, if any */
	in_progress_promotion?: BasetenInProgressPromotionV1 | null;
	/** Autoscaling settings for the environment */
	autoscaling_settings?: BasetenAutoscalingSettingsV1 | null;
	/** Promotion settings for the environment */
	promotion_settings?: BasetenModelPromotionSettingsV1 | null;
	/** Instance type for the environment */
	instance_type?: BasetenInstanceTypeV1 | null;
	/** Request backpressure settings for the environment. */
	request_backpressure_settings?: BasetenRequestBackpressureSettingsV1 | null;
	/** Autoscaling schedules and their evaluated state */
	autoscaling_schedules?: BasetenEnvironmentAutoscalingSchedulesV1 | null;
	/** The environment's traffic routing rules. In development. */
	traffic_routing?: BasetenEnvironmentTrafficRoutingV1 | null;
};

/** list of environments */
export type BasetenEnvironmentsV1 = {
	environments?: Array<BasetenEnvironmentV1> | null;
};

export type BasetenExploreCostV1 = {
	/** USD per 1M input tokens, when available. */
	input?: number | null;
	/** USD per 1M output tokens, when available. */
	output?: number | null;
	/** USD per 1M input tokens read from cache, when available. */
	cache_read?: number | null;
	/** USD per 1M input tokens written to cache, when available. */
	cache_write?: number | null;
	/** Prices for long-context requests, when the provider tiers by context length. */
	long_context?: BasetenExploreCostValuesV1 | null;
};

export type BasetenExploreCostValuesV1 = {
	/** USD per 1M input tokens, when available. */
	input?: number | null;
	/** USD per 1M output tokens, when available. */
	output?: number | null;
	/** USD per 1M input tokens read from cache, when available. */
	cache_read?: number | null;
	/** USD per 1M input tokens written to cache, when available. */
	cache_write?: number | null;
};

export type BasetenExploreMetadataAPIFormatsV1 = {
	/** Anthropic Messages API support. */
	messages?: boolean | null;
	/** OpenAI Responses API support. */
	responses?: boolean | null;
	/** OpenAI Chat Completions API support. */
	chat_completions?: boolean | null;
	/** Gemini API `generateContent` support. */
	gemini?: boolean | null;
};

export type BasetenExploreMetadataResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenExploreMetadataV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenExploreMetadataV1 = {
	/** Metadata slug, e.g. 'anthropic/claude-opus-4'; null for rows without one. */
	slug?: string | null;
	/** Model display name, when available. */
	display_name?: string | null;
	/** Model release date. Month-only source dates use the first day of that month. */
	release_date?: string | null;
	/** Provider key derived from the slug prefix, e.g. 'anthropic'; null for unprefixed slugs. */
	provider?: string | null;
	/** Total context window in tokens. */
	context_window?: number | null;
	/** Maximum output tokens per response. */
	max_output_tokens?: number | null;
	/** Accepted input modalities. */
	input_modalities?: Array<string> | null;
	/** Whether the model supports tool calling. */
	tools?: boolean | null;
	/** Reasoning effort levels the model supports. */
	reasoning_effort_levels?: Array<string> | null;
	/** Whether the model supports parallel tool calls. */
	parallel_tool_calls?: boolean | null;
	/** API formats the model supports. */
	supported_api_formats?: BasetenExploreMetadataAPIFormatsV1 | null;
	/** Provider list prices in USD per 1M tokens, when available. */
	cost?: BasetenExploreCostV1 | null;
};

/** Information about a file in the cache. */
export type BasetenFileSummary = {
	/** Relative path of the file in the cache */
	path?: string | null;
	/** Size of the file in bytes */
	size_bytes?: number | null;
	/** Last modification time of the file */
	modified?: string | null;
	/** Type of the file */
	file_type?: string | null;
	/** Permissions of the file */
	permissions?: string | null;
};

export type BasetenGatewayEndpointProviderV1 = string;

export type BasetenGatewayEventTokensV1 = {
	/** Cached and uncached input tokens. */
	inputTokens?: number | null;
	/** Output tokens. */
	outputTokens?: number | null;
	/** Cached input tokens. */
	cachedInputTokens?: number | null;
};

export type BasetenGatewayEventV1 = {
	/** Event type. */
	type?: string | null;
	/** Deduplication key. */
	idempotencyKey?: string | null;
	/** Billing event time (ISO 8601, UTC). */
	timestamp?: string | null;
	/** Inference request ID. */
	requestId?: string | null;
	/** Served model. */
	modelSlug?: string | null;
	/** Calling group's external ID. */
	externalEntityId?: string | null;
	/** API key prefix. */
	apiKeyPrefix?: string | null;
	tokens?: BasetenGatewayEventTokensV1 | null;
};

export type BasetenGatewayEventsResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenGatewayEventV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenGatewayKeyInfoV1 = {
	/** The prefix of the Model API key. */
	prefix?: string | null;
	/** Optional display name. */
	name?: string | null;
};

/** Response containing auth codes for all nodes of a training job's interactive sessions. */
export type BasetenGetAuthCodesResponseV1 = {
	/** List of auth codes for each node that has an active interactive session. */
	auth_codes?: Array<BasetenAuthCodeV1> | null;
};

/** Response to create a new set of credentials for blob upload. */
export type BasetenGetBlobCredentialsResponseV1 = {
	/** The credentials to upload the blob to */
	creds?: BasetenAWSCredentialsV1 | null;
	/** The S3 key to upload the blob to */
	s3_key?: string | null;
	/** The S3 bucket to upload the blob to */
	s3_bucket?: string | null;
};

/** Response for getting cache summary. */
export type BasetenGetCacheSummaryResponseV1 = {
	/** Timestamp when the cache summary was captured */
	timestamp?: string | null;
	/** Project ID associated with the cache */
	project_id?: string | null;
	/** List of files in the cache */
	file_summaries?: Array<BasetenFileSummary> | null;
};

/** The patch state of the development deployment. The watch client computes its next patch off `pending_patch_point` when present, else `running_patch_point`. */
export type BasetenGetDeploymentPatchesStateResponseV1 = {
	/** The patch point the deployment is recorded as running. */
	running_patch_point?: BasetenDeploymentPatchPointWithHashV1 | null;
	/** The latest staged-but-unsynced patch point, or null when the deployment is recorded as caught up. */
	pending_patch_point?: BasetenDeploymentPatchPointWithHashV1 | null;
};

/** A response to querying logs. */
export type BasetenGetLogsResponseV1 = {
	/** Logs for a specific entity. */
	logs?: Array<BasetenLogV1> | null;
};

/** Response for ``GET /v1/loops/capabilities``. A model Baseten does not support has no entry at all, so an empty list for a single-model request without ``enabled`` means exactly that. */
export type BasetenGetLoopsCapabilitiesResponseV1 = {
	/** Models Baseten supports for this use case, each carrying an 'enabled' flag saying whether this workspace can run it now, and 'enablement_details' when it cannot. Models this workspace can run come first, then the rest, each group sorted by name. */
	supported_models?: Array<BasetenSupportedModelV1> | null;
};

/** Response for ``POST /v1/loops/deployments/<id>/metrics``. */
export type BasetenGetLoopsDeploymentMetricsResponseV1 = {
	/** The trainer deployment ID. */
	deployment_id?: string | null;
	/** Metrics for the deployment. */
	metrics?: BasetenLoopsDeploymentMetricsV1 | null;
};

/** Response for ``GET /v1/loops/deployments/<deployment_id>``. */
export type BasetenGetLoopsDeploymentResponseV1 = {
	/** The Loops deployment. */
	deployment?: BasetenLoopsDeploymentV1 | null;
};

/** Response for ``GET /v1/loops/runs/<run_id>``. */
export type BasetenGetLoopsRunResponseV1 = {
	/** The Loops run with its associated sampler. */
	run?: BasetenLoopsRunV1 | null;
};

/** Response for ``GET /v1/loops/samplers/<sampler_id>``. */
export type BasetenGetLoopsSamplerResponseV1 = {
	/** The Loops sampler. */
	sampler?: BasetenLoopsSamplerV1 | null;
};

/** Response for ``GET /v1/loops/sessions/<session_id>``. */
export type BasetenGetLoopsSessionResponseV1 = {
	/** The Loops session. */
	session?: BasetenLoopsSessionV1 | null;
};

/** Response for ``GET /v1/loops/user_config``. */
export type BasetenGetLoopsUserConfigResponseV1 = {
	/** The caller's Loops user config. */
	user_config?: BasetenLoopsUserConfigV1 | null;
};

/** Model metrics over a time window, index-mapped: metric descriptors appear once in ``metric_descriptors``; each value set's ``values`` are aligned to that order. */
export type BasetenGetMetricsResponseV1 = {
	/** Start of the returned window. */
	start_epoch_millis?: number | null;
	/** End of the returned window. */
	end_epoch_millis?: number | null;
	/** The aggregation mode used. */
	mode?: BasetenMetricModeV1 | null;
	/** Seconds per step; populated only in SERIES mode, null otherwise. */
	step_seconds?: number | null;
	/** Descriptors for each metric; position defines the values index. */
	metric_descriptors?: Array<BasetenMetricDescriptorV1> | null;
	/** Metric values per time step covering the window. In summary mode this always contains exactly one value set spanning the whole window. */
	metric_values?: Array<BasetenMetricValueSetV1> | null;
};

export type BasetenGetSandboxConfigurationResponseV1 = {
	/** Available Carbon-compatible regions, sorted by name. Empty when none are available. */
	regions?: Array<BasetenSandboxRegionV1> | null;
};

/** Response for the training GPU capacity endpoint. */
export type BasetenGetTrainingGpuCapacityResponseV1 = {
	/** Organization GPU quotas and current usage per GPU type */
	gpu_capacities?: Array<BasetenTrainingGpuCapacityItemV1> | null;
	/** Per-team GPU quotas and current usage per GPU type */
	team_gpu_capacities?: Array<BasetenTeamTrainingGpuCapacityItemV1> | null;
	/** Whether the organization can submit spot training jobs. */
	spot_enabled?: boolean | null;
};

/** A response to fetch presigned URLs for checkpoint files of a training job. */
export type BasetenGetTrainingJobCheckpointFilesResponseV1 = {
	/** List of presigned URLs for checkpoint files. */
	presigned_urls?: Array<BasetenCheckpointFile> | null;
	/** Token to use for fetching the next page of results. None when there are no more results. */
	next_page_token?: number | null;
	/** Total number of checkpoint files available. */
	total_count?: number | null;
};

/** A response to fetch checkpoints for a training job. */
export type BasetenGetTrainingJobCheckpointsResponseV1 = {
	/** The training job. */
	training_job?: BasetenTrainingJobV1 | null;
	/** The checkpoints for the training job. */
	checkpoints?: Array<BasetenTrainingJobCheckpointV1> | null;
};

/** A response to fetch training job metrics. The outer list for each metric represents that metric across time. */
export type BasetenGetTrainingJobMetricsResponseV1 = {
	/** A map of GPU rank to memory usage for the training job. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_memory_usage_bytes?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** A map of GPU rank to the share of time the GPU's streaming multiprocessors have work assigned, from 0 to 1. This counts any GPU work, not only tensor core math; see gpu_tensor_core_utilization for that. At the top level of a multinode job this is the leader node; under per_node_metrics it is… */
	gpu_utilization?: { [key: string]: Array<BasetenTrainingJobMetricV1> } | null;
	/** A map of GPU rank to GPU temperature in degrees Celsius. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_temperature_celsius?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** A map of GPU rank to GPU power draw in watts. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_power_usage_watts?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** A map of GPU rank to the share of time the GPU tensor cores are active, from 0 to 1. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_tensor_core_utilization?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** A map of GPU rank to the share of cycles GPU memory is actively reading or writing, from 0 to 1. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_memory_bandwidth_utilization?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** The CPU usage measured in cores. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	cpu_usage?: Array<BasetenTrainingJobMetricV1> | null;
	/** The CPU memory usage for the training job. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	cpu_memory_usage_bytes?: Array<BasetenTrainingJobMetricV1> | null;
	/** The storage usage for the ephemeral storage. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	ephemeral_storage?: BasetenStorageMetricsV1 | null;
	/** The training job. */
	training_job?: BasetenTrainingJobV1 | null;
	/** The storage usage for the read-write cache. */
	cache?: BasetenStorageMetricsV1 | null;
	/** The metrics for each node in the training job. */
	per_node_metrics?: Array<BasetenTrainingJobNodeMetricsV1> | null;
};

/** Read-only diagnostic for a training job's PENDING window. Returns the (org, gpu_type) capacity pool the job was gated by, jobs that were holding GPU capacity in that pool when this job was submitted, and every status event in [submitted_at, released_at] for those jobs (or up to "now" if the… */
export type BasetenGetTrainingJobQueueContextResponseV1 = {
	/** Hashid of the target training job */
	target_job_id?: string | null;
	/** Target job's name */
	target_job_name?: string | null;
	/** GPU type the target requested */
	gpu_type?: string | null;
	/** GPUs the target requested (gpu_count * effective_node_count) */
	requested_gpus?: number | null;
	/** When the job row was inserted (= API POST time) */
	submitted_at?: string | null;
	/** When the job's TRAINING_JOB_CREATED status was set, i.e. the moment it was released from PENDING. None if still PENDING. */
	released_at?: string | null;
	/** released_at - submitted_at in seconds. None if still PENDING. */
	pending_seconds?: number | null;
	/** Org-level cap for (org, gpu_type). None if no cap is configured. */
	org_capacity?: BasetenCapacityAtSubmitV1 | null;
	/** Team-level cap for (team, gpu_type). None if no team cap is configured. */
	team_capacity?: BasetenCapacityAtSubmitV1 | null;
	/** Jobs in the same (org, gpu_type) pool that were holding capacity at submitted_at */
	active_at_submit?: Array<BasetenActiveJobAtSubmitV1> | null;
	/** PENDING jobs in the same (org, gpu_type) pool that were ahead of the target in dequeue FIFO order at submitted_at (priority DESC then created ASC). These also block the target's release. */
	pending_ahead_at_submit?: Array<BasetenPendingJobAheadAtSubmitV1> | null;
	/** Every status event in [submitted_at, events_window_end] for the target job, every job in active_at_submit, and every job in pending_ahead_at_submit, oldest first. */
	events?: Array<BasetenQueueEventV1> | null;
	/** released_at if set, else 'now' (events ongoing) */
	events_window_end?: string | null;
};

/** A response to fetch a training job. */
export type BasetenGetTrainingJobResponseV1 = {
	/** The training project. */
	training_project?: BasetenTrainingProjectV1 | null;
	/** The fetched training job. */
	training_job?: BasetenTrainingJobV1 | null;
};

/** A response to getting a training project. */
export type BasetenGetTrainingProjectResponseV1 = {
	/** The training project. */
	training_project?: BasetenTrainingProjectV1 | null;
};

export type BasetenGridConnectionBedrockAccessKeysAuthV1 = {
	/** The secret holds the access keys of an IAM user, as the base64-encoded JSON object `{"AccessKeyId": "...", "SecretAccessKey": "..."}` */
	method?: string | null;
};

export type BasetenGridConnectionBedrockApiKeyAuthV1 = {
	/** The secret holds a long-term Amazon Bedrock API key. */
	method?: string | null;
};

export type BasetenGridConnectionConfigAnthropicV1 = {
	/** Provider kind for Anthropic. */
	provider?: string | null;
	/** Identifier of the team secret holding the provider API key. */
	secret_id?: string | null;
	/** Name of the team secret holding the provider API key. */
	secret_name?: string | null;
};

export type BasetenGridConnectionConfigAzureV1 = {
	/** Provider kind for Microsoft Azure. */
	provider?: string | null;
	/** Identifier of the team secret holding the provider API key. */
	secret_id?: string | null;
	/** Name of the team secret holding the provider API key. */
	secret_name?: string | null;
	/** Name of the Azure AI Foundry or Azure OpenAI resource. */
	resource_name?: string | null;
};

export type BasetenGridConnectionConfigBedrockV1 = {
	/** Provider kind for Amazon Bedrock. */
	provider?: string | null;
	/** Identifier of the team secret holding the provider API key. */
	secret_id?: string | null;
	/** Name of the team secret holding the provider API key. */
	secret_name?: string | null;
	/** AWS Region of the Amazon Bedrock endpoint. */
	region?: string | null;
	/** How the connection's secret authenticates with Amazon Bedrock. */
	auth?:
		| (
				| BasetenGridConnectionBedrockApiKeyAuthV1
				| BasetenGridConnectionBedrockAccessKeysAuthV1
		  )
		| null;
};

export type BasetenGridConnectionConfigOpenAIV1 = {
	/** Provider kind for OpenAI. */
	provider?: string | null;
	/** Identifier of the team secret holding the provider API key. */
	secret_id?: string | null;
	/** Name of the team secret holding the provider API key. */
	secret_name?: string | null;
	/** OpenAI region code for regional inference. Null or `all` denotes global inference. */
	region?: string | null;
};

export type BasetenGridConnectionConfigVertexV1 = {
	/** Provider kind for Google Vertex. */
	provider?: string | null;
	/** Identifier of the team secret holding the provider API key. */
	secret_id?: string | null;
	/** Name of the team secret holding the provider API key. */
	secret_name?: string | null;
	/** Google Cloud project ID or number of a project with Vertex AI enabled. */
	project_id?: string | null;
	/** Google Cloud region that serves the Vertex AI models, for example `us-central1`. */
	location?: string | null;
};

export type BasetenGridConnectionConfigXAIV1 = {
	/** Provider kind for xAI. */
	provider?: string | null;
	/** Identifier of the team secret holding the provider API key. */
	secret_id?: string | null;
	/** Name of the team secret holding the provider API key. */
	secret_name?: string | null;
};

export type BasetenGridConnectionTombstoneV1 = {
	/** Stable identifier of the deleted connection. */
	id?: string | null;
};

export type BasetenGridConnectionV1 = {
	/** Stable connection identifier. */
	id?: string | null;
	/** Identifier of the team that owns the connection. */
	team_id?: string | null;
	/** Name of the team that owns the connection. */
	team_name?: string | null;
	/** Provider the connection authenticates with, and the team secret holding its API key. */
	config?:
		| (
				| BasetenGridConnectionConfigAnthropicV1
				| BasetenGridConnectionConfigOpenAIV1
				| BasetenGridConnectionConfigXAIV1
				| BasetenGridConnectionConfigVertexV1
				| BasetenGridConnectionConfigBedrockV1
				| BasetenGridConnectionConfigAzureV1
		  )
		| null;
	/** Creation time, ISO 8601. */
	created_at?: string | null;
	/** Last update time, ISO 8601. */
	updated_at?: string | null;
};

export type BasetenGridConnectionsResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenGridConnectionV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenGridEffectiveSpendLimitV1 = {
	/** Spend limit in USD enforced for the current UTC calendar month: the user's own limit, else the team default. Null when no limit applies. */
	monthly_limit_usd?: string | null;
	/** Where the limit comes from: `user` when it is set on the user, `team` when it is the team default. Null when no limit applies. */
	source?: BasetenGridSettingSourceV1 | null;
};

export type BasetenGridHarnessDefaultsV1 = {
	/** Default models for Claude Code. */
	claude_code?: BasetenGridHarnessModelsV1 | null;
	/** Default models for OpenCode. */
	opencode?: BasetenGridHarnessModelsV1 | null;
	/** Default models for Codex. */
	codex?: BasetenGridHarnessModelsV1 | null;
	/** Default models for Pi. */
	pi?: BasetenGridHarnessModelsV1 | null;
};

export type BasetenGridHarnessModelV1 = {
	/** Where this role's route comes from. `team` covers both a route a team admin set and the default chosen from the team's Model API routes. */
	source?: BasetenGridSettingSourceV1 | null;
	/** Route to use for this role. */
	route?: BasetenGridRouteV1 | null;
};

export type BasetenGridHarnessModelsV1 = {
	/** Route for the primary model, which new sessions use. Null when the team has no route to use. */
	primary?: BasetenGridHarnessModelV1 | null;
	/** Route for background tasks, such as session titles. Null when the team has no route to use. */
	background?: BasetenGridHarnessModelV1 | null;
};

export type BasetenGridMachineUserTombstoneV1 = {
	/** Stable identifier of the deleted machine user. */
	id?: string | null;
};

export type BasetenGridMachineUserV1 = {
	/** Stable machine user identifier. Grid usage and settings identify the machine user by this ID as its `user_id`. */
	id?: string | null;
	/** Name of the machine user, unique within its team. */
	name?: string | null;
	/** Identifier of the team that owns the machine user. */
	team_id?: string | null;
	/** Name of the team that owns the machine user. */
	team_name?: string | null;
	/** ID of the user who created the machine user. Null when unknown. */
	created_by?: string | null;
	/** Creation time, ISO 8601. */
	created_at?: string | null;
};

export type BasetenGridMachineUsersResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenGridMachineUserV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** Upstream provider of a route target, named like the route target types. */
export type BasetenGridProviderV1 = string;

export type BasetenGridRouteAliasKindV1 = string;

export type BasetenGridRouteAliasV1 = {
	/** Name to send in the inference request's `model` field instead of the route's `name`. */
	name?: string | null;
	/** Purpose of the alias. CLAUDE_DESKTOP is for Claude Code desktop, which rejects model names without a `claude` substring. ALIAS is any other name the team's clients send for the route. */
	kind?: BasetenGridRouteAliasKindV1 | null;
};

export type BasetenGridRouteClassifierV1 = {
	/** Stable route classifier identifier. */
	id?: string | null;
	/** Display name of the route classifier. */
	display_name?: string | null;
	/** Tradeoffs the route classifier supports. Empty when it supports all of them. */
	supported_tradeoffs?: Array<string> | null;
	/** Canonical model ids the route classifier picks from. */
	decidable_canonical_model_ids?: Array<string> | null;
};

export type BasetenGridRouteClassifiersResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenGridRouteClassifierV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenGridRouteMetadataV1 = {
	/** Metadata slug, e.g. 'anthropic/claude-opus-4'; null for rows without one. */
	slug?: string | null;
	/** Model display name, when available. */
	display_name?: string | null;
	/** Model release date. Month-only source dates use the first day of that month. */
	release_date?: string | null;
	/** Provider key derived from the slug prefix, e.g. 'anthropic'; null for unprefixed slugs. */
	provider?: string | null;
	/** Total context window in tokens. */
	context_window?: number | null;
	/** Maximum output tokens per response. */
	max_output_tokens?: number | null;
	/** Accepted input modalities. */
	input_modalities?: Array<string> | null;
	/** Whether the model supports tool calling. */
	tools?: boolean | null;
	/** Reasoning effort levels the model supports. */
	reasoning_effort_levels?: Array<string> | null;
	/** Whether the model supports parallel tool calls. */
	parallel_tool_calls?: boolean | null;
	/** API formats the model supports. */
	supported_api_formats?: BasetenExploreMetadataAPIFormatsV1 | null;
	/** Provider list prices in USD per 1M tokens, when available. */
	cost?: BasetenExploreCostV1 | null;
	/** API formats the route supports, most preferred first: `chat_completions`, `messages`, `responses` for a BASETEN_MODEL_API target and `messages`, `responses`, `chat_completions`, `gemini` for any other target, keeping only the formats the route supports. Never empty. */
	api_formats?: Array<string> | null;
};

export type BasetenGridRouteTargetBasetenModelAPIV1 = {
	/** Target kind for a Baseten Model API. */
	type?: string | null;
	/** Name of the target Model API. */
	model?: string | null;
};

export type BasetenGridRouteTargetConnectionV1 = {
	/** Target kind for a provider reached through a team connection. */
	type?: string | null;
	/** Model name sent to the provider. */
	model?: string | null;
	/** Identifier of the team connection authenticating with the provider. */
	connection_id?: string | null;
};

export type BasetenGridRouteTargetIntelligentV1 = {
	/** Target kind for an intelligent route: Baseten picks the model per request. */
	type?: string | null;
	/** Route classifier that picks the model. */
	route_classifier?: BasetenGridRouteClassifierV1 | null;
	/** How the classifier weighs cost against quality. */
	tradeoff?: string | null;
};

export type BasetenGridRouteTombstoneV1 = {
	/** Stable identifier of the deleted route. */
	id?: string | null;
	/** Name of the deleted route. */
	name?: string | null;
};

export type BasetenGridRouteUsageBucketV1 = {
	/** UTC calendar date for this bucket, from midnight inclusive to the next midnight exclusive. */
	date?: string | null;
	/** Usage broken down by the requested dimensions. Empty when there is no usage. */
	results?: Array<BasetenGridRouteUsageResultV1> | null;
};

export type BasetenGridRouteUsageHarnessV1 = string;

export type BasetenGridRouteUsageResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenGridRouteUsageBucketV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenGridRouteUsageResultV1 = {
	/** ID of the user who created the Routes key. Null when not grouping by USER. */
	user_id?: string | null;
	/** ID of the team the usage was metered in. Null when not grouping by TEAM, and for usage metered before it was attributed to teams. */
	team_id?: string | null;
	/** Name of the team the usage was metered in. Null when `team_id` is null. */
	team_name?: string | null;
	/** Model name. For external providers, the model name sent to the provider. Null when not grouping by MODEL. */
	model?: string | null;
	/** Provider that served the requests. Null when not grouping by PROVIDER. */
	provider?: BasetenGridProviderV1 | null;
	/** ID of the intelligent route, as `id` in GET /v1/grid/routes. Null when not grouping by INTELLIGENT_ROUTE. */
	intelligent_route_id?: string | null;
	/** Display name of the intelligent route. Null when `intelligent_route_id` is null or the route cannot be resolved. */
	intelligent_route_display_name?: string | null;
	/** Coding harness. Null when not grouping by HARNESS, when no harness was recorded (including usage from before harness tracking), or when the recorded harness is not recognized by this API version. */
	harness?: BasetenGridRouteUsageHarnessV1 | null;
	/** Prefix of the API key that made the requests, matching `GET /v1/api_keys`. Null when not grouping by API_KEY, for usage without an API key, and for usage recorded before API key tracking. */
	api_key_prefix?: string | null;
	/** Name of the API key. Null when `api_key_prefix` is null or the key has no name. */
	api_key_name?: string | null;
	/** Estimated cost in USD, returned as an exact decimal string. Costs for OpenAI, Anthropic, and xAI estimate what you pay those providers; they are not Baseten charges. */
	cost_usd?: string | null;
	/** Input tokens, including cached input tokens. */
	input_tokens?: number | null;
	/** Input tokens read from the prompt cache. */
	cached_input_tokens?: number | null;
	/** Input tokens not read from the prompt cache, including tokens written to the cache. */
	uncached_input_tokens?: number | null;
	/** Output tokens. */
	output_tokens?: number | null;
	/** Number of requests; with INTELLIGENT_ROUTE, the requests sent through that route. Usage recorded before requests were counted adds zero. */
	requests?: number | null;
};

export type BasetenGridRouteV1 = {
	/** Stable route identifier. */
	id?: string | null;
	/** Name to send in the inference request's `model` field. Unique within the team; immutable. */
	name?: string | null;
	/** Display label, defaulting to the route's name. */
	display_name?: string | null;
	/** The route's other names, one per purpose. Empty for routes created before aliases existed. */
	aliases?: Array<BasetenGridRouteAliasV1> | null;
	/** Identifier of the owning team. */
	team_id?: string | null;
	/** Name of the owning team. */
	team_name?: string | null;
	/** Short description of the route, empty when unset. */
	description?: string | null;
	/** Configured upstream target. */
	target?:
		| (
				| BasetenGridRouteTargetBasetenModelAPIV1
				| BasetenGridRouteTargetConnectionV1
				| BasetenGridRouteTargetIntelligentV1
		  )
		| null;
	/** Resolved model metadata; for an intelligent route, the envelope of its servable models' metadata. Null when nothing is linked or the metadata has no supported API formats. */
	metadata?: BasetenGridRouteMetadataV1 | null;
	/** Base URL for inference requests using this route. */
	invoke_url?: string | null;
	/** Creation time, ISO 8601. */
	created_at?: string | null;
};

export type BasetenGridRoutesResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenGridRouteV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenGridSettingSourceV1 = string;

export type BasetenGridSpendBlockedByV1 = string;

export type BasetenGridSpendLimitSettingV1 = {
	/** Standing spend limit in USD for each UTC calendar month set on the user in the team. Null when the user has no limit of their own there. */
	user_monthly_limit_usd?: string | null;
	/** Spend limit in USD for the current UTC calendar month set on the user in the team, which supersedes their standing limit. Null when there is none. */
	month_override_usd?: string | null;
	/** Per-member limit of the team. This limit applies when the user has no limit of their own. Null when there is none. */
	team_default?: BasetenGridSpendLimitTeamDefaultV1 | null;
	/** The effective limit enforced for the current month. */
	effective?: BasetenGridEffectiveSpendLimitV1 | null;
	/** Team-wide limit of the team in USD for each UTC calendar month. Once all members' spend in the team reaches it, the user's requests in the team are rejected whatever their own limit. Null when there is none. */
	team_wide_monthly_limit_usd?: string | null;
};

export type BasetenGridSpendLimitTeamDefaultV1 = {
	/** ID of the team whose per-member limit this is. */
	team_id?: string | null;
	/** Name of the team. */
	team_name?: string | null;
	/** The team's per-member spend limit in USD for each UTC calendar month. */
	per_member_monthly_limit_usd?: string | null;
};

export type BasetenGridTeamSettingsV1 = {
	/** ID of the team. */
	team_id?: string | null;
	/** Name of the team. */
	team_name?: string | null;
	/** Route for each model role of each coding harness. A role with no route set by a team admin uses the default chosen from the team's Model API routes: the recommended model for `primary` and the lowest-priced model for `background`. These defaults never use external-provider routes. */
	harness_defaults?: BasetenGridHarnessDefaultsV1 | null;
	/** Spend limits for Baseten Grid for members' spend in this team. */
	spend_limit?: BasetenGridTeamSpendLimitSettingV1 | null;
};

export type BasetenGridTeamSpendLimitSettingV1 = {
	/** Spend limit in USD for each UTC calendar month that applies to each member's Grid spend in this team, unless the member has a limit of their own. Returned as an exact decimal string. Null when the team has no per-member limit. */
	per_member_monthly_limit_usd?: string | null;
	/** Spend limit in USD for each UTC calendar month on the Grid spend of all members in this team together. Once it is reached, every member's requests in the team are rejected. Returned as an exact decimal string. Null when the team has no team-wide limit. */
	team_wide_monthly_limit_usd?: string | null;
};

export type BasetenGridTeamUserSettingsListV1 = {
	/** Items in this page. */
	items?: Array<BasetenGridTeamUserSettingsV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenGridTeamUserSettingsV1 = {
	/** ID of the team. */
	team_id?: string | null;
	/** Name of the team. */
	team_name?: string | null;
	/** ID of the user. */
	user_id?: string | null;
	/** Email address of the user. */
	email?: string | null;
	/** Spend limit for Baseten Grid in the team. Applies to requests with Routes keys the user created in the team; personal API keys are not limited. */
	spend_limit?: BasetenGridSpendLimitSettingV1 | null;
	/** The user's metered Grid spend in USD in the team this UTC calendar month, returned as an exact decimal string. */
	month_spend_usd?: string | null;
	/** Whether the user's spend this month reached their limit, or the team's spend reached its team-wide limit, so requests with Routes keys they created in the team are rejected. */
	is_blocked?: boolean | null;
	/** `member` when the user's spend this month reached their limit, `team` when the team's spend reached its team-wide limit. Null when the user is not blocked. */
	blocked_by?: BasetenGridSpendBlockedByV1 | null;
};

export type BasetenGridTokenV1 = {
	/** Short-lived bearer token for the Grid gateway, scoped to you and the team. Send it as Authorization: Bearer <token>. */
	token?: string | null;
	/** Token expiry in ISO 8601 format. Tokens cannot be renewed; request a new one. */
	expires_at?: string | null;
	/** ID of the team the token invokes Grid routes in. */
	team_id?: string | null;
	/** Name of that team. */
	team_name?: string | null;
};

export type BasetenGroupHierarchyV1 = {
	limit_enforcement?: BasetenLimitEnforcementV1 | null;
	parent_group_id?: string | null;
};

export type BasetenGroupMetadataV1 = {
	/** Optional display name for the group. */
	name?: string | null;
	/** External-system identifier for this group. Unique within the caller's org. */
	external_entity_id?: string | null;
};

export type BasetenGroupV1 = {
	/** Internal Baseten ID for the group. */
	id?: string | null;
	/** Group identity + display metadata. */
	metadata?: BasetenGroupMetadataV1 | null;
	models?: Array<BasetenModelConfigV1> | null;
	effective_models?: Array<BasetenEffectiveModelConfigV1> | null;
	/** Parent linkage and limit enforcement mode. Parent is null for root groups. */
	hierarchy?: BasetenGroupHierarchyV1 | null;
	/** When this group was created. */
	created_at?: string | null;
};

export type BasetenGroupsResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenGroupV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** A replica's RL weight-sync state, as last reported by the replica. */
export type BasetenHotLoadLoadingStateV1 = {
	/** One of loading, done, rejected, or error. A replica behind the deployment's revision is reported as loading. */
	hotload_stage?: string | null;
	/** Identity of the snapshot the replica serves. */
	current_snapshot_identity?: string | null;
	/** Identity of the snapshot the replica is loading or last tried to load. */
	target_snapshot_identity?: string | null;
	/** Why the replica rejected or failed its target. */
	reason?: string | null;
	/** Revision of the target the replica last took, or null if it has taken none. */
	revision?: number | null;
};

/** A replica's lifecycle status and RL weight-sync state. */
export type BasetenHotLoadReplicaV1 = {
	/** Replica ID, as in the deployment's replicas list. */
	replica_id?: string | null;
	/** Replica lifecycle status. */
	replica_status?: string | null;
	/** The replica's weight-sync state, or null if it has not reported one. */
	loading_state?: BasetenHotLoadLoadingStateV1 | null;
};

/** The stored hot-load target. */
export type BasetenHotLoadResponseV1 = {
	/** Revision of the stored target; grows with every request. */
	revision?: number | null;
};

/** The RL weight-sync status of every replica in a deployment. */
export type BasetenHotLoadStatusV1 = {
	/** Revision of the deployment's newest hot-load target, or null if none was set. */
	revision?: number | null;
	/** One entry per replica. */
	replicas?: Array<BasetenHotLoadReplicaV1> | null;
};

/** How Baseten finds a custom identity provider's signing keys. */
export type BasetenIdentityProviderJwksTypeV1 = string;

/** Where a custom identity provider's signing keys are. Replaced as a whole when changed. */
export type BasetenIdentityProviderJwksV1 = {
	/** `DISCOVERY` reads the issuer's `/.well-known/openid-configuration` and follows its `jwks_uri`, re-reading it as keys are refreshed. `EXPLICIT_URL` fetches `url`. `INLINE` uses `keys`, for an issuer Baseten can't reach; update them when they rotate. */
	type?: BasetenIdentityProviderJwksTypeV1 | null;
	/** The JWK Set URL, for `EXPLICIT_URL` only: https on port 443, without a query, returning `application/json` or `application/jwk-set+json`. */
	url?: string | null;
	/** Public RSA or EC keys as JWKs, each with a different string `kid`, for `INLINE` only. Up to 10. */
	keys?: Array<Record<string, BasetenJsonValue>> | null;
};

/** An OIDC issuer whose tokens the organization accepts for workload identity federation. */
export type BasetenIdentityProviderV1 = {
	/** Identity provider ID */
	id?: string | null;
	/** Name, unique in the organization */
	name?: string | null;
	/** Description */
	description?: string | null;
	/** Settings of a predefined provider. Null for a custom one. */
	predefined?: BasetenPredefinedIdentityProviderConfigV1 | null;
	/** Settings of a custom provider. Null for a predefined one. */
	custom?: BasetenCustomIdentityProviderConfigV1 | null;
	/** ID of the user who added the provider */
	created_by?: string | null;
	/** Time the provider was added */
	created_at?: string | null;
	/** Time the provider was last updated */
	updated_at?: string | null;
};

/** A page of identity providers. */
export type BasetenIdentityProvidersV1 = {
	/** Items in this page. */
	items?: Array<BasetenIdentityProviderV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenInProgressPromotionStatusV1 = string;

/** Details of an in-progress promotion. */
export type BasetenInProgressPromotionV1 = {
	/** Status of the promotion */
	status?: BasetenInProgressPromotionStatusV1 | null;
	/** Percentage of traffic routed to the candidate deployment */
	percent_traffic_to_new_version?: number | null;
	/** Error message if promotion failed */
	error_message?: string | null;
	/** Whether this is a rolling deploy */
	rolling_deploy?: boolean | null;
};

/** Request rate split by HTTP response code class. */
export type BasetenInferenceVolumeByStatusDatapointV1 = {
	/** ISO 8601 timestamp. */
	timestamp?: string | null;
	/** 2xx requests per second. */
	status_2xx?: number | null;
	/** 4xx requests per second. */
	status_4xx?: number | null;
	/** 5xx requests per second. */
	status_5xx?: number | null;
};

/** A list of instance types. */
export type BasetenInstanceTypePricesV1 = {
	instance_types?: Array<BasetenInstanceTypeWithPriceV1> | null;
};

/** An instance type. */
export type BasetenInstanceTypeV1 = {
	/** Identifier string for the instance type */
	id?: string | null;
	/** Display name of the instance type */
	name?: string | null;
	/** Memory limit of the instance type in Mebibytes */
	memory_limit_mib?: number | null;
	/** CPU limit of the instance type in millicpu */
	millicpu_limit?: number | null;
	/** Number of GPUs on the instance type */
	gpu_count?: number | null;
	/** Type of GPU on the instance type */
	gpu_type?: string | null;
	/** Memory limit of the GPU on the instance type in Mebibytes */
	gpu_memory_limit_mib?: number | null;
};

export type BasetenInstanceTypeWithPriceV1 = {
	/** Instance type properties. */
	instance_type?: BasetenInstanceTypeV1 | null;
	/** Usage price in USD / minute. */
	price?: number | null;
};

/** A list of instance types. */
export type BasetenInstanceTypesV1 = {
	instance_types?: Array<BasetenInstanceTypeV1> | null;
};

/** Representation of a training job interactive session. */
export type BasetenInteractiveSessionV1 = {
	/** Unique identifier of the interactive session. */
	id?: string | null;
	/** When the interactive session is created. */
	trigger?: string | null;
	/** Minutes before the session times out. */
	timeout_minutes?: number | null;
	/** The IDE client for the session. */
	session_provider?: string | null;
	/** The authentication provider for the session. */
	auth_provider?: string | null;
	/** Pod name / node rank for the session. */
	pod_name?: string | null;
	/** When the session expires, in ISO 8601 format. */
	expires_at?: string | null;
	/** The tunnel name for the session. */
	tunnel_name?: string | null;
	/** The device authentication code. */
	auth_code?: string | null;
	/** URL where the user should enter the auth code. */
	auth_url?: string | null;
	/** When the auth code was generated. */
	auth_code_generated_at?: string | null;
	/** When the session was authenticated. */
	authenticated_at?: string | null;
	/** The working directory of the session. */
	working_directory?: string | null;
};

export type BasetenKeysForGroupResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenGatewayKeyInfoV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenLLMBenchmarkMetricsV1 = {
	ttft_ms_p50?: number | null;
	output_tokens_per_sec_per_user_p50?: number | null;
	max_concurrent_users_at_50ms_tpot?: number | null;
	requests_per_sec_p50?: number | null;
	cost_per_1m_tokens_usd?: number | null;
};

/** Handle for a BIS-LLM model deployment. */
export type BasetenLLMModelHandleV1 = {
	/** Unique identifier of the model */
	model_id?: string | null;
	/** Unique identifier of the model version */
	version_id?: string | null;
	/** Hostname used to invoke the model */
	hostname?: string | null;
	/** Name of the instance type the model deployment is running on */
	instance_type_name?: string | null;
};

export type BasetenLibraryListingMetadataV1 = {
	parameter_count?: number | null;
	context_length?: number | null;
	input_modalities?: Array<BasetenLibraryListingModality> | null;
	output_modalities?: Array<BasetenLibraryListingModality> | null;
	license?: string | null;
	variant?: string | null;
	base_model?: string | null;
	publisher?: string | null;
	model_api_slug?: string | null;
	release_date?: string | null;
	description?: string | null;
	trending?: boolean | null;
	model_family?: string | null;
};

export type BasetenLibraryListingModality = string;

/** A library listing tombstone. */
export type BasetenLibraryListingTombstoneV1 = {
	/** User-defined identifier of the library listing */
	user_defined_id?: string | null;
	/** Whether the library listing was deleted */
	deleted?: boolean | null;
};

/** A library listing. */
export type BasetenLibraryListingV1 = {
	/** Display name of the library listing */
	display_name?: string | null;
	/** User-defined identifier of the library listing */
	user_defined_id?: string | null;
	/** Whether the listing is publicly accessible */
	is_public?: boolean | null;
	/** Whether the listing appears in catalogs; unlisted listings still deploy from a direct link */
	is_listed?: boolean | null;
	/** Whether the listing is trending */
	trending?: boolean | null;
	/** Whether the listing is closed source (deployers cannot view or download the Truss, and forks copy mirrored weights instead of re-mirroring from upstream) */
	closed_source?: boolean | null;
	/** Time the listing was created in ISO 8601 format */
	created_at?: string | null;
	/** Time the listing was last modified */
	modified_at?: string | null;
	/** Model-level metadata for this listing, if it has been uploaded. */
	metadata?: BasetenLibraryListingMetadataV1 | null;
};

/** A library listing version tombstone. */
export type BasetenLibraryListingVersionTombstoneV1 = {
	/** Human-readable tag for this version */
	version_tag?: string | null;
	/** Whether the library listing version was deleted */
	deleted?: boolean | null;
};

/** A library listing version. */
export type BasetenLibraryListingVersionV1 = {
	/** Human-readable tag for this version */
	version_tag?: string | null;
	/** Whether this version is the live version */
	is_live?: boolean | null;
	/** Whether users deploying this model can download the Truss */
	allow_truss_download?: boolean | null;
	/** Id of the source model version */
	oracle_version_id?: string | null;
	/** Time the version was created in ISO 8601 format */
	created_at?: string | null;
	/** Time the version was last modified */
	modified_at?: string | null;
	/** Benchmark snapshot for this version, if one has been uploaded. */
	benchmark?: BasetenBenchmarkSnapshotV1 | null;
};

/** A list of library listing versions. */
export type BasetenLibraryListingVersionsV1 = {
	versions?: Array<BasetenLibraryListingVersionV1> | null;
};

/** A list of library listings. */
export type BasetenLibraryListingsV1 = {
	listings?: Array<BasetenLibraryListingV1> | null;
};

export type BasetenLimitEnforcementV1 = string;

export type BasetenLimitTypeV1 = string;

/** A page of audit-log entries, newest first by default. */
export type BasetenListAuditLogsResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenAuditLogEntryV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** Checkpoints matching the query filter. */
export type BasetenListLoopsCheckpointsResponseV1 = {
	/** Matching checkpoints. */
	checkpoints?: Array<BasetenLoopsCheckpointV1> | null;
};

/** Response for ``GET /v1/loops/deployments``. Defaults to the caller's own; pass ``?scope=org`` to list every deployment in the caller's organization. Returns every deployment regardless of status; clients filter terminal states. */
export type BasetenListLoopsDeploymentsResponseV1 = {
	/** Active Loops deployments. */
	deployments?: Array<BasetenLoopsDeploymentV1> | null;
};

/** Runs matching the query filters. */
export type BasetenListLoopsRunsResponseV1 = {
	/** List of runs. */
	runs?: Array<BasetenLoopsRunV1> | null;
};

/** Response for ``GET /v1/loops/samplers``. Returns the caller's samplers, including those paired to runs and standalone samplers. Ordered newest-first. */
export type BasetenListLoopsSamplersResponseV1 = {
	/** List of samplers. */
	samplers?: Array<BasetenLoopsSamplerV1> | null;
};

/** One page of image tags. */
export type BasetenListSandboxImageTagsResponseV1 = {
	items?: Array<BasetenSandboxImageTagV1> | null;
	pagination?: BasetenSandboxApiPaginationV1 | null;
};

/** One page of image repository summaries. Fetch tags through the separate tag listing endpoint. */
export type BasetenListSandboxImagesResponseV1 = {
	/** Image repositories on this page. */
	items?: Array<BasetenSandboxImageV1> | null;
	pagination?: BasetenSandboxApiPaginationV1 | null;
};

/** Built-in sandbox images. */
export type BasetenListSandboxLibraryImagesResponseV1 = {
	/** Built-in images. */
	items?: Array<BasetenSandboxLibraryImageV1> | null;
};

/** One page of tokens of a preview. */
export type BasetenListSandboxPreviewTokensResponseV1 = {
	/** Resources on this page. */
	items?: Array<BasetenSandboxPreviewTokenV1> | null;
	pagination?: BasetenSandboxApiPaginationV1 | null;
};

/** One page of previews of a sandbox. */
export type BasetenListSandboxPreviewsResponseV1 = {
	/** Resources on this page. */
	items?: Array<BasetenSandboxPreviewV1> | null;
	pagination?: BasetenSandboxApiPaginationV1 | null;
};

/** One page of volumes. */
export type BasetenListSandboxVolumesResponseV1 = {
	/** Resources on this page. */
	items?: Array<BasetenSandboxVolumeV1> | null;
	pagination?: BasetenSandboxApiPaginationV1 | null;
};

/** One page of sandboxes. */
export type BasetenListSandboxesResponseV1 = {
	/** Resources on this page. */
	items?: Array<BasetenSandboxV1> | null;
	/** Cursor pagination information. The cursor is present only when another page is available. */
	pagination?: BasetenSandboxApiPaginationV1 | null;
};

/** A response to list training jobs. */
export type BasetenListTrainingJobsResponseV1 = {
	/** The training project. */
	training_project?: BasetenTrainingProjectV1 | null;
	/** List of training jobs. */
	training_jobs?: Array<BasetenTrainingJobV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** A response to list training projects. */
export type BasetenListTrainingProjectsResponseV1 = {
	/** List of training projects. */
	training_projects?: Array<BasetenTrainingProjectV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** A page of namespaces the caller can read. */
export type BasetenListVolumeNamespacesResponseV1 = {
	/** Items in this page. */
	items?: Array<string> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** Every version of a volume, newest first. Unpaginated: `limit` and `cursor` are absent rather than accepted and ignored, so adding them once the volume service pages this listing is a purely additive change. */
export type BasetenListVolumeVersionsResponseV1 = {
	/** Versions of the volume, newest first. */
	versions?: Array<BasetenVolumeVersionV1> | null;
	/** Revision of the volume as a whole when the versions were read. Pass it as expected_sequence on a later delete to make that delete conditional on the volume not having changed since. Distinct from the per-version sequence, which is the revision a version was committed at. */
	volume_sequence?: number | null;
};

/** A page of volumes in one namespace. */
export type BasetenListVolumesResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenVolumeV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** A log severity level. */
export type BasetenLogLevelV1 = string;

export type BasetenLogV1 = {
	/** Epoch nanosecond timestamp of the log message. */
	timestamp?: string | null;
	/** The contents of the log message. When the logger captured an exception, the traceback is appended after the message. */
	message?: string | null;
	/** The replica the log line was emitted from. */
	replica?: string | null;
	/** The request ID associated with an inference request. */
	request_id?: string | null;
	/** Severity of the log line, if one was detected. null when unknown. */
	level?: BasetenLogLevelV1 | null;
};

export type BasetenLoopsBaseModelItemV1 = {
	/** Cost in dollars across all four meters */
	subtotal?: (number | string) | null;
	/** Prompt tokens that missed the prefix cache */
	uncached_prefill?: BasetenLoopsMeterUsageV1 | null;
	/** Prompt tokens served from the prefix cache */
	cached_prefill?: BasetenLoopsMeterUsageV1 | null;
	/** Tokens generated by sampling */
	sample?: BasetenLoopsMeterUsageV1 | null;
	/** Tokens processed by forward and forward-backward training calls */
	train?: BasetenLoopsMeterUsageV1 | null;
	/** Base model the usage is priced by */
	base_model?: string | null;
	/** Daily usage breakdown */
	daily?: Array<BasetenDailyLoopsUsageV1> | null;
	/** Usage per run and standalone sampler on this base model */
	breakdown?: Array<BasetenLoopsResourceItemV1> | null;
};

/** Response with presigned URLs for files under a Loops checkpoint. */
export type BasetenLoopsCheckpointFilesResponseV1 = {
	/** List of presigned URLs for checkpoint files. */
	presigned_urls?: Array<BasetenCheckpointFile> | null;
	/** Token to use for fetching the next page of results. None when there are no more results. */
	next_page_token?: number | null;
	/** Total number of checkpoint files available. */
	total_count?: number | null;
};

/** The checkpoint's files are fetched as presigned URLs, page by page. */
export type BasetenLoopsCheckpointS3SourceV1 = {
	kind?: string | null;
};

/** Where a checkpoint's files are fetched from, and how. */
export type BasetenLoopsCheckpointSourceResponseV1 = {
	/** `s3` means the files endpoint serves presigned URLs for this checkpoint; `volume` carries the ref to pull instead. */
	source?:
		| (BasetenLoopsCheckpointS3SourceV1 | BasetenLoopsCheckpointVolumeSourceV1)
		| null;
};

/** A Loops checkpoint whose delete was accepted. */
export type BasetenLoopsCheckpointTombstoneV1 = {
	/** The deleted checkpoint ID. */
	id?: string | null;
	/** The ID of the run that produced the checkpoint. */
	run_id?: string | null;
	/** Deprecated: use `checkpoint_name`, which has the same value. */
	checkpoint_id?: string | null;
	/** The name the checkpoint was saved under. */
	checkpoint_name?: string | null;
	/** Whether the checkpoint was loadable by the sampler or by the run. */
	target?: BasetenTrainerCheckpointTarget | null;
	/** The checkpoint's bt:// path. */
	path?: string | null;
};

/** A checkpoint saved by a Loops run. */
export type BasetenLoopsCheckpointV1 = {
	/** Deprecated: use `checkpoint_name`, which has the same value. */
	checkpoint_id?: string | null;
	/** The checkpoint's name, for example `checkpoint-500`. To refer to the checkpoint in a URL, use its `id`. */
	checkpoint_name?: string | null;
	/** The timestamp of the checkpoint in ISO 8601 format. */
	created_at?: string | null;
	/** The type of checkpoint. */
	checkpoint_type?: string | null;
	/** The base model of the checkpoint. */
	base_model?: string | null;
	/** The adapter config of the checkpoint. */
	lora_adapter_config?: Record<string, BasetenJsonValue> | null;
	/** The size of the checkpoint in bytes. */
	size_bytes?: number | null;
	/** Sync state of the checkpoint: SYNCING or COMPLETE. */
	sync_status?: string | null;
	/** The checkpoint's unique ID, used in checkpoint URLs. */
	id?: string | null;
	/** The immutable LoRA config used to save this checkpoint. Null means the checkpoint is unsupported and cannot be loaded. */
	lora_config?: BasetenLoopsLoRAConfigV1 | null;
	/** The ID of the run that produced the checkpoint. */
	run_id?: string | null;
	/** Whether this checkpoint is loadable by the sampler or by the run. */
	target?: BasetenTrainerCheckpointTarget | null;
	/** When the checkpoint expires and is deleted, set from the TTL it was saved with. Null means it's kept until you delete it. A checkpoint that's still in use when it expires, for example deployed, is deleted once it's released. */
	expires_at?: string | null;
};

/** The checkpoint's files are pulled from a Baseten volume. */
export type BasetenLoopsCheckpointVolumeSourceV1 = {
	kind?: string | null;
	/** Ref of the volume version holding the checkpoint, as `bdn:<namespace>/<volume>:<tag>`. */
	volume_ref?: string | null;
	/** Directory inside that version holding the checkpoint's files. Empty when the checkpoint is the whole version. */
	path?: string | null;
};

/** Response with presigned URLs for a Loops deployment's debug archive. */
export type BasetenLoopsDebugArchiveFilesResponseV1 = {
	presigned_urls?: Array<BasetenCheckpointFile> | null;
	next_page_token?: string | null;
};

/** Metrics for a trainer (Loops) deployment. Service-level fields summarize HTTP traffic into the trainer pods (the Knative queue-proxy is the source). Compute fields are the leader-pod aggregate; ``per_node_metrics`` carries the full multinode breakdown. */
export type BasetenLoopsDeploymentMetricsV1 = {
	/** Number of inference requests per unit time (requests per second). */
	inference_volume?: Array<BasetenTrainingJobMetricV1> | null;
	/** Number of in-progress concurrent inference requests. Source: the queue-proxy ``revision_queue_depth`` gauge on ``http-usermetric``. */
	concurrent_requests?: Array<BasetenTrainingJobMetricV1> | null;
	/** Percentiles of the response time distribution. */
	response_time_stats?: Array<BasetenResponseTimeDatapointV1> | null;
	/** Request rate split by response code class. */
	inference_volume_by_status?: Array<BasetenInferenceVolumeByStatusDatapointV1> | null;
	/** Leader-pod GPU memory bytes per GPU rank. */
	gpu_memory_usage_bytes?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** Leader-pod fractional GPU utilization per GPU rank. */
	gpu_utilization?: { [key: string]: Array<BasetenTrainingJobMetricV1> } | null;
	/** Leader-pod CPU usage in cores. */
	cpu_usage?: Array<BasetenTrainingJobMetricV1> | null;
	/** Leader-pod CPU memory usage bytes. */
	cpu_memory_usage_bytes?: Array<BasetenTrainingJobMetricV1> | null;
	/** Leader-pod ephemeral storage usage. */
	ephemeral_storage?: BasetenStorageMetricsV1 | null;
	/** Per-node compute breakdown for multinode trainer deployments. */
	per_node_metrics?: Array<BasetenLoopsDeploymentNodeMetricsV1> | null;
};

/** Per-node compute metrics for a multinode trainer deployment. */
export type BasetenLoopsDeploymentNodeMetricsV1 = {
	/** Identifier for the node. */
	node_id?: string | null;
	/** GPU memory usage bytes per GPU rank. */
	gpu_memory_usage_bytes?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** Fractional GPU utilization per GPU rank. */
	gpu_utilization?: { [key: string]: Array<BasetenTrainingJobMetricV1> } | null;
	/** CPU usage in cores. */
	cpu_usage?: Array<BasetenTrainingJobMetricV1> | null;
	/** CPU memory usage bytes. */
	cpu_memory_usage_bytes?: Array<BasetenTrainingJobMetricV1> | null;
	/** Ephemeral storage usage. */
	ephemeral_storage?: BasetenStorageMetricsV1 | null;
};

/** Latest deployment status for a Loops deployment. */
export type BasetenLoopsDeploymentStatusV1 = {
	/** Latest status of the Loops deployment. */
	name?: BasetenName | null;
};

/** A Loops deployment — the long-lived run + sampler pair owned by a user. The deployment's current sampler is included inline. The full list of samplers visible to the caller (across all deployments) lives at ``GET /v1/loops/samplers``. */
export type BasetenLoopsDeploymentV1 = {
	/** The Loops deployment ID. */
	id?: string | null;
	/** The ID of the run currently active on this deployment, if any. Null when the deployment's runs have been marked inactive (e.g. scale-to-zero) without a successor. */
	active_run_id?: string | null;
	/** The ID of the most recent run on this deployment, active or not, so idle deployments still expose a usable run handle. Null only if the deployment has no runs. */
	latest_run_id?: string | null;
	/** The HuggingFace base model the deployment is fine-tuning. */
	base_model?: string | null;
	/** The custom base checkpoint the deployment's trainer loaded, pinned to a commit (hf://<org>/<repo>@<sha>). Null when it uses the base model's own weights. */
	base_checkpoint?: string | null;
	/** The run's base URL. */
	base_url?: string | null;
	/** Latest deployment status. */
	status?: BasetenLoopsDeploymentStatusV1 | null;
	/** The user who owns the Loops deployment. */
	user?: BasetenUserV1 | null;
	/** Time the deployment was created in ISO 8601 format. */
	created_at?: string | null;
	/** Capacity the trainer was scheduled on. */
	availability_model?: BasetenAvailabilityModelV1 | null;
	/** Instance type backing the trainer. */
	instance_type?: BasetenInstanceTypeV1 | null;
	/** Number of nodes backing the trainer. */
	node_count?: number | null;
	/** The sampler bound to this deployment. */
	sampler?: BasetenLoopsSamplerV1 | null;
};

/** A published LoRA config: which modules the adapter targets and how experts are laid out. */
export type BasetenLoopsLoRAConfigV1 = {
	/** The config version, like v1. */
	config_version?: string | null;
	/** The module names the LoRA adapter targets. */
	targets?: Array<string> | null;
	/** How routed-expert LoRA weights are laid out. Null when no experts are targeted. */
	expert_layout?: string | null;
};

export type BasetenLoopsMeterUsageV1 = {
	/** Tokens billed on this meter */
	tokens?: number | null;
	/** Cost of those tokens in dollars */
	subtotal?: (number | string) | null;
};

export type BasetenLoopsResourceItemV1 = {
	/** Cost in dollars across all four meters */
	subtotal?: (number | string) | null;
	/** Prompt tokens that missed the prefix cache */
	uncached_prefill?: BasetenLoopsMeterUsageV1 | null;
	/** Prompt tokens served from the prefix cache */
	cached_prefill?: BasetenLoopsMeterUsageV1 | null;
	/** Tokens generated by sampling */
	sample?: BasetenLoopsMeterUsageV1 | null;
	/** Tokens processed by forward and forward-backward training calls */
	train?: BasetenLoopsMeterUsageV1 | null;
	/** The Loops run (LOOPS_RUN) or standalone sampler (LOOPS_SAMPLER). A resource that no longer exists has only its ID and kind set. */
	billable_resource?: BasetenBillableResourceV1 | null;
	/** Daily usage breakdown */
	daily?: Array<BasetenDailyLoopsUsageV1> | null;
};

/** A Loops run's lifecycle state: ACTIVE or INACTIVE. */
export type BasetenLoopsRunStatusNameV1 = string;

/** The current status of a Loops run. */
export type BasetenLoopsRunStatusV1 = {
	/** ACTIVE while the run is live; INACTIVE once replaced by a newer run or shut down. */
	name?: BasetenLoopsRunStatusNameV1 | null;
};

export type BasetenLoopsRunV1 = {
	/** The run ID. */
	id?: string | null;
	/** The session ID this run belongs to. */
	session_id?: string | null;
	/** The ID of the Loops deployment the run executes on, if it has one. */
	deployment_id?: string | null;
	/** The run's display name. */
	name?: string | null;
	/** The HuggingFace base model the run is fine-tuning. */
	base_model?: string | null;
	/** The run's immutable LoRA config version. */
	lora_config_version?: string | null;
	/** The custom base checkpoint the run started from, pinned to a commit (hf://<org>/<repo>@<sha>). Null when it uses the base model's own weights. */
	base_checkpoint?: string | null;
	/** The run's base URL. */
	base_url?: string | null;
	/** Time the run was created in ISO 8601 format */
	created_at?: string | null;
	/** The run's current status. */
	status?: BasetenLoopsRunStatusV1 | null;
	/** The user who owns the run. */
	user?: BasetenUserV1 | null;
	/** The sampler bound to this run, or null for a trainer-only run that has not yet created a sampler. */
	sampler?: BasetenLoopsSamplerV1 | null;
};

/** The current status of a Loops sampler. */
export type BasetenLoopsSamplerStatusV1 = {
	/** The current status of the Loops sampler. */
	name?: BasetenDeploymentStatusV1 | null;
};

export type BasetenLoopsSamplerV1 = {
	id?: string | null;
	/** The session ID this sampler belongs to. */
	session_id?: string | null;
	base_url?: string | null;
	/** The HuggingFace base model the sampler is serving. */
	base_model?: string | null;
	/** Time the sampler was created in ISO 8601 format */
	created_at?: string | null;
	/** Hashid of the underlying Baseten model. Null for a serverless sampler. */
	model_id?: string | null;
	/** Hashid of the specific model deployment (version). Null for a serverless sampler. */
	deployment_id?: string | null;
	/** The sampler's current status. */
	status?: BasetenLoopsSamplerStatusV1 | null;
	/** The user who owns the sampler. */
	user?: BasetenUserV1 | null;
	/** Instance type serving the sampler. */
	instance_type?: BasetenInstanceTypeV1 | null;
	/** Number of nodes serving the sampler. */
	node_count?: number | null;
	/** The custom base checkpoint the sampler serves, pinned to a commit (hf://<org>/<repo>@<sha>). Null when it uses the base model's own weights. */
	base_checkpoint?: string | null;
};

/** A model's current serverless Loops prices for this workspace, in USD per million tokens. Prices come from the workspace's plan, so they include its price overrides. A meter the plan does not price is null. */
export type BasetenLoopsServerlessPricingV1 = {
	/** USD per million prompt tokens that miss the prefix cache. */
	cost_per_million_uncached_prefill_tokens?: (number | string) | null;
	/** USD per million prompt tokens served from the prefix cache. */
	cost_per_million_cached_prefill_tokens?: (number | string) | null;
	/** USD per million tokens the sampler generates. */
	cost_per_million_sample_tokens?: (number | string) | null;
	/** USD per million tokens the trainer processes. */
	cost_per_million_train_tokens?: (number | string) | null;
};

export type BasetenLoopsSessionV1 = {
	id?: string | null;
};

export type BasetenLoopsUsageV1 = {
	/** Cost in dollars before credits */
	subtotal?: (number | string) | null;
	/** Credits applied in dollars */
	credits_used?: (number | string) | null;
	/** Total cost in dollars */
	total?: (number | string) | null;
	/** Per-base-model usage breakdown */
	breakdown?: Array<BasetenLoopsBaseModelItemV1> | null;
};

/** The caller's Loops user-level config (accelerator priorities). */
export type BasetenLoopsUserConfigV1 = {
	/** Ordered allowlist of GPU types for your Loops trainer deployments, highest priority first. Intersected with the org-level allowlist (org acts as a ceiling). Null means 'inherit the org-level allowlist'. */
	trainer_accelerator_priority?: Array<string> | null;
	/** Ordered allowlist of GPU types for your Loops sampler deployments, highest priority first. Intersected with the org-level allowlist (org acts as a ceiling). Null means 'inherit the org-level allowlist'. */
	sampler_accelerator_priority?: Array<string> | null;
};

/** The message response returned by the model. */
export type BasetenMessagesMessagesResponse = {
	/** A unique identifier for this message, such as `msg_abc123`. */
	id?: string | null;
	/** The object type, always `message`. */
	type?: string | null;
	/** The role of the generated message, always `assistant`. */
	role?: string | null;
	/** An array of content blocks generated by the model. Text responses contain a single `text` block; responses that invoke tools contain `tool_use` blocks. */
	content?: Array<
		BasetenMessagesTextBlock | BasetenMessagesToolUseBlock
	> | null;
	/** The model slug that produced the response. */
	model?: string | null;
	/** Why the model stopped generating: `end_turn` (natural stop), `max_tokens` (hit the `max_tokens` limit), `stop_sequence` (matched a `stop_sequences` entry), or `tool_use` (model invoked a tool). */
	stop_reason?: string | null;
	/** The stop sequence that was matched, if `stop_reason` is `stop_sequence`. Otherwise `null`. */
	stop_sequence?: string | null;
	/** Token usage statistics for the request. */
	usage?: BasetenMessagesUsage | null;
};

/** A text content block. */
export type BasetenMessagesTextBlock = {
	/** The block type, always `text`. */
	type?: string | null;
	/** The text content. */
	text?: string | null;
};

/** A tool use content block generated by the model. */
export type BasetenMessagesToolUseBlock = {
	/** The block type, always `tool_use`. */
	type?: string | null;
	/** A unique identifier for this tool call. Use this as `tool_use_id` in the matching tool result. */
	id?: string | null;
	/** The name of the tool being called. */
	name?: string | null;
	/** The arguments passed to the tool, matching the tool's `input_schema`. */
	input?: Record<string, BasetenJsonValue> | null;
};

/** Token usage statistics. */
export type BasetenMessagesUsage = {
	/** The number of input tokens processed, excluding tokens served from cache. Total prompt size is `input_tokens + cache_read_input_tokens + cache_creation_input_tokens`. */
	input_tokens?: number | null;
	/** The number of output tokens generated. */
	output_tokens?: number | null;
	/** The number of input tokens served from cache. Not counted in `input_tokens`, matching the Anthropic API: `input_tokens` covers only uncached tokens. Caching is automatic; no `cache_control` blocks are required. This field is omitted when no tokens were read from cache. */
	cache_read_input_tokens?: number | null;
};

/** Describes one metric. Its position in the response ``metric_descriptors`` list is the index used to read that metric out of each value set's ``values``. A metric may break down into multiple labeled series (e.g. latency quantiles, or volume by status). ``label_sets`` enumerates those series in… */
export type BasetenMetricDescriptorV1 = {
	/** Canonical metric name. */
	name?: string | null;
	/** Advisory unit of the metric's values. */
	unit_hint?: BasetenMetricUnitHintV1 | null;
	/** Semantic hint for how the metric behaves (GAUGE, COUNTER, HISTOGRAM). */
	kind?: BasetenMetricKindV1 | null;
	/** The metric's series, in order. Each entry is the set of labels identifying one series; the value at the same index in each value set's ``values`` is that series' value. A plain metric has a single entry with no labels (`{}`). A histogram has one entry per quantile plus an average, e.g.… */
	label_sets?: Array<{ [key: string]: string }> | null;
};

/** Semantic hint for how a metric behaves, to aid client rendering and aggregation. It does not describe the value's shape (that is carried by the descriptor's ``label_sets``; a metric may break down into multiple series). - ``GAUGE``: an instantaneous value (e.g. queue size, running requests). -… */
export type BasetenMetricKindV1 = string;

/** How metric values are aggregated over the request. */
export type BasetenMetricModeV1 = string;

/** Advisory unit of a metric's values. Values are reported as scraped, so the hint describes the raw value (e.g. GPU memory is reported in mebibytes). - ``PER_SECOND``: a rate per second. - ``SECONDS``: a duration in seconds. - ``BYTES``: a size in bytes. - ``MEBIBYTES``: a size in mebibytes (MiB).… */
export type BasetenMetricUnitHintV1 = string;

/** The metric values for one time step. ``values`` is aligned by index to the response ``metric_descriptors`` list. */
export type BasetenMetricValueSetV1 = {
	/** Start of the step. The step spans until the next value set's start, or the window end for the last one; a summary has a single value set starting at the window start. */
	start_epoch_millis?: number | null;
	/** Metric values aligned to the ``metric_descriptors`` index. Each entry is a list aligned to that descriptor's ``label_sets`` (a single-element list for a plain metric). A series with no data in this step is null. */
	values?: Array<Array<number | null>> | null;
};

/** Team-specific state for an added Model API. */
export type BasetenModelAPIOrgDetailsV1 = {
	/** When the team first added this Model API. */
	added_at?: string | null;
	/** When the team last invoked this Model API. Null if the team has never invoked it. */
	last_used_at?: string | null;
};

export type BasetenModelAPIRateLimitV1 = {
	/** The type of the rate limit */
	type?: BasetenLimitTypeV1 | null;
	/** The unit of the rate limit */
	unit?: BasetenRateLimitUnitV1 | null;
	/** The threshold for the rate limit */
	threshold?: number | null;
	/** Whether this limit uses the organization-wide pool. The threshold is the effective limit, including any adaptive grant. */
	is_pooled?: boolean | null;
	/** Service tier the rate limit applies to. */
	service_tier?: BasetenModelAPIServiceTierV1 | null;
	/** Configured baseline threshold for the rate limit, before any adaptive increase. Equal to `threshold` when no adaptive increase is in effect. */
	baseline_threshold?: number | null;
};

export type BasetenModelAPIServiceTierV1 = string;

export type BasetenModelAPITeamDetailsV1 = {
	/** Organization Shared Endpoint ID. */
	id?: string | null;
	/** Team that has added this Model API. */
	team_id?: string | null;
	/** Name of the team that has added this Model API. */
	team_name?: string | null;
	/** When the team first added this Model API. */
	added_at?: string | null;
	/** When the team last invoked this Model API. Null if never invoked. */
	last_used_at?: string | null;
	/** Effective rate limits for this team's Model API, at most one per type, unit, and service tier. */
	rate_limits?: Array<BasetenModelAPIRateLimitV1> | null;
	/** Effective cost per million input tokens, in dollars. Null if unavailable. */
	cost_per_million_input_tokens?: (number | string) | null;
	/** Effective cost per million output tokens, in dollars. Null if unavailable. */
	cost_per_million_output_tokens?: (number | string) | null;
};

/** Model metadata and authorized team details, with retained legacy fields. */
export type BasetenModelAPIV1 = {
	/** Identifier of the Model API. Stable, URL-safe slug used as the public identifier. */
	name?: string | null;
	/** Human-readable name of the Model API. */
	display_name?: string | null;
	/** Description of the Model API. */
	description?: string | null;
	/** Family the underlying model belongs to. */
	model_family?: string | null;
	/** Date the Model API was made available. */
	release_date?: string | null;
	/** Base URL for invoking the Model API. OpenAI-shaped routes (e.g. /v1/chat/completions) live underneath this host. */
	invoke_url?: string | null;
	/** The model's context window length, in tokens. */
	context_length?: number | null;
	/** Deprecated and will be removed in a future version. Legacy effective input-token price. Use team_details pricing instead. Retained during migration; null when pricing is unavailable. */
	cost_per_million_input_tokens?: (number | string) | null;
	/** Effective cost per million cached input tokens, in dollars. Null when pricing is unavailable or the Model API has no cached input price. */
	cost_per_million_cached_input_tokens?: (number | string) | null;
	/** Deprecated and will be removed in a future version. Legacy effective output-token price. Use team_details pricing instead. Retained during migration; null when pricing is unavailable. */
	cost_per_million_output_tokens?: (number | string) | null;
	/** Deprecated and will be removed in a future version. Legacy Default Team effective limits, independent of team_ids, or catalog defaults when not added or unauthorized. Use team_details for team limits; this field is not the org-pool limit view. */
	rate_limits?: Array<BasetenModelAPIRateLimitV1> | null;
	/** Deprecated and will be removed in a future version. Legacy Default Team state, independent of team_ids. Use team_details instead. Null when not added or unauthorized. */
	org_details?: BasetenModelAPIOrgDetailsV1 | null;
	/** Added Model API details for authorized teams, ordered by team ID. Empty when no team in the selected scope has added this Model API. */
	team_details?: Array<BasetenModelAPITeamDetailsV1> | null;
};

/** Page of Model APIs visible to the caller. */
export type BasetenModelAPIsResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenModelAPIV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenModelApiItemV1 = {
	/** Model name */
	model_name?: string | null;
	/** Model family (e.g., Meta, DeepSeek) */
	model_family?: string | null;
	/** Subtotal cost in dollars for this model */
	subtotal?: (number | string) | null;
	/** Team ID for multi-team organizations; otherwise null */
	team_id?: string | null;
	/** Team name, including historical teams; null if unavailable */
	team_name?: string | null;
	/** Total input tokens for this model */
	input_tokens?: number | null;
	/** Total output tokens for this model */
	output_tokens?: number | null;
	/** Total cached input tokens for this model */
	cached_input_tokens?: number | null;
	/** Daily usage breakdown */
	daily?: Array<BasetenDailyModelApiUsageV1> | null;
};

/** One daily bucket and the costs attributed to it. */
export type BasetenModelApisCostBucketV1 = {
	/** UTC calendar date for this bucket, from midnight inclusive to the next midnight exclusive. */
	date?: string | null;
	/** Cost totals for the observed combinations of requested dimensions in this bucket, ordered by those dimensions. Empty when the day has no matching usage. */
	results?: Array<BasetenModelApisCostResultV1> | null;
};

export type BasetenModelApisCostResultV1 = {
	/** The single attributed API key prefix for this result. Null when not grouping by api_key_prefix or when attribution is unavailable. */
	api_key_prefixes?: Array<string> | null;
	/** Attributed user ID. Null when not grouping by user or when attribution is unavailable. */
	user_id?: string | null;
	/** Model identifier. Null when not grouping by model. */
	model?: string | null;
	/** Service tier. Null when not grouping by service_tier or when attribution is unavailable. */
	service_tier?: string | null;
	/** Team the cost is attributed to. Null when not grouping by team or when team attribution is unavailable. */
	team_id?: string | null;
	/** Model API cost in USD for this day and grouping combination, returned as an exact decimal string preserving fractional-cent amounts. This amount may differ from finalized invoice amounts. */
	subtotal?: string | null;
};

/** One non-overlapping bucket per UTC day, ordered oldest first with no gaps. Days without matching usage are included with an empty results list. */
export type BasetenModelApisCostsResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenModelApisCostBucketV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** One time bucket and the usage recorded in it. */
export type BasetenModelApisUsageBucketV1 = {
	/** Start of the bucket (inclusive), UTC */
	start_time?: string | null;
	/** End of the bucket (exclusive), UTC */
	end_time?: string | null;
	/** Usage totals for this bucket, ordered by total tokens descending */
	results?: Array<BasetenModelApisUsageResultV1> | null;
};

/** A page of Model APIs token usage: contiguous time buckets, ordered oldest first. */
export type BasetenModelApisUsageResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenModelApisUsageBucketV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** Usage totals for one combination of the requested dimensions, within one bucket. */
export type BasetenModelApisUsageResultV1 = {
	/** Prefix of the API key the usage is attributed to. Null when not grouping by api_key or when the request was not authenticated with an API key. */
	api_key_prefix?: string | null;
	/** User the usage is attributed to. Null when not grouping by user or when the credential is not user-scoped. */
	user_id?: string | null;
	/** Model that served the usage. Null when not grouping by model. */
	model?: string | null;
	/** Team the usage is attributed to. Null when not grouping by team or when team attribution is unavailable. */
	team_id?: string | null;
	/** Total input tokens, cached and uncached combined. */
	input_tokens?: number | null;
	/** Input tokens served from the prompt cache. */
	cached_input_tokens?: number | null;
	/** Input tokens not served from the prompt cache. */
	uncached_input_tokens?: number | null;
	/** Total output tokens. */
	output_tokens?: number | null;
	/** Total number of requests. */
	request_count?: number | null;
};

export type BasetenModelApisUsageV1 = {
	/** Usage charges in dollars before applying credits */
	subtotal?: (number | string) | null;
	/** Credits applied in dollars */
	credits_used?: (number | string) | null;
	/** Usage charges in dollars after applying credits, floored at zero */
	total?: (number | string) | null;
	/** Per-model usage breakdown, split by team for multi-team organizations */
	breakdown?: Array<BasetenModelApiItemV1> | null;
};

export type BasetenModelConfigV1 = {
	/** Shared endpoint slug. */
	slug?: string | null;
	rate_limits?: Array<BasetenRateLimitV1> | null;
	usage_limits?: Array<BasetenUsageLimitV1> | null;
};

/** Promotion settings for promoting models */
export type BasetenModelPromotionSettingsV1 = {
	/** Whether to deploy on all promotions. Enabling this flag allows model code to safely handle environment-specific logic. When a deployment is promoted, a new deployment will be created with a copy of the image. */
	redeploy_on_promotion?: boolean | null;
	/** Whether the environment should rely on rolling deploy orchestration. */
	rolling_deploy?: boolean | null;
	/** The cleanup strategy to use after a promotion completes. */
	promotion_cleanup_strategy?: BasetenPromotionCleanupStrategyV1 | null;
	/** Rolling deploy configuration for promotions */
	rolling_deploy_config?: BasetenRollingDeployConfigV1 | null;
	/** Deprecated: models don't support canary promotions. Use `rolling_deploy`. */
	ramp_up_while_promoting?: boolean | null;
	/** Deprecated: models don't support canary promotions. */
	ramp_up_duration_seconds?: number | null;
};

/** A model tombstone. */
export type BasetenModelTombstoneV1 = {
	/** Unique identifier of the model */
	id?: string | null;
	/** Whether the model was deleted */
	deleted?: boolean | null;
};

/** A model. */
export type BasetenModelV1 = {
	/** Unique identifier of the model */
	id?: string | null;
	/** Time the model was created in ISO 8601 format */
	created_at?: string | null;
	/** Name of the model */
	name?: string | null;
	/** Number of deployments of the model */
	deployments_count?: number | null;
	/** Unique identifier of the production deployment of the model */
	production_deployment_id?: string | null;
	/** Unique identifier of the development deployment of the model */
	development_deployment_id?: string | null;
	/** Name of the instance type for the production deployment of the model */
	instance_type_name?: string | null;
	/** Name of the team associated with the model. */
	team_name?: string | null;
};

/** A list of models. */
export type BasetenModelsV1 = {
	models?: Array<BasetenModelV1> | null;
};

export type BasetenName = string;

export type BasetenOneTimeAutoscalingScheduleV1 = {
	/** Stable unique identifier of the schedule */
	id?: string | null;
	/** Name of the schedule */
	name?: string | null;
	/** Whether the schedule is enabled */
	enabled?: boolean | null;
	/** Raw autoscaling overrides applied during the schedule window */
	autoscaling_settings?: BasetenAutoscalingScheduleSettingsV1 | null;
	/** One-time schedule cadence */
	cadence?: string | null;
	/** Inclusive start of the schedule window */
	start_at?: string | null;
	/** Exclusive end of the schedule window */
	end_at?: string | null;
};

/** The caller's organization. */
export type BasetenOrganizationInfoV1 = {
	/** Unique identifier for the organization */
	org_id?: string | null;
	/** Display name of the organization */
	name?: string | null;
	/** Time the organization was created in ISO 8601 format */
	created_at?: string | null;
	/** AWS AssumeRole trust-policy inputs; null while the method is not enabled for the organization */
	aws_assume_role?: BasetenAwsAssumeRoleV1 | null;
	/** Whether members can create new personal API keys. Existing keys keep working. */
	allow_personal_api_keys?: boolean | null;
	/** Whether new team and organization API keys can be created. Existing keys keep working. */
	allow_service_account_api_keys?: boolean | null;
	/** Whether team admins create, change, and delete their team's custom roles. When false, only organization admins do, and team admins still assign roles in their team. Null when custom roles aren't available to your organization, or you can't read its roles. */
	allow_team_admins_to_manage_roles?: boolean | null;
};

export type BasetenPaginationResponseV1 = {
	/** Whether more items exist after this page. */
	has_more?: boolean | null;
	/** Opaque cursor to pass into the next request. Null when there is no next page. */
	cursor?: string | null;
};

/** Response after patching an interactive session. */
export type BasetenPatchInteractiveSessionResponseV1 = {
	/** The updated interactive session. */
	interactive_session?: BasetenInteractiveSessionV1 | null;
	/** Human-readable summary of what was updated. */
	message?: string | null;
};

/** Response for ``PATCH /v1/loops/user_config``. */
export type BasetenPatchLoopsUserConfigResponseV1 = {
	/** The updated Loops user config. */
	user_config?: BasetenLoopsUserConfigV1 | null;
};

/** Response for setting a team's GPU quota. */
export type BasetenPatchTeamTrainingGpuCapacityResponseV1 = {
	/** The updated per-team GPU quota */
	team_gpu_capacity?: BasetenTeamTrainingGpuCapacityItemV1 | null;
};

export type BasetenPatchVolumeResponseV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	volume?: string | null;
	/** Volume expiration time in ISO 8601 format. Null when no expiration time is set. */
	expires_at?: string | null;
	/** Revision of the volume after the update. */
	volume_sequence?: number | null;
};

/** A PENDING job in the same (org, gpu_type) pool that was ahead of the target in dequeue FIFO order at submitted_at — higher priority, or same priority and earlier submission. */
export type BasetenPendingJobAheadAtSubmitV1 = {
	/** Hashid of the other training job */
	training_job_id?: string | null;
	/** Other job's name */
	training_job_name?: string | null;
	/** Instance type of the other job */
	instance_type_name?: string | null;
	/** gpu_count * effective_node_count */
	requested_gpus?: number | null;
	/** Effective priority (NULL coalesced to 0) */
	priority?: number | null;
	/** The other job's submission time */
	submitted_at?: string | null;
};

/** Settings of an identity provider that Baseten defines. */
export type BasetenPredefinedIdentityProviderConfigV1 = {
	/** Which predefined provider. Can't be changed. */
	kind?: BasetenPredefinedIdentityProviderKindV1 | null;
	/** The `iss` claim of the provider's tokens. When adding AWS IAM, Amazon EKS, Azure managed identity, or Azure Kubernetes Service, pass your issuer in the format the predefined identity providers endpoint shows; it's unique in the organization. Can't be passed for other providers, or changed.… */
	issuer_url?: string | null;
};

/** An identity provider Baseten supports. */
export type BasetenPredefinedIdentityProviderKindV1 = string;

export type BasetenPredefinedIdentityProviderV1 = {
	/** Pass as `kind` when adding the provider */
	kind?: BasetenPredefinedIdentityProviderKindV1 | null;
	/** Display name */
	name?: string | null;
	/** The `iss` claim its tokens carry. Null when each account, tenant, or cluster has its own issuer, which you pass as `issuer_url` when adding the provider. */
	issuer_url?: string | null;
	/** An example of the `issuer_url` to pass. Null when the issuer is fixed. */
	issuer_url_example?: string | null;
};

export type BasetenPredefinedIdentityProvidersV1 = {
	/** Identity providers Baseten supports */
	items?: Array<BasetenPredefinedIdentityProviderV1> | null;
};

/** Response from `POST /v1/prepare_model_upload`. Returns STS upload credentials when the push requires an archive upload. All four fields (`creds`, `s3_bucket`, `s3_key`, `s3_region`) are `null` when no upload is needed: either `dry_run=true` (validation only) or a model format that is not built… */
export type BasetenPrepareModelUploadResponseV1 = {
	/** STS credentials to upload the model archive. Null when no archive upload is required. */
	creds?: BasetenAWSCredentialsV1 | null;
	/** S3 bucket the credentials are scoped to. Null when no archive upload is required. */
	s3_bucket?: string | null;
	/** S3 key the credentials are scoped to. Pass this to `POST /v1/models` (in the `model_archive` source) once the upload completes. Null when no archive upload is required. */
	s3_key?: string | null;
	/** AWS region the S3 bucket resides in. Null when no archive upload is required. */
	s3_region?: string | null;
};

/** The promotion cleanup strategy. */
export type BasetenPromotionCleanupStrategyV1 = string;

/** Promotion settings for promoting chains and oracles */
export type BasetenPromotionSettingsV1 = {
	/** Whether to deploy on all promotions. Enabling this flag allows model code to safely handle environment-specific logic. When a deployment is promoted, a new deployment will be created with a copy of the image. */
	redeploy_on_promotion?: boolean | null;
	/** Whether the environment should rely on rolling deploy orchestration. */
	rolling_deploy?: boolean | null;
	/** The cleanup strategy to use after a promotion completes. */
	promotion_cleanup_strategy?: BasetenPromotionCleanupStrategyV1 | null;
	/** Rolling deploy configuration for promotions */
	rolling_deploy_config?: BasetenRollingDeployConfigV1 | null;
	/** Whether to ramp up traffic while promoting */
	ramp_up_while_promoting?: boolean | null;
	/** Duration of the ramp up in seconds */
	ramp_up_duration_seconds?: number | null;
};

/** Accepted image push. Acceptance does not imply readiness; poll GET /sandboxes/images/{image_name} until status is BUILT or FAILED. */
export type BasetenPushSandboxImageResponseV1 = {
	/** Target image repository name. */
	name?: string | null;
	/** Image processing status. Only BUILT images are ready to use. */
	status?: BasetenSandboxImageStatusV1 | null;
	/** Temporary signed URL for uploading the source ZIP archive with HTTP PUT. Present only when no source image was supplied. The uploaded ZIP archive must not exceed 5 GB. Uploading starts asynchronous processing. This storage upload is separate from the API endpoints. */
	upload_url?: string | null;
	/** Headers the source archive upload must send, in addition to Content-Type, with exactly these names and values. Present only with upload_url, when memory or volume was set. upload_url is signed for these headers, so storage rejects an upload that omits or changes them. Treat names and values as… */
	upload_headers?: { [key: string]: string } | null;
	/** Registered image reference including its tag, when available. Tags are assigned by the service; GET /sandboxes/images/{image_name}/tags returns the available tags once processing completes. */
	image?: string | null;
};

/** A single ``TrainingJobStatus`` row inside the queue-context window. */
export type BasetenQueueEventV1 = {
	/** Hashid of the training job this event is for */
	training_job_id?: string | null;
	/** Job name */
	training_job_name?: string | null;
	/** TrainingJobStatus.Name value */
	status?: string | null;
	/** When the status row was inserted */
	created?: string | null;
	/** Human-readable event message from the status metadata */
	event_message?: string | null;
	/** Exit code from the status metadata, if any */
	exit_code?: number | null;
};

export type BasetenRateLimitUnitV1 = string;

export type BasetenRateLimitV1 = {
	/** The type of the rate limit */
	type?: BasetenLimitTypeV1 | null;
	/** The unit of the rate limit */
	unit?: BasetenRateLimitUnitV1 | null;
	/** The threshold for the rate limit */
	threshold?: number | null;
};

/** A response that sends the new training job */
export type BasetenRecreateTrainingJobResponseV1 = {
	/** The created training job. */
	training_job?: BasetenTrainingJobV1 | null;
};

/** A region that deployments can be placed in. */
export type BasetenRegionV1 = {
	/** Stable identifier for the region, used when selecting a deployment region. */
	slug?: string | null;
	/** Human-readable name of the region. */
	display_name?: string | null;
};

/** A list of regions. */
export type BasetenRegionsV1 = {
	regions?: Array<BasetenRegionV1> | null;
};

export type BasetenRegisterAPIKeyResponseV1 = {
	/** Whether the registration was successful */
	ok?: boolean | null;
};

export type BasetenRequestBackpressurePolicyV1 = string;

/** Request backpressure settings for a deployment or environment. */
export type BasetenRequestBackpressureSettingsV1 = {
	/** Backpressure policy. Null when no policy is set. */
	policy?: BasetenRequestBackpressurePolicyV1 | null;
};

export type BasetenResourceKind = string;

/** Latency quantile datapoint. Values are reported in milliseconds. */
export type BasetenResponseTimeDatapointV1 = {
	/** ISO 8601 timestamp. */
	timestamp?: string | null;
	/** 50th percentile request latency (milliseconds). */
	p50?: number | null;
	/** 95th percentile request latency (milliseconds). */
	p95?: number | null;
	/** 99th percentile request latency (milliseconds). */
	p99?: number | null;
};

export type BasetenRestoreVolumeVersionResponseV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	volume?: string | null;
	/** Full address of the restored version, as `bdn:<namespace>/<volume>@<digest>`. */
	version_ref?: string | null;
	/** Content digest of the restored version, as `b3:<hex>`. */
	digest?: string | null;
	/** Lifecycle state of the version after the restore. */
	lifecycle?: string | null;
	/** Revision of the volume after the restore. */
	volume_sequence?: number | null;
};

/** The response to a request to retry a deployment. */
export type BasetenRetryDeploymentResponseV1 = {
	/** Whether the retry was successfully initiated */
	retried?: boolean | null;
	/** Explanation of the result. Provided when retried is false to explain why retry was not possible. */
	reason?: string | null;
	/** The deployment that was retried */
	deployment?: BasetenDeploymentV1 | null;
};

/** Rolling deploy config for promoting chains and oracles */
export type BasetenRollingDeployConfigV1 = {
	/** The rolling deploy strategy to use for promotions. */
	rolling_deploy_strategy?: BasetenRollingDeployStrategyV1 | null;
	/** The maximum surge percentage for rolling deploys. */
	max_surge_percent?: number | null;
	/** The maximum unavailable percentage for rolling deploys. */
	max_unavailable_percent?: number | null;
	/** The stabilization time in seconds for rolling deploys. */
	stabilization_time_seconds?: number | null;
	/** The replica overhead percentage for rolling deploys. */
	replica_overhead_percent?: number | null;
};

/** The rolling deploy strategy. */
export type BasetenRollingDeployStrategyV1 = string;

/** Cursor pagination information. The cursor is present only when another page is available. */
export type BasetenSandboxApiPaginationV1 = {
	/** Whether another page is available. */
	has_more?: boolean | null;
	/** Opaque cursor to pass to the next list request. Keep the same filters. */
	cursor?: string | null;
};

/** Writable sandbox configuration. Fields are serialized at the root of the request or resource. */
export type BasetenSandboxConfigurationV1 = {
	/** Lifecycle configuration controlling automatic sandbox deletion based on idle time, max age, or specific dates */
	lifecycle?: BasetenSandboxLifecycleV1 | null;
	/** Region where the sandbox runs (for example us-pdx-1 or eu-lon-1). When omitted at creation, the default sandbox region is used. */
	region?: string | null;
	/** Environment variables injected into the sandbox. */
	envs?: Array<BasetenSandboxEnvV1> | null;
	/** Image reference including its tag. Built-in image references are returned in the canonical baseten/ namespace. Use baseten/base-image:latest to get started with the built-in sandbox execution API. This image is available directly without building, pushing, or listing images through GET… */
	image?: string | null;
	/** Memory allocation in megabytes. Must be between 1024 and 262144. When cpu is not set at creation, memory also determines the CPU allocation (by default 2048 MB = 1 vCPU, 4096 MB = 2, 8192 MB = 4, 16384 MB = 6, 32768 MB = 8, 65536 MB = 16, 131072 MB or more = 32). */
	memory?: number | null;
	/** Number of vCPUs the sandbox runs with. Always returned, including for sandboxes created without cpu, whose CPU allocation was derived from memory. Set at creation only. */
	cpu?: number | null;
	/** Filesystem configuration. Set at creation only. */
	filesystem?: BasetenSandboxFilesystemV1 | null;
	/** Volumes mounted in the sandbox. Set at creation only. */
	volumes?: Array<BasetenSandboxVolumeAttachmentV1> | null;
	/** Set of ports for a resource */
	ports?: BasetenSandboxPortsV1 | null;
	/** Caller-owned identifier for external lookups. Max 64 chars, alphanumeric + dash. */
	external_id?: string | null;
	/** Key-value pairs for organizing and filtering resources. Labels can be used to categorize resources by environment, project, team, or any custom taxonomy. */
	labels?: BasetenSandboxMetadataLabelsV1 | null;
};

/** Delete at the specified absolute timestamp. */
export type BasetenSandboxDateExpirationPolicyV1 = {
	action?: string | null;
	type?: string | null;
	value?: string | null;
};

/** Duration using seconds, minutes, hours, or composite durations such as 1h30m. Whole days and weeks are also supported, for example 7d or 2w, where d is 24h and w is 7 × 24h. Days and weeks cannot be combined with other units, so 1d12h is rejected; use 36h instead. Values are returned exactly as… */
export type BasetenSandboxDurationV1 = string;

/** Environment variable with name and value */
export type BasetenSandboxEnvV1 = {
	/** Name of the environment variable. Must start with a letter or underscore and contain only letters, digits and underscores (^[A-Za-z_][A-Za-z0-9_]*$); create and update reject other names. */
	name?: string | null;
	/** Whether the value is a secret. Defaults to true; secret values are returned as "****". Set false explicitly to return the original value. */
	secret?: boolean | null;
	/** Value of the environment variable */
	value?: string | null;
};

/** Expiration policy. The type determines whether value is a duration or an absolute timestamp. */
export type BasetenSandboxExpirationPolicyV1 =
	| BasetenSandboxTTLIdleExpirationPolicyV1
	| BasetenSandboxTTLMaxAgeExpirationPolicyV1
	| BasetenSandboxDateExpirationPolicyV1;

/** Filesystem configuration of a sandbox. The sandbox filesystem is held in memory, so files written count against the sandbox memory. */
export type BasetenSandboxFilesystemV1 = {
	/** Maximum memory the filesystem can use, as a percentage of the sandbox memory (e.g. "80%"), a size (e.g. "2Gi") or a number of Mi (e.g. 2048). Defaults to 50%. */
	max_memory_usage?: (string | number) | null;
};

export type BasetenSandboxImageBuildLogV1 = {
	timestamp?: string | null;
	message?: string | null;
	/** Numeric OpenTelemetry severity level. */
	severity?: number | null;
};

export type BasetenSandboxImageBuildLogsResponseV1 = {
	logs?: Array<BasetenSandboxImageBuildLogV1> | null;
	/** Number of matching log entries in the requested time range. */
	total_count?: number | null;
};

/** Image processing status. Only BUILT images are ready to use. */
export type BasetenSandboxImageStatusV1 = string;

/** A tag identifying a version of a sandbox image. */
export type BasetenSandboxImageTagV1 = {
	/** Image tag name. */
	name?: string | null;
	/** Time the tag was created. */
	created_at?: string | null;
	/** Time the tag was last updated. */
	updated_at?: string | null;
	/** Image size in bytes. */
	size?: number | null;
};

/** Sandbox image repository summary. Fetch tags through GET /sandboxes/images/{image_name}/tags. */
export type BasetenSandboxImageV1 = {
	/** Stable repository name supplied when pushing the image. */
	name?: string | null;
	/** Image processing status. Only BUILT images are ready to use. */
	status?: BasetenSandboxImageStatusV1 | null;
	/** Time the image was created. */
	created_at?: string | null;
	/** Time the image was last updated. */
	updated_at?: string | null;
	/** Most recent deployment time across all tags, if deployed. */
	last_deployed_at?: string | null;
	/** Total repository size in bytes. */
	size?: number | null;
	/** Number of image versions in the repository. */
	tag_count?: number | null;
};

/** Optional settings suggested when creating a sandbox from this image. */
export type BasetenSandboxLibraryImageCreationOptionsV1 = {
	/** Kernel selection arguments. */
	extra_args?: { [key: string]: string } | null;
	/** Volume attachments. */
	volumes?: Array<BasetenSandboxLibraryImageVolumeV1> | null;
};

/** Built-in sandbox image usable directly as a sandbox image. */
export type BasetenSandboxLibraryImageV1 = {
	/** Stable identifier of the built-in image. */
	name?: string | null;
	/** Human-readable name. */
	display_name?: string | null;
	/** Short description. */
	description?: string | null;
	/** Detailed description. */
	long_description?: string | null;
	/** Image reference including its tag, usable as the image of a sandbox. */
	image?: string | null;
	/** Recommended memory allocation in megabytes. */
	memory?: number | null;
	ports?: BasetenSandboxPortsV1 | null;
	/** Categories of the image. */
	categories?: Array<string> | null;
	/** Tags of the image. */
	tags?: Array<string> | null;
	/** Documentation URL. */
	url?: string | null;
	/** Icon URL. */
	icon?: string | null;
	/** Light-mode icon URL. */
	icon_light?: string | null;
	/** Dark-mode icon URL. */
	icon_dark?: string | null;
	/** Whether the image requires an enterprise plan. */
	enterprise?: boolean | null;
	/** Whether the image is hidden. Always false in listings. */
	hidden?: boolean | null;
	/** Whether the image is not yet available. Always false in listings. */
	coming_soon?: boolean | null;
	creation_options?: BasetenSandboxLibraryImageCreationOptionsV1 | null;
};

/** Volume attachment suggested by a built-in image. */
export type BasetenSandboxLibraryImageVolumeV1 = {
	/** Volume name, used in volume_name path parameters and sandbox volumes. */
	name?: string | null;
	/** Absolute filesystem path where the volume is mounted. */
	mount_path?: string | null;
	/** Whether the volume is mounted read-only. */
	read_only?: boolean | null;
};

/** Lifecycle configuration controlling automatic sandbox deletion based on idle time, max age, or specific dates */
export type BasetenSandboxLifecycleV1 = {
	/** List of expiration policies. Multiple policies can be combined; whichever condition is met first triggers the action. */
	expiration_policies?: Array<BasetenSandboxExpirationPolicyV1> | null;
	/** Duration to keep the sandbox record after termination for log access (e.g., '1h', '24h', '7d'). Defaults to 5m. Subject to maximum quota limits. */
	terminated_retention?: BasetenSandboxDurationV1 | null;
};

export type BasetenSandboxLogEntryV1 = {
	timestamp?: string | null;
	message?: string | null;
	/** Numeric log severity. */
	severity?: number | null;
	/** Associated trace identifier, or an empty string when unavailable. */
	trace_id?: string | null;
	/** Action or command when present on the log entry. */
	action?: string | null;
};

export type BasetenSandboxLogsV1 = {
	sandbox_name?: string | null;
	start_time?: string | null;
	end_time?: string | null;
	logs?: Array<BasetenSandboxLogEntryV1> | null;
	/** Opaque cursor for the next page; null when there are no more entries. */
	next_cursor?: string | null;
};

/** Key-value pairs for organizing and filtering resources. Labels can be used to categorize resources by environment, project, team, or any custom taxonomy. */
export type BasetenSandboxMetadataLabelsV1 = { [key: string]: string };

export type BasetenSandboxMetricDescriptorV1 = {
	name?: BasetenSandboxMetricNameV1 | null;
	/** Requests use COUNT, CPU uses CORES (1 means one fully used core), and memory uses BYTES. */
	unit_hint?: string | null;
	kind?: string | null;
	/** Requests use status=2xx,4xx,5xx; CPU and memory use stat=avg,max. */
	label_sets?: Array<{ [key: string]: string }> | null;
};

export type BasetenSandboxMetricModeV1 = string;

export type BasetenSandboxMetricNameV1 = string;

export type BasetenSandboxMetricValueSetV1 = {
	/** Start of the SERIES interval or SUMMARY window; snapshot timestamp in CURRENT. */
	start_epoch_millis?: number | null;
	/** Values indexed first by metric_descriptors, then by that descriptor's label_sets. Null means no sample. */
	values?: Array<Array<number | null>> | null;
};

export type BasetenSandboxMetricsV1 = {
	/** Returned window start, snapped outward in SERIES. Equal to end for CURRENT. */
	start_epoch_millis?: number | null;
	/** Returned exclusive window end, snapped outward in SERIES. Snapshot timestamp for CURRENT. */
	end_epoch_millis?: number | null;
	mode?: BasetenSandboxMetricModeV1 | null;
	/** Seconds per SERIES interval; null in CURRENT and SUMMARY. */
	step_seconds?: number | null;
	metric_descriptors?: Array<BasetenSandboxMetricDescriptorV1> | null;
	metric_values?: Array<BasetenSandboxMetricValueSetV1> | null;
};

/** A port for a resource */
export type BasetenSandboxPortV1 = {
	/** The name of the port */
	name?: string | null;
	/** The protocol of the port */
	protocol?: string | null;
	/** The target port of the port */
	target?: number | null;
};

/** Set of ports for a resource */
export type BasetenSandboxPortsV1 = Array<BasetenSandboxPortV1>;

/** Mutable preview configuration. */
export type BasetenSandboxPreviewConfigurationV1 = {
	/** Whether the URL is reachable without a preview token. Defaults to false on creation; a PATCH without it keeps the current value. */
	public?: boolean | null;
	/** Headers added to every response served by the preview, for example CORS headers. */
	response_headers?: BasetenSandboxPreviewHeadersV1 | null;
	/** Headers added to every request forwarded to the sandbox, for example an Authorization header expected by the application. Responses return each name with the value "****", except a GET with show_secrets=true by a workspace administrator. Sending "****" back as a value returns 400. A PATCH… */
	request_headers?: BasetenSandboxPreviewHeadersV1 | null;
	/** Time at which the preview is deleted. Must be in the future. */
	expires_at?: string | null;
};

/** HTTP headers as name-value pairs. At most 20 headers and 8 KiB of names and values in total unless your quota allows more. */
export type BasetenSandboxPreviewHeadersV1 = { [key: string]: string };

/** Preview status, always uppercase. */
export type BasetenSandboxPreviewStatusV1 = string;

/** Access token for a private preview. */
export type BasetenSandboxPreviewTokenV1 = {
	/** Token name, used in token_name path parameters. */
	name?: string | null;
	/** Value to send as the preview_token query parameter. */
	token?: string | null;
	expires_at?: string | null;
	/** Whether expires_at has passed. */
	expired?: boolean | null;
};

/** Sandbox preview with configuration and server-managed fields at the root. */
export type BasetenSandboxPreviewV1 = BasetenSandboxPreviewConfigurationV1 & {
	/** Preview name, used in preview_name path parameters. */
	name?: string | null;
	/** Exposed sandbox port. */
	port?: number | null;
	/** HTTPS URL serving the port, including the region label. Use this exact URL. Requests to a private preview need a token. */
	url?: string | null;
	status?: BasetenSandboxPreviewStatusV1 | null;
	/** Region serving the preview, the sandbox's region. */
	region?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	created_by?: string | null;
	updated_by?: string | null;
};

export type BasetenSandboxRegionV1 = {
	/** Public region identifier to use when creating a sandbox. */
	name?: string | null;
	/** Country code. */
	country?: string | null;
	/** Continent code. */
	continent?: string | null;
	/** Region location. */
	location?: string | null;
	/** Runtime generation supported by this region, using the public name CARBON. Actual runtime selection depends on the team and sandbox configuration. */
	info_generation?: string | null;
};

/** Sandbox deployment status, always uppercase. This tracks provisioning and differs from the execution API state, whose values such as running are lowercase. */
export type BasetenSandboxStatusV1 = string;

/** Delete after the specified period of inactivity. */
export type BasetenSandboxTTLIdleExpirationPolicyV1 = {
	action?: string | null;
	type?: string | null;
	value?: BasetenSandboxDurationV1 | null;
};

/** Delete after the specified total lifetime. */
export type BasetenSandboxTTLMaxAgeExpirationPolicyV1 = {
	action?: string | null;
	type?: string | null;
	value?: BasetenSandboxDurationV1 | null;
};

/** Sandbox resource with configuration and server-managed fields at the root. No metadata, spec, or runtime wrapper. */
export type BasetenSandboxV1 = BasetenSandboxConfigurationV1 & {
	/** Immutable sandbox name, provided by the client or generated by the server, used in sandbox_name path parameters. */
	name?: string | null;
	/** Base URL of this sandbox's execution API, always present on successful creation. The URL is assigned before deployment completes; inspect status for readiness. Use this exact returned URL; do not reconstruct its hostname. Authenticate requests with your authentication token using Authorization:… */
	url?: string | null;
	/** Sandbox deployment status. */
	status?: BasetenSandboxStatusV1 | null;
	/** Time the sandbox was created. */
	created_at?: string | null;
	/** Time the sandbox was last updated. */
	updated_at?: string | null;
	/** User or service account that created the sandbox. */
	created_by?: string | null;
	/** User or service account that last updated the sandbox. */
	updated_by?: string | null;
	/** Time the sandbox was last used. */
	last_used_at?: string | null;
	/** Seconds remaining before automatic deletion, when expiration is configured. */
	expires_in?: number | null;
};

/** A persistent volume mounted in the sandbox. The volume must exist, be in the sandbox's region and not be mounted elsewhere. A sandbox mounts at most one persistent volume. */
export type BasetenSandboxVolumeAttachmentV1 = {
	/** Name of the volume to mount. */
	name?: string | null;
	/** Absolute path where the volume is mounted in the sandbox. */
	mount_path?: string | null;
	/** Mount the volume read-only. Defaults to false. */
	read_only?: boolean | null;
};

/** Volume status, always uppercase. */
export type BasetenSandboxVolumeStatusV1 = string;

/** Persistent volume. */
export type BasetenSandboxVolumeV1 = {
	/** Volume name, used in volume_name path parameters and sandbox volumes. */
	name?: string | null;
	/** Capacity, as a size (e.g. "10Gi", "512Mi") or a number of Mi (e.g. 1024). */
	size?: (string | number) | null;
	/** Region of the volume. */
	region?: string | null;
	status?: BasetenSandboxVolumeStatusV1 | null;
	/** Name of the sandbox the volume is mounted in. Absent when not mounted. */
	attached_to?: string | null;
	/** Labels. Omitted from list responses. */
	labels?: BasetenSandboxMetadataLabelsV1 | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** User or service account that created the volume. */
	created_by?: string | null;
	/** User or service account that last updated the volume. */
	updated_by?: string | null;
};

/** A response to search training jobs. */
export type BasetenSearchTrainingJobsResponseV1 = {
	/** List of training jobs. */
	training_jobs?: Array<BasetenTrainingJobV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** A secret tombstone. */
export type BasetenSecretTombstoneV1 = {
	/** Name of the deleted secret */
	name?: string | null;
};

/** A Baseten secret. Note that we do not support retrieving secret values. */
export type BasetenSecretV1 = {
	/** Stable identifier for the secret. Unchanged across rotation. */
	id?: string | null;
	/** Time the secret was created in ISO 8601 format */
	created_at?: string | null;
	/** Name of the secret */
	name?: string | null;
	/** Name of the team the secret belongs to */
	team_name?: string | null;
};

/** A list of Baseten secrets. */
export type BasetenSecretsV1 = {
	secrets?: Array<BasetenSecretV1> | null;
};

/** A service account's access: one of the access types API keys have. Temporary: mirrors API key access until fine-grained access control is available, and may be removed. */
export type BasetenServiceAccountPresetPermissionsV1 = {
	/** What the service account may do. WORKSPACE_MANAGE_API_KEYS is for organization-level accounts only; every other type needs a team. */
	type?: BasetenServiceAccountPresetTypeV1 | null;
	/** WORKSPACE_INVOKE and WORKSPACE_EXPORT_METRICS only. Models the account covers. Omit for every model in the team, including models added later. */
	model_ids?: Array<string> | null;
	/** WORKSPACE_INVOKE: environments the account may call; omit for all. With model_ids, each model must have each environment. WORKSPACE_MANAGE_ALL: restricted environments the account may also manage. */
	environment_names?: Array<string> | null;
	/** WORKSPACE_INVOKE_MODEL_APIS only. Model APIs the account may call; omit for all. */
	model_api_slugs?: Array<string> | null;
};

/** What a service account may do: the workspace API key categories, plus Model APIs. Temporary: mirrors API key access until fine-grained access control is available, and may be removed. */
export type BasetenServiceAccountPresetTypeV1 = string;

/** A named service account that workload identity federation tokens act as. */
export type BasetenServiceAccountV1 = {
	/** Service account ID */
	id?: string | null;
	/** Name, unique in the organization */
	name?: string | null;
	/** Description */
	description?: string | null;
	/** The team that owns the account. Null for an organization account. */
	team_id?: string | null;
	/** What the service account may do. Temporary; may be removed once fine-grained access control is available. */
	preset_permissions?: BasetenServiceAccountPresetPermissionsV1 | null;
	/** Whether the account is disabled. A disabled account can't be used. */
	disabled?: boolean | null;
	/** Last time a request authenticated as this account, to within an hour. Null until the first. */
	last_used_at?: string | null;
	/** Time the account was created */
	created_at?: string | null;
	/** Time the account was last updated */
	updated_at?: string | null;
};

/** A page of service accounts. */
export type BasetenServiceAccountsV1 = {
	/** Items in this page. */
	items?: Array<BasetenServiceAccountV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenSetVolumeTagResponseV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	volume?: string | null;
	/** Name of the tag that was set, with its original capitalization. */
	tag?: string | null;
	/** Content digest of the version the tag points at, as `b3:<hex>`. */
	digest?: string | null;
	/** Full address of the tagged version, as `bdn:<namespace>/<volume>@<digest>`. Paste it into a config.yaml to pin this version, even if the tag is later set on another version. */
	version_ref?: string | null;
	/** Revision of the volume after the tag was set. */
	volume_sequence?: number | null;
	/** Tag expiration time in ISO 8601 format. Null when the tag has no expiration time of its own. */
	expires_at?: string | null;
};

export type BasetenSharedEndpointRegionV1 = string;

/** Response containing a signed SSH certificate for proxy authentication. */
export type BasetenSignSSHCertificateResponseV1 = {
	/** The signed SSH certificate in OpenSSH format. */
	ssh_certificate?: string | null;
	/** Signed JWT (ES256) for SSH proxy authorization. */
	jwt?: string | null;
	/** Address of the SSH proxy to connect to (host:port). */
	proxy_address?: string | null;
	/** When the certificate expires, in ISO 8601 format. */
	ssh_cert_expires_at?: string | null;
};

/** The response to a request to signal a rolling promotion. */
export type BasetenSignalPromotionResponseV1 = {
	/** Whether the signal was successfully sent */
	success?: boolean | null;
};

/** One startup attempt of a replica. */
export type BasetenStartupAttemptV1 = {
	/** Unique identifier of the model. */
	model_id?: string | null;
	/** Unique identifier of the deployment. */
	deployment_id?: string | null;
	/** Name of the deployment. */
	deployment_name?: string | null;
	/** Name of the environment. Null when querying a deployment. */
	environment_name?: string | null;
	/** Identifier of the replica that started. */
	replica_id?: string | null;
	/** Time the attempt started, in epoch milliseconds. */
	started_at_epoch_millis?: number | null;
	/** Time the replica became ready, in epoch milliseconds. Null if it never did. */
	ready_at_epoch_millis?: number | null;
	/** Duration of the attempt, in milliseconds. */
	duration_ms?: number | null;
	/** Outcome of the attempt. */
	outcome?: BasetenStartupOutcomeV1 | null;
	/** Phases recorded during the attempt. */
	phase_summary?: Array<BasetenStartupPhaseSummaryV1> | null;
};

/** A page of startup attempts, newest first by default. */
export type BasetenStartupAttemptsV1 = {
	/** Items in this page. */
	items?: Array<BasetenStartupAttemptV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
	/** Number of attempts matching the filters, counted within the 1,000 most recent startups in the window. */
	total_count?: number | null;
};

/** Outcome of a whole startup attempt. */
export type BasetenStartupOutcomeV1 = string;

/** A distribution of startup durations. Statistics cover only samples longer than 0 ms and are null when there are none. */
export type BasetenStartupPercentilesV1 = {
	/** Number of startups in the distribution, including those that took 0 ms. A phase that finishes within a second can record 0 ms. */
	sample_count?: number | null;
	/** Mean duration, in milliseconds. */
	mean_ms?: number | null;
	/** 50th percentile duration, in milliseconds. */
	p50_ms?: number | null;
	/** 90th percentile duration, in milliseconds. */
	p90_ms?: number | null;
	/** 95th percentile duration, in milliseconds. */
	p95_ms?: number | null;
	/** 99th percentile duration, in milliseconds. */
	p99_ms?: number | null;
};

/** The duration distribution of one startup phase. */
export type BasetenStartupPhasePercentilesV1 = {
	/** The phase. */
	phase?: BasetenStartupPhaseV1 | null;
	/** Durations of the phase. */
	duration_ms?: BasetenStartupPercentilesV1 | null;
};

/** Outcome of one phase, independent of the outcome of the whole startup. */
export type BasetenStartupPhaseStatusV1 = string;

/** One phase recorded during a startup attempt. */
export type BasetenStartupPhaseSummaryV1 = {
	/** The phase. */
	phase?: BasetenStartupPhaseV1 | null;
	/** Outcome of the phase. */
	status?: BasetenStartupPhaseStatusV1 | null;
	/** Time from the start of the attempt to the start of the phase, in milliseconds. */
	offset_ms?: number | null;
	/** Duration of the phase, in milliseconds. Can be 0 for a phase that finished within a second. Null if the phase did not finish. */
	duration_ms?: number | null;
};

/** A stage of a replica startup. - ``SCHEDULING``: waiting for the replica to be placed on a node. - ``IMAGE_PULL``: pulling the container image. - ``WEIGHT_DOWNLOAD``: downloading model weights. - ``CONTAINER_CREATE``: creating and starting the model container, including ``CONTAINER_START`` and… */
export type BasetenStartupPhaseV1 = string;

/** Startup duration distributions over a time window. */
export type BasetenStartupSummaryV1 = {
	/** Start of the returned window. */
	start_epoch_millis?: number | null;
	/** End of the returned window. */
	end_epoch_millis?: number | null;
	/** Durations of whole startups, sampled from the 1,000 most recent in the window. */
	total_duration_ms?: BasetenStartupPercentilesV1 | null;
	/** Durations of each phase that was recorded in the window. */
	phase_duration_ms?: Array<BasetenStartupPhasePercentilesV1> | null;
};

/** A response to stopping a training job. */
export type BasetenStopTrainingJobResponseV1 = {
	/** The stopped training job. */
	training_job?: BasetenTrainingJobV1 | null;
};

/** A metric for a training job. */
export type BasetenStorageMetricsV1 = {
	/** The number of bytes used on the storage entity. */
	usage_bytes?: Array<BasetenTrainingJobMetricV1> | null;
	/** The utilization of the storage entity as a decimal percentage. */
	utilization?: Array<BasetenTrainingJobMetricV1> | null;
};

/** A model supported by the Loops server. */
export type BasetenSupportedModelV1 = {
	/** The name of the supported model. */
	model_name?: string | null;
	/** The longest sequence length Baseten supports for this model. Independent of the caller: see 'max_enabled_seq_len' for what this workspace can actually train at. Named to match the 'max_seq_len' query parameter and the field of the same name on run creation, so one name follows the value through… */
	max_seq_len?: number | null;
	/** The longest sequence length this workspace can train at. Lower than 'max_seq_len' when the longer configurations need hardware the workspace is not approved for — a model's longer sequence lengths often need a bigger SKU of the same GPU. Zero when the workspace cannot run the model at all, so a… */
	max_enabled_seq_len?: number | null;
	/** Deprecated. Use 'max_seq_len', which carries the same value. Kept so existing clients keep working. */
	max_context_length?: number | null;
	/** Whether the model accepts image inputs alongside text. */
	supports_vision_language?: boolean | null;
	/** Whether this workspace can start a run with this model now. False means Baseten supports it but the workspace cannot use it yet; 'not_enabled' says why. Capacity is resolved when the run is created, so true is not a guarantee that GPUs are free. */
	enabled?: boolean | null;
	/** Whether this workspace can use serverless Loops for this model. */
	serverless?: boolean | null;
	/** This workspace's current serverless prices for the model. Null unless 'serverless' is true and the workspace's plan prices the model. */
	serverless_pricing?: BasetenLoopsServerlessPricingV1 | null;
	/** Why the model is not enabled, and what would change it. Present only when 'enabled' is false — an enabled model has nothing to explain. Read 'enabled' for the state; this is the detail behind it. */
	enablement_details?: BasetenEnablementDetailsV1 | null;
};

/** The outcome of a sync that ran. Operational failures (a transient patch failure, an invalid patch sequence) are surfaced as HTTP errors rather than fields here, so a 2xx means the sync reached a verdict. */
export type BasetenSyncDeploymentPatchesResponseV1 = {
	/** If set, the change cannot be patched and a full push is required; the value explains why. If null, the deployment is now in sync. */
	needs_full_deploy_reason?: string | null;
};

export type BasetenTTSBenchmarkMetricsV1 = {
	ttft_ms_p50?: number | null;
	max_concurrent_streams_at_rtf1?: number | null;
	ttft_ms_p50_at_max_concurrency?: number | null;
	cost_per_audio_minute_usd?: number | null;
};

/** Per-team GPU capacity and current usage for one GPU type. */
export type BasetenTeamTrainingGpuCapacityItemV1 = {
	/** Team identifier */
	team_id?: string | null;
	/** Team name */
	team_name?: string | null;
	/** GPU type identifier (e.g. H100, A100-40GB) */
	gpu_type?: string | null;
	/** Configured minimum GPU allocation for the team. Not enforced. 0 if not configured. */
	baseline?: number | null;
	/** The team's GPU quota for this type. It counts the team's on-demand jobs, plus its spot jobs when the organization has no separate on-demand quota. On-demand jobs can run past it by borrowing from the organization's shared pool, when one exists. */
	limit?: number | null;
	/** GPUs currently in use by the team's active training jobs */
	usage_count?: number | null;
	/** Portion of usage_count from on-demand (non-spot) jobs. */
	dedicated_usage_count?: number | null;
	/** Portion of usage_count from spot jobs. */
	spot_usage_count?: number | null;
};

/** A team. */
export type BasetenTeamV1 = {
	/** Unique identifier of the team */
	id?: string | null;
	/** Name of the team */
	name?: string | null;
	/** Whether this is the default team for the organization */
	default?: boolean | null;
	/** Time the team was created in ISO 8601 format */
	created_at?: string | null;
};

/** A list of teams. */
export type BasetenTeamsV1 = {
	/** A list of teams */
	teams?: Array<BasetenTeamV1> | null;
};

/** The response to a request to terminate a replica in a deployment. */
export type BasetenTerminateReplicaResponseV1 = {
	/** Whether the replica was successfully terminated */
	success?: boolean | null;
};

export type BasetenTokenV1 = {
	/** Short-lived bearer token for the sandbox API. Send it as Authorization: Bearer <token>. */
	token?: string | null;
	/** Token expiry in ISO 8601 format. Tokens cannot be renewed; request a new one. */
	expires_at?: string | null;
};

/** Server-side tool call usage for one day, provider, charge unit, and model. */
export type BasetenToolCallUsageBucketV1 = {
	/** UTC day the usage was recorded on. */
	date?: string | null;
	/** Tool provider, such as exa or parallel. */
	provider?: string | null;
	/** Charge unit, as `<provider>/<unit>`. The unit is what the provider reported, or the tool name when it reported none. Its meaning varies by provider. */
	sku?: string | null;
	/** Model that made the tool calls. */
	model?: string | null;
	/** Number of tool calls. */
	calls?: number | null;
	/** Billable quantity in the provider's sku unit, summed over the calls. */
	quantity?: number | null;
	/** Team attributed to the usage. Null when not grouping by team or when historical team attribution is unavailable. */
	team_id?: string | null;
};

/** Daily server-side tool call usage, ordered by day, provider, sku, and model. */
export type BasetenToolCallUsageResponseV1 = {
	items?: Array<BasetenToolCallUsageBucketV1> | null;
};

/** How a shadow rule picks which requests to shadow. RANDOM picks each request independently. USER_SESSION keeps a whole session together, so every request in a sampled session is shadowed. */
export type BasetenTrafficRoutingRuleShadowSamplingModeV1 = string;

/** A traffic routing rule on an environment. */
export type BasetenTrafficRoutingRuleV1 = {
	/** Unique identifier of the rule */
	id?: string | null;
	/** Rule type. A shadow rule sends a copy of the environment's traffic to its target. */
	type?: string | null;
	/** Where the rule sends traffic. Empty if the target has been deleted. */
	targets?: Array<BasetenTrafficRoutingTargetV1> | null;
	/** Percentage of the environment's traffic shadowed */
	percent_traffic?: number | null;
	/** When the rule stops, in ISO 8601 format */
	expires_at?: string | null;
	/** How requests are picked for shadowing */
	sampling_mode?: BasetenTrafficRoutingRuleShadowSamplingModeV1 | null;
	/** Whether a shadow request is cancelled when the original client disconnects */
	propagate_client_cancellation?: boolean | null;
};

/** Where a rule sends traffic. Exactly one of deployment_id and environment is set. */
export type BasetenTrafficRoutingTargetV1 = {
	/** ID of the target's model */
	model_id?: string | null;
	/** ID of the target deployment */
	deployment_id?: string | null;
	/** Name of the target environment. Traffic goes to whichever deployment the environment is serving. */
	environment?: string | null;
};

/** Whether a TrainerServerCheckpoint is loadable by the sampler or the trainer. SAMPLER checkpoints are consumed by the sampling server for inference; TRAINER checkpoints capture full trainer state for resuming training. Mirrored in the bt:// URI as… */
export type BasetenTrainerCheckpointTarget = string;

export type BasetenTrainingBDNConfigResponseV1 = {
	mounts?: Array<BasetenTrainingBDNMountResponseV1> | null;
};

export type BasetenTrainingBDNMountResponseV1 = {
	source?: string | null;
	path?: string | null;
	/** Relative glob patterns selecting files to mount; empty includes all files. */
	include?: Array<string> | null;
	/** Relative glob patterns excluding files from the mount; exclusions win. */
	exclude?: Array<string> | null;
};

/** GPU capacity and current usage for one GPU type. */
export type BasetenTrainingGpuCapacityItemV1 = {
	/** GPU type identifier (e.g. H100, A100-40GB) */
	gpu_type?: string | null;
	/** Configured minimum GPU allocation (`min_gpus`). 0 if not configured. Use `on_demand_quota` for the quota applied to on-demand jobs. */
	baseline?: number | null;
	/** Configured maximum GPU allocation (`max_gpus`). Use `on_demand_quota` and `spot_quota` for the quotas applied to jobs. */
	limit?: number | null;
	/** GPU quota for this type for on-demand (non-spot) jobs: the most GPUs they can use at once. */
	on_demand_quota?: number | null;
	/** GPU quota for this type for spot jobs. Spot shares this quota with on-demand jobs: spot can use up to the quota minus on-demand GPUs in use. Null if spot is not enabled for the organization. */
	spot_quota?: number | null;
	/** GPUs currently in use by active training jobs */
	usage_count?: number | null;
	/** Portion of usage_count from on-demand (non-spot) jobs. */
	dedicated_usage_count?: number | null;
	/** Portion of usage_count from spot jobs. */
	spot_usage_count?: number | null;
};

export type BasetenTrainingItemV1 = {
	/** The training job resource */
	billable_resource?: BasetenBillableResourceV1 | null;
	/** Subtotal cost in dollars for this billable resource */
	subtotal?: (number | string) | null;
	/** Total minutes used for this billable resource */
	minutes?: number | null;
	/** Daily usage breakdown */
	daily?: Array<BasetenDailyTrainingUsageV1> | null;
};

/** A checkpoint for a training job. */
export type BasetenTrainingJobCheckpointV1 = {
	/** Deprecated: use `checkpoint_name`, which has the same value. */
	checkpoint_id?: string | null;
	/** The checkpoint's name, for example `checkpoint-500`. To refer to the checkpoint in a URL, use its `id`. */
	checkpoint_name?: string | null;
	/** The timestamp of the checkpoint in ISO 8601 format. */
	created_at?: string | null;
	/** The type of checkpoint. */
	checkpoint_type?: string | null;
	/** The base model of the checkpoint. */
	base_model?: string | null;
	/** The adapter config of the checkpoint. */
	lora_adapter_config?: Record<string, BasetenJsonValue> | null;
	/** The size of the checkpoint in bytes. */
	size_bytes?: number | null;
	/** Sync state of the checkpoint: SYNCING or COMPLETE. */
	sync_status?: string | null;
	/** The checkpoint's unique ID, used in checkpoint URLs. */
	id?: string | null;
	/** The ID of the training job. */
	training_job_id?: string | null;
	/** When the checkpoint expires and is deleted. Null means it never expires. */
	expires_at?: string | null;
};

/** A metric for a training job. */
export type BasetenTrainingJobMetricV1 = {
	/** The value of the metric. */
	value?: number | null;
	/** The timestamp of the metric in ISO 8601 format. */
	timestamp?: string | null;
};

export type BasetenTrainingJobMetricsV1 = {
	/** A map of GPU rank to memory usage for the training job. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_memory_usage_bytes?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** A map of GPU rank to the share of time the GPU's streaming multiprocessors have work assigned, from 0 to 1. This counts any GPU work, not only tensor core math; see gpu_tensor_core_utilization for that. At the top level of a multinode job this is the leader node; under per_node_metrics it is… */
	gpu_utilization?: { [key: string]: Array<BasetenTrainingJobMetricV1> } | null;
	/** A map of GPU rank to GPU temperature in degrees Celsius. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_temperature_celsius?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** A map of GPU rank to GPU power draw in watts. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_power_usage_watts?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** A map of GPU rank to the share of time the GPU tensor cores are active, from 0 to 1. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_tensor_core_utilization?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** A map of GPU rank to the share of cycles GPU memory is actively reading or writing, from 0 to 1. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	gpu_memory_bandwidth_utilization?: {
		[key: string]: Array<BasetenTrainingJobMetricV1>;
	} | null;
	/** The CPU usage measured in cores. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	cpu_usage?: Array<BasetenTrainingJobMetricV1> | null;
	/** The CPU memory usage for the training job. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	cpu_memory_usage_bytes?: Array<BasetenTrainingJobMetricV1> | null;
	/** The storage usage for the ephemeral storage. At the top level of a multinode job this is the leader node; under per_node_metrics it is that node. */
	ephemeral_storage?: BasetenStorageMetricsV1 | null;
};

/** A set of metrics for a training job node. */
export type BasetenTrainingJobNodeMetricsV1 = {
	/** The name of the node. */
	node_id?: string | null;
	/** The metrics for the node. */
	metrics?: BasetenTrainingJobMetricsV1 | null;
};

/** A training job tombstone. */
export type BasetenTrainingJobTombstoneV1 = {
	/** Unique identifier of the training job */
	id?: string | null;
	/** Whether the training job was deleted */
	deleted?: boolean | null;
	/** Unique identifier of the training project */
	training_project_id?: string | null;
};

export type BasetenTrainingJobV1 = {
	bdn?: BasetenTrainingBDNConfigResponseV1 | null;
	/** Unique identifier of the training job. */
	id?: string | null;
	/** Time the job was created in ISO 8601 format. */
	created_at?: string | null;
	/** Current status of the training job. */
	current_status?: string | null;
	/** Error message if the training job failed. While the job is pending, a hint when switching it to spot capacity would let it start sooner. */
	error_message?: string | null;
	/** Instance type of the training job. */
	instance_type?: BasetenInstanceTypeV1 | null;
	/** Number of nodes the job runs on. The instance type describes a single node, so the job's total GPU count is gpu_count multiplied by node_count. */
	node_count?: number | null;
	/** Time the job was updated in ISO 8601 format. */
	updated_at?: string | null;
	/** ID of the training project. */
	training_project_id?: string | null;
	/** Summary of the training project. */
	training_project?: BasetenTrainingProjectSummaryV1 | null;
	/** Name of the training job. */
	name?: string | null;
	/** Checkpoint sync status of the training job. */
	checkpoint_sync_status?: BasetenCheckpointSyncStatus | null;
	/** Queue priority. Higher values are dequeued first. NULL is treated as 0. */
	priority?: number | null;
	/** Capacity guarantee for the job. 'standard' runs on capacity that is not preempted. 'spot' runs on interruptible capacity that may be preempted; you are responsible for checkpointing your own progress. */
	availability_model?: BasetenAvailabilityModelV1 | null;
	/** The user who created the training job. */
	user?: BasetenUserV1 | null;
};

/** A summary of a training project. */
export type BasetenTrainingProjectSummaryV1 = {
	/** Unique identifier of the training project. */
	id?: string | null;
	/** Name of the training project. */
	name?: string | null;
};

/** A training project tombstone. */
export type BasetenTrainingProjectTombstoneV1 = {
	/** Unique identifier of the training project */
	id?: string | null;
	/** Whether the training project was deleted */
	deleted?: boolean | null;
};

export type BasetenTrainingProjectV1 = {
	/** Unique identifier of the training project */
	id?: string | null;
	/** Name of the training project. */
	name?: string | null;
	/** Default GPU type for cache-enabled CPU job placement. */
	project_accelerator?: string | null;
	/** Time the training project was created in ISO 8601 format. */
	created_at?: string | null;
	/** Time the training project was updated in ISO 8601 format. */
	updated_at?: string | null;
	/** Name of the team associated with the training project. */
	team_name?: string | null;
	/** Most recently created training job for the training project. */
	latest_job?: BasetenTrainingJobV1 | null;
};

export type BasetenTrainingUsageV1 = {
	/** Usage charges in dollars before applying credits */
	subtotal?: (number | string) | null;
	/** Credits applied in dollars */
	credits_used?: (number | string) | null;
	/** Total cost in dollars */
	total?: (number | string) | null;
	/** Total minutes used */
	minutes?: number | null;
	/** Per-job usage breakdown */
	breakdown?: Array<BasetenTrainingItemV1> | null;
};

/** The response to a request to update autoscaling settings. */
export type BasetenUpdateAutoscalingSettingsResponseV1 = {
	/** Status of the request to update autoscaling settings */
	status?: BasetenUpdateAutoscalingSettingsStatusV1 | null;
	/** A message describing the status of the request to update autoscaling settings */
	message?: string | null;
};

/** The status of a request to update autoscaling settings. */
export type BasetenUpdateAutoscalingSettingsStatusV1 = string;

/** A response to update a chain environment. */
export type BasetenUpdateChainEnvironmentResponseV1 = {
	/** Whether the update was successful */
	ok?: boolean | null;
};

/** A response to update the environment settings for a chainlet. If updating the instance type resulted in a re-deployment, `requires_redeployment` will be True and the resulting deployment will be returned in the `chain_deployment` field. */
export type BasetenUpdateChainletEnvironmentInstanceTypeResponseV1 = {
	/** Whether the resource update requires a re-deployment to update the instance type. */
	requires_redeployment?: boolean | null;
	/** The chain deployment resulting from the resource update, if any. */
	chain_deployment?: BasetenChainDeploymentV1 | null;
	/** The updated chainlet environment settings */
	chainlet_environment_settings?: Array<BasetenChainletEnvironmentSettingsV1> | null;
};

/** The response to a request to update an environment's settings. */
export type BasetenUpdateEnvironmentResponseV1 = {
	/** The environment after the update, matching the shape returned by GET. */
	environment?: BasetenEnvironmentV1 | null;
	/** Deprecated. Kept for legacy autoscaling-only update operation behavior. */
	status?: BasetenUpdateAutoscalingSettingsStatusV1 | null;
	/** Deprecated. Kept for legacy autoscaling-only update operation behavior. */
	message?: string | null;
};

/** A response to updating a training job. */
export type BasetenUpdateTrainingJobResponseV1 = {
	/** The updated training job. */
	training_job?: BasetenTrainingJobV1 | null;
};

/** A response to upserting a training project. */
export type BasetenUpsertTrainingProjectResponseV1 = {
	/** The upserted training project. */
	training_project?: BasetenTrainingProjectV1 | null;
};

export type BasetenUsageLimitUnitV1 = string;

export type BasetenUsageLimitV1 = {
	/** The type of the usage limit */
	type?: BasetenLimitTypeV1 | null;
	/** The unit of the usage limit */
	unit?: BasetenUsageLimitUnitV1 | null;
	/** The threshold for the usage limit */
	threshold?: number | null;
};

/** Billing usage summary for the requested date range. */
export type BasetenUsageSummaryV1 = {
	/** Dedicated model serving usage */
	dedicated_usage?: BasetenDedicatedUsageV1 | null;
	/** Training usage */
	training_usage?: BasetenTrainingUsageV1 | null;
	/** Model APIs usage */
	model_apis_usage?: BasetenModelApisUsageV1 | null;
	/** Serverless Loops usage, billed per token. Loops usage on dedicated trainers and samplers is billed by the minute and is part of training usage. */
	loops_usage?: BasetenLoopsUsageV1 | null;
};

/** A Baseten user. */
export type BasetenUserInfoV1 = {
	/** Unique identifier for the user */
	user_id?: string | null;
	/** Email address of the user */
	email?: string | null;
	/** Display name of the user */
	name?: string | null;
	/** Name of the user's workspace */
	workspace_name?: string | null;
};

/** A user. */
export type BasetenUserV1 = {
	/** Email of the user. */
	email?: string | null;
};

/** A page of users in the caller's workspace. */
export type BasetenUsersResponseV1 = {
	/** Items in this page. */
	items?: Array<BasetenUserInfoV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

/** Response for ``POST /v1/loops/checkpoints/validate``. Empty on success; inaccessible or malformed paths, and checkpoints of another LoRA config than ``run_id``'s, raise 400. */
export type BasetenValidateLoopsCheckpointResponseV1 = Record<
	string,
	BasetenJsonValue
>;

/** Whether a create request would pass the checks the server runs on it. */
export type BasetenVerificationV1 = {
	/** Whether the input passes every check */
	valid?: boolean | null;
	/** Why the input fails, as creating it would report. Null when it's valid. */
	error?: string | null;
};

export type BasetenVertexTargetConfigV1 = {
	/** Google Cloud project ID or project number. */
	project_id?: string | null;
	/** Google Cloud location. */
	location?: string | null;
};

/** Where volumes are stored. The same name under two hostings is two different volumes. - ``BASETEN_CLOUD``: Baseten's shared fleet. - ``SINGLE_TENANT``: your organization's single-tenant workload planes. - ``SELF_HOSTED``: workload planes in your own cloud account. */
export type BasetenVolumeHostingV1 = string;

/** Authentication using an AWS IAM role assumed by Baseten. */
export type BasetenVolumeSyncAuthenticationAWSAssumeRoleV1 = {
	/** AWS IAM role ARN to assume. */
	role_arn?: string | null;
	/** AWS region for the assumed role session. */
	region?: string | null;
};

/** Authentication using an AWS IAM role and Baseten workload identity. */
export type BasetenVolumeSyncAuthenticationAWSOIDCV1 = {
	/** AWS IAM role ARN to assume through OIDC. */
	role_arn?: string | null;
	/** AWS region for the OIDC role session. */
	region?: string | null;
};

/** Authentication using GCP Workload Identity Federation. */
export type BasetenVolumeSyncAuthenticationGCPOIDCV1 = {
	/** GCP service account to impersonate through OIDC. */
	service_account?: string | null;
	/** Full resource name of the GCP workload identity provider. */
	workload_identity_provider?: string | null;
};

/** Authentication using a Hugging Face trusted publisher and Baseten workload identity. */
export type BasetenVolumeSyncAuthenticationHuggingFaceOIDCV1 = {
	/** Hugging Face username for an account CI/CD identity, or namespace/repository for a repository trusted publisher. Configure trust in Hugging Face before starting the sync. */
	resource?: string | null;
};

/** BDN destination for a volume sync. */
export type BasetenVolumeSyncDestinationV1 = {
	/** Destination as bdn:<namespace>/<volume> with an optional tag. */
	ref?: string | null;
};

/** Public failure details for a volume sync. */
export type BasetenVolumeSyncErrorV1 = {
	/** Stable machine-readable failure classification. */
	code?: string | null;
	/** Redacted user-facing failure message. */
	message?: string | null;
};

/** Azure Blob Storage source. */
export type BasetenVolumeSyncSourceAzureV1 = {
	/** Remote source URI to materialize into the destination volume. */
	uri?: string | null;
	/** Glob patterns selecting files to include. */
	include?: Array<string> | null;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string> | null;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Azure Blob Storage source type. */
	type?: string | null;
};

/** Baseten training artifact source. */
export type BasetenVolumeSyncSourceBasetenTrainingV1 = {
	/** Remote source URI to materialize into the destination volume. */
	uri?: string | null;
	/** Glob patterns selecting files to include. */
	include?: Array<string> | null;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string> | null;
	/** Baseten training artifact source type. */
	type?: string | null;
};

/** CoreWeave object storage source. */
export type BasetenVolumeSyncSourceCoreWeaveV1 = {
	/** Remote source URI to materialize into the destination volume. */
	uri?: string | null;
	/** Glob patterns selecting files to include. */
	include?: Array<string> | null;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string> | null;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** CoreWeave object storage source type. */
	type?: string | null;
};

/** Google Cloud Storage source. */
export type BasetenVolumeSyncSourceGCSV1 = {
	/** Remote source URI to materialize into the destination volume. */
	uri?: string | null;
	/** Glob patterns selecting files to include. */
	include?: Array<string> | null;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string> | null;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Google Cloud Storage source type. */
	type?: string | null;
	/** GCP OIDC authentication for this source. Cannot be combined with auth_secret_name. */
	gcp_oidc?: BasetenVolumeSyncAuthenticationGCPOIDCV1 | null;
};

/** Hugging Face source. */
export type BasetenVolumeSyncSourceHuggingFaceV1 = {
	/** Remote source URI to materialize into the destination volume. */
	uri?: string | null;
	/** Glob patterns selecting files to include. */
	include?: Array<string> | null;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string> | null;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Hugging Face source type. */
	type?: string | null;
	/** Hugging Face OIDC authentication for this source. Cannot be combined with auth_secret_name. */
	hf_oidc?: BasetenVolumeSyncAuthenticationHuggingFaceOIDCV1 | null;
};

/** Cloudflare R2 source. */
export type BasetenVolumeSyncSourceR2V1 = {
	/** Remote source URI to materialize into the destination volume. */
	uri?: string | null;
	/** Glob patterns selecting files to include. */
	include?: Array<string> | null;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string> | null;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Cloudflare R2 source type. */
	type?: string | null;
};

/** Amazon S3 source. */
export type BasetenVolumeSyncSourceS3V1 = {
	/** Remote source URI to materialize into the destination volume. */
	uri?: string | null;
	/** Glob patterns selecting files to include. */
	include?: Array<string> | null;
	/** Glob patterns selecting files to exclude. */
	exclude?: Array<string> | null;
	/** Optional workspace secret containing credentials for this source. */
	auth_secret_name?: string | null;
	/** Amazon S3 source type. */
	type?: string | null;
	/** AWS AssumeRole authentication for this source. Cannot be combined with auth_secret_name. */
	aws_assume_role?: BasetenVolumeSyncAuthenticationAWSAssumeRoleV1 | null;
	/** AWS OIDC authentication for this source. Cannot be combined with other authentication fields. */
	aws_oidc?: BasetenVolumeSyncAuthenticationAWSOIDCV1 | null;
};

export type BasetenVolumeSyncStatusV1 = string;

/** Current state and result of a volume sync. */
export type BasetenVolumeSyncV1 = {
	/** Identifier of this sync operation. */
	sync_id?: string | null;
	/** Current lifecycle state of the sync. */
	status?: BasetenVolumeSyncStatusV1 | null;
	/** Remote source being synced. */
	source?:
		| (
				| BasetenVolumeSyncSourceHuggingFaceV1
				| BasetenVolumeSyncSourceS3V1
				| BasetenVolumeSyncSourceGCSV1
				| BasetenVolumeSyncSourceAzureV1
				| BasetenVolumeSyncSourceR2V1
				| BasetenVolumeSyncSourceCoreWeaveV1
				| BasetenVolumeSyncSourceBasetenTrainingV1
		  )
		| null;
	/** BDN volume being populated. */
	destination?: BasetenVolumeSyncDestinationV1 | null;
	/** Produced artifact identifier; null until the sync is ready. */
	volume_version_id?: string | null;
	/** Immutable BDN reference; null until the sync is ready. */
	version_ref?: string | null;
	/** BLAKE3 digest of the synced content; null until available. */
	content_digest?: string | null;
	/** Total size of the synced content in bytes; null until available. */
	total_size_bytes?: number | null;
	/** Time at which the sync was created. */
	created_at?: string | null;
	/** Time at which the sync reached a terminal state. */
	completed_at?: string | null;
	/** Redacted failure details; null unless the sync failed. */
	error?: BasetenVolumeSyncErrorV1 | null;
};

/** A page of volume syncs in the active workspace. */
export type BasetenVolumeSyncsV1 = {
	/** Items in this page. */
	items?: Array<BasetenVolumeSyncV1> | null;
	/** Pagination metadata for the page. */
	pagination?: BasetenPaginationResponseV1 | null;
};

export type BasetenVolumeTagV1 = {
	/** Tag name. Tags are case-sensitive. */
	name?: string | null;
	/** Digest of the version the tag points at, as `b3:<hex>`. */
	digest?: string | null;
	/** When the tag stops resolving and leaves the volume, in ISO 8601 format. Null for a tag that never expires. The version it points at is not affected. */
	expires_at?: string | null;
};

/** Capability a volume token grants. - ``PULL``: read volume data. - ``INSPECT``: read volume metadata without data access. - ``PUSH``: upload and commit volume versions. - ``TAG``: move or remove tags. */
export type BasetenVolumeTokenScopeV1 = string;

export type BasetenVolumeV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	name?: string | null;
	/** Full address of the volume, as `bdn:<namespace>/<volume>`. Paste this into the `bdn.mounts` section of a config.yaml. */
	version_ref?: string | null;
	/** Revision counter for the volume, incremented on every commit, tag change, delete, and restore. A tag or version that expires leaves without changing it; the next write then increments it once. Use it to detect that a volume was written to. */
	sequence?: number | null;
	/** When the volume was last written to, in ISO 8601 format. An expiry does not update it. */
	updated_at?: string | null;
	/** When the whole volume expires, in ISO 8601 format. At that instant every live version is deleted, every tag drops, and the volume leaves the volume listing; each version then stays restorable until its recovery deadline passes. Null for a volume that never expires. */
	expires_at?: string | null;
	/** Version that the reserved `head` tag points at, which a reference with no tag or digest resolves to. Never an expiring version. Null when the volume has no head, or when your API key cannot read it. */
	head?: BasetenVolumeVersionSummaryV1 | null;
	/** Tags on the volume that your API key can read. A tag with `expires_at` leaves this list at that instant. */
	tags?: Array<BasetenVolumeTagV1> | null;
	/** Total number of tags on the volume, which can exceed the length of `tags` when your API key cannot read all of them. Counts only tags that have not expired. */
	tag_count?: number | null;
	/** Number of versions that have not been deleted or expired. */
	versions_alive?: number | null;
	/** Number of versions that have been deleted or expired and are still within their recovery window. */
	versions_tombstoned?: number | null;
	/** Number of live versions that no tag points at. */
	versions_untagged?: number | null;
	/** Number of live versions with an expiry still ahead of them. A version that has already expired counts in `versions_tombstoned` instead. */
	versions_expiring?: number | null;
	/** Earliest expiry among the live versions, in ISO 8601 format. Null when no live version is scheduled to expire. */
	versions_earliest_expires_at?: string | null;
};

/** One version, with the fields only a single-version read reports. */
export type BasetenVolumeVersionDetailV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	volume?: string | null;
	/** Full address of this version, as `bdn:<namespace>/<volume>@<digest>`. Paste this into the `bdn.mounts` section of a config.yaml to pin to it. */
	version_ref?: string | null;
	/** Content digest of the version, as `b3:<hex>`. */
	digest?: string | null;
	/** Revision the version was committed at. Null for versions committed before the volume service recorded it. */
	sequence?: number | null;
	/** Lifecycle state of the version: ALIVE, or TOMBSTONED once it has been deleted or has expired. */
	lifecycle?: string | null;
	/** Whether the reserved `head` tag points at this version. */
	is_head?: boolean | null;
	/** Tags pointing at this version that your API key can read. */
	tags?: Array<string> | null;
	/** Total size of the version's files in bytes. Null when not recorded. */
	total_size_bytes?: number | null;
	/** When the version was committed, in ISO 8601 format. */
	created_at?: string | null;
	/** When the version expires, in ISO 8601 format. At that instant it becomes TOMBSTONED with `tombstoned_at` set to this value, and every tag pointing at it drops. Null for a version that never expires, and null once the lifecycle is TOMBSTONED. */
	expires_at?: string | null;
	/** When the version was deleted or expired, in ISO 8601 format. Null unless the lifecycle is TOMBSTONED. */
	tombstoned_at?: string | null;
	/** When the version stops being restorable, in ISO 8601 format. Null unless the lifecycle is TOMBSTONED. */
	delete_after?: string | null;
	/** Number of files in the version. Null when not recorded. */
	entry_count?: number | null;
	/** Revision of the volume as a whole when this version was read. Pass it as expected_sequence on a later delete to make that delete conditional on the volume not having changed since. */
	volume_sequence?: number | null;
};

export type BasetenVolumeVersionSummaryV1 = {
	/** Content digest of the version, as `b3:<hex>`. */
	digest?: string | null;
	/** Total size of the version's files in bytes. */
	total_size_bytes?: number | null;
	/** When the version was committed, in ISO 8601 format. */
	created_at?: string | null;
};

export type BasetenVolumeVersionV1 = {
	/** Namespace the volume belongs to, in lowercase. */
	namespace?: string | null;
	/** Name of the volume, in lowercase. */
	volume?: string | null;
	/** Full address of this version, as `bdn:<namespace>/<volume>@<digest>`. Paste this into the `bdn.mounts` section of a config.yaml to pin to it. */
	version_ref?: string | null;
	/** Content digest of the version, as `b3:<hex>`. */
	digest?: string | null;
	/** Revision the version was committed at. Null for versions committed before the volume service recorded it. */
	sequence?: number | null;
	/** Lifecycle state of the version: ALIVE, or TOMBSTONED once it has been deleted or has expired. */
	lifecycle?: string | null;
	/** Whether the reserved `head` tag points at this version. */
	is_head?: boolean | null;
	/** Tags pointing at this version that your API key can read. */
	tags?: Array<string> | null;
	/** Total size of the version's files in bytes. Null when not recorded. */
	total_size_bytes?: number | null;
	/** When the version was committed, in ISO 8601 format. */
	created_at?: string | null;
	/** When the version expires, in ISO 8601 format. At that instant it becomes TOMBSTONED with `tombstoned_at` set to this value, and every tag pointing at it drops. Null for a version that never expires, and null once the lifecycle is TOMBSTONED. */
	expires_at?: string | null;
	/** When the version was deleted or expired, in ISO 8601 format. Null unless the lifecycle is TOMBSTONED. */
	tombstoned_at?: string | null;
	/** When the version stops being restorable, in ISO 8601 format. Null unless the lifecycle is TOMBSTONED. */
	delete_after?: string | null;
};

export type BasetenOperationInputs = {
	'access.assignments.create': {
		/** ID of the role to assign */
		role_id: string;
		/** Type of the subject to give the role to */
		subject_type: BasetenAccessSubjectTypeV1Input;
		/** ID of the user, service account, or directory group to give the role to */
		subject_id: string;
		/** ID of the team to assign a team role in. Omit for an organization role. */
		team_id?: string | null;
		/** Sets of resources the role applies to. It applies to what any set matches, and a set matches what every resource in its `all_of` matches. For example, one set for a model in staging and another for a different model in production. An environment name no deployment uses yet applies once one does.… */
		resource_sets?: Array<BasetenAccessResourceSetRequestV1Input> | null;
	};
	'access.assignments.delete': {
		assignment_id: string;
	};
	'access.assignments.get': {
		assignment_id: string;
	};
	'access.assignments.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** ID of a team. Lists only the assignments in it. */
		team_id?: string | null;
		/** ID of a role. Lists only its assignments. */
		role_id?: string | null;
		/** Lists only the assignments to this type of subject */
		subject_type?: BasetenAccessSubjectTypeV1Input | null;
		/** ID of a user, service account, or directory group. Lists only its assignments. */
		subject_id?: string | null;
	};
	'access.check': {
		/** Permissions to check, at most 100 */
		checks: Array<BasetenAccessCheckV1Input>;
	};
	'access.identityProviders.create': {
		/** Name, unique in the organization. Required for a custom provider. A predefined provider defaults to its display name, so pass one when adding a second issuer of the same provider. */
		name?: string | null;
		/** Optional description */
		description?: string | null;
		/** The predefined provider to add. Pass this or `custom`. */
		predefined?: BasetenCreatePredefinedIdentityProviderConfigV1Input | null;
		/** The custom provider to add. Pass this or `predefined`. */
		custom?: BasetenCreateCustomIdentityProviderConfigV1Input | null;
	};
	'access.identityProviders.delete': {
		identity_provider_id: string;
	};
	'access.identityProviders.get': {
		identity_provider_id: string;
	};
	'access.identityProviders.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Only the provider with this name, ignoring case */
		name?: string | null;
		/** Only this predefined provider's issuers */
		predefined_kind?: BasetenPredefinedIdentityProviderKindV1Input | null;
		/** Only predefined or only custom providers */
		type?: BasetenIdentityProviderTypeV1Input | null;
	};
	'access.identityProviders.listPredefined': Record<string, never>;
	'access.identityProviders.update': {
		identity_provider_id: string;
		/** Name, unique in the organization */
		name?: string | null;
		/** Description; null clears it */
		description?: string | null;
		/** A custom provider's settings to change. A predefined provider's can't be changed. */
		custom?: BasetenUpdateCustomIdentityProviderConfigV1Input | null;
	};
	'access.identityProviders.verify': {
		/** The predefined provider to check, as you'd pass it when adding it. Pass this or `custom`. */
		predefined?: BasetenVerifyPredefinedIdentityProviderConfigV1Input | null;
		/** The custom provider to check, as you'd pass it when adding it. Pass this or `predefined`. */
		custom?: BasetenVerifyCustomIdentityProviderConfigV1Input | null;
	};
	'access.permissions.list': Record<string, never>;
	'access.roles.create': {
		/** Name of the role, unique in your organization */
		name: string;
		/** `ORGANIZATION` to assign the role for the whole organization, or `TEAM` to assign it in teams */
		kind: BasetenAccessRoleKindV1Input;
		/** For a team role, ID of the only team it can be assigned in. Omit to let any team use it. */
		team_id?: string | null;
		/** Description of the role */
		description?: string;
		/** Names of the permissions the role grants */
		permissions?: Array<string>;
		/** IDs of built-in roles whose permissions the role also grants, such as `baseten:reader` */
		include_role_ids?: Array<string>;
		/** ID of a built-in role whose current permissions to copy into `permissions` once, leaving out those the role's kind can't hold and those not available to your organization. Unlike `include_role_ids`, later changes to that role don't apply. */
		template_role_id?: string | null;
	};
	'access.roles.delete': {
		role_id: string;
	};
	'access.roles.get': {
		role_id: string;
		/** ID of a team. Gets the role only if `GET /v1/access/roles` lists it for that team, and checks your access in that team. */
		team_id?: string | null;
	};
	'access.roles.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** ID of a team. Lists only the roles available there: built-in roles and the team roles it can use. */
		team_id?: string | null;
		/** Lists only the roles with this name */
		name?: string | null;
	};
	'access.roles.update': {
		role_id: string;
		/** New name of the role */
		name?: string | null;
		/** New description of the role */
		description?: string | null;
		/** Names of permissions to add to the role */
		permissions?: Array<string>;
		/** Names of permissions to remove from the role */
		permissions_to_delete?: Array<string>;
		/** IDs of built-in roles for the role to include */
		include_role_ids?: Array<string>;
		/** IDs of built-in roles for the role to stop including */
		include_role_ids_to_delete?: Array<string>;
	};
	'access.trustRules.create': {
		/** Name, unique in the organization. Can be changed later. */
		name: string;
		/** Optional description */
		description?: string | null;
		/** Whose tokens the rule accepts. Can't be changed. */
		identity_provider_id: string;
		/** The service account its tokens act as. Can be changed later. */
		service_account_id: string;
		/** A CEL expression over the token's `claims` that must evaluate to true. It must pin a specific `claims.sub` in a top-level `&&` clause, plus any provider-required checks. Up to 4,096 characters. Can be changed later. */
		condition: string;
		/** The token's `aud` must equal this, or contain it when `aud` is a list. Up to 1,024 characters. Can be changed later. */
		audience: string;
		/** Longest lifetime of a token the rule issues, 60 to 3600 seconds. Can be changed later. */
		max_access_token_lifetime_seconds?: number;
	};
	'access.trustRules.delete': {
		trust_rule_id: string;
	};
	'access.trustRules.get': {
		trust_rule_id: string;
	};
	'access.trustRules.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Only the rule with this name, ignoring case */
		name?: string | null;
		/** Only this provider's rules */
		identity_provider_id?: string | null;
		/** Only rules for this service account */
		service_account_id?: string | null;
		/** Only rules for this team's service accounts */
		team_id?: string | null;
	};
	'access.trustRules.update': {
		trust_rule_id: string;
		/** Name, unique in the organization */
		name?: string | null;
		/** Description; null clears it */
		description?: string | null;
		/** A CEL expression over the token's `claims` that must evaluate to true. It must pin a specific `claims.sub` in a top-level `&&` clause, plus any provider-required checks. Up to 4,096 characters. */
		condition?: string | null;
		/** The token's `aud` must equal this, or contain it when `aud` is a list. Up to 1,024 characters. */
		audience?: string | null;
		/** Longest lifetime of a token the rule issues, 60 to 3600 seconds. Tokens already issued keep their lifetime. */
		max_access_token_lifetime_seconds?: number | null;
		/** Moves the rule to another service account. Tokens already issued keep the old account until they expire. */
		service_account_id?: string | null;
	};
	'access.trustRules.verify': {
		/** The identity provider the rule is for, which decides the claims it must pin */
		identity_provider_id: string;
		/** A CEL expression over the token's `claims` that must evaluate to true. It must pin a specific `claims.sub` in a top-level `&&` clause, plus any provider-required checks. Up to 4,096 characters. */
		condition: string;
		/** The token's `aud` must equal this, or contain it when `aud` is a list. Up to 1,024 characters. */
		audience: string;
	};
	'apiKeys.create': {
		/** Optional name for the API key */
		name?: string | null;
		/** Type of the API key. */
		type: BasetenAPIKeyCategoryInput;
		/** List of model IDs to scope the API key to, only present if type is 'WORKSPACE_EXPORT_METRICS' or 'WORKSPACE_INVOKE' */
		model_ids?: Array<string> | null;
		/** Expiration time in UTC. Must be in the future. Personal keys must expire within 90 days, or sooner if your organization sets a lower limit. Team and organization keys require an expiration within your organization's limit when one is set; otherwise they may omit it or use null. Organization… */
		expires_at?: string | null;
		/** Team ID for a team-scoped key. When omitted, uses the team in the URL if present, otherwise your organization's default team. Must match the URL team when both are provided. Not supported for PERSONAL or WORKSPACE_MANAGE_API_KEYS keys. */
		team_id?: string | null;
	};
	'apiKeys.delete': {
		api_key_prefix: string;
	};
	'apiKeys.list': {
		/** Filter by API key type */
		type?: BasetenAPIKeyCategoryInput | null;
		/** Return only keys created by the authenticated user */
		created_by_me?: boolean;
	};
	'auditLogs.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of entries to return per page. Defaults to 20, and must be between 1 and 200. */
		limit?: number;
		/** Sort order by the time the action occurred. Defaults to DESC (newest first). Ignored when paginating with a cursor. */
		direction?: BasetenAuditLogSortDirectionV1Input;
		/** Case-insensitive substring matched against resource names and IDs in the entry. */
		search?: string | null;
		/** When set, returns only entries whose event type falls in one of these groups. */
		event_type_groups?: Array<BasetenAuditLogEventTypeGroupV1Input>;
		/** When set, returns only entries whose acting user is one of these IDs. */
		user_ids?: Array<string>;
		/** When set, returns only entries referencing one of these model deployment IDs. */
		deployment_ids?: Array<string>;
		/** When set, returns only entries referencing one of these chain deployment IDs. */
		chain_deployment_ids?: Array<string>;
		/** When set, returns only entries for one of these environments. */
		environment_names?: Array<string>;
		/** When set, returns only entries issued from one of these surfaces. */
		sources?: Array<BasetenAuditLogSourceV1Input>;
		/** Epoch milliseconds for the start of the window. Defaults to the beginning of the audit-log history. */
		start_epoch_millis?: number | null;
		/** Epoch milliseconds for the end of the window. Defaults to the current time. */
		end_epoch_millis?: number | null;
	};
	'billing.getModelApiCosts': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Number of daily cost buckets to return. Defaults to 7; maximum 31. */
		limit?: number;
		/** Inclusive UTC calendar day at the start of the query range. Defaults to the previous UTC date, cannot be before 2026-08-05, and is ignored when you pass a cursor. */
		start_date?: string | null;
		/** Exclusive UTC calendar day at the end of the query range. Defaults to the day after the current UTC date so current-day usage is included. The date range cannot exceed 90 days. */
		end_date?: string | null;
		/** Dimensions to break costs down by, repeated once per dimension: api_key_prefix, user, model, service_tier, or team. Each result represents one observed combination of the requested dimensions within that day. For example, grouping by api_key_prefix and user returns each API-key and user pair… */
		group_by?: Array<BasetenModelApiCostDimensionV1Input>;
		/** Return only costs for these exact API key prefixes, repeated once per prefix. */
		api_key_prefixes?: Array<string>;
		/** Return only costs attributed to these exact user IDs, repeated once per ID. */
		user_ids?: Array<string>;
		/** Return only costs for these exact model identifiers, repeated once per model. */
		models?: Array<string>;
		/** Return only costs for these exact service tiers, repeated once per tier. */
		service_tiers?: Array<string>;
		/** Return only costs attributed to these teams, repeated once per team. Defaults to all teams you can manage. */
		team_ids?: Array<string>;
	};
	'billing.getToolCallUsage': {
		/** Inclusive UTC calendar day at the start of the query range. */
		start_date: string;
		/** Exclusive UTC calendar day at the end of the query range. Defaults to the day after the current UTC date so current-day usage is included. The date range cannot exceed 90 days. */
		end_date?: string | null;
		/** Return only usage for these teams, repeated once per team. Defaults to all teams you can manage. An unauthorized team ID causes a 403 response. */
		team_ids?: Array<string>;
		/** Pass TEAM to split daily rows by team. Defaults to aggregating across teams. */
		group_by?: Array<BasetenToolCallUsageDimensionV1Input>;
	};
	'billing.getUsageSummary': {
		/** Inclusive start date (ISO 8601, normalized to midnight UTC). Earliest queryable: 2026-01-01. */
		start_date: string;
		/** Exclusive end date (ISO 8601, normalized to midnight UTC). Date range cannot exceed 31 days. */
		end_date: string;
	};
	'blobs.getModelCredentials': Record<string, never>;
	'blobs.getTrainingCredentials': Record<string, never>;
	'chains.delete': {
		chain_id: string;
	};
	'chains.deployments.deactivate': {
		chain_id: string;
		chain_deployment_id: string;
	};
	'chains.deployments.delete': {
		chain_id: string;
		chain_deployment_id: string;
	};
	'chains.deployments.get': {
		chain_id: string;
		chain_deployment_id: string;
	};
	'chains.deployments.getChainletLogs': {
		chain_id: string;
		chain_deployment_id: string;
		chainlet_id: string;
		/** Epoch milliseconds at which to start fetching logs. Defaults to 30 minutes before the end. The window from start to end must not exceed 7 days. */
		start_epoch_millis?: number | null;
		/** Epoch milliseconds at which to stop fetching logs. Defaults to the current time. */
		end_epoch_millis?: number | null;
		/** Sort order for logs */
		direction?: BasetenSortOrderV1Input | null;
		/** Limit of logs to fetch in a single request */
		limit?: number | null;
		/** Minimum log severity to include. Omit to return all log lines, including lines that have no level. Any explicit value returns lines at or above that severity and drops lines without a level. */
		min_level?: BasetenLogLevelV1Input | null;
		/** Only return logs emitted by this replica (5-char short ID). */
		replica?: string | null;
		/** Only return logs tagged with this inference request ID. */
		request_id?: string | null;
		/** Only return logs from this component. */
		component?: string | null;
		/** RE2 regular expression matched against the log message. Prefer `includes` and `excludes` for plain substring matches. */
		search_pattern?: string | null;
		/** Case-sensitive substrings that must all appear in the log message. */
		includes?: Array<string>;
		/** Case-sensitive substrings; lines containing any of these are dropped. */
		excludes?: Array<string>;
	};
	'chains.deployments.list': {
		chain_id: string;
	};
	'chains.environments.create': {
		chain_id: string;
		/** Name of the environment */
		name: string;
		/** Promotion settings for the environment */
		promotion_settings?: BasetenUpdatePromotionSettingsV1Input | null;
		/** Mapping of chainlet name to the desired chainlet environment settings */
		chainlet_settings?: Array<BasetenChainletEnvironmentSettingsRequestV1Input> | null;
	};
	'chains.environments.get': {
		chain_id: string;
		env_name: string;
	};
	'chains.environments.list': {
		chain_id: string;
	};
	'chains.environments.promote': {
		chain_id: string;
		env_name: string;
		/** Whether to scale down the previous deployment after promoting */
		scale_down_previous_deployment?: boolean;
		/** The id of the chain deployment to promote */
		deployment_id: string;
	};
	'chains.environments.update': {
		chain_id: string;
		env_name: string;
		/** Promotion settings for the environment */
		promotion_settings?: BasetenUpdatePromotionSettingsV1Input | null;
	};
	'chains.environments.updateChainletAutoscaling': {
		chain_id: string;
		env_name: string;
		/** Mapping of chainlet name to the desired chainlet autoscaling settings. If the chainlet name doesn't exist, an error is returned. */
		updates: Array<BasetenChainletEnvironmentAutoscalingSettingsUpdateV1Input>;
	};
	'chains.environments.updateChainletInstanceTypes': {
		chain_id: string;
		env_name: string;
		/** Mapping of chainlet name to the desired chainlet instance type. If the chainlet name doesn't exist, an error is returned. */
		updates: Array<BasetenChainletEnvironmentInstanceTypeUpdateV1Input>;
	};
	'chains.get': {
		chain_id: string;
	};
	'chains.getAuditLogs': {
		chain_id: string;
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of entries to return per page. Defaults to 20, and must be between 1 and 200. */
		limit?: number;
		/** Sort order by the time the action occurred. Defaults to DESC (newest first). Ignored when paginating with a cursor. */
		direction?: BasetenAuditLogSortDirectionV1Input;
		/** Case-insensitive substring matched against resource names and IDs in the entry. */
		search?: string | null;
		/** When set, returns only entries whose event type falls in one of these groups. */
		event_type_groups?: Array<BasetenAuditLogEventTypeGroupV1Input>;
		/** When set, returns only entries whose acting user is one of these IDs. */
		user_ids?: Array<string>;
		/** When set, returns only entries referencing one of these model deployment IDs. */
		deployment_ids?: Array<string>;
		/** When set, returns only entries referencing one of these chain deployment IDs. */
		chain_deployment_ids?: Array<string>;
		/** When set, returns only entries for one of these environments. */
		environment_names?: Array<string>;
		/** When set, returns only entries issued from one of these surfaces. */
		sources?: Array<BasetenAuditLogSourceV1Input>;
		/** Epoch milliseconds for the start of the window. Defaults to the beginning of the audit-log history. */
		start_epoch_millis?: number | null;
		/** Epoch milliseconds for the end of the window. Defaults to the current time. */
		end_epoch_millis?: number | null;
	};
	'chains.list': Record<string, never>;
	'deployments.activate': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.create': {
		model_id: string;
		/** Where the new deployment is created from. */
		source: BasetenDeploymentArchiveSourceV1Input;
	};
	'deployments.deactivate': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.delete': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.development.activate': {
		model_id: string;
	};
	'deployments.development.deactivate': {
		model_id: string;
	};
	'deployments.development.get': {
		model_id: string;
	};
	'deployments.development.promote': {
		model_id: string;
		/** Whether to scale down the previous production deployment after promoting */
		scale_down_previous_production?: boolean;
		/** Whether to use the promoting deployment's instance type or preserve target environment's instance type */
		preserve_env_instance_type?: boolean;
		/** Changes to the environment's settings. Omitted fields are unchanged. The promoted deployment uses the environment's current settings with these changes applied, and the environment keeps the result when the promotion completes. */
		environment_settings_update?: BasetenPromotionEnvironmentSettingsUpdateV1Input | null;
		/** Promotion settings for this promotion only. Omitted fields keep the environment's values, and the environment's promotion settings are unchanged. */
		promotion_settings_override?: BasetenUpdatePromotionSettingsV1Input | null;
	};
	'deployments.development.retry': {
		model_id: string;
	};
	'deployments.development.updateAutoscaling': {
		model_id: string;
		/** Minimum number of replicas */
		min_replica?: number | null;
		/** Maximum number of replicas */
		max_replica?: number | null;
		/** Timeframe of traffic considered for autoscaling decisions */
		autoscaling_window?: number | null;
		/** Waiting period before scaling down any active replica */
		scale_down_delay?: number | null;
		/** Number of requests per replica before scaling up */
		concurrency_target?: number | null;
		/** Target utilization percentage for scaling up/down. */
		target_utilization_percentage?: number | null;
		/** Target number of in-flight tokens for autoscaling decisions. Early access only. */
		target_in_flight_tokens?: number | null;
		/** Maximum percentage of replicas that can be removed per autoscaling window (1–50). E.g. 20 means at most 20% of replicas are removed per window. */
		max_scale_down_rate?: number | null;
	};
	'deployments.get': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.getConfig': {
		model_id: string;
		deployment_id: string;
		/** 'raw': verbatim config.yaml with comments (not available for deployments created before 2026-04-30). 'parsed': dict with server-side defaults applied (always available). 'both': both fields populated. */
		output_format?: BasetenDeploymentConfigOutputFormatInput;
	};
	'deployments.getDownloadUrl': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.getHotLoad': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.getLogs': {
		model_id: string;
		deployment_id: string;
		/** Epoch milliseconds at which to start fetching logs. Defaults to 30 minutes before the end. The window from start to end must not exceed 7 days. */
		start_epoch_millis?: number | null;
		/** Epoch milliseconds at which to stop fetching logs. Defaults to the current time. */
		end_epoch_millis?: number | null;
		/** Sort order for logs */
		direction?: BasetenSortOrderV1Input | null;
		/** Limit of logs to fetch in a single request */
		limit?: number | null;
		/** Minimum log severity to include. Omit to return all log lines, including lines that have no level. Any explicit value returns lines at or above that severity and drops lines without a level. */
		min_level?: BasetenLogLevelV1Input | null;
		/** Only return logs emitted by this replica (5-char short ID). */
		replica?: string | null;
		/** Only return logs tagged with this inference request ID. */
		request_id?: string | null;
		/** Only return logs from this component. */
		component?: string | null;
		/** RE2 regular expression matched against the log message. Prefer `includes` and `excludes` for plain substring matches. */
		search_pattern?: string | null;
		/** Case-sensitive substrings that must all appear in the log message. */
		includes?: Array<string>;
		/** Case-sensitive substrings; lines containing any of these are dropped. */
		excludes?: Array<string>;
	};
	'deployments.getMetrics': {
		model_id: string;
		deployment_id: string;
		/** 'CURRENT': a single instantaneous snapshot at now; start/end must be omitted. 'SUMMARY': a single value set aggregating the whole window. 'SERIES': evenly-spaced value sets across the window, with the step derived from the window duration. */
		mode?: BasetenMetricModeV1Input;
		/** Epoch millis timestamp to start fetching metrics. Defaults to one hour before the end. */
		start_epoch_millis?: number | null;
		/** Epoch millis timestamp to end fetching metrics. Defaults to the current time. The window between start and end must not exceed 7 days. */
		end_epoch_millis?: number | null;
		/** Names of the metrics to return; see https://docs.baseten.co/observability/export-metrics/supported-metrics for the available names. When omitted, a default set is returned: baseten_replicas_active, baseten_inference_requests_total, and baseten_end_to_end_response_time_seconds. Unknown names are… */
		metrics?: Array<string>;
	};
	'deployments.getPatchState': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.list': {
		model_id: string;
		/** When set, returns only the deployment with this exact name, if any. */
		name?: string | null;
	};
	'deployments.production.activate': {
		model_id: string;
	};
	'deployments.production.deactivate': {
		model_id: string;
	};
	'deployments.production.get': {
		model_id: string;
	};
	'deployments.production.retry': {
		model_id: string;
	};
	'deployments.production.updateAutoscaling': {
		model_id: string;
		/** Minimum number of replicas */
		min_replica?: number | null;
		/** Maximum number of replicas */
		max_replica?: number | null;
		/** Timeframe of traffic considered for autoscaling decisions */
		autoscaling_window?: number | null;
		/** Waiting period before scaling down any active replica */
		scale_down_delay?: number | null;
		/** Number of requests per replica before scaling up */
		concurrency_target?: number | null;
		/** Target utilization percentage for scaling up/down. */
		target_utilization_percentage?: number | null;
		/** Target number of in-flight tokens for autoscaling decisions. Early access only. */
		target_in_flight_tokens?: number | null;
		/** Maximum percentage of replicas that can be removed per autoscaling window (1–50). E.g. 20 means at most 20% of replicas are removed per window. */
		max_scale_down_rate?: number | null;
	};
	'deployments.promote': {
		model_id: string;
		deployment_id: string;
		/** Whether to scale down the previous production deployment after promoting */
		scale_down_previous_production?: boolean;
		/** Whether to use the promoting deployment's instance type or preserve target environment's instance type */
		preserve_env_instance_type?: boolean;
		/** Changes to the environment's settings. Omitted fields are unchanged. The promoted deployment uses the environment's current settings with these changes applied, and the environment keeps the result when the promotion completes. */
		environment_settings_update?: BasetenPromotionEnvironmentSettingsUpdateV1Input | null;
		/** Promotion settings for this promotion only. Omitted fields keep the environment's values, and the environment's promotion settings are unchanged. */
		promotion_settings_override?: BasetenUpdatePromotionSettingsV1Input | null;
	};
	'deployments.replicas.get': {
		model_id: string;
		deployment_id: string;
		replica_id: string;
	};
	'deployments.replicas.list': {
		model_id: string;
		deployment_id: string;
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Replica statuses to include. Repeat the statuses query parameter to filter by multiple statuses. Omit to include all statuses, including terminated replicas. */
		statuses?: Array<BasetenDeploymentReplicaStatusV1Input>;
	};
	'deployments.replicas.terminate': {
		model_id: string;
		deployment_id: string;
		replica_id: string;
	};
	'deployments.retry': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.setHotLoad': {
		model_id: string;
		deployment_id: string;
		/** Snapshot directory below the checkpoint prefix, for example, anchors/step000001. */
		identity: string;
		/** Required when identity is a delta snapshot. */
		incremental_snapshot_metadata?: BasetenHotLoadIncrementalSnapshotMetadataV1Input | null;
	};
	'deployments.signSshCertificate': {
		model_id: string;
		deployment_id: string;
		/** The user's SSH public key (e.g., 'ssh-ed25519 AAAA... user@host'). */
		public_key: string;
		/** The replica to connect to. Required for training jobs (e.g. '0'). Optional for inference (server picks a running replica if omitted). */
		replica_id?: string | null;
	};
	'deployments.stagePatch': {
		model_id: string;
		deployment_id: string;
		/** Content hash of the patch point this patch is applied on - the link the staged patch must build on. A stale value (the base moved underneath the client) is rejected with a conflict. */
		prev_patch_hash: string;
		/** The source state after this patch. The server derives its content hash from `content_hashes`. */
		next_patch_point: BasetenDeploymentPatchPointV1Input;
		/** The ordered ops that make up this patch. At least one op is required; a patch that changes nothing is not a valid request. There is no op for a directory: a directory comes into existence when the first file under it is added, and is removed when its last file is removed, so directory creation… */
		patch_ops: Array<
			| BasetenDeploymentPatchOpModelCodeV1Input
			| BasetenDeploymentPatchOpPackageV1Input
			| BasetenDeploymentPatchOpConfigV1Input
			| BasetenDeploymentPatchOpPythonRequirementV1Input
			| BasetenDeploymentPatchOpEnvVarV1Input
			| BasetenDeploymentPatchOpExternalDataV1Input
		>;
	};
	'deployments.startups.getSummary': {
		model_id: string;
		deployment_id: string;
		/** Start of the query window, in epoch milliseconds. */
		start_epoch_millis: number;
		/** End of the query window, in epoch milliseconds. Must be after the start. */
		end_epoch_millis: number;
		/** Only include startups that lasted at least this many milliseconds. */
		min_duration_ms?: number | null;
	};
	'deployments.startups.list': {
		model_id: string;
		deployment_id: string;
		/** Start of the query window, in epoch milliseconds. */
		start_epoch_millis: number;
		/** End of the query window, in epoch milliseconds. Must be after the start. */
		end_epoch_millis: number;
		/** Only include startups that lasted at least this many milliseconds. */
		min_duration_ms?: number | null;
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. Pass the same filters and sort as the request that returned it. */
		cursor?: string | null;
		/** Maximum number of attempts to return. */
		limit?: number;
		/** Only include attempts with one of these outcomes. Repeat to pass several. */
		outcomes?: Array<BasetenStartupOutcomeV1Input>;
		/** Only include attempts that spent longer than 0 ms in this phase. */
		phase?: BasetenStartupPhaseV1Input | null;
		/** Only include attempts whose replica ID matches exactly, or whose deployment name contains this text (case-insensitive). */
		search?: string | null;
		/** Field to sort attempts by. Defaults to `STARTED_AT`. */
		sort_by?: BasetenStartupSortFieldV1Input | null;
		/** Sort direction. Defaults to `desc`. */
		direction?: BasetenSortOrderV1Input | null;
	};
	'deployments.syncPatches': {
		model_id: string;
		deployment_id: string;
	};
	'deployments.update': {
		model_id: string;
		deployment_id: string;
		/** New name for the deployment, unique among the model's deployments. Only alphanumeric characters, hyphens, underscores, and periods are allowed. */
		name?: string | null;
	};
	'deployments.updateAutoscaling': {
		model_id: string;
		deployment_id: string;
		/** Minimum number of replicas */
		min_replica?: number | null;
		/** Maximum number of replicas */
		max_replica?: number | null;
		/** Timeframe of traffic considered for autoscaling decisions */
		autoscaling_window?: number | null;
		/** Waiting period before scaling down any active replica */
		scale_down_delay?: number | null;
		/** Number of requests per replica before scaling up */
		concurrency_target?: number | null;
		/** Target utilization percentage for scaling up/down. */
		target_utilization_percentage?: number | null;
		/** Target number of in-flight tokens for autoscaling decisions. Early access only. */
		target_in_flight_tokens?: number | null;
		/** Maximum percentage of replicas that can be removed per autoscaling window (1–50). E.g. 20 means at most 20% of replicas are removed per window. */
		max_scale_down_rate?: number | null;
	};
	'deployments.updateBackpressure': {
		model_id: string;
		deployment_id: string;
		/** Backpressure policy to apply. Null indicates no policy (on update, clears an existing one). */
		policy?: BasetenRequestBackpressurePolicyV1Input | null;
	};
	'environmentGroups.get': {
		env_name: string;
	};
	'environmentGroups.list': Record<string, never>;
	'environmentGroups.update': {
		env_name: string;
		/** Manage-access settings to apply. Omit to leave manage access unchanged. */
		manage_access?: BasetenUpdateEnvironmentGroupManageAccessV1Input | null;
	};
	'environments.activate': {
		model_id: string;
		env_name: string;
	};
	'environments.cancelPromotion': {
		model_id: string;
		env_name: string;
	};
	'environments.create': {
		model_id: string;
		/** Name of the environment */
		name: string;
		/** Autoscaling settings for the environment */
		autoscaling_settings?: BasetenUpdateAutoscalingSettingsV1Input | null;
		/** Promotion settings for the environment. New Model environments use rolling promotions by default. Set `rolling_deploy` to `false` to opt out. */
		promotion_settings?: BasetenUpdateModelPromotionSettingsV1Input | null;
		/** Request backpressure settings for the environment. */
		request_backpressure_settings?: BasetenUpdateRequestBackpressureSettingsV1Input | null;
	};
	'environments.deactivate': {
		model_id: string;
		env_name: string;
	};
	'environments.delete': {
		model_id: string;
		env_name: string;
	};
	'environments.forceCancelPromotion': {
		model_id: string;
		env_name: string;
	};
	'environments.forceRollForwardPromotion': {
		model_id: string;
		env_name: string;
	};
	'environments.get': {
		model_id: string;
		env_name: string;
	};
	'environments.getLogs': {
		model_id: string;
		env_name: string;
		/** Epoch milliseconds at which to start fetching logs. Defaults to 30 minutes before the end. The window from start to end must not exceed 7 days. */
		start_epoch_millis?: number | null;
		/** Epoch milliseconds at which to stop fetching logs. Defaults to the current time. */
		end_epoch_millis?: number | null;
		/** Sort order for logs */
		direction?: BasetenSortOrderV1Input | null;
		/** Limit of logs to fetch in a single request */
		limit?: number | null;
		/** Minimum log severity to include. Omit to return all log lines, including lines that have no level. Any explicit value returns lines at or above that severity and drops lines without a level. */
		min_level?: BasetenLogLevelV1Input | null;
		/** Only return logs emitted by this replica (5-char short ID). */
		replica?: string | null;
		/** Only return logs tagged with this inference request ID. */
		request_id?: string | null;
		/** Only return logs from this component. */
		component?: string | null;
		/** RE2 regular expression matched against the log message. Prefer `includes` and `excludes` for plain substring matches. */
		search_pattern?: string | null;
		/** Case-sensitive substrings that must all appear in the log message. */
		includes?: Array<string>;
		/** Case-sensitive substrings; lines containing any of these are dropped. */
		excludes?: Array<string>;
	};
	'environments.getMetrics': {
		model_id: string;
		env_name: string;
		/** 'CURRENT': a single instantaneous snapshot at now; start/end must be omitted. 'SUMMARY': a single value set aggregating the whole window. 'SERIES': evenly-spaced value sets across the window, with the step derived from the window duration. */
		mode?: BasetenMetricModeV1Input;
		/** Epoch millis timestamp to start fetching metrics. Defaults to one hour before the end. */
		start_epoch_millis?: number | null;
		/** Epoch millis timestamp to end fetching metrics. Defaults to the current time. The window between start and end must not exceed 7 days. */
		end_epoch_millis?: number | null;
		/** Names of the metrics to return; see https://docs.baseten.co/observability/export-metrics/supported-metrics for the available names. When omitted, a default set is returned: baseten_replicas_active, baseten_inference_requests_total, and baseten_end_to_end_response_time_seconds. Unknown names are… */
		metrics?: Array<string>;
	};
	'environments.list': {
		model_id: string;
	};
	'environments.pausePromotion': {
		model_id: string;
		env_name: string;
	};
	'environments.promote': {
		model_id: string;
		env_name: string;
		/** Whether to scale down the previous deployment after promoting */
		scale_down_previous_deployment?: boolean;
		/** The id of the deployment to promote */
		deployment_id: string;
		/** Whether to use the promoting deployment's instance type or preserve target environment's instance type */
		preserve_env_instance_type?: boolean;
		/** Changes to the environment's settings. Omitted fields are unchanged. The promoted deployment uses the environment's current settings with these changes applied, and the environment keeps the result when the promotion completes. */
		environment_settings_update?: BasetenPromotionEnvironmentSettingsUpdateV1Input | null;
		/** Promotion settings for this promotion only. Omitted fields keep the environment's values, and the environment's promotion settings are unchanged. */
		promotion_settings_override?: BasetenUpdatePromotionSettingsV1Input | null;
	};
	'environments.replicas.get': {
		model_id: string;
		env_name: string;
		replica_id: string;
	};
	'environments.replicas.list': {
		model_id: string;
		env_name: string;
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Replica statuses to include. Repeat the statuses query parameter to filter by multiple statuses. Omit to include all statuses, including terminated replicas. */
		statuses?: Array<BasetenDeploymentReplicaStatusV1Input>;
	};
	'environments.replicas.terminate': {
		model_id: string;
		env_name: string;
		replica_id: string;
	};
	'environments.resumePromotion': {
		model_id: string;
		env_name: string;
	};
	'environments.startups.getSummary': {
		model_id: string;
		env_name: string;
		/** Start of the query window, in epoch milliseconds. */
		start_epoch_millis: number;
		/** End of the query window, in epoch milliseconds. Must be after the start. */
		end_epoch_millis: number;
		/** Only include startups that lasted at least this many milliseconds. */
		min_duration_ms?: number | null;
	};
	'environments.startups.list': {
		model_id: string;
		env_name: string;
		/** Start of the query window, in epoch milliseconds. */
		start_epoch_millis: number;
		/** End of the query window, in epoch milliseconds. Must be after the start. */
		end_epoch_millis: number;
		/** Only include startups that lasted at least this many milliseconds. */
		min_duration_ms?: number | null;
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. Pass the same filters and sort as the request that returned it. */
		cursor?: string | null;
		/** Maximum number of attempts to return. */
		limit?: number;
		/** Only include attempts with one of these outcomes. Repeat to pass several. */
		outcomes?: Array<BasetenStartupOutcomeV1Input>;
		/** Only include attempts that spent longer than 0 ms in this phase. */
		phase?: BasetenStartupPhaseV1Input | null;
		/** Only include attempts whose replica ID matches exactly, or whose deployment name contains this text (case-insensitive). */
		search?: string | null;
		/** Field to sort attempts by. Defaults to `STARTED_AT`. */
		sort_by?: BasetenStartupSortFieldV1Input | null;
		/** Sort direction. Defaults to `desc`. */
		direction?: BasetenSortOrderV1Input | null;
	};
	'environments.update': {
		model_id: string;
		env_name: string;
		/** Autoscaling settings for the environment */
		autoscaling_settings?: BasetenUpdateAutoscalingSettingsV1Input | null;
		/** Promotion settings for the environment */
		promotion_settings?: BasetenUpdateModelPromotionSettingsV1Input | null;
		/** Partial autoscaling schedule collection update. Omitted collection fields and existing schedules are unchanged; each submitted schedule is a complete create or replacement. */
		autoscaling_schedule_settings?: BasetenUpdateAutoscalingScheduleSettingsV1Input | null;
		/** Request backpressure settings for the environment. */
		request_backpressure_settings?: BasetenUpdateRequestBackpressureSettingsV1Input | null;
		/** Partial traffic routing rule update. Each submitted rule is a complete create or replace. Deletes are applied first. In development. */
		traffic_routing_settings?: BasetenUpdateTrafficRoutingSettingsV1Input | null;
	};
	'explore.listModelMetadata': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Filter to a provider by slug prefix, e.g. 'anthropic'. Preserved by the cursor; if repeated, must match the original filter. */
		provider?: string | null;
		/** Case-insensitive substring search over metadata slugs. Preserved by the cursor; if repeated, must match the original filter. */
		q?: string | null;
	};
	'gateway.endpoints.create': {
		/** Globally-unique slug of the form '{org_prefix}/{name}'. */
		slug: string;
		/** Region the new routing serves. */
		region?: BasetenSharedEndpointRegionV1Input;
		/** The endpoint's upstream targets. Exactly one target is supported at this time. */
		targets: Array<BasetenEndpointTargetRequestV1Input>;
	};
	'gateway.endpoints.delete': {
		endpoint_id: string;
	};
	'gateway.endpoints.get': {
		endpoint_id: string;
	};
	'gateway.endpoints.list': Record<string, never>;
	'gateway.endpoints.update': {
		endpoint_id: string;
		/** The endpoint's upstream targets. Exactly one target is supported at this time. */
		targets?: Array<BasetenEndpointTargetRequestV1Input> | null;
	};
	'gateway.events.list': {
		/** Inclusive start (ISO 8601, UTC). Required without a cursor. */
		start_time?: string | null;
		/** Exclusive end (ISO 8601, UTC). Defaults to now. */
		end_time?: string | null;
		/** Max events. Default 100, max 1000. */
		limit?: number | null;
		/** Return only events for these API key prefixes, repeated once per prefix. */
		api_keys?: Array<string>;
		/** Return only events for these external entity IDs, repeated once per ID. */
		external_entity_ids?: Array<string>;
		/** Next-page cursor. Other parameters are ignored. */
		cursor?: string | null;
	};
	'gateway.groups.apiKeys.create': {
		group_id: string;
		/** Optional display name for the new key. */
		name?: string | null;
	};
	'gateway.groups.apiKeys.get': {
		group_id: string;
		api_key_prefix: string;
	};
	'gateway.groups.apiKeys.list': {
		group_id: string;
	};
	'gateway.groups.apiKeys.register': {
		group_id: string;
		/** Optional name for the Model API key */
		name?: string | null;
		/** Value of the API key to register */
		key: string;
	};
	'gateway.groups.create': {
		/** Group identity + display metadata. */
		metadata: BasetenGroupMetadataV1Input;
		/** Per-model rate and usage limit configuration. Defines the group's complete model set. Must be non-empty. */
		models: Array<BasetenModelConfigV1Input>;
		/** Parent linkage and limit enforcement mode. Immutable after creation. */
		hierarchy: BasetenCreateGroupHierarchyV1Input;
	};
	'gateway.groups.get': {
		group_id: string;
	};
	'gateway.groups.list': Record<string, never>;
	'gateway.groups.update': {
		group_id: string;
		/** Mutable group metadata. */
		metadata?: BasetenUpdateGroupMetadataV1Input | null;
		/** Per-model rate and usage limit configuration. */
		models?: Array<BasetenModelConfigV1Input> | null;
	};
	'grid.connections.create': {
		/** Identifier of the team that owns the connection. */
		team_id?: string | null;
		/** Provider the connection authenticates with, and the team secret holding its API key. */
		config:
			| BasetenUpsertGridConnectionConfigAnthropicV1Input
			| BasetenUpsertGridConnectionConfigOpenAIV1Input
			| BasetenUpsertGridConnectionConfigXAIV1Input
			| BasetenUpsertGridConnectionConfigVertexV1Input
			| BasetenUpsertGridConnectionConfigBedrockV1Input
			| BasetenUpsertGridConnectionConfigAzureV1Input;
	};
	'grid.connections.delete': {
		connection_id: string;
	};
	'grid.connections.get': {
		connection_id: string;
	};
	'grid.connections.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Limit connections to this team. Without it, connections from every team where you can invoke routes. */
		team_id?: string | null;
	};
	'grid.connections.update': {
		connection_id: string;
		/** Complete new connection configuration, replacing the current one. The provider must match the connection and is immutable. */
		config:
			| BasetenUpsertGridConnectionConfigAnthropicV1Input
			| BasetenUpsertGridConnectionConfigOpenAIV1Input
			| BasetenUpsertGridConnectionConfigXAIV1Input
			| BasetenUpsertGridConnectionConfigVertexV1Input
			| BasetenUpsertGridConnectionConfigBedrockV1Input
			| BasetenUpsertGridConnectionConfigAzureV1Input;
	};
	'grid.createToken': {
		/** ID of the team. When omitted, the team you belong to; required when you belong to several. */
		team_id?: string | null;
	};
	'grid.machineUsers.apiKeys.create': {
		machine_user_id: string;
		/** Name of the API key: lowercase letters, numbers, and hyphens, at most 255 characters, and unique among the machine user's active keys. Defaults to a name derived from the machine user's. */
		name?: string | null;
	};
	'grid.machineUsers.apiKeys.list': {
		machine_user_id: string;
	};
	'grid.machineUsers.apiKeys.revoke': {
		machine_user_id: string;
		api_key_prefix: string;
	};
	'grid.machineUsers.create': {
		/** Identifier of the team that owns the machine user. Defaults to your only team, if you belong to exactly one. */
		team_id?: string | null;
		/** Name of the machine user, unique within the team. At most 255 characters. */
		name: string;
		/** When set, also creates the machine user's first API key. */
		api_key?: BasetenCreateGridMachineUserAPIKeyRequestV1Input | null;
	};
	'grid.machineUsers.delete': {
		machine_user_id: string;
	};
	'grid.machineUsers.get': {
		machine_user_id: string;
	};
	'grid.machineUsers.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Limit machine users to this team. Without it, every team you administer. */
		team_id?: string | null;
	};
	'grid.machineUsers.update': {
		machine_user_id: string;
		/** Name of the machine user, unique within its team. At most 255 characters. Omit to keep it. */
		name?: string | null;
	};
	'grid.routeClassifiers.get': {
		route_classifier_id: string;
	};
	'grid.routeClassifiers.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
	};
	'grid.routes.create': {
		/** Identifier of the team that owns the route. */
		team_id?: string | null;
		/** Display label. Omit to use the route's name; required for INTELLIGENT targets. Null is not accepted. */
		display_name?: string | null;
		/** Upstream target for the route. CONNECTION targets use the provider and credentials of a connection owned by the route's team. INTELLIGENT targets need at least one of the route classifier's models, and one of its fallback models, servable by the team. */
		target:
			| BasetenUpsertGridRouteTargetBasetenModelAPIV1Input
			| BasetenUpsertGridRouteTargetConnectionV1Input
			| BasetenUpsertGridRouteTargetIntelligentV1Input;
		/** Short description of the route. Omit for no description; null is not accepted. */
		description?: string | null;
	};
	'grid.routes.delete': {
		route_id: string;
	};
	'grid.routes.get': {
		route_id: string;
	};
	'grid.routes.getUsage': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Number of daily buckets to return. Defaults to 7; maximum 31. */
		limit?: number;
		/** Limit usage to a team you can access. Organization admins can view all usage in the team, team admins can view usage in teams they manage, and other members can view only their own usage. Without a team, organization admins see all organization usage, team admins see their managed teams, and… */
		team_id?: string | null;
		/** Inclusive UTC calendar day at the start of the query range. Defaults to the previous UTC date, and is ignored when you pass a cursor. */
		start_date?: string | null;
		/** Exclusive UTC calendar day at the end of the query range. Defaults to the day after the current UTC date so current-day usage is included. */
		end_date?: string | null;
		/** Dimensions to break usage down by, repeated once per dimension: USER, TEAM, MODEL, PROVIDER, INTELLIGENT_ROUTE, HARNESS, or API_KEY. Each result represents one observed combination of the requested dimensions within that day, and results are sorted by those values. Combinations without usage are… */
		group_by?: Array<BasetenGridRouteUsageDimensionV1Input>;
		/** Return only usage from Routes keys created by these user IDs, repeated once per ID. */
		user_ids?: Array<string>;
		/** Return only usage for these exact model names, repeated once per model. */
		models?: Array<string>;
		/** Return only usage for these providers, repeated once per provider. */
		providers?: Array<BasetenGridProviderV1Input>;
		/** Return only usage for these harnesses, repeated once per harness. Omit to include all usage, including usage with no recorded harness. */
		harnesses?: Array<BasetenGridRouteUsageHarnessV1Input>;
		/** Return only usage made with these API keys, repeated once per key prefix. Omit to include all usage, including usage without an API key. */
		api_key_prefixes?: Array<string>;
	};
	'grid.routes.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Limit routes to this team. Without it, routes from every team where you can invoke routes. */
		team_id?: string | null;
		/** Set by harness setup and sync. Returns routes from exactly one team: `team_id`, else the team you belong to; when you belong to several and name none, the request fails with a 400. */
		for_harnesses?: boolean;
		/** Filter by exact route name, the value to send in the inference request's `model` field. Matches a route's name or any of its aliases. Preserved by the cursor; if repeated, must match the original filter. */
		name?: string | null;
	};
	'grid.routes.update': {
		route_id: string;
		/** New description. Omit to keep the current description; use an empty string to clear it. Null is not accepted. */
		description?: string | null;
		/** New display label. Omit to keep the current label; null is not accepted. */
		display_name?: string | null;
	};
	'grid.teamSettings.get': {
		/** ID of the team. When omitted, the team you belong to; required when you belong to several. */
		team_id?: string | null;
	};
	'grid.teamSettings.update': {
		/** Harnesses to change; harnesses left out are unchanged. Pass null to clear every harness, so each role uses the team's default. */
		harness_defaults?: BasetenUpdateGridHarnessDefaultsV1Input | null;
		/** Spend limit fields to change. Pass null to remove the team's limits; omit to leave them unchanged. */
		spend_limit?: BasetenUpdateGridTeamSpendLimitSettingV1Input | null;
		/** ID of the team. When omitted, the team you belong to; required when you belong to several. */
		team_id?: string | null;
	};
	'grid.teamSettings.users.get': {
		user_id: string;
		/** ID of the team. When omitted, the team you belong to; required when you belong to several. */
		team_id?: string | null;
	};
	'grid.teamSettings.users.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Limit the list to this team. Without it, the members of every team you administer, one row per team. */
		team_id?: string | null;
	};
	'grid.teamSettings.users.update': {
		user_id: string;
		/** Spend limit fields to change. Pass null to remove the user's limit; omit to leave it unchanged. */
		spend_limit?: BasetenUpdateGridSpendLimitSettingV1Input | null;
		/** ID of the team. When omitted, the team you belong to; required when you belong to several. */
		team_id?: string | null;
	};
	'inference.chatCompletions': {
		/** A list of messages representing the conversation history. Supports roles: `system`, `user`, `assistant`, and `tool`. */
		messages: Array<BasetenChatChatCompletionMessageInput>;
		/** The model slug to use for completion, such as `deepseek-ai/DeepSeek-V4.1-Flash-1017`. Find available models at [Model APIs](https://app.baseten.co/model-apis/create). */
		model: string;
		/** Penalizes tokens based on how frequently they appear in the text so far. Positive values decrease repetition. Support varies by model. */
		frequency_penalty?: number;
		/** A map of token IDs to bias values (-100 to 100). Use this to increase or decrease the likelihood of specific tokens appearing in the output. */
		logit_bias?: { [key: string]: number };
		/** If `true`, returns log probabilities of the output tokens. Log probability support varies by model. */
		logprobs?: boolean;
		/** Number of most likely tokens to return at each position (0-20). Requires `logprobs: true`. Log probability support varies by model. */
		top_logprobs?: number;
		/** Maximum number of tokens to generate. If your request input plus `max_tokens` exceeds the model's context length, `max_tokens` is truncated. If your request exceeds the context length by more than 16k tokens or if `max_tokens` signals no preference, context reservation is throttled to 49512… */
		max_tokens?: number;
		/** Number of completions to generate. Only `1` is supported. */
		n?: number;
		/** Penalizes tokens based on whether they have appeared in the text so far. Positive values encourage the model to discuss new topics. Support varies by model. */
		presence_penalty?: number;
		/** Specifies the output format. Use `{"type": "json_object"}` for JSON mode, or `{"type": "json_schema", "json_schema": {...}}` for structured outputs with a specific schema. */
		response_format?:
			| BasetenChatResponseFormatTextInput
			| BasetenChatResponseFormatJsonInput
			| BasetenChatResponseFormatJsonObjectInput
			| BasetenChatResponseFormatGrammarInput
			| BasetenChatResponseFormatStructuralTagInput;
		/** Random seed for deterministic generation. Determinism is not guaranteed across different hardware or model versions. */
		seed?: number;
		/** Up to 32 sequences where the API stops generating further tokens. Can be a string or array of strings. */
		stop?: string | Array<string>;
		/** Controls randomness in the output. Lower values like 0.2 produce more focused and deterministic responses. Higher values like 1.5 produce more creative and varied output. */
		temperature?: number;
		/** Nucleus sampling: only consider tokens with cumulative probability up to this value. Lower values like 0.1 produce more focused output. */
		top_p?: number;
		/** A list of tools (functions) the model may call. Each tool should have a `type: "function"` and a `function` object with `name`, `description`, and `parameters`. */
		tools?: Array<BasetenChatChatCompletionToolsParamInput>;
		/** Controls which tool (if any) the model calls. - `none`: Never call a tool. - `auto`: Model decides whether to call a tool. - `required`: Model must call at least one tool. - `{"type": "function", "function": {"name": "..."}}`: Call a specific function. */
		tool_choice?:
			| 'none'
			| 'required'
			| 'auto'
			| BasetenChatChatCompletionNamedToolChoiceParamInput;
		/** If `true`, the model can call multiple tools in a single response. */
		parallel_tool_calls?: boolean;
		/** A unique identifier for the end-user, useful for tracking and abuse detection. */
		user?: string;
		/** Number of candidate sequences to generate and return the best from. Only a value of 1 is supported. */
		best_of?: number;
		/** Limits token selection to the top K most probable tokens at each step. Lower values like 10 produce more focused output. Set to -1 to disable. */
		top_k?: number;
		/** Minimum value for dynamic `top_p`. When set, `top_p` dynamically adjusts but does not go below this value. */
		top_p_min?: number;
		/** Minimum probability threshold for token selection. Filters out tokens with probability below `min_p * max_probability`. */
		min_p?: number;
		/** Per-request reasoning controls. `max_tokens` caps reasoning tokens independently of the top-level `max_tokens` and overrides the model's default reasoning cap. Enforced on DeepSeek V4 Flash 0731, where reasoning is otherwise capped at 4096 tokens per request; other models ignore it. Applies when… */
		reasoning?: {
			/** Per-request reasoning token budget. Once the model has generated this many reasoning tokens, it stops thinking and writes its final answer with the remaining `max_tokens`. */
			max_tokens?: number | null;
		} | null;
		/** How much reasoning a reasoning-capable model performs before answering. The gateway accepts `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, and `max`; models without reasoning support ignore the parameter. See the Model APIs reasoning page for per-model values. */
		reasoning_effort?:
			| 'none'
			| 'minimal'
			| 'low'
			| 'medium'
			| 'high'
			| 'xhigh'
			| 'max'
			| null;
		/** Multiplicative penalty for repeated tokens. Values greater than 1.0 discourage repetition, values less than 1.0 encourage it. */
		repetition_penalty?: number;
		/** Exponential penalty applied to sequence length during beam search. Values greater than 1.0 favor longer sequences. */
		length_penalty?: number;
		/** If `true`, stops generation when at least `n` complete candidates are found. */
		early_stopping?: boolean;
		/** Words or phrases to avoid in the output. Support varies by model. */
		bad?: string | Array<string>;
		/** Token IDs to avoid in the output. Support varies by model. */
		bad_token_ids?: Array<number>;
		/** List of token IDs that cause generation to stop when encountered. */
		stop_token_ids?: Array<number>;
		/** If `true`, includes the matched stop string in the output. */
		include_stop_str_in_output?: boolean;
		/** If `true`, continues generating past the end-of-sequence token. */
		ignore_eos?: boolean;
		/** Minimum number of tokens to generate before stopping. Useful for ensuring responses are not too short. */
		min_tokens?: number;
		/** If `true`, removes special tokens from the generated output. */
		skip_special_tokens?: boolean;
		/** If `true`, adds spaces between special tokens in the output. */
		spaces_between_special_tokens?: boolean;
		/** If set, truncates the prompt to this many tokens. Useful for handling inputs that may exceed context limits. */
		truncate_prompt_tokens?: number;
		/** If `true` and the last message role matches the generation role, prepends that message to the output. */
		echo?: boolean;
		/** If `true`, adds the generation prompt from the chat template, such as `<|assistant|>`. Set to `false` for completion-style generation. */
		add_generation_prompt?: boolean;
		/** If `true`, adds special tokens like BOS to the prompt beyond what the chat template adds. For most models, the chat template handles special tokens, so this should be `false`. */
		add_special_tokens?: boolean;
		/** A list of documents for RAG (retrieval-augmented generation). Each document is a dict with string keys and values that the model can reference. */
		documents?: Array<{ [key: string]: string }>;
		/** A custom Jinja template for formatting the conversation. If not provided, uses the model's default template. */
		chat_template?: string;
		/** Additional arguments to pass to the chat template renderer. */
		chat_template_args?: Record<string, BasetenJsonValue>;
		/** Advanced parameters for disaggregated serving. Used internally for distributed inference. */
		disaggregated_params?: BasetenChatDisaggregatedParamsInput;
	};
	'inference.messages': {
		/** The model slug to use. Find available models at [Model APIs](https://app.baseten.co/model-apis/create). */
		model: string;
		/** The conversation history as an ordered list of input messages. Alternating `user` and `assistant` roles are expected; the final message must be from the `user`. */
		messages: Array<BasetenMessagesInputMessageInput>;
		/** The maximum number of tokens to generate in the response. Required by the Messages API. The response may be shorter if it finishes naturally or hits a stop sequence. */
		max_tokens: number;
		/** A system prompt that sets the model's behavior. Pass either a single string or an array of text content blocks. */
		system?: string | Array<BasetenMessagesTextBlockInput>;
		/** Controls randomness. Lower values are more deterministic. Range: 0 to 1. */
		temperature?: number;
		/** Nucleus sampling: only consider tokens with cumulative probability up to this value. */
		top_p?: number;
		/** Limits token selection to the top K most probable tokens at each step. */
		top_k?: number;
		/** Custom text sequences that will stop generation. When a stop sequence is hit, `stop_reason` is `stop_sequence` and `stop_sequence` contains the matched string. */
		stop_sequences?: Array<string>;
		/** A list of tools the model may call. Each tool has a `name`, `description`, and `input_schema` (a JSON Schema object). */
		tools?: Array<BasetenMessagesToolDefinitionInput>;
		/** Controls which tool (if any) the model must call. */
		tool_choice?: BasetenMessagesToolChoiceInput;
		/** An object describing metadata about the request. Supports `user_id` for abuse detection. */
		metadata?: {
			/** An external identifier for the end user. */
			user_id?: string;
		};
	};
	'inference.responses': {
		/** Model slug, such as `zai-org/GLM-5.3`. */
		model: string;
		/** A prompt string, or the full conversation as input items. Include prior user messages, all response output items, and a function_call_output for each application function call. */
		input:
			| string
			| Array<
					| BasetenResponsesInputMessageInput
					| BasetenResponsesReasoningItemInput
					| BasetenResponsesFunctionCallInput
					| BasetenResponsesFunctionCallOutputInput
			  >;
		/** System-level instructions for the request. */
		instructions?: string;
		/** Upper bound on generated tokens, including reasoning tokens. */
		max_output_tokens?: number;
		/** Sampling temperature, from 0 to 2. */
		temperature?: number;
		/** Nucleus sampling threshold, from 0 to 1. */
		top_p?: number;
		/** Function tools the model can call. */
		tools?: Array<{
			type: 'function';
			name: string;
			description?: string;
			/** JSON Schema for the function arguments. */
			parameters: Record<string, BasetenJsonValue>;
		}>;
		/** Whether the model calls a tool. `auto` lets the model decide, `required` forces a call, `none` forbids one. */
		tool_choice?:
			| 'auto'
			| 'required'
			| 'none'
			| {
					type: 'function';
					name: string;
			  };
		/** Lets the model emit more than one function call in a response. */
		parallel_tool_calls?: boolean;
		/** Output format for the message text. */
		text?: {
			format?:
				| {
						type: 'text';
				  }
				| {
						type: 'json_schema';
						name: string;
						schema: Record<string, BasetenJsonValue>;
						strict?: boolean;
				  };
		};
		/** Reasoning settings for models that expose them. */
		reasoning?: {
			effort?: 'minimal' | 'low' | 'medium' | 'high';
		};
		/** Up to 16 key-value pairs, echoed back on the response. */
		metadata?: { [key: string]: string };
		/** `auto` or `disabled`. */
		truncation?: 'auto' | 'disabled';
	};
	'instanceTypes.list': Record<string, never>;
	'instanceTypes.listPrices': Record<string, never>;
	'libraryListings.create': {
		/** Display name of the library listing */
		display_name: string;
		/** User-defined identifier of the library listing */
		user_defined_id: string;
		/** Whether the listing is publicly accessible */
		is_public?: boolean;
		/** Whether the listing appears in catalogs; unlisted listings still deploy from a direct link */
		is_listed?: boolean;
		/** Whether the listing is closed source (deployers cannot view or download the Truss, and forks copy mirrored weights instead of re-mirroring from upstream) */
		closed_source?: boolean;
	};
	'libraryListings.delete': {
		user_defined_listing_id: string;
	};
	'libraryListings.get': {
		user_defined_listing_id: string;
	};
	'libraryListings.list': Record<string, never>;
	'libraryListings.update': {
		user_defined_listing_id: string;
		/** New display name for the library listing */
		display_name?: string | null;
		/** Whether the listing is publicly accessible */
		is_public?: boolean | null;
		/** Whether the listing is trending */
		trending?: boolean | null;
		/** Whether the listing appears in catalogs; unlisted listings still deploy from a direct link */
		is_listed?: boolean | null;
		/** Model-level metadata for the listing. When provided, replaces the stored metadata. */
		metadata?: BasetenLibraryListingMetadataV1Input | null;
	};
	'libraryListings.versions.create': {
		user_defined_listing_id: string;
		/** Display name of the library listing. Required when creating a new listing. */
		display_name?: string | null;
		/** Whether the listing is publicly accessible. Only used when creating a new listing. */
		is_public?: boolean;
		/** Id of the source model version to publish */
		oracle_version_id: string;
		/** Whether users deploying this model can download the Truss */
		allow_truss_download?: boolean;
		/** Whether the listing is closed source (deployers cannot view or download the Truss, and forks copy mirrored weights instead of re-mirroring from upstream). Only used when creating a new listing. */
		closed_source?: boolean;
		/** Human-readable tag for this version */
		version_tag: string;
		/** Whether the listing appears in catalogs; unlisted listings still deploy from a direct link. Only used when creating a new listing. */
		is_listed?: boolean;
		/** Allow publishing from a different model than the listing's current one. The listing then points at the new model; earlier versions and existing deployments are unaffected. Fails if the new model already backs another listing. */
		replace_model?: boolean;
	};
	'libraryListings.versions.delete': {
		user_defined_listing_id: string;
		version_tag: string;
	};
	'libraryListings.versions.get': {
		user_defined_listing_id: string;
		version_tag: string;
	};
	'libraryListings.versions.list': {
		user_defined_listing_id: string;
	};
	'libraryListings.versions.update': {
		user_defined_listing_id: string;
		version_tag: string;
		/** Whether this version should be the live version. Setting to true demotes the current live version. */
		is_live?: boolean | null;
		/** Whether users deploying this model can download the Truss */
		allow_truss_download?: boolean | null;
		/** Benchmark snapshot for this version. When provided, replaces the stored benchmark. */
		benchmark?: BasetenBenchmarkSnapshotV1Input | null;
	};
	'llmModels.create': {
		/** Resources allocated to the model */
		resources: Record<string, BasetenJsonValue>;
		/** Name of the deployment, unique within the model. Use only A-Z, a-z, 0-9, '-', '_', and '.'. The name 'development' is reserved. If omitted or empty, a name is generated automatically. */
		deployment_name?: string | null;
		/** Region in which to deploy the model */
		region?: string | null;
		/** Version of the helm chart to use. */
		llm_version?: string | null;
		/** Configuration specific to the LLM model */
		llm_config?: Record<string, BasetenJsonValue>;
		/** Environment variables for the model */
		environment_variables?: Record<string, BasetenJsonValue>;
		/** Model metadata persisted into model_config */
		model_metadata?: Record<string, BasetenJsonValue> | null;
		/** Autoscaling settings for the model */
		autoscaling_settings?: BasetenUpdateAutoscalingSettingsV1Input | null;
		/** Additional autoscaling configuration (e.g. target in-flight tokens) */
		additional_autoscaling_config?: Record<string, BasetenJsonValue> | null;
		/** User-defined metadata for the deployment */
		metadata?: Record<string, BasetenJsonValue> | null;
		/** Weight configurations for BDN model weight distribution */
		weights?: Array<Record<string, BasetenJsonValue>> | null;
		/** BDN configuration: read-only sealed volume mounts, and Hot Load at /bdn on worker pods */
		bdn?: Record<string, BasetenJsonValue> | null;
		/** Restricts this deployment's egress to the specified FQDNs and IP addresses; an empty block allows none. Requires the organization to have egress restrictions enabled. */
		egress_restrictions?: BasetenEgressRestrictionsV1Input | null;
		/** Runtime configuration for the deployment */
		runtime?: BasetenLLMRuntimeV1Input | null;
		/** Name of the model */
		name: string;
	};
	'llmModels.createDeployment': {
		model_id: string;
		/** Resources allocated to the model */
		resources: Record<string, BasetenJsonValue>;
		/** Name of the deployment, unique within the model. Use only A-Z, a-z, 0-9, '-', '_', and '.'. The name 'development' is reserved. If omitted or empty, a name is generated automatically. */
		deployment_name?: string | null;
		/** Region in which to deploy the model */
		region?: string | null;
		/** Version of the helm chart to use. */
		llm_version?: string | null;
		/** Configuration specific to the LLM model */
		llm_config?: Record<string, BasetenJsonValue>;
		/** Environment variables for the model */
		environment_variables?: Record<string, BasetenJsonValue>;
		/** Model metadata persisted into model_config */
		model_metadata?: Record<string, BasetenJsonValue> | null;
		/** Autoscaling settings for the model */
		autoscaling_settings?: BasetenUpdateAutoscalingSettingsV1Input | null;
		/** Additional autoscaling configuration (e.g. target in-flight tokens) */
		additional_autoscaling_config?: Record<string, BasetenJsonValue> | null;
		/** User-defined metadata for the deployment */
		metadata?: Record<string, BasetenJsonValue> | null;
		/** Weight configurations for BDN model weight distribution */
		weights?: Array<Record<string, BasetenJsonValue>> | null;
		/** BDN configuration: read-only sealed volume mounts, and Hot Load at /bdn on worker pods */
		bdn?: Record<string, BasetenJsonValue> | null;
		/** Restricts this deployment's egress to the specified FQDNs and IP addresses; an empty block allows none. Requires the organization to have egress restrictions enabled. */
		egress_restrictions?: BasetenEgressRestrictionsV1Input | null;
		/** Runtime configuration for the deployment */
		runtime?: BasetenLLMRuntimeV1Input | null;
	};
	'loops.checkpoints.delete': {
		checkpoint_id: string;
	};
	'loops.checkpoints.deploy': {
		/** Sampler checkpoint IDs to deploy together. */
		checkpoint_ids: Array<string>;
		/** Name for the created model. */
		model_name: string;
		/** Instance type ID for the deployment. */
		instance_type_id: string;
		/** Name of the team-scoped secret that supplies HF_TOKEN. */
		hf_secret_name: string;
	};
	'loops.checkpoints.getFiles': {
		checkpoint_id: string;
		/** Max files per page (default 1000). */
		page_size?: number;
		/** Offset into the file list (default 0). */
		page_token?: number;
	};
	'loops.checkpoints.getSource': {
		checkpoint_id: string;
	};
	'loops.checkpoints.list': {
		/** Filter by run ID. Returns all checkpoints saved by the run. */
		run_id?: string | null;
		/** Filter by base model. Returns checkpoints across the caller's runs of this base model. */
		base_model?: string | null;
		/** bt:// URI of a Loops checkpoint. Form: bt://loops:<run_id>/(weights|sampler_weights)/<checkpoint_name>. */
		checkpoint_path?: string | null;
	};
	'loops.checkpoints.setTtl': {
		checkpoint_id: string;
		/** Seconds from now until the checkpoint expires and is deleted, from 3600 (1 hour) to 315360000 (10 years). Null removes the TTL, so the checkpoint never expires. */
		ttl_seconds: number | null;
	};
	'loops.checkpoints.validate': {
		/** bt:// URI of a sampler checkpoint. Form: bt://loops:<run_id>/sampler_weights/<checkpoint_name>. */
		checkpoint_path: string;
		/** Loops run whose sampler will load the checkpoint. The checkpoint must use the run's LoRA config. */
		run_id?: string | null;
	};
	'loops.deployments.deactivate': {
		deployment_id: string;
	};
	'loops.deployments.get': {
		deployment_id: string;
	};
	'loops.deployments.getDebugArchiveFiles': {
		deployment_id: string;
		/** Max files per page (default and maximum 1000). */
		page_size?: number;
		/** Opaque token for the next page. */
		page_token?: string | null;
	};
	'loops.deployments.getLogs': {
		deployment_id: string;
		/** Epoch milliseconds at which to start fetching logs. Defaults to 30 minutes before the end. The window from start to end must not exceed 7 days. */
		start_epoch_millis?: number | null;
		/** Epoch milliseconds at which to stop fetching logs. Defaults to the current time. */
		end_epoch_millis?: number | null;
		/** Sort order for logs */
		direction?: BasetenSortOrderV1Input | null;
		/** Limit of logs to fetch in a single request */
		limit?: number | null;
		/** Minimum log severity to include. Omit to return all log lines, including lines that have no level. Any explicit value returns lines at or above that severity and drops lines without a level. */
		min_level?: BasetenLogLevelV1Input | null;
	};
	'loops.deployments.getMetrics': {
		deployment_id: string;
		/** Epoch millis to end fetching metrics. */
		end_epoch_millis?: number | null;
		/** Epoch millis to start fetching metrics. */
		start_epoch_millis?: number | null;
		/** Resolution of the returned series, in seconds. When omitted, a step is derived from the time range so large windows return fewer points. */
		step_seconds?: number | null;
		/** Unit of time for request-volume metrics, in seconds (e.g. 60 for requests/minute). Defaults to per-second. */
		time_divisor_seconds?: number | null;
	};
	'loops.deployments.list': {
		/** Defaults to the caller's own deployments; pass 'org' to list every deployment in the caller's organization. */
		scope?: string | null;
	};
	'loops.getCapabilities': {
		/** Restrict the response to one model, identified by its HuggingFace repo id. A supported model comes back with its 'enabled' flag and, when false, its 'enablement_details'. Without 'enabled', an empty list means Baseten does not support that model. Omit to list every supported model. */
		model?: string | null;
		/** What the caller intends to run. Defaults to 'rl', the stricter of the two: an RL run needs both a trainer and a sampler, so anything enabled for 'rl' is also enabled for 'sft'. */
		use_case?: BasetenLoopsUseCaseV1Input;
		/** The sequence length the caller intends to train at — the same value they would pass as 'max_seq_len' when creating the run. Models that cannot serve it are reported as not enabled rather than returned with a ceiling the caller cannot use. Omit for the model's highest enabled sequence length. */
		max_seq_len?: number | null;
		/** Pass true to list only the models this workspace can run now, or false for only the ones it cannot. Omit to list both. With 'model', an empty list can also mean the model is supported but filtered out. */
		enabled?: boolean | null;
	};
	'loops.runs.create': {
		/** ID of the Loops session this run belongs to. */
		session_id: string;
		/** Base model ID (e.g. 'Qwen/Qwen3-8B'). */
		base_model: string;
		/** Optional display name for the run. Defaults to the base model name when omitted. */
		name?: string | null;
		/** Maximum prompt length (in tokens) the run must handle. Set this to the longest training example you plan to send. Defaults to the maximum supported by the model configuration. */
		max_seq_len?: number | null;
		/** LoRA rank. */
		lora_rank?: number;
		/** Random seed for reproducibility. */
		seed?: number | null;
		/** Seconds of inactivity before the run scales to zero. Must be between 1 and 3600 (1 hour). Defaults to 900 (15 minutes). */
		scale_down_delay_seconds?: number;
		/** Capacity the trainer runs on. 'standard' is not preempted. 'spot' runs below inference and reaches idle reserved capacity, but the run is stopped if its GPUs are reclaimed and cannot be resumed. */
		availability_model?: BasetenAvailabilityModelV1Input;
		/** Number of data-parallel trainer replicas. Each replica is one full copy of the model's preset node group, so the trainer deployment runs (preset node_count * replicas) nodes (e.g. replicas=4 on a 4-node preset → 16 nodes, 4 DP workers). Must be a positive integer. Defaults to 1. */
		replicas?: number;
		/** Optional bt:// URI of an existing checkpoint to load weights from on startup. Form: bt://loops:<run_id>/weights/<checkpoint_name>. */
		path?: string | null;
		/** Optional ID of a prior Loops run whose trainer and/or sampler should be reused for this run instead of provisioning fresh. The prior run must use the same base model and belong to the same team. */
		reuse_from_run_id?: string | null;
		/** Optional ID of a prior Loops session whose trainer and/or sampler should be reused for this run. Deprecated in favor of reuse_from_run_id. */
		reuse_from_session_id?: string | null;
		/** Optional checkpoint to start training from instead of the base model's weights: a Hugging Face repo (hf://<org>/<repo>[@<revision>]), an object store path (s3://, gs://, r2://, cw://, or azure://), or a full Baseten Training checkpoint in the run's team (bt://<project>@<job_id>/<checkpoint>,… */
		base_checkpoint?: string | null;
		/** Optional credentials that read base_checkpoint. Only CUSTOM_SECRET is supported: set auth_secret_name to the team secret that holds a Hugging Face token for a Hugging Face repo, or the credentials for an object store. A Baseten Training checkpoint takes no auth. The run, its samplers, resumed… */
		base_checkpoint_auth?: BasetenTrainingWeightAuthV1Input | null;
		/** Number of replicas the run's sampler runs, applied as both its minimum and maximum. Must be at least 1. If omitted, a new sampler uses the platform defaults and a sampler reused from an earlier run keeps its settings. A run that already has a sampler keeps it unchanged. When the run ends, its… */
		sampler_num_replicas?: number | null;
	};
	'loops.runs.deactivate': {
		run_id: string;
	};
	'loops.runs.delete': {
		run_id: string;
	};
	'loops.runs.get': {
		run_id: string;
	};
	'loops.runs.list': {
		/** Filter by run ID. */
		run_id?: string | null;
		/** Filter runs by base model name. */
		base_model?: string | null;
		/** Filter runs by the session that created them. An unknown or inaccessible session returns an empty list. */
		session_id?: string | null;
		/** Defaults to the caller's own runs; pass 'org' to list every run in the caller's organization. */
		scope?: string | null;
	};
	'loops.samplers.create': {
		/** Capacity the sampler runs on. 'spot' allows preemption when its GPUs are reclaimed. Defaults to 'standard' for standalone samplers. Paired samplers inherit their run's availability model; an explicit value must match it. */
		availability_model?: BasetenAvailabilityModelV1Input | null;
		/** ID of the Loops session this sampler belongs to. */
		session_id: string;
		/** Base model ID for a standalone sampler (for example, a baseline). */
		base_model?: string | null;
		/** ID of an existing run to attach this sampler to. When set, the sampler is paired to the run and weight-syncs from its trainer, and base_model is inherited from the run. Omit to create a standalone sampler. */
		run_id?: string | null;
		/** Maximum prompt length (in tokens) the sampler must handle. Set this to the longest prompt you plan to send. */
		max_seq_length?: number | null;
		/** bt:// URI of an existing sampler checkpoint to serve. Form: bt://loops:<run_id>/sampler_weights/<checkpoint_name>. */
		model_path?: string | null;
		/** Optional ID of a prior Loops session to reuse a trainer and/or sampler from. Deprecated. */
		reuse_from_session_id?: string | null;
		/** Number of replicas the sampler runs, applied as both its minimum and maximum. Must be at least 1. If omitted, a new sampler uses the platform defaults and a paired sampler reused from an earlier run keeps its settings. A run that already has a sampler keeps it unchanged, and when a run ends, its… */
		num_replicas?: number | null;
		/** Choose where this runs. 'default' lets Baseten choose. 'serverless' runs on Baseten's shared capacity, and fails instead of falling back when shared capacity can't serve the request. 'dedicated' gives it its own deployment, which you size and pay for. Standalone samplers only: a run's sampler… */
		scope?: BasetenLoopsPlacementScopeV1Input;
	};
	'loops.samplers.deactivate': {
		sampler_id: string;
	};
	'loops.samplers.get': {
		sampler_id: string;
	};
	'loops.samplers.list': {
		/** Filter samplers by the session that created them. An unknown or inaccessible session returns an empty list. */
		session_id?: string | null;
		/** Defaults to the caller's own samplers; pass 'org' to include samplers owned by other users in the caller's organization. */
		scope?: string | null;
	};
	'loops.sessions.create': Record<string, never>;
	'loops.sessions.get': {
		session_id: string;
	};
	'loops.trainers.create': {
		/** ID of the Loops session this run belongs to. */
		session_id: string;
		/** Base model ID (e.g. 'Qwen/Qwen3-8B'). */
		base_model: string;
		/** Optional display name for the run. Defaults to the base model name when omitted. */
		name?: string | null;
		/** Maximum prompt length (in tokens) the run must handle. Set this to the longest training example you plan to send. Defaults to the maximum supported by the model configuration. */
		max_seq_len?: number | null;
		/** LoRA rank. */
		lora_rank?: number;
		/** Random seed for reproducibility. */
		seed?: number | null;
		/** Seconds of inactivity before the run scales to zero. Must be between 1 and 3600 (1 hour). Defaults to 900 (15 minutes). */
		scale_down_delay_seconds?: number;
		/** Capacity the trainer runs on. 'standard' is not preempted. 'spot' runs below inference and reaches idle reserved capacity, but the run is stopped if its GPUs are reclaimed and cannot be resumed. */
		availability_model?: BasetenAvailabilityModelV1Input;
		/** Number of data-parallel trainer replicas. Each replica is one full copy of the model's preset node group, so the trainer deployment runs (preset node_count * replicas) nodes (e.g. replicas=4 on a 4-node preset → 16 nodes, 4 DP workers). Must be a positive integer. Defaults to 1. */
		replicas?: number;
		/** Optional bt:// URI of an existing checkpoint to load weights from on startup. Form: bt://loops:<run_id>/weights/<checkpoint_name>. */
		path?: string | null;
		/** Optional ID of a prior Loops run whose trainer and/or sampler should be reused for this run instead of provisioning fresh. The prior run must use the same base model and belong to the same team. */
		reuse_from_run_id?: string | null;
		/** Optional ID of a prior Loops session whose trainer and/or sampler should be reused for this run. Deprecated in favor of reuse_from_run_id. */
		reuse_from_session_id?: string | null;
		/** Optional checkpoint to start training from instead of the base model's weights: a Hugging Face repo (hf://<org>/<repo>[@<revision>]), an object store path (s3://, gs://, r2://, cw://, or azure://), or a full Baseten Training checkpoint in the run's team (bt://<project>@<job_id>/<checkpoint>,… */
		base_checkpoint?: string | null;
		/** Optional credentials that read base_checkpoint. Only CUSTOM_SECRET is supported: set auth_secret_name to the team secret that holds a Hugging Face token for a Hugging Face repo, or the credentials for an object store. A Baseten Training checkpoint takes no auth. The run, its samplers, resumed… */
		base_checkpoint_auth?: BasetenTrainingWeightAuthV1Input | null;
		/** Choose where this runs. 'default' lets Baseten choose. 'serverless' runs on Baseten's shared capacity, and fails instead of falling back when shared capacity can't serve the request. 'dedicated' gives it its own deployment, which you size and pay for. */
		scope?: BasetenLoopsPlacementScopeV1Input;
	};
	'loops.userConfig.get': Record<string, never>;
	'loops.userConfig.update': {
		/** Ordered list of GPU types for trainer deployments, highest priority first. Send a list to set; send null to clear (inherit org allowlist); omit to leave unchanged. Empty list is rejected. */
		trainer_accelerator_priority?: Array<string> | null;
		/** Ordered list of GPU types for sampler deployments, highest priority first. Send a list to set; send null to clear (inherit org allowlist); omit to leave unchanged. Empty list is rejected. */
		sampler_accelerator_priority?: Array<string> | null;
	};
	'modelApis.get': {
		model_api_name: string;
		/** Select teams for added-model details, repeated once per team. Defaults to all teams where you can invoke Model APIs. Any unauthorized team causes a 403. */
		team_ids?: Array<string>;
	};
	'modelApis.getMetrics': {
		model_api_name: string;
		/** 'CURRENT': a single instantaneous snapshot at now; start/end must be omitted. 'SUMMARY': a single value set aggregating the whole window. 'SERIES': evenly-spaced value sets across the window, with the step derived from the window duration. */
		mode?: BasetenMetricModeV1Input;
		/** Epoch millis timestamp to start fetching metrics. Defaults to one hour before the end. */
		start_epoch_millis?: number | null;
		/** Epoch millis timestamp to end fetching metrics. Defaults to the current time. The window between start and end must not exceed 7 days. */
		end_epoch_millis?: number | null;
		/** Names of the metrics to return; see https://docs.baseten.co/observability/export-metrics/supported-metrics for the available names. When omitted, a default set is returned: baseten_model_api_inference_requests_total, baseten_model_api_incoming_inference_requests_total, and… */
		metrics?: Array<string>;
		/** Return only metrics for these teams, repeated once per team. Defaults to all teams you can manage. Any unauthorized team causes a 403. */
		team_ids?: Array<string>;
	};
	'modelApis.getUsage': {
		/** Start of the query range (ISO 8601, UTC), inclusive. Snapped down to the start of its bucket. Required on the first page, and ignored when you pass a cursor. */
		start_time?: string | null;
		/** End of the query range (ISO 8601, UTC), exclusive. Defaults to the current time. */
		end_time?: string | null;
		/** Width of each time bucket: 1m, 1h, or 1d. Defaults to 1d. */
		bucket_width?: BasetenBucketWidthInput;
		/** Dimensions to break usage down by, repeated once per dimension: api_key, user, model, or team. Defaults to model. */
		group_by?: Array<BasetenUsageDimensionV1Input>;
		/** Return only usage for these API key prefixes, repeated once per prefix. */
		api_keys?: Array<string>;
		/** Return only usage attributed to these user IDs, repeated once per ID. */
		user_ids?: Array<string>;
		/** Return only usage for these models, repeated once per model. */
		models?: Array<string>;
		/** Return only usage for these teams, repeated once per team. Defaults to all teams you can manage. */
		team_ids?: Array<string>;
		/** Number of time buckets to return. Defaults and maximums depend on bucket_width: 1d defaults to 7 and allows 31, 1h defaults to 24 and allows 168, 1m defaults to 60 and allows 1440. */
		limit?: number | null;
		/** Opaque cursor from the pagination.cursor field of a previous response */
		cursor?: string | null;
	};
	'modelApis.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Select teams for added-model details, filtering, and ordering, repeated once per team. Defaults to all teams where you can invoke Model APIs. Any unauthorized team causes a 403. */
		team_ids?: Array<string>;
		/** When true, restrict the result to Model APIs added by any team where you can invoke Model APIs. Explicit team_ids narrow this to the selected teams. Defaults to the full visible catalog. */
		added_only?: boolean;
	};
	'models.create': {
		/** Where the new model is created from. */
		source:
			| BasetenLibraryListingSourceV1Input
			| BasetenModelArchiveSourceV1Input;
	};
	'models.delete': {
		model_id: string;
	};
	'models.get': {
		model_id: string;
	};
	'models.getAuditLogs': {
		model_id: string;
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of entries to return per page. Defaults to 20, and must be between 1 and 200. */
		limit?: number;
		/** Sort order by the time the action occurred. Defaults to DESC (newest first). Ignored when paginating with a cursor. */
		direction?: BasetenAuditLogSortDirectionV1Input;
		/** Case-insensitive substring matched against resource names and IDs in the entry. */
		search?: string | null;
		/** When set, returns only entries whose event type falls in one of these groups. */
		event_type_groups?: Array<BasetenAuditLogEventTypeGroupV1Input>;
		/** When set, returns only entries whose acting user is one of these IDs. */
		user_ids?: Array<string>;
		/** When set, returns only entries referencing one of these model deployment IDs. */
		deployment_ids?: Array<string>;
		/** When set, returns only entries referencing one of these chain deployment IDs. */
		chain_deployment_ids?: Array<string>;
		/** When set, returns only entries for one of these environments. */
		environment_names?: Array<string>;
		/** When set, returns only entries issued from one of these surfaces. */
		sources?: Array<BasetenAuditLogSourceV1Input>;
		/** Epoch milliseconds for the start of the window. Defaults to the beginning of the audit-log history. */
		start_epoch_millis?: number | null;
		/** Epoch milliseconds for the end of the window. Defaults to the current time. */
		end_epoch_millis?: number | null;
	};
	'models.list': {
		/** When set, returns only models with this exact name, if any. On a team-scoped route this matches at most one model; on the org-wide route it may match models in multiple teams, since names are unique only within a team. */
		name?: string | null;
	};
	'models.prepareUpload': {
		/** Deployment-level payload, identical to the payload sent at commit. */
		deployment: BasetenDeploymentArchivePayloadV1Input;
		/** Set to validate a new-model push. Exactly one of `name` or `model_id` is required. */
		name?: string | null;
		/** Team the new model will belong to. Only valid when `name` is set; defaults to the organization's default team when omitted. Must not be set when `model_id` is set (the existing model already has a team). */
		team_id?: string | null;
		/** Set to validate an add-deployment push to an existing model. Exactly one of `name` or `model_id` is required. */
		model_id?: string | null;
		/** If true, validate the payload only and do not issue upload credentials. The response sets `creds`, `s3_bucket`, and `s3_key` to `null`. */
		dry_run?: boolean;
	};
	'models.update': {
		model_id: string;
		/** New name for the model, unique within its team. Renaming does not change the model ID, endpoints, or deployments. Pushes that still use the old model_name create another model or target a model that now uses that name, so update config.yaml after renaming. */
		name?: string | null;
	};
	'organization.get': Record<string, never>;
	'organization.update': {
		/** Whether members can create new personal API keys. Null is not accepted. */
		allow_personal_api_keys?: boolean | null;
		/** Whether new team and organization API keys can be created. Null is not accepted. */
		allow_service_account_api_keys?: boolean | null;
		/** Whether team admins create, change, and delete their team's custom roles. Needs `access.role.write` for the organization. Null is not accepted. */
		allow_team_admins_to_manage_roles?: boolean | null;
	};
	'regions.list': Record<string, never>;
	'sandboxes.create': {
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** When true, return the existing live sandbox with this name or recreate it if it is failed, terminated, or being deleted. The server handles concurrent creation and deletion races with a bounded wait; persistent contention returns a conflict. Requires name. Existing configuration is preserved.… */
		create_if_not_exists?: boolean;
		/** Optional unique sandbox name. Generated by the server when omitted; immutable after creation. */
		name?: string;
		/** Lifecycle configuration controlling automatic sandbox deletion based on idle time, max age, or specific dates */
		lifecycle?: BasetenSandboxLifecycleV1Input;
		/** Region where the sandbox runs (for example us-pdx-1 or eu-lon-1). When omitted at creation, the default sandbox region is used. */
		region?: string;
		/** Environment variables injected into the sandbox. */
		envs?: Array<BasetenSandboxEnvV1Input>;
		/** Image reference including its tag. Defaults to baseten/base-image:latest, the built-in sandbox execution API. This image is available directly without building, pushing, or listing images through GET /v1/sandboxes/images. */
		image?: string;
		/** Memory allocation in megabytes. Must be between 1024 and 262144. Defaults to 4096, or to 8192 MB per vCPU (a 1:8 ratio) when only cpu is set, capped at the account's memory quota. When cpu is omitted, memory also determines the CPU allocation (by default 2048 MB = 1 vCPU, 4096 MB = 2, 8192 MB =… */
		memory?: number;
		/** Optional number of vCPUs, a whole number between 1 and 32. When omitted, the CPU allocation is derived from memory. When set, memory must be between 1024 and 8192 megabytes per vCPU (a ratio from 1:1 to 1:8), and cpu must not exceed the account's per-sandbox cpu quota. A value equal to the… */
		cpu?: number;
		/** Filesystem configuration. Set at creation only. */
		filesystem?: BasetenSandboxFilesystemV1Input;
		/** Volumes mounted in the sandbox. Set at creation only. */
		volumes?: Array<BasetenSandboxVolumeAttachmentV1Input>;
		/** Set of ports for a resource */
		ports?: BasetenSandboxPortsV1Input;
		/** Caller-owned identifier for external lookups. Max 64 chars, alphanumeric + dash. */
		external_id?: string;
		/** Key-value pairs for organizing and filtering resources. Labels can be used to categorize resources by environment, project, team, or any custom taxonomy. */
		labels?: BasetenSandboxMetadataLabelsV1Input;
	};
	'sandboxes.createAccessToken': {
		/** What the token should grant access to. Only `sandboxes` is supported today; the token then authenticates against the sandbox API. */
		scopes: Array<BasetenTokenScopeV1Input>;
	};
	'sandboxes.delete': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.get': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Reveal environment variable values for workspace administrators. Defaults to false. Callers without the admin role receive masked values even when true. */
		show_secrets?: boolean;
	};
	'sandboxes.getConfiguration': Record<string, never>;
	'sandboxes.getLogs': {
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		start_time: string;
		end_time: string;
		limit?: number;
		/** Opaque next_cursor from the previous page. Omit for the first page. */
		cursor?: string;
	};
	'sandboxes.getMetrics': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Defaults to CURRENT, which rejects start_epoch_millis and end_epoch_millis. SERIES uses a server-selected step of 30 seconds up to 2 hours, 60 seconds up to 1 day, 600 seconds up to 3 days, and 3600 seconds beyond 3 days. */
		mode?: BasetenSandboxMetricModeV1Input;
		/** Unix milliseconds. Defaults to one hour before end; SERIES snaps outward. */
		start_epoch_millis?: number;
		/** Exclusive end in Unix milliseconds, default now. Maximum aligned window is 7 days. */
		end_epoch_millis?: number;
		/** Metric names in response order. Omit to request all three signals. */
		metrics?: Array<BasetenSandboxMetricNameV1Input>;
	};
	'sandboxes.images.cleanup': {
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.images.delete': {
		/** Image repository name. */
		image_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.images.get': {
		/** Image repository name. */
		image_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.images.getBuildLogs': {
		/** Image repository name. */
		image_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Inclusive RFC 3339 start time. Defaults to 24 hours before end_time. */
		start_time?: string;
		/** RFC 3339 end time. Defaults to the current time. */
		end_time?: string;
		/** Maximum number of log entries to return. */
		limit?: number;
		/** Number of log entries to skip. Narrow the time range beyond 10000 entries. */
		offset?: number;
	};
	'sandboxes.images.list': {
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Opaque cursor from the previous page; omit for the first page. */
		cursor?: string;
		/** Maximum number of items to return. */
		limit?: number;
		/** Sort by repository name or creation time: name:asc, name:desc, createdAt:asc, or createdAt:desc. Keep the same sort when following a cursor. */
		sort?: string;
		/** Case-sensitive repository name prefix. Search is applied before pagination. */
		q?: string;
	};
	'sandboxes.images.listLibrary': Record<string, never>;
	'sandboxes.images.push': {
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Target image repository name. Reusing a name pushes a new version to the existing repository. */
		name: string;
		/** Optional source registry image reference including a registry hostname. When omitted, the response provides an archive upload URL. The uploaded ZIP archive must not exceed 5 GB. */
		image?: string;
		/** Optional serialized registry authentication configuration for importing a private image. Used only when image is supplied; never returned. */
		docker_config?: string;
		/** Memory in megabytes of the temporary environment that builds the source archive or imports the registry image. Omit it to use the default size. Does not change the memory of sandboxes created from the image. */
		memory?: number;
		/** Scratch disk in megabytes attached to the temporary build environment for intermediate layers. Set it for large images that run out of space while building or importing. 0 builds in memory, which is the default. Teams with HIPAA compliance enabled accept only 0. */
		volume?: number;
	};
	'sandboxes.images.tags.delete': {
		/** Image repository name. */
		image_name: string;
		/** Image tag name. */
		tag_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.images.tags.list': {
		/** Image repository name. */
		image_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Opaque cursor from the previous page; omit for the first page. */
		cursor?: string;
		/** Maximum number of items to return. */
		limit?: number;
		/** Sort by tag name: name:asc or name:desc. Keep the same sort when following a cursor. */
		sort?: string;
		/** Case-sensitive tag name prefix. Cannot be combined with name. Forces ascending name order. */
		q?: string;
		/** Exact tag name. Cannot be combined with q. Forces ascending name order. */
		name?: string;
	};
	'sandboxes.list': {
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Opaque cursor from the previous page; omit for the first page. */
		cursor?: string;
		/** Maximum number of items to return. */
		limit?: number;
		/** Search indexed sandbox names and labels. Search is applied before pagination. */
		q?: string;
		/** Deployment statuses. Repeat the query parameter for each status, for example status=DEPLOYED&status=FAILED. Unknown values are rejected. Cannot be combined with external_id. */
		status?: Array<string>;
		/** Filter by a caller-owned external identifier. Cannot be combined with status. */
		external_id?: string;
	};
	'sandboxes.previews.create': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Whether the URL is reachable without a preview token. Defaults to false on creation; a PATCH without it keeps the current value. */
		public?: boolean;
		/** Headers added to every response served by the preview, for example CORS headers. */
		response_headers?: BasetenSandboxPreviewHeadersV1Input;
		/** Headers added to every request forwarded to the sandbox, for example an Authorization header expected by the application. Responses return each name with the value "****", except a GET with show_secrets=true by a workspace administrator. Sending "****" back as a value returns 400. A PATCH… */
		request_headers?: BasetenSandboxPreviewHeadersV1Input;
		/** Time at which the preview is deleted. Must be in the future. */
		expires_at?: string;
		ttl?: BasetenSandboxPreviewTtlV1Input;
		/** When true, return the existing preview with this name instead of failing with a conflict. Without name, the name is public-<port> or private-<port>, so the same port and visibility return the same preview. Existing configuration is preserved. Defaults to false when omitted. */
		create_if_not_exists?: boolean;
		/** Preview name, unique within the sandbox. When omitted, generated from the sandbox name and port, or public-<port> or private-<port> when create_if_not_exists is true. */
		name?: string;
		/** Sandbox port to expose. */
		port: number;
	};
	'sandboxes.previews.delete': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Preview name returned by creation. */
		preview_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.previews.get': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Preview name returned by creation. */
		preview_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Reveal request header values for workspace administrators, for example to change one header and send the full set back in a PATCH. Defaults to false. Callers without the admin role receive masked values even when true. */
		show_secrets?: boolean;
	};
	'sandboxes.previews.list': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Opaque cursor from the previous page; omit for the first page. */
		cursor?: string;
		/** Maximum number of items to return. */
		limit?: number;
	};
	'sandboxes.previews.tokens.create': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Preview name returned by creation. */
		preview_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** When true, may return an existing unexpired token of this preview that stays valid at least until expires_at instead of creating a new one. A token created a moment earlier may not be found yet, in which case a new token is created. Defaults to false when omitted. */
		create_if_not_exists?: boolean;
		/** Time at which the token stops working. Must be in the future. */
		expires_at: string;
	};
	'sandboxes.previews.tokens.delete': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Preview name returned by creation. */
		preview_name: string;
		/** Token name returned by creation. */
		token_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.previews.tokens.list': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Preview name returned by creation. */
		preview_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Opaque cursor from the previous page; omit for the first page. */
		cursor?: string;
		/** Maximum number of items to return. */
		limit?: number;
	};
	'sandboxes.previews.update': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Preview name returned by creation. */
		preview_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Whether the URL is reachable without a preview token. Defaults to false on creation; a PATCH without it keeps the current value. */
		public?: boolean;
		/** Headers added to every response served by the preview, for example CORS headers. */
		response_headers?: BasetenSandboxPreviewHeadersV1Input;
		/** Headers added to every request forwarded to the sandbox, for example an Authorization header expected by the application. Responses return each name with the value "****", except a GET with show_secrets=true by a workspace administrator. Sending "****" back as a value returns 400. A PATCH… */
		request_headers?: BasetenSandboxPreviewHeadersV1Input;
		/** Time at which the preview is deleted. Must be in the future. */
		expires_at?: string;
		ttl?: BasetenSandboxPreviewTtlV1Input;
	};
	'sandboxes.update': {
		/** Immutable sandbox name returned by creation. */
		sandbox_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Lifecycle configuration controlling automatic sandbox deletion based on idle time, max age, or specific dates */
		lifecycle?: BasetenSandboxLifecycleV1Input;
		/** Environment variables injected into the sandbox. */
		envs?: Array<BasetenSandboxEnvV1Input>;
		/** Caller-owned identifier for external lookups. Max 64 chars, alphanumeric + dash. */
		external_id?: string;
		/** Key-value pairs for organizing and filtering resources. Labels can be used to categorize resources by environment, project, team, or any custom taxonomy. */
		labels?: BasetenSandboxMetadataLabelsV1Input;
	};
	'sandboxes.volumes.create': {
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Volume name, unique in the team. Generated when omitted. */
		name?: string;
		/** Capacity, as a size (e.g. "10Gi", "512Mi") or a number of Mi (e.g. 1024). Can grow later, never shrink. */
		size: string | number;
		/** Region of the volume. Defaults to the default sandbox region. Sandboxes mounting it must be in the same region. */
		region?: string;
		labels?: BasetenSandboxMetadataLabelsV1Input;
	};
	'sandboxes.volumes.delete': {
		/** Volume name returned by creation. */
		volume_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.volumes.get': {
		/** Volume name returned by creation. */
		volume_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
	};
	'sandboxes.volumes.list': {
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** Opaque cursor from the previous page; omit for the first page. */
		cursor?: string;
		/** Maximum number of items to return. */
		limit?: number;
		/** Search volume names. Search is applied before pagination. */
		q?: string;
		/** Volume statuses. Repeat the query parameter for each status, for example status=DEPLOYED&status=FAILED. Unknown values are rejected. */
		status?: Array<BasetenSandboxVolumeStatusV1Input>;
	};
	'sandboxes.volumes.update': {
		/** Volume name returned by creation. */
		volume_name: string;
		/** Optional team ID. Must match X-Team-Id when both are supplied. If neither selector is supplied, defaults to the caller's only accessible team. Callers with multiple accessible teams must select a team. Requests without access to any team are forbidden. */
		team_id?: string;
		/** New capacity, as a size (e.g. "20Gi") or a number of Mi, greater than or equal to the current size. */
		size?: string | number;
		/** Labels replacing all current labels, not merged with them. Omit to keep them. */
		labels?: BasetenSandboxMetadataLabelsV1Input;
	};
	'secrets.delete': {
		secret_name: string;
	};
	'secrets.list': Record<string, never>;
	'secrets.upsert': {
		/** Name of the new or existing secret */
		name: string;
		/** Value of the secret */
		value: string;
	};
	'serviceAccounts.create': {
		/** Name, unique in the organization. Can be changed later. */
		name: string;
		/** Optional description, up to 1,024 characters */
		description?: string | null;
		/** The team that owns the account. Omit for an organization account. Can't be changed. */
		team_id?: string | null;
		/** What the service account may do. Can be changed later. Temporary; may be removed once fine-grained access control is available. */
		preset_permissions: BasetenServiceAccountPresetPermissionsRequestV1Input;
	};
	'serviceAccounts.delete': {
		service_account_id: string;
	};
	'serviceAccounts.get': {
		service_account_id: string;
	};
	'serviceAccounts.getAccess': {
		service_account_id: string;
	};
	'serviceAccounts.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Only the account with this name, ignoring case */
		name?: string | null;
		/** Only this team's accounts */
		team_id?: string | null;
		/** Only disabled or enabled accounts */
		disabled?: boolean | null;
	};
	'serviceAccounts.update': {
		service_account_id: string;
		/** Name, unique in the organization */
		name?: string | null;
		/** Description, up to 1,024 characters; null clears it */
		description?: string | null;
		/** Disable the account to stop it being used, or enable it again. Disabling the account permanently revokes its access tokens. */
		disabled?: boolean | null;
		/** Replaces the account's access as a whole. Temporary; may be removed once fine-grained access control is available. */
		preset_permissions?: BasetenServiceAccountPresetPermissionsRequestV1Input | null;
	};
	'teams.createApiKey': {
		team_id: string;
		/** Optional name for the API key */
		name?: string | null;
		/** Type of the API key. */
		type: BasetenAPIKeyCategoryInput;
		/** List of model IDs to scope the API key to, only present if type is 'WORKSPACE_EXPORT_METRICS' or 'WORKSPACE_INVOKE' */
		model_ids?: Array<string> | null;
		/** Expiration time in UTC. Must be in the future. Personal keys must expire within 90 days, or sooner if your organization sets a lower limit. Team and organization keys require an expiration within your organization's limit when one is set; otherwise they may omit it or use null. Organization… */
		expires_at?: string | null;
	};
	'teams.environmentGroups.get': {
		team_id: string;
		env_name: string;
	};
	'teams.environmentGroups.list': {
		team_id: string;
	};
	'teams.environmentGroups.update': {
		team_id: string;
		env_name: string;
		/** Manage-access settings to apply. Omit to leave manage access unchanged. */
		manage_access?: BasetenUpdateEnvironmentGroupManageAccessV1Input | null;
	};
	'teams.get': {
		team_id: string;
	};
	'teams.list': {
		/** When set, returns only the team with this exact name, if any. */
		name?: string | null;
	};
	'teams.llmModels.create': {
		team_id: string;
		/** Resources allocated to the model */
		resources: Record<string, BasetenJsonValue>;
		/** Name of the deployment, unique within the model. Use only A-Z, a-z, 0-9, '-', '_', and '.'. The name 'development' is reserved. If omitted or empty, a name is generated automatically. */
		deployment_name?: string | null;
		/** Region in which to deploy the model */
		region?: string | null;
		/** Version of the helm chart to use. */
		llm_version?: string | null;
		/** Configuration specific to the LLM model */
		llm_config?: Record<string, BasetenJsonValue>;
		/** Environment variables for the model */
		environment_variables?: Record<string, BasetenJsonValue>;
		/** Model metadata persisted into model_config */
		model_metadata?: Record<string, BasetenJsonValue> | null;
		/** Autoscaling settings for the model */
		autoscaling_settings?: BasetenUpdateAutoscalingSettingsV1Input | null;
		/** Additional autoscaling configuration (e.g. target in-flight tokens) */
		additional_autoscaling_config?: Record<string, BasetenJsonValue> | null;
		/** User-defined metadata for the deployment */
		metadata?: Record<string, BasetenJsonValue> | null;
		/** Weight configurations for BDN model weight distribution */
		weights?: Array<Record<string, BasetenJsonValue>> | null;
		/** BDN configuration: read-only sealed volume mounts, and Hot Load at /bdn on worker pods */
		bdn?: Record<string, BasetenJsonValue> | null;
		/** Restricts this deployment's egress to the specified FQDNs and IP addresses; an empty block allows none. Requires the organization to have egress restrictions enabled. */
		egress_restrictions?: BasetenEgressRestrictionsV1Input | null;
		/** Runtime configuration for the deployment */
		runtime?: BasetenLLMRuntimeV1Input | null;
		/** Name of the model */
		name: string;
	};
	'teams.loops.runs.create': {
		team_id: string;
		/** ID of the Loops session this run belongs to. */
		session_id: string;
		/** Base model ID (e.g. 'Qwen/Qwen3-8B'). */
		base_model: string;
		/** Optional display name for the run. Defaults to the base model name when omitted. */
		name?: string | null;
		/** Maximum prompt length (in tokens) the run must handle. Set this to the longest training example you plan to send. Defaults to the maximum supported by the model configuration. */
		max_seq_len?: number | null;
		/** LoRA rank. */
		lora_rank?: number;
		/** Random seed for reproducibility. */
		seed?: number | null;
		/** Seconds of inactivity before the run scales to zero. Must be between 1 and 3600 (1 hour). Defaults to 900 (15 minutes). */
		scale_down_delay_seconds?: number;
		/** Capacity the trainer runs on. 'standard' is not preempted. 'spot' runs below inference and reaches idle reserved capacity, but the run is stopped if its GPUs are reclaimed and cannot be resumed. */
		availability_model?: BasetenAvailabilityModelV1Input;
		/** Number of data-parallel trainer replicas. Each replica is one full copy of the model's preset node group, so the trainer deployment runs (preset node_count * replicas) nodes (e.g. replicas=4 on a 4-node preset → 16 nodes, 4 DP workers). Must be a positive integer. Defaults to 1. */
		replicas?: number;
		/** Optional bt:// URI of an existing checkpoint to load weights from on startup. Form: bt://loops:<run_id>/weights/<checkpoint_name>. */
		path?: string | null;
		/** Optional ID of a prior Loops run whose trainer and/or sampler should be reused for this run instead of provisioning fresh. The prior run must use the same base model and belong to the same team. */
		reuse_from_run_id?: string | null;
		/** Optional ID of a prior Loops session whose trainer and/or sampler should be reused for this run. Deprecated in favor of reuse_from_run_id. */
		reuse_from_session_id?: string | null;
		/** Optional checkpoint to start training from instead of the base model's weights: a Hugging Face repo (hf://<org>/<repo>[@<revision>]), an object store path (s3://, gs://, r2://, cw://, or azure://), or a full Baseten Training checkpoint in the run's team (bt://<project>@<job_id>/<checkpoint>,… */
		base_checkpoint?: string | null;
		/** Optional credentials that read base_checkpoint. Only CUSTOM_SECRET is supported: set auth_secret_name to the team secret that holds a Hugging Face token for a Hugging Face repo, or the credentials for an object store. A Baseten Training checkpoint takes no auth. The run, its samplers, resumed… */
		base_checkpoint_auth?: BasetenTrainingWeightAuthV1Input | null;
		/** Number of replicas the run's sampler runs, applied as both its minimum and maximum. Must be at least 1. If omitted, a new sampler uses the platform defaults and a sampler reused from an earlier run keeps its settings. A run that already has a sampler keeps it unchanged. When the run ends, its… */
		sampler_num_replicas?: number | null;
	};
	'teams.loops.runs.list': {
		team_id: string;
		/** Filter by run ID. */
		run_id?: string | null;
		/** Filter runs by base model name. */
		base_model?: string | null;
		/** Filter runs by the session that created them. An unknown or inaccessible session returns an empty list. */
		session_id?: string | null;
		/** Defaults to the caller's own runs; pass 'org' to list every run in the caller's organization. */
		scope?: string | null;
	};
	'teams.loops.samplers.create': {
		team_id: string;
		/** Capacity the sampler runs on. 'spot' allows preemption when its GPUs are reclaimed. Defaults to 'standard' for standalone samplers. Paired samplers inherit their run's availability model; an explicit value must match it. */
		availability_model?: BasetenAvailabilityModelV1Input | null;
		/** ID of the Loops session this sampler belongs to. */
		session_id: string;
		/** Base model ID for a standalone sampler (for example, a baseline). */
		base_model?: string | null;
		/** ID of an existing run to attach this sampler to. When set, the sampler is paired to the run and weight-syncs from its trainer, and base_model is inherited from the run. Omit to create a standalone sampler. */
		run_id?: string | null;
		/** Maximum prompt length (in tokens) the sampler must handle. Set this to the longest prompt you plan to send. */
		max_seq_length?: number | null;
		/** bt:// URI of an existing sampler checkpoint to serve. Form: bt://loops:<run_id>/sampler_weights/<checkpoint_name>. */
		model_path?: string | null;
		/** Optional ID of a prior Loops session to reuse a trainer and/or sampler from. Deprecated. */
		reuse_from_session_id?: string | null;
		/** Number of replicas the sampler runs, applied as both its minimum and maximum. Must be at least 1. If omitted, a new sampler uses the platform defaults and a paired sampler reused from an earlier run keeps its settings. A run that already has a sampler keeps it unchanged, and when a run ends, its… */
		num_replicas?: number | null;
		/** Choose where this runs. 'default' lets Baseten choose. 'serverless' runs on Baseten's shared capacity, and fails instead of falling back when shared capacity can't serve the request. 'dedicated' gives it its own deployment, which you size and pay for. Standalone samplers only: a run's sampler… */
		scope?: BasetenLoopsPlacementScopeV1Input;
	};
	'teams.loops.samplers.list': {
		team_id: string;
		/** Filter samplers by the session that created them. An unknown or inaccessible session returns an empty list. */
		session_id?: string | null;
		/** Defaults to the caller's own samplers; pass 'org' to include samplers owned by other users in the caller's organization. */
		scope?: string | null;
	};
	'teams.loops.sessions.create': {
		team_id: string;
	};
	'teams.loops.trainers.create': {
		team_id: string;
		/** ID of the Loops session this run belongs to. */
		session_id: string;
		/** Base model ID (e.g. 'Qwen/Qwen3-8B'). */
		base_model: string;
		/** Optional display name for the run. Defaults to the base model name when omitted. */
		name?: string | null;
		/** Maximum prompt length (in tokens) the run must handle. Set this to the longest training example you plan to send. Defaults to the maximum supported by the model configuration. */
		max_seq_len?: number | null;
		/** LoRA rank. */
		lora_rank?: number;
		/** Random seed for reproducibility. */
		seed?: number | null;
		/** Seconds of inactivity before the run scales to zero. Must be between 1 and 3600 (1 hour). Defaults to 900 (15 minutes). */
		scale_down_delay_seconds?: number;
		/** Capacity the trainer runs on. 'standard' is not preempted. 'spot' runs below inference and reaches idle reserved capacity, but the run is stopped if its GPUs are reclaimed and cannot be resumed. */
		availability_model?: BasetenAvailabilityModelV1Input;
		/** Number of data-parallel trainer replicas. Each replica is one full copy of the model's preset node group, so the trainer deployment runs (preset node_count * replicas) nodes (e.g. replicas=4 on a 4-node preset → 16 nodes, 4 DP workers). Must be a positive integer. Defaults to 1. */
		replicas?: number;
		/** Optional bt:// URI of an existing checkpoint to load weights from on startup. Form: bt://loops:<run_id>/weights/<checkpoint_name>. */
		path?: string | null;
		/** Optional ID of a prior Loops run whose trainer and/or sampler should be reused for this run instead of provisioning fresh. The prior run must use the same base model and belong to the same team. */
		reuse_from_run_id?: string | null;
		/** Optional ID of a prior Loops session whose trainer and/or sampler should be reused for this run. Deprecated in favor of reuse_from_run_id. */
		reuse_from_session_id?: string | null;
		/** Optional checkpoint to start training from instead of the base model's weights: a Hugging Face repo (hf://<org>/<repo>[@<revision>]), an object store path (s3://, gs://, r2://, cw://, or azure://), or a full Baseten Training checkpoint in the run's team (bt://<project>@<job_id>/<checkpoint>,… */
		base_checkpoint?: string | null;
		/** Optional credentials that read base_checkpoint. Only CUSTOM_SECRET is supported: set auth_secret_name to the team secret that holds a Hugging Face token for a Hugging Face repo, or the credentials for an object store. A Baseten Training checkpoint takes no auth. The run, its samplers, resumed… */
		base_checkpoint_auth?: BasetenTrainingWeightAuthV1Input | null;
		/** Choose where this runs. 'default' lets Baseten choose. 'serverless' runs on Baseten's shared capacity, and fails instead of falling back when shared capacity can't serve the request. 'dedicated' gives it its own deployment, which you size and pay for. */
		scope?: BasetenLoopsPlacementScopeV1Input;
	};
	'teams.models.create': {
		team_id: string;
		/** Where the new model is created from. */
		source:
			| BasetenLibraryListingSourceV1Input
			| BasetenModelArchiveSourceV1Input;
	};
	'teams.models.list': {
		team_id: string;
		/** When set, returns only models with this exact name, if any. On a team-scoped route this matches at most one model; on the org-wide route it may match models in multiple teams, since names are unique only within a team. */
		name?: string | null;
	};
	'teams.regions.list': {
		team_id: string;
	};
	'teams.secrets.delete': {
		team_id: string;
		secret_name: string;
	};
	'teams.secrets.list': {
		team_id: string;
	};
	'teams.secrets.upsert': {
		team_id: string;
		/** Name of the new or existing secret */
		name: string;
		/** Value of the secret */
		value: string;
	};
	'teams.trainingProjects.upsert': {
		team_id: string;
		/** The training project to upsert. */
		training_project: BasetenUpsertTrainingProjectV1Input;
	};
	'training.getCapacity': Record<string, never>;
	'training.jobs.create': {
		training_project_id: string;
		/** The training job to create. */
		training_job: BasetenCreateTrainingJobV1Input;
	};
	'training.jobs.delete': {
		training_project_id: string;
		training_job_id: string;
	};
	'training.jobs.get': {
		training_project_id: string;
		training_job_id: string;
	};
	'training.jobs.getAuthCodes': {
		training_project_id: string;
		training_job_id: string;
	};
	'training.jobs.getCheckpointFiles': {
		training_project_id: string;
		training_job_id: string;
		/** Max files per page (default 1000). */
		page_size?: number;
		/** Offset into the file list (default 0). */
		page_token?: number;
	};
	'training.jobs.getDownloadUrls': {
		training_project_id: string;
		training_job_id: string;
	};
	'training.jobs.getLogs': {
		training_project_id: string;
		training_job_id: string;
		/** Epoch milliseconds at which to start fetching logs. Defaults to 30 minutes before the end. The window from start to end must not exceed 7 days. */
		start_epoch_millis?: number | null;
		/** Epoch milliseconds at which to stop fetching logs. Defaults to the current time. */
		end_epoch_millis?: number | null;
		/** Sort order for logs */
		direction?: BasetenSortOrderV1Input | null;
		/** Limit of logs to fetch in a single request */
		limit?: number | null;
		/** Minimum log severity to include. Omit to return all log lines, including lines that have no level. Any explicit value returns lines at or above that severity and drops lines without a level. */
		min_level?: BasetenLogLevelV1Input | null;
	};
	'training.jobs.getMetrics': {
		training_project_id: string;
		training_job_id: string;
		/** Epoch millis timestamp to end fetching metrics */
		end_epoch_millis?: number | null;
		/** Epoch millis timestamp to start fetching metrics. */
		start_epoch_millis?: number | null;
		/** Resolution of the returned series, in seconds. When omitted, a step is derived from the time range so large windows return fewer points. */
		step_seconds?: number | null;
	};
	'training.jobs.getQueueContext': {
		training_job_id: string;
	};
	'training.jobs.list': {
		training_project_id: string;
		/** Opaque cursor from the pagination.cursor field of a previous response. Omit both cursor and limit to get every job in one response. */
		cursor?: string | null;
		/** Maximum number of jobs to return, newest first, up to 1000. */
		limit?: number | null;
	};
	'training.jobs.listCheckpoints': {
		training_project_id: string;
		training_job_id: string;
	};
	'training.jobs.recreate': {
		training_project_id: string;
		training_job_id: string;
	};
	'training.jobs.search': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Filter the training jobs by project ID. */
		project_id?: string | null;
		/** Filter the training jobs by job ID. */
		job_id?: string | null;
		/** Filter the training jobs by status. */
		statuses?: Array<string> | null;
		/** Order the training jobs by a field. Currently supports created_at */
		order_by?: Array<BasetenOrderByV1Input>;
	};
	'training.jobs.setCheckpointTtl': {
		training_project_id: string;
		training_job_id: string;
		checkpoint_id: string;
		/** Seconds from now until the checkpoint expires and is deleted, from 3600 (1 hour) to 315360000 (10 years). Null removes the TTL, so the checkpoint never expires. */
		ttl_seconds: number | null;
	};
	'training.jobs.signSshCertificate': {
		training_project_id: string;
		training_job_id: string;
		/** The user's SSH public key (e.g., 'ssh-ed25519 AAAA... user@host'). */
		public_key: string;
		/** The replica to connect to. Required for training jobs (e.g. '0'). Optional for inference (server picks a running replica if omitted). */
		replica_id?: string | null;
	};
	'training.jobs.stop': {
		training_project_id: string;
		training_job_id: string;
	};
	'training.jobs.update': {
		training_project_id: string;
		training_job_id: string;
		/** New queue priority for a PENDING training job. Higher values are dequeued first. Only jobs in the PENDING state can have their priority changed. */
		priority?: number | null;
		/** New capacity guarantee for a PENDING training job. 'standard' runs on capacity that is not preempted. 'spot' runs on interruptible capacity that may be preempted; you are responsible for checkpointing your own progress. Only jobs in the PENDING state can have their availability model changed. */
		availability_model?: BasetenAvailabilityModelV1Input | null;
	};
	'training.jobs.updateInteractiveSession': {
		training_project_id: string;
		training_job_id: string;
		session_id: string;
		/** For on_startup sessions, minutes to add to the expiration. For on_demand/on_failure sessions, minutes to add to the timeout. Use -1 for infinite timeout (bumps by 10 years). */
		timeout_minutes?: number | null;
		/** Update when the interactive session is created. Cannot be changed if the session trigger is 'on_startup'. */
		trigger?: BasetenV1InteractiveSessionTriggerInput | null;
	};
	'training.projects.delete': {
		training_project_id: string;
	};
	'training.projects.get': {
		training_project_id: string;
	};
	'training.projects.getCacheSummary': {
		training_project_id: string;
	};
	'training.projects.list': {
		/** Return only the project with this exact name. */
		name?: string | null;
		/** Opaque cursor from the pagination.cursor field of a previous response. Omit both cursor and limit to get every project in one response. */
		cursor?: string | null;
		/** Maximum number of projects to return, up to 1000. */
		limit?: number | null;
	};
	'training.projects.upsert': {
		/** The training project to upsert. */
		training_project: BasetenUpsertTrainingProjectV1Input;
	};
	'training.setCapacity': {
		/** Team identifier */
		team_id: string;
		/** GPU type identifier (e.g. H100, A100-40GB) */
		gpu_type: string;
		/** The team's GPU quota for this type. It counts the team's on-demand jobs, plus its spot jobs when the organization has no separate on-demand quota. On-demand jobs can run past it by borrowing from the organization's shared pool, when one exists. */
		max_gpus: number;
	};
	'users.get': {
		user_id: string;
	};
	'users.getAccess': {
		user_id: string;
	};
	'users.getMe': Record<string, never>;
	'users.getMyAccess': Record<string, never>;
	'users.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** When set, returns only users with this exact email, if any. */
		email?: string | null;
	};
	'volumes.createAccessToken': {
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Capabilities the token grants, at least one. Requesting PUSH or TAG requires organization-level model management permission. */
		scopes: Array<BasetenVolumeTokenScopeV1Input>;
		/** Volume namespaces the token is limited to, lowercase ASCII, at least one. Pass only the namespaces the operation needs. */
		namespaces: Array<string>;
		/** Volume names the token is limited to, lowercase ASCII, exact names only, at least one. The limit applies to every requested scope in every requested namespace. */
		volumes: Array<string>;
		/** Optional client-chosen identifier, at most 128 printable ASCII characters. Echoed into server logs to link the issued token to a client operation. */
		correlation_id?: string | null;
	};
	'volumes.delete': {
		volume_namespace: string;
		volume_name: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Revision the volume is expected to be at. When set, the delete fails with a conflict if the volume has changed since, so it cannot act on a volume someone else has pushed to. Take the value from a volume's sequence, or from volume_sequence. */
		expected_sequence?: number | null;
	};
	'volumes.get': {
		volume_namespace: string;
		volume_name: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
	};
	'volumes.list': {
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of volumes to return. */
		limit?: number;
		/** Namespace to list volumes in. Required, because the volume service has no cross-namespace inventory. */
		namespace: string;
	};
	'volumes.listNamespaces': {
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of namespaces to return. */
		limit?: number;
	};
	'volumes.syncs.cancel': {
		volume_sync_id: string;
	};
	'volumes.syncs.get': {
		volume_sync_id: string;
	};
	'volumes.syncs.list': {
		/** Opaque cursor returned by a previous page. Omit to fetch the first page. */
		cursor?: string | null;
		/** Maximum number of items to return. */
		limit?: number;
		/** Exact destination reference to match. */
		ref?: string | null;
	};
	'volumes.syncs.start': {
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Remote source to sync from. */
		source:
			| BasetenVolumeSyncSourceHuggingFaceV1Input
			| BasetenVolumeSyncSourceS3V1Input
			| BasetenVolumeSyncSourceGCSV1Input
			| BasetenVolumeSyncSourceAzureV1Input
			| BasetenVolumeSyncSourceR2V1Input
			| BasetenVolumeSyncSourceCoreWeaveV1Input
			| BasetenVolumeSyncSourceBasetenTrainingV1Input;
		/** BDN volume to sync into. */
		destination: BasetenVolumeSyncDestinationV1Input;
	};
	'volumes.tags.delete': {
		volume_namespace: string;
		volume_name: string;
		volume_tag: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Revision the volume is expected to be at. When set, the delete fails with a conflict if the volume has changed since, so it cannot delete a tag someone else has just set on another version. Take the value from volume_sequence. */
		expected_sequence?: number | null;
	};
	'volumes.tags.set': {
		volume_namespace: string;
		volume_name: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Name of the tag to set. Tags are case-sensitive. Setting a tag that already exists overwrites it, and the version it pointed at before stays reachable by digest. */
		tag: string;
		/** Version to set the tag on. Address it with `:<tag>` for a tag, `@<digest>` for a full content digest or a prefix of at least 12 hexadecimal characters, or `head` for the version a reference with no tag or digest resolves to. */
		version: string;
		/** Time at which the tag expires, in ISO 8601 format, with a UTC offset. It must be in the future and at most ten years ahead. Omit it for a tag with no expiration time of its own. Omitting it also clears the expiration time of an existing tag. Version or volume expiration still deletes the tag. Do… */
		expires_at?: string | null;
		/** Revision the volume is expected to be at. When set, the request fails with a conflict if the volume has changed since. Take the value from volume_sequence. */
		expected_sequence?: number | null;
	};
	'volumes.update': {
		volume_namespace: string;
		volume_name: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Time at which the volume expires, in ISO 8601 format, with a UTC offset. It must be in the future and at most ten years ahead. Set it to null to clear the expiration time. A body that sets no field is rejected. When the volume expires, all live versions are deleted, all tags are removed, and the… */
		expires_at?: string | null;
		/** Revision the volume is expected to be at. When set, the update fails with a conflict if the volume has changed since. Take the value from a volume's sequence, or from volume_sequence. */
		expected_sequence?: number | null;
	};
	'volumes.versions.delete': {
		volume_namespace: string;
		volume_name: string;
		volume_version: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Revision the volume is expected to be at. When set, the delete fails with a conflict if the volume has changed since, so a read followed by a delete cannot act on a version a tag has since been moved off. Take the value from volume_sequence. */
		expected_sequence?: number | null;
	};
	'volumes.versions.get': {
		volume_namespace: string;
		volume_name: string;
		volume_version: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
	};
	'volumes.versions.list': {
		volume_namespace: string;
		volume_name: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Whether to include deleted and expired versions. Such a version carries a TOMBSTONED lifecycle and stays restorable until its recovery deadline passes. */
		include_tombstoned?: boolean;
	};
	'volumes.versions.restore': {
		volume_namespace: string;
		volume_name: string;
		volume_version: string;
		/** Where the volumes are stored. Defaults to your organization's hosting when it has one, and is required when it has more than one. */
		hosting?: BasetenVolumeHostingV1Input | null;
		/** Revision the volume is expected to be at. When set, the restore fails with a conflict if the volume has changed since. Take the value from volume_sequence. */
		expected_sequence?: number | null;
	};
};

export type BasetenOperationOutputs = {
	'access.assignments.create': BasetenAccessAssignmentV1;
	'access.assignments.delete': BasetenAccessAssignmentTombstoneV1;
	'access.assignments.get': BasetenAccessAssignmentV1;
	'access.assignments.list': BasetenAccessAssignmentsV1;
	'access.check': BasetenCheckAccessResponseV1;
	'access.identityProviders.create': BasetenIdentityProviderV1;
	'access.identityProviders.delete': BasetenDeletedIdentityProviderV1;
	'access.identityProviders.get': BasetenIdentityProviderV1;
	'access.identityProviders.list': BasetenIdentityProvidersV1;
	'access.identityProviders.listPredefined': BasetenPredefinedIdentityProvidersV1;
	'access.identityProviders.update': BasetenIdentityProviderV1;
	'access.identityProviders.verify': BasetenVerificationV1;
	'access.permissions.list': BasetenAccessPermissionsV1;
	'access.roles.create': BasetenAccessRoleDetailV1;
	'access.roles.delete': BasetenAccessRoleTombstoneV1;
	'access.roles.get': BasetenAccessRoleDetailV1;
	'access.roles.list': BasetenAccessRolesV1;
	'access.roles.update': BasetenAccessRoleDetailV1;
	'access.trustRules.create': BasetenAccessTrustRuleV1;
	'access.trustRules.delete': BasetenDeletedAccessTrustRuleV1;
	'access.trustRules.get': BasetenAccessTrustRuleV1;
	'access.trustRules.list': BasetenAccessTrustRulesV1;
	'access.trustRules.update': BasetenAccessTrustRuleV1;
	'access.trustRules.verify': BasetenVerificationV1;
	'apiKeys.create': BasetenAPIKeyV1;
	'apiKeys.delete': BasetenAPIKeyTombstoneV1;
	'apiKeys.list': BasetenAPIKeysV1;
	'auditLogs.list': BasetenListAuditLogsResponseV1;
	'billing.getModelApiCosts': BasetenModelApisCostsResponseV1;
	'billing.getToolCallUsage': BasetenToolCallUsageResponseV1;
	'billing.getUsageSummary': BasetenUsageSummaryV1;
	'blobs.getModelCredentials': BasetenGetBlobCredentialsResponseV1;
	'blobs.getTrainingCredentials': BasetenGetBlobCredentialsResponseV1;
	'chains.delete': BasetenChainTombstoneV1;
	'chains.deployments.deactivate': BasetenDeactivateResponseV1;
	'chains.deployments.delete': BasetenChainDeploymentTombstoneV1;
	'chains.deployments.get': BasetenChainDeploymentV1;
	'chains.deployments.getChainletLogs': BasetenGetLogsResponseV1;
	'chains.deployments.list': BasetenChainDeploymentsV1;
	'chains.environments.create': BasetenChainEnvironmentV1;
	'chains.environments.get': BasetenChainEnvironmentV1;
	'chains.environments.list': BasetenEnvironmentsV1;
	'chains.environments.promote': BasetenChainDeploymentV1;
	'chains.environments.update': BasetenUpdateChainEnvironmentResponseV1;
	'chains.environments.updateChainletAutoscaling': BasetenUpdateAutoscalingSettingsResponseV1;
	'chains.environments.updateChainletInstanceTypes': BasetenUpdateChainletEnvironmentInstanceTypeResponseV1;
	'chains.get': BasetenChainV1;
	'chains.getAuditLogs': BasetenListAuditLogsResponseV1;
	'chains.list': BasetenChainsV1;
	'deployments.activate': BasetenActivateResponseV1;
	'deployments.create': BasetenCreatedModelDeploymentV1;
	'deployments.deactivate': BasetenDeactivateResponseV1;
	'deployments.delete': BasetenDeploymentTombstoneV1;
	'deployments.development.activate': BasetenActivateResponseV1;
	'deployments.development.deactivate': BasetenDeactivateResponseV1;
	'deployments.development.get': BasetenDeploymentV1;
	'deployments.development.promote': BasetenDeploymentV1;
	'deployments.development.retry': BasetenRetryDeploymentResponseV1;
	'deployments.development.updateAutoscaling': BasetenUpdateAutoscalingSettingsResponseV1;
	'deployments.get': BasetenDeploymentV1;
	'deployments.getConfig': BasetenDeploymentConfigResponseV1;
	'deployments.getDownloadUrl': BasetenDownloadDeploymentResponseV1;
	'deployments.getHotLoad': BasetenHotLoadStatusV1;
	'deployments.getLogs': BasetenGetLogsResponseV1;
	'deployments.getMetrics': BasetenGetMetricsResponseV1;
	'deployments.getPatchState': BasetenGetDeploymentPatchesStateResponseV1;
	'deployments.list': BasetenDeploymentsV1;
	'deployments.production.activate': BasetenActivateResponseV1;
	'deployments.production.deactivate': BasetenDeactivateResponseV1;
	'deployments.production.get': BasetenDeploymentV1;
	'deployments.production.retry': BasetenRetryDeploymentResponseV1;
	'deployments.production.updateAutoscaling': BasetenUpdateAutoscalingSettingsResponseV1;
	'deployments.promote': BasetenDeploymentV1;
	'deployments.replicas.get': BasetenDeploymentReplicaV1;
	'deployments.replicas.list': BasetenDeploymentReplicasV1;
	'deployments.replicas.terminate': BasetenTerminateReplicaResponseV1;
	'deployments.retry': BasetenRetryDeploymentResponseV1;
	'deployments.setHotLoad': BasetenHotLoadResponseV1;
	'deployments.signSshCertificate': BasetenSignSSHCertificateResponseV1;
	'deployments.stagePatch': BasetenCreateDeploymentPatchResponseV1;
	'deployments.startups.getSummary': BasetenStartupSummaryV1;
	'deployments.startups.list': BasetenStartupAttemptsV1;
	'deployments.syncPatches': BasetenSyncDeploymentPatchesResponseV1;
	'deployments.update': BasetenDeploymentV1;
	'deployments.updateAutoscaling': BasetenUpdateAutoscalingSettingsResponseV1;
	'deployments.updateBackpressure': BasetenRequestBackpressureSettingsV1;
	'environmentGroups.get': BasetenEnvironmentGroupV1;
	'environmentGroups.list': BasetenEnvironmentGroupsV1;
	'environmentGroups.update': BasetenEnvironmentGroupV1;
	'environments.activate': BasetenActivateResponseV1;
	'environments.cancelPromotion': BasetenCancelPromotionResponseV1;
	'environments.create': BasetenEnvironmentV1;
	'environments.deactivate': BasetenDeactivateResponseV1;
	'environments.delete': BasetenEnvironmentTombstoneV1;
	'environments.forceCancelPromotion': BasetenSignalPromotionResponseV1;
	'environments.forceRollForwardPromotion': BasetenSignalPromotionResponseV1;
	'environments.get': BasetenEnvironmentV1;
	'environments.getLogs': BasetenGetLogsResponseV1;
	'environments.getMetrics': BasetenGetMetricsResponseV1;
	'environments.list': BasetenEnvironmentsV1;
	'environments.pausePromotion': BasetenSignalPromotionResponseV1;
	'environments.promote': BasetenDeploymentV1;
	'environments.replicas.get': BasetenDeploymentReplicaV1;
	'environments.replicas.list': BasetenDeploymentReplicasV1;
	'environments.replicas.terminate': BasetenTerminateReplicaResponseV1;
	'environments.resumePromotion': BasetenSignalPromotionResponseV1;
	'environments.startups.getSummary': BasetenStartupSummaryV1;
	'environments.startups.list': BasetenStartupAttemptsV1;
	'environments.update': BasetenUpdateEnvironmentResponseV1;
	'explore.listModelMetadata': BasetenExploreMetadataResponseV1;
	'gateway.endpoints.create': BasetenEndpointV1;
	'gateway.endpoints.delete': BasetenEndpointTombstoneV1;
	'gateway.endpoints.get': BasetenEndpointV1;
	'gateway.endpoints.list': BasetenEndpointsResponseV1;
	'gateway.endpoints.update': BasetenEndpointV1;
	'gateway.events.list': BasetenGatewayEventsResponseV1;
	'gateway.groups.apiKeys.create': BasetenCreateApiKeyForGroupResponseV1;
	'gateway.groups.apiKeys.get': BasetenGatewayKeyInfoV1;
	'gateway.groups.apiKeys.list': BasetenKeysForGroupResponseV1;
	'gateway.groups.apiKeys.register': BasetenRegisterAPIKeyResponseV1;
	'gateway.groups.create': BasetenGroupV1;
	'gateway.groups.get': BasetenGroupV1;
	'gateway.groups.list': BasetenGroupsResponseV1;
	'gateway.groups.update': BasetenGroupV1;
	'grid.connections.create': BasetenGridConnectionV1;
	'grid.connections.delete': BasetenGridConnectionTombstoneV1;
	'grid.connections.get': BasetenGridConnectionV1;
	'grid.connections.list': BasetenGridConnectionsResponseV1;
	'grid.connections.update': BasetenGridConnectionV1;
	'grid.createToken': BasetenGridTokenV1;
	'grid.machineUsers.apiKeys.create': BasetenAPIKeyV1;
	'grid.machineUsers.apiKeys.list': BasetenAPIKeysV1;
	'grid.machineUsers.apiKeys.revoke': BasetenAPIKeyTombstoneV1;
	'grid.machineUsers.create': BasetenCreatedGridMachineUserV1;
	'grid.machineUsers.delete': BasetenGridMachineUserTombstoneV1;
	'grid.machineUsers.get': BasetenGridMachineUserV1;
	'grid.machineUsers.list': BasetenGridMachineUsersResponseV1;
	'grid.machineUsers.update': BasetenGridMachineUserV1;
	'grid.routeClassifiers.get': BasetenGridRouteClassifierV1;
	'grid.routeClassifiers.list': BasetenGridRouteClassifiersResponseV1;
	'grid.routes.create': BasetenGridRouteV1;
	'grid.routes.delete': BasetenGridRouteTombstoneV1;
	'grid.routes.get': BasetenGridRouteV1;
	'grid.routes.getUsage': BasetenGridRouteUsageResponseV1;
	'grid.routes.list': BasetenGridRoutesResponseV1;
	'grid.routes.update': BasetenGridRouteV1;
	'grid.teamSettings.get': BasetenGridTeamSettingsV1;
	'grid.teamSettings.update': BasetenGridTeamSettingsV1;
	'grid.teamSettings.users.get': BasetenGridTeamUserSettingsV1;
	'grid.teamSettings.users.list': BasetenGridTeamUserSettingsListV1;
	'grid.teamSettings.users.update': BasetenGridTeamUserSettingsV1;
	'inference.chatCompletions': BasetenChatChatCompletionResponse;
	'inference.messages': BasetenMessagesMessagesResponse;
	'inference.responses': {
		/** Response identifier, prefixed `resp_`. */
		id?: string | null;
		object?: string | null;
		created_at?: number | null;
		completed_at?: number | null;
		status?: string | null;
		model?: string | null;
		/** Output items in the order the model produced them. */
		output?: Array<
			| {
					type?: string | null;
					id?: string | null;
					status?: string | null;
					role?: string | null;
					content?: Array<{
						type?: string | null;
						text?: string | null;
						annotations?: Array<Record<string, BasetenJsonValue>> | null;
					}> | null;
			  }
			| {
					type?: string | null;
					id?: string | null;
					summary?: Array<Record<string, BasetenJsonValue>> | null;
					content?: Array<{
						type?: string | null;
						text?: string | null;
					}> | null;
			  }
			| {
					type?: string | null;
					id?: string | null;
					call_id?: string | null;
					name?: string | null;
					/** The function arguments, encoded as a JSON string. */
					arguments?: string | null;
			  }
		> | null;
		usage?: {
			input_tokens?: number | null;
			input_tokens_details?: {
				cached_tokens?: number | null;
				cache_write_tokens?: number | null;
			} | null;
			output_tokens?: number | null;
			output_tokens_details?: {
				reasoning_tokens?: number | null;
			} | null;
			total_tokens?: number | null;
		} | null;
		incomplete_details?: {
			/** Why generation stopped early, such as `max_output_tokens`. */
			reason?: string | null;
		} | null;
		error?: Record<string, BasetenJsonValue> | null;
		metadata?: { [key: string]: string } | null;
		instructions?: string | null;
		max_output_tokens?: number | null;
		parallel_tool_calls?: boolean | null;
		temperature?: number | null;
		top_p?: number | null;
		tool_choice?: string | null;
		tools?: Array<Record<string, BasetenJsonValue>> | null;
		truncation?: string | null;
		service_tier?: string | null;
		text?: Record<string, BasetenJsonValue> | null;
		reasoning?: Record<string, BasetenJsonValue> | null;
	};
	'instanceTypes.list': BasetenInstanceTypesV1;
	'instanceTypes.listPrices': BasetenInstanceTypePricesV1;
	'libraryListings.create': BasetenLibraryListingV1;
	'libraryListings.delete': BasetenLibraryListingTombstoneV1;
	'libraryListings.get': BasetenLibraryListingV1;
	'libraryListings.list': BasetenLibraryListingsV1;
	'libraryListings.update': BasetenLibraryListingV1;
	'libraryListings.versions.create': BasetenLibraryListingVersionV1;
	'libraryListings.versions.delete': BasetenLibraryListingVersionTombstoneV1;
	'libraryListings.versions.get': BasetenLibraryListingVersionV1;
	'libraryListings.versions.list': BasetenLibraryListingVersionsV1;
	'libraryListings.versions.update': BasetenLibraryListingVersionV1;
	'llmModels.create': BasetenLLMModelHandleV1;
	'llmModels.createDeployment': BasetenLLMModelHandleV1;
	'loops.checkpoints.delete': BasetenLoopsCheckpointTombstoneV1;
	'loops.checkpoints.deploy': BasetenDeployLoopsCheckpointResponseV1;
	'loops.checkpoints.getFiles': BasetenLoopsCheckpointFilesResponseV1;
	'loops.checkpoints.getSource': BasetenLoopsCheckpointSourceResponseV1;
	'loops.checkpoints.list': BasetenListLoopsCheckpointsResponseV1;
	'loops.checkpoints.setTtl': BasetenLoopsCheckpointV1;
	'loops.checkpoints.validate': BasetenValidateLoopsCheckpointResponseV1;
	'loops.deployments.deactivate': BasetenDeactivateLoopsDeploymentResponseV1;
	'loops.deployments.get': BasetenGetLoopsDeploymentResponseV1;
	'loops.deployments.getDebugArchiveFiles': BasetenLoopsDebugArchiveFilesResponseV1;
	'loops.deployments.getLogs': BasetenGetLogsResponseV1;
	'loops.deployments.getMetrics': BasetenGetLoopsDeploymentMetricsResponseV1;
	'loops.deployments.list': BasetenListLoopsDeploymentsResponseV1;
	'loops.getCapabilities': BasetenGetLoopsCapabilitiesResponseV1;
	'loops.runs.create': BasetenCreateLoopsRunResponseV1;
	'loops.runs.deactivate': BasetenDeactivateLoopsRunResponseV1;
	'loops.runs.delete': BasetenDeleteLoopsRunResponseV1;
	'loops.runs.get': BasetenGetLoopsRunResponseV1;
	'loops.runs.list': BasetenListLoopsRunsResponseV1;
	'loops.samplers.create': BasetenCreateLoopsSamplerResponseV1;
	'loops.samplers.deactivate': BasetenDeactivateLoopsSamplerResponseV1;
	'loops.samplers.get': BasetenGetLoopsSamplerResponseV1;
	'loops.samplers.list': BasetenListLoopsSamplersResponseV1;
	'loops.sessions.create': BasetenCreateLoopsSessionResponseV1;
	'loops.sessions.get': BasetenGetLoopsSessionResponseV1;
	'loops.trainers.create': BasetenCreateLoopsRunResponseV1;
	'loops.userConfig.get': BasetenGetLoopsUserConfigResponseV1;
	'loops.userConfig.update': BasetenPatchLoopsUserConfigResponseV1;
	'modelApis.get': BasetenModelAPIV1;
	'modelApis.getMetrics': BasetenGetMetricsResponseV1;
	'modelApis.getUsage': BasetenModelApisUsageResponseV1;
	'modelApis.list': BasetenModelAPIsResponseV1;
	'models.create': BasetenCreatedModelDeploymentV1;
	'models.delete': BasetenModelTombstoneV1;
	'models.get': BasetenModelV1;
	'models.getAuditLogs': BasetenListAuditLogsResponseV1;
	'models.list': BasetenModelsV1;
	'models.prepareUpload': BasetenPrepareModelUploadResponseV1;
	'models.update': BasetenModelV1;
	'organization.get': BasetenOrganizationInfoV1;
	'organization.update': BasetenOrganizationInfoV1;
	'regions.list': BasetenRegionsV1;
	'sandboxes.create': BasetenSandboxV1;
	'sandboxes.createAccessToken': BasetenTokenV1;
	'sandboxes.delete': BasetenSandboxV1;
	'sandboxes.get': BasetenSandboxV1;
	'sandboxes.getConfiguration': BasetenGetSandboxConfigurationResponseV1;
	'sandboxes.getLogs': BasetenSandboxLogsV1;
	'sandboxes.getMetrics': BasetenSandboxMetricsV1;
	'sandboxes.images.cleanup': BasetenCleanupSandboxImagesResponseV1;
	'sandboxes.images.delete': BasetenSandboxImageV1;
	'sandboxes.images.get': BasetenSandboxImageV1;
	'sandboxes.images.getBuildLogs': BasetenSandboxImageBuildLogsResponseV1;
	'sandboxes.images.list': BasetenListSandboxImagesResponseV1;
	'sandboxes.images.listLibrary': BasetenListSandboxLibraryImagesResponseV1;
	'sandboxes.images.push': BasetenPushSandboxImageResponseV1;
	'sandboxes.images.tags.delete': BasetenSandboxImageV1;
	'sandboxes.images.tags.list': BasetenListSandboxImageTagsResponseV1;
	'sandboxes.list': BasetenListSandboxesResponseV1;
	'sandboxes.previews.create': BasetenSandboxPreviewV1;
	'sandboxes.previews.delete': BasetenSandboxPreviewV1;
	'sandboxes.previews.get': BasetenSandboxPreviewV1;
	'sandboxes.previews.list': BasetenListSandboxPreviewsResponseV1;
	'sandboxes.previews.tokens.create': BasetenSandboxPreviewTokenV1;
	'sandboxes.previews.tokens.delete': {
		/** Baseten accepted the call; it answered with no body. */
		success: true;
	};
	'sandboxes.previews.tokens.list': BasetenListSandboxPreviewTokensResponseV1;
	'sandboxes.previews.update': BasetenSandboxPreviewV1;
	'sandboxes.update': BasetenSandboxV1;
	'sandboxes.volumes.create': BasetenSandboxVolumeV1;
	'sandboxes.volumes.delete': BasetenSandboxVolumeV1;
	'sandboxes.volumes.get': BasetenSandboxVolumeV1;
	'sandboxes.volumes.list': BasetenListSandboxVolumesResponseV1;
	'sandboxes.volumes.update': BasetenSandboxVolumeV1;
	'secrets.delete': BasetenSecretTombstoneV1;
	'secrets.list': BasetenSecretsV1;
	'secrets.upsert': BasetenSecretV1;
	'serviceAccounts.create': BasetenServiceAccountV1;
	'serviceAccounts.delete': BasetenDeletedServiceAccountV1;
	'serviceAccounts.get': BasetenServiceAccountV1;
	'serviceAccounts.getAccess': BasetenEffectiveAccessV1;
	'serviceAccounts.list': BasetenServiceAccountsV1;
	'serviceAccounts.update': BasetenServiceAccountV1;
	'teams.createApiKey': BasetenAPIKeyV1;
	'teams.environmentGroups.get': BasetenEnvironmentGroupV1;
	'teams.environmentGroups.list': BasetenEnvironmentGroupsV1;
	'teams.environmentGroups.update': BasetenEnvironmentGroupV1;
	'teams.get': BasetenTeamV1;
	'teams.list': BasetenTeamsV1;
	'teams.llmModels.create': BasetenLLMModelHandleV1;
	'teams.loops.runs.create': BasetenCreateLoopsRunResponseV1;
	'teams.loops.runs.list': BasetenListLoopsRunsResponseV1;
	'teams.loops.samplers.create': BasetenCreateLoopsSamplerResponseV1;
	'teams.loops.samplers.list': BasetenListLoopsSamplersResponseV1;
	'teams.loops.sessions.create': BasetenCreateLoopsSessionResponseV1;
	'teams.loops.trainers.create': BasetenCreateLoopsRunResponseV1;
	'teams.models.create': BasetenCreatedModelDeploymentV1;
	'teams.models.list': BasetenModelsV1;
	'teams.regions.list': BasetenRegionsV1;
	'teams.secrets.delete': BasetenSecretTombstoneV1;
	'teams.secrets.list': BasetenSecretsV1;
	'teams.secrets.upsert': BasetenSecretV1;
	'teams.trainingProjects.upsert': BasetenUpsertTrainingProjectResponseV1;
	'training.getCapacity': BasetenGetTrainingGpuCapacityResponseV1;
	'training.jobs.create': BasetenCreateTrainingJobResponseV1;
	'training.jobs.delete': BasetenTrainingJobTombstoneV1;
	'training.jobs.get': BasetenGetTrainingJobResponseV1;
	'training.jobs.getAuthCodes': BasetenGetAuthCodesResponseV1;
	'training.jobs.getCheckpointFiles': BasetenGetTrainingJobCheckpointFilesResponseV1;
	'training.jobs.getDownloadUrls': BasetenDownloadTrainingJobResponseV1;
	'training.jobs.getLogs': BasetenGetLogsResponseV1;
	'training.jobs.getMetrics': BasetenGetTrainingJobMetricsResponseV1;
	'training.jobs.getQueueContext': BasetenGetTrainingJobQueueContextResponseV1;
	'training.jobs.list': BasetenListTrainingJobsResponseV1;
	'training.jobs.listCheckpoints': BasetenGetTrainingJobCheckpointsResponseV1;
	'training.jobs.recreate': BasetenRecreateTrainingJobResponseV1;
	'training.jobs.search': BasetenSearchTrainingJobsResponseV1;
	'training.jobs.setCheckpointTtl': BasetenTrainingJobCheckpointV1;
	'training.jobs.signSshCertificate': BasetenSignSSHCertificateResponseV1;
	'training.jobs.stop': BasetenStopTrainingJobResponseV1;
	'training.jobs.update': BasetenUpdateTrainingJobResponseV1;
	'training.jobs.updateInteractiveSession': BasetenPatchInteractiveSessionResponseV1;
	'training.projects.delete': BasetenTrainingProjectTombstoneV1;
	'training.projects.get': BasetenGetTrainingProjectResponseV1;
	'training.projects.getCacheSummary': BasetenGetCacheSummaryResponseV1;
	'training.projects.list': BasetenListTrainingProjectsResponseV1;
	'training.projects.upsert': BasetenUpsertTrainingProjectResponseV1;
	'training.setCapacity': BasetenPatchTeamTrainingGpuCapacityResponseV1;
	'users.get': BasetenUserInfoV1;
	'users.getAccess': BasetenEffectiveAccessV1;
	'users.getMe': BasetenUserInfoV1;
	'users.getMyAccess': BasetenEffectiveAccessV1;
	'users.list': BasetenUsersResponseV1;
	'volumes.createAccessToken': BasetenCreateVolumeTokenResponseV1;
	'volumes.delete': BasetenDeleteVolumeResponseV1;
	'volumes.get': BasetenVolumeV1;
	'volumes.list': BasetenListVolumesResponseV1;
	'volumes.listNamespaces': BasetenListVolumeNamespacesResponseV1;
	'volumes.syncs.cancel': BasetenVolumeSyncV1;
	'volumes.syncs.get': BasetenVolumeSyncV1;
	'volumes.syncs.list': BasetenVolumeSyncsV1;
	'volumes.syncs.start': BasetenVolumeSyncV1;
	'volumes.tags.delete': BasetenDeleteVolumeTagResponseV1;
	'volumes.tags.set': BasetenSetVolumeTagResponseV1;
	'volumes.update': BasetenPatchVolumeResponseV1;
	'volumes.versions.delete': BasetenDeleteVolumeVersionResponseV1;
	'volumes.versions.get': BasetenVolumeVersionDetailV1;
	'volumes.versions.list': BasetenListVolumeVersionsResponseV1;
	'volumes.versions.restore': BasetenRestoreVolumeVersionResponseV1;
};
