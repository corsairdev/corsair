// Generated from Langfuse's OpenAPI spec (https://cloud.langfuse.com/generated/api/openapi.yml,
// fetched 2026-12-08); langfuse-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type LangfuseJsonValue =
	| null
	| boolean
	| number
	| string
	| LangfuseJsonValue[]
	| { [key: string]: LangfuseJsonValue | undefined };

export const LANGFUSE_OPERATION_IDS = [
	'annotationQueues.assignments.create',
	'annotationQueues.assignments.deleteMany',
	'annotationQueues.create',
	'annotationQueues.get',
	'annotationQueues.items.create',
	'annotationQueues.items.delete',
	'annotationQueues.items.get',
	'annotationQueues.items.list',
	'annotationQueues.items.update',
	'annotationQueues.list',
	'comments.create',
	'comments.get',
	'comments.list',
	'datasetItems.create',
	'datasetItems.delete',
	'datasetItems.get',
	'datasetItems.list',
	'datasets.create',
	'datasets.get',
	'datasets.list',
	'evaluationRules.create',
	'evaluationRules.delete',
	'evaluationRules.get',
	'evaluationRules.list',
	'evaluationRules.update',
	'evaluators.create',
	'evaluators.delete',
	'evaluators.get',
	'evaluators.list',
	'evaluators.update',
	'evaluators.versions.list',
	'experimentItems.list',
	'experiments.list',
	'feedback.create',
	'health.list',
	'integrations.blobStorage.delete',
	'integrations.blobStorage.get',
	'integrations.blobStorage.list',
	'integrations.blobStorage.replace',
	'llmConnections.delete',
	'llmConnections.list',
	'llmConnections.replace',
	'media.create',
	'media.get',
	'media.update',
	'metrics.list',
	'models.create',
	'models.delete',
	'models.get',
	'models.list',
	'models.replace',
	'observations.list',
	'organizations.apiKeys.list',
	'organizations.llmConnections.delete',
	'organizations.llmConnections.list',
	'organizations.llmConnections.replace',
	'organizations.memberships.deleteMany',
	'organizations.memberships.list',
	'organizations.memberships.replace',
	'organizations.models.delete',
	'organizations.models.get',
	'organizations.models.list',
	'organizations.models.replace',
	'organizations.projects.list',
	'otel.traces.create',
	'projects.apiKeys.create',
	'projects.apiKeys.delete',
	'projects.apiKeys.list',
	'projects.create',
	'projects.delete',
	'projects.list',
	'projects.memberships.deleteMany',
	'projects.memberships.list',
	'projects.memberships.replace',
	'projects.replace',
	'prompts.create',
	'prompts.delete',
	'prompts.get',
	'prompts.list',
	'prompts.versions.update',
	'scim.groups.create',
	'scim.groups.delete',
	'scim.groups.get',
	'scim.groups.list',
	'scim.groups.replace',
	'scim.groups.update',
	'scim.resourceTypes.get',
	'scim.schemas.get',
	'scim.serviceProviderConfig.get',
	'scim.users.create',
	'scim.users.delete',
	'scim.users.get',
	'scim.users.list',
	'scim.users.replace',
	'scim.users.update',
	'scoreConfigs.create',
	'scoreConfigs.get',
	'scoreConfigs.list',
	'scoreConfigs.update',
	'scores.create',
	'scores.delete',
	'scores.list',
	'skills.create',
	'skills.filesContent.get',
	'skills.get',
	'skills.list',
	'skills.update',
	'skills.versions.delete',
	'skills.versions.update',
	'traces.delete',
	'traces.deleteMany',
] as const;

export type LangfuseOperationId = (typeof LANGFUSE_OPERATION_IDS)[number];

export type LangfuseAnnotationQueueObjectTypeInput =
	| 'TRACE'
	| 'OBSERVATION'
	| 'SESSION';

export type LangfuseAnnotationQueueStatusInput = 'PENDING' | 'COMPLETED';

export type LangfuseArrayOptionsEvaluationRuleFilterInput = {
	/** Column to filter on. */
	column: string;
	operator: LangfuseEvaluationRuleArrayOptionsFilterOperatorInput;
	/** One or more array elements to match. */
	value: Array<string>;
};

/** Field group selecting which columns are included in the export. Applies to all export sources. - Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations… */
export type LangfuseBlobStorageExportFieldGroupInput =
	| 'core'
	| 'basic'
	| 'time'
	| 'io'
	| 'metadata'
	| 'model'
	| 'usage'
	| 'prompt'
	| 'metrics'
	| 'tools'
	| 'trace_context'
	| 'score_metadata'
	| 'score_provenance';

export type LangfuseBlobStorageExportFrequencyInput =
	| 'every_20_minutes'
	| 'hourly'
	| 'daily'
	| 'weekly';

export type LangfuseBlobStorageExportModeInput =
	| 'FULL_HISTORY'
	| 'FROM_TODAY'
	| 'FROM_CUSTOM_DATE';

/** What data the integration exports. - `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted. - `OBSERVATIONS_V2`: same data model as… */
export type LangfuseBlobStorageExportSourceInput =
	| 'LEGACY_TRACES_OBSERVATIONS'
	| 'OBSERVATIONS_V2'
	| 'LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS';

/** How Langfuse authenticates to the bucket. - `ACCESS_KEYS`: stored access key ID and secret access key. - `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`,… */
export type LangfuseBlobStorageIntegrationAuthTypeInput =
	| 'ACCESS_KEYS'
	| 'ROLE_ARN';

/** File format for exported data. `PARQUET` is a columnar binary format encoded and compressed by the storage engine; gzip compression does not apply to it. Note that the model-price columns (`input_price`, `output_price`, `total_price`) are not included in Parquet observation exports. */
export type LangfuseBlobStorageIntegrationFileTypeInput =
	| 'JSON'
	| 'CSV'
	| 'JSONL'
	| 'PARQUET';

export type LangfuseBlobStorageIntegrationTypeInput =
	| 'S3'
	| 'S3_COMPATIBLE'
	| 'AZURE_BLOB_STORAGE'
	| 'GOOGLE_CLOUD_STORAGE';

export type LangfuseBooleanEvaluationRuleFilterInput = {
	/** Column to filter on. */
	column: string;
	operator: LangfuseEvaluationRuleBooleanFilterOperatorInput;
	value: boolean;
};

export type LangfuseCategoryOptionsEvaluationRuleFilterInput = {
	/** Object-valued column to filter on. */
	column: string;
	/** Key inside the object-valued column to filter on. */
	key: string;
	operator: LangfuseEvaluationRuleOptionsFilterOperatorInput;
	value: Array<string>;
};

export type LangfuseChatMessageInput = {
	role: string;
	content: string;
	type?: LangfuseChatMessageTypeInput | null;
};

export type LangfuseChatMessageTypeInput = 'chatmessage';

export type LangfuseChatMessageWithPlaceholdersInput =
	| LangfuseChatMessageInput
	| LangfusePlaceholderMessageInput;

/** Code evaluator runtime language. */
export type LangfuseCodeEvaluatorSourceCodeLanguageInput =
	| 'PYTHON'
	| 'TYPESCRIPT';

export type LangfuseConfigCategoryInput = {
	value: number;
	label: string;
};

export type LangfuseCreateChatPromptTypeInput = 'chat';

export type LangfuseCreateScoreRequestInput = {
	id?: string | null;
	traceId?: string | null;
	sessionId?: string | null;
	observationId?: string | null;
	datasetRunId?: string | null;
	name: string;
	/** The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters. */
	value: LangfuseCreateScoreValueInput;
	comment?: string | null;
	metadata?: Record<string, LangfuseJsonValue> | null;
	/** The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'. */
	environment?: string | null;
	/** The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue. */
	queueId?: string | null;
	/** The data type of the score. When passing a configId this field is inferred. Otherwise, this field must be passed or will default to numeric. */
	dataType?: LangfuseScoreDataTypeInput | null;
	/** Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated. */
	configId?: string | null;
	/** The source of the score. Defaults to API. Set to ANNOTATION to prefill scores (e.g. from an LLM) for a human reviewer to verify in an annotation queue. When source is ANNOTATION, a configId is required unless dataType is CORRECTION. EVAL is reserved for internal evaluator outputs and is not… */
	source?: LangfuseCreateScoreSourceInput | null;
	/** The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp. */
	timestamp?: string | null;
};

/** Source values accepted when creating a score via the public REST API. EVAL is reserved for internal evaluator outputs and is intentionally not exposed here — use commons.ScoreSource when reading scores. */
export type LangfuseCreateScoreSourceInput = 'API' | 'ANNOTATION';

/** The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores */
export type LangfuseCreateScoreValueInput = number | string;

export type LangfuseCreateScoresRequestInput =
	Array<LangfuseCreateScoreRequestInput>;

export type LangfuseCreateTextPromptTypeInput = 'text';

export type LangfuseDatasetStatusInput = 'ACTIVE' | 'ARCHIVED';

export type LangfuseDateTimeEvaluationRuleFilterInput = {
	/** Column to filter on. */
	column: string;
	/** Comparison operator for datetime values. */
	operator: LangfuseEvaluationRuleNumberFilterOperatorInput;
	/** Datetime value to compare against. */
	value: string;
};

/** Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies. */
export type LangfuseDecisionModelBooleanCriteriaInput = {
	/** When the statement is true. */
	true?: LangfuseDecisionModelBooleanCriterionInput | null;
	/** When the statement is false. */
	false?: LangfuseDecisionModelBooleanCriterionInput | null;
};

/** One answer of a `boolean` question. */
export type LangfuseDecisionModelBooleanCriterionInput = {
	/** Description of when this answer applies. */
	description: LangfuseDecisionModelEntryInput;
};

/** Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true. */
export type LangfuseDecisionModelBooleanQuestionInput = {
	/** Question identifier. Must be unique within the evaluator. */
	id: string;
	/** Name of the score this question produces. Must be unique within the evaluator. */
	scoreName: string;
	/** Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``. */
	instructions: LangfuseDecisionModelEntryInput;
	/** Optional descriptions of when the statement is true and when it is false. */
	criteria?: LangfuseDecisionModelBooleanCriteriaInput | null;
};

/** One allowed answer of a `choice` question. */
export type LangfuseDecisionModelChoiceCriterionInput = {
	/** Answer value stored as the categorical score value. Must be unique within the question. */
	value: string;
	/** Optional description of when this answer applies. */
	description?: LangfuseDecisionModelEntryInput | null;
};

/** Pick one of a fixed list of options. Produces a categorical score. */
export type LangfuseDecisionModelChoiceQuestionInput = {
	/** Question identifier. Must be unique within the evaluator. */
	id: string;
	/** Name of the score this question produces. Must be unique within the evaluator. */
	scoreName: string;
	/** Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``. */
	instructions: LangfuseDecisionModelEntryInput;
	/** The allowed answers. Between 2 and 255, with unique values. */
	criteria: Array<LangfuseDecisionModelChoiceCriterionInput>;
};

/** Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions. */
export type LangfuseDecisionModelEntryInput =
	| string
	| Record<string, LangfuseJsonValue>
	| Array<LangfuseJsonValue>
	| number
	| boolean;

/** One typed question answered by a decision-model evaluator. Each question produces one score. */
export type LangfuseDecisionModelQuestionInput =
	| ({
			type?: 'choice';
	  } & LangfuseDecisionModelChoiceQuestionInput)
	| ({
			type?: 'score';
	  } & LangfuseDecisionModelScoreQuestionInput)
	| ({
			type?: 'boolean';
	  } & LangfuseDecisionModelBooleanQuestionInput);

/** One level of a `score` question, ordered from lowest to highest. */
export type LangfuseDecisionModelScoreCriterionInput = {
	/** Description of this level. */
	description: LangfuseDecisionModelEntryInput;
};

/** Rate on an ordered scale. Produces a numeric score. */
export type LangfuseDecisionModelScoreQuestionInput = {
	/** Question identifier. Must be unique within the evaluator. */
	id: string;
	/** Name of the score this question produces. Must be unique within the evaluator. */
	scoreName: string;
	/** Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``. */
	instructions: LangfuseDecisionModelEntryInput;
	/** The levels of the scale. Between 2 and 10, ordered from lowest to highest. */
	criteria: Array<LangfuseDecisionModelScoreCriterionInput>;
};

export type LangfuseEvaluationRuleArrayOptionsFilterOperatorInput =
	| 'any of'
	| 'none of'
	| 'all of';

export type LangfuseEvaluationRuleBooleanFilterOperatorInput = '=' | '<>';

export type LangfuseEvaluationRuleEvaluatorAssignmentInputInput = {
	/** Stable evaluator identifier. The rule automatically uses that evaluator's latest version. */
	evaluatorId: string;
	/** Rule-specific prompt-variable mapping. Set to `null` or omit to inherit the evaluator's latest default mapping. Code evaluators use the fixed runtime mapping and should use `null`. */
	variableMapping?: Array<LangfusePromptVariableMappingInputInput> | null;
};

/** One filter condition used to decide whether a live-ingested observation should be evaluated. All filters must be satisfied for the rule to run. Experiment scope is expressed with filters rather than a separate target field: - `isExperimentItemRootSpan = true` limits execution to experiment item… */
export type LangfuseEvaluationRuleFilterInput =
	| ({
			type?: 'datetime';
	  } & LangfuseDateTimeEvaluationRuleFilterInput)
	| ({
			type?: 'string';
	  } & LangfuseStringEvaluationRuleFilterInput)
	| ({
			type?: 'number';
	  } & LangfuseNumberEvaluationRuleFilterInput)
	| ({
			type?: 'stringOptions';
	  } & LangfuseStringOptionsEvaluationRuleFilterInput)
	| ({
			type?: 'categoryOptions';
	  } & LangfuseCategoryOptionsEvaluationRuleFilterInput)
	| ({
			type?: 'arrayOptions';
	  } & LangfuseArrayOptionsEvaluationRuleFilterInput)
	| ({
			type?: 'stringObject';
	  } & LangfuseStringObjectEvaluationRuleFilterInput)
	| ({
			type?: 'numberObject';
	  } & LangfuseNumberObjectEvaluationRuleFilterInput)
	| ({
			type?: 'boolean';
	  } & LangfuseBooleanEvaluationRuleFilterInput)
	| ({
			type?: 'null';
	  } & LangfuseNullEvaluationRuleFilterInput);

export type LangfuseEvaluationRuleNullFilterOperatorInput =
	| 'is null'
	| 'is not null';

export type LangfuseEvaluationRuleNumberFilterOperatorInput =
	| '='
	| '>'
	| '<'
	| '>='
	| '<=';

export type LangfuseEvaluationRuleOptionsFilterOperatorInput =
	| 'any of'
	| 'none of';

export type LangfuseEvaluationRuleStringFilterOperatorInput =
	| '='
	| 'contains'
	| 'does not contain'
	| 'starts with'
	| 'ends with';

export type LangfuseEvaluationRuleStringObjectFilterOperatorInput =
	| '='
	| 'contains'
	| 'does not contain'
	| 'starts with'
	| 'ends with'
	| 'is set'
	| 'is not set';

/** One chat message in an evaluator prompt. */
export type LangfuseEvaluatorChatMessageInput = {
	role: LangfuseEvaluatorChatMessageRoleInput;
	/** Message content. Evaluator variables use `{{variable}}` syntax. */
	content: string;
};

/** Role of an evaluator prompt message. */
export type LangfuseEvaluatorChatMessageRoleInput =
	| 'system'
	| 'user'
	| 'assistant';

/** An ordered list of chat messages. A system message is only allowed as the first message. */
export type LangfuseEvaluatorChatPromptInput =
	Array<LangfuseEvaluatorChatMessageInput>;

/** A user prompt string shortcut, or an ordered list of chat messages. */
export type LangfuseEvaluatorChatPromptInputInput =
	| string
	| LangfuseEvaluatorChatPromptInput;

/** Explicit model configuration for an evaluator. If the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model. If provided, the model must be available to the project when the evaluator or evaluation rule is enabled. */
export type LangfuseEvaluatorModelConfigInput = {
	/** Provider identifier, for example `openai` or `anthropic`. To discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values. */
	provider: string;
	/** Model identifier exposed by the provider, for example `gpt-4.1-mini`. */
	model: string;
};

/** Flat structured output definition used when creating or updating an evaluator. - `dataType` is required. - `scoreReasoningInstructions` and `scoreValueInstructions` are optional instructions. - `minValue` and `maxValue` apply only to `NUMERIC` outputs. If both are set, `minValue` must not exceed… */
export type LangfuseEvaluatorOutputDefinitionInput =
	| ({
			dataType?: 'NUMERIC';
	  } & LangfusePublicEvaluatorNumericScoreInput)
	| ({
			dataType?: 'BOOLEAN';
	  } & LangfusePublicEvaluatorBooleanScoreInput)
	| ({
			dataType?: 'CATEGORICAL';
	  } & LangfusePublicEvaluatorCategoricalScoreInput);

export type LangfuseEvaluatorOutputDefinitionBaseInput = {
	/** Optional instructions for deriving the reasoning returned with the score. */
	scoreReasoningInstructions?: string | null;
	/** Optional instructions for deriving the score value. */
	scoreValueInstructions?: string | null;
};

export type LangfuseFeedbackTargetTypeInput =
	| 'skill'
	| 'mcp-tool'
	| 'cli'
	| 'docs'
	| 'public-api'
	| 'other';

export type LangfuseLlmAdapterInput =
	| 'anthropic'
	| 'openai'
	| 'azure'
	| 'bedrock'
	| 'google-vertex-ai'
	| 'google-ai-studio';

/** The MIME type of the media record */
export type LangfuseMediaContentTypeInput =
	| 'image/png'
	| 'image/jpeg'
	| 'image/jpg'
	| 'image/webp'
	| 'image/gif'
	| 'image/svg+xml'
	| 'image/tiff'
	| 'image/bmp'
	| 'image/avif'
	| 'image/heic'
	| 'audio/mpeg'
	| 'audio/mp3'
	| 'audio/wav'
	| 'audio/ogg'
	| 'audio/oga'
	| 'audio/aac'
	| 'audio/mp4'
	| 'audio/flac'
	| 'audio/opus'
	| 'audio/webm'
	| 'video/mp4'
	| 'video/webm'
	| 'video/ogg'
	| 'video/mpeg'
	| 'video/quicktime'
	| 'video/x-msvideo'
	| 'video/x-matroska'
	| 'text/plain'
	| 'text/html'
	| 'text/css'
	| 'text/csv'
	| 'text/markdown'
	| 'text/x-python'
	| 'application/javascript'
	| 'text/x-typescript'
	| 'application/x-yaml'
	| 'application/pdf'
	| 'application/msword'
	| 'application/vnd.ms-excel'
	| 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
	| 'application/zip'
	| 'application/json'
	| 'application/xml'
	| 'application/octet-stream'
	| 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
	| 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
	| 'application/rtf'
	| 'application/x-ndjson'
	| 'application/vnd.apache.parquet'
	| 'application/gzip'
	| 'application/x-tar'
	| 'application/x-7z-compressed';

export type LangfuseMembershipRoleInput =
	| 'OWNER'
	| 'ADMIN'
	| 'MEMBER'
	| 'VIEWER';

/** Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions. */
export type LangfuseModelScopeInput = 'PROJECT' | 'ORGANIZATION' | 'LANGFUSE';

/** Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
export type LangfuseModelTokenizerIdInput = 'openai' | 'claude';

/** Unit of usage in Langfuse */
export type LangfuseModelUsageUnitInput =
	| 'CHARACTERS'
	| 'TOKENS'
	| 'MILLISECONDS'
	| 'SECONDS'
	| 'IMAGES'
	| 'REQUESTS';

export type LangfuseNullEvaluationRuleFilterInput = {
	/** Column to filter on, for example `parentObservationId`. */
	column: string;
	operator: LangfuseEvaluationRuleNullFilterOperatorInput;
	/** Empty-string placeholder. Can be omitted on servers newer than v4.78.0. */
	value: '';
};

export type LangfuseNumberEvaluationRuleFilterInput = {
	/** Column to filter on. */
	column: string;
	operator: LangfuseEvaluationRuleNumberFilterOperatorInput;
	value: number;
};

export type LangfuseNumberObjectEvaluationRuleFilterInput = {
	/** Object-valued column to filter on. */
	column: string;
	/** Key inside the object-valued column to filter on. */
	key: string;
	operator: LangfuseEvaluationRuleNumberFilterOperatorInput;
	value: number;
};

export type LangfuseObservationLevelInput =
	| 'DEBUG'
	| 'DEFAULT'
	| 'WARNING'
	| 'ERROR';

export type LangfuseOrganizationModelScopeFilterInput =
	| 'ORGANIZATION'
	| 'LANGFUSE'
	| 'ALL';

/** Key-value attribute pair for resources, scopes, or spans */
export type LangfuseOtelAttributeInput = {
	/** Attribute key (e.g., "service.name", "langfuse.observation.type") */
	key?: string | null;
	/** Attribute value */
	value?: LangfuseOtelAttributeValueInput | null;
};

/** Attribute value wrapper supporting different value types */
export type LangfuseOtelAttributeValueInput = {
	/** String value */
	stringValue?: string | null;
	intValue?: number | null | string;
	/** Double value */
	doubleValue?: number | null;
	/** Boolean value */
	boolValue?: boolean | null;
};

/** Resource attributes identifying the source of telemetry */
export type LangfuseOtelResourceInput = {
	/** Resource attributes like service.name, service.version, etc. */
	attributes?: Array<LangfuseOtelAttributeInput> | null;
};

/** Represents a collection of spans from a single resource as per OTLP specification */
export type LangfuseOtelResourceSpanInput = {
	/** Resource information */
	resource?: LangfuseOtelResourceInput | null;
	/** Array of scope spans */
	scopeSpans?: Array<LangfuseOtelScopeSpanInput> | null;
};

/** Instrumentation scope information */
export type LangfuseOtelScopeInput = {
	/** Instrumentation scope name */
	name?: string | null;
	/** Instrumentation scope version */
	version?: string | null;
	/** Additional scope attributes */
	attributes?: Array<LangfuseOtelAttributeInput> | null;
};

/** Collection of spans from a single instrumentation scope */
export type LangfuseOtelScopeSpanInput = {
	/** Instrumentation scope information */
	scope?: LangfuseOtelScopeInput | null;
	/** Array of spans */
	spans?: Array<LangfuseOtelSpanInput> | null;
};

/** Individual span representing a unit of work or operation */
export type LangfuseOtelSpanInput = {
	/** Trace ID (16 bytes, hex-encoded string in JSON or Buffer in binary) */
	traceId?: LangfuseJsonValue | null;
	/** Span ID (8 bytes, hex-encoded string in JSON or Buffer in binary) */
	spanId?: LangfuseJsonValue | null;
	/** Parent span ID if this is a child span */
	parentSpanId?: LangfuseJsonValue | null;
	/** Span name describing the operation */
	name?: string | null;
	/** Span kind (1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER) */
	kind?: number | null;
	/** Start time in nanoseconds since Unix epoch */
	startTimeUnixNano?: LangfuseJsonValue | null;
	/** End time in nanoseconds since Unix epoch */
	endTimeUnixNano?: LangfuseJsonValue | null;
	/** Span attributes including Langfuse-specific attributes (langfuse.observation.*) */
	attributes?: Array<LangfuseOtelAttributeInput> | null;
	/** Span status object */
	status?: LangfuseJsonValue | null;
};

export type LangfusePlaceholderMessageInput = {
	name: string;
	type?: LangfusePlaceholderMessageTypeInput | null;
};

export type LangfusePlaceholderMessageTypeInput = 'placeholder';

/** Condition that matches any configured value for a top-level observation attribute. */
export type LangfusePricingTierAttributeConditionInput = {
	/** Observation attribute object evaluated by this condition. */
	source: LangfusePricingTierAttributeSourceInput;
	/** Exact top-level attribute key. */
	key: string;
	/** Membership operator. */
	operator: 'in';
	/** Accepted string attribute values. At least one value is required. */
	values: Array<string>;
};

export type LangfusePricingTierAttributeSourceInput =
	| 'model_parameters'
	| 'metadata';

/** Condition input for matching a pricing tier. */
export type LangfusePricingTierConditionInputInput =
	| LangfusePricingTierUsageConditionInputInput
	| LangfusePricingTierAttributeConditionInput;

/** Input schema for creating a pricing tier. The tier ID will be automatically generated server-side. When creating a model with pricing tiers: - Exactly one tier must have isDefault=true (the fallback tier) - The default tier must have priority=0 and conditions=[] - All tier names and priorities… */
export type LangfusePricingTierInputInput = {
	/** Name of the pricing tier for display and identification purposes. Must be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context" */
	name: string;
	/** Whether this is the default tier. Exactly one tier per model must be marked as default. Requirements for default tier: - Must have isDefault=true - Must have priority=0 - Must have empty conditions array (conditions=[]) The default tier acts as a fallback when no conditional tiers match.… */
	isDefault?: boolean | null;
	/** Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first). Must be unique within the model. The default tier must have priority=0. Conditional tiers should use priority 1, 2, 3, etc. based on their specificity. */
	priority: number;
	/** Array of conditions that must ALL be met for this tier to match (AND logic). The default tier must have an empty array (conditions=[]). Conditional tiers should define one or more conditions that specify when this tier's pricing applies. Conditions can compare summed matching usage details to a… */
	conditions: Array<LangfusePricingTierConditionInputInput>;
	/** Prices (USD) by usage type for this tier. At least one price must be defined. Common usage types: "input", "output", "total", "request", "image" Prices are in USD per unit (e.g., per token). Example: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per… */
	prices: { [key: string]: number };
};

/** Comparison operators for pricing tier conditions */
export type LangfusePricingTierOperatorInput =
	| 'gt'
	| 'gte'
	| 'lt'
	| 'lte'
	| 'eq'
	| 'neq';

/** Input condition that sums usage details whose keys match a regex. */
export type LangfusePricingTierUsageConditionInputInput = {
	/** Regex pattern matched against usage detail keys. */
	usageDetailPattern: string;
	operator: LangfusePricingTierOperatorInput;
	/** Numeric threshold for the summed matching usage values. */
	value: number;
	/** Whether the usage-detail regex is case-sensitive. Defaults to false. */
	caseSensitive?: boolean | null;
};

/** Connects one prompt variable to data from an observation or experiment. Manual mappings are used for `llm_as_judge` evaluators. `code` evaluators use a fixed runtime mapping managed by Langfuse. How to build a valid mapping list: 1. Create the evaluator or fetch it with `GET /evaluators/{id}`.… */
export type LangfusePromptVariableMappingInputInput = {
	/** Prompt variable name without braces. Example: for the prompt `Judge {{input}} against {{output}}`, use `input` and `output`. */
	variable: string;
	/** Source field that should populate the prompt variable. Available sources are `input`, `output`, `metadata`, `tool_calls`, `expected_output`, and `experiment_item_metadata`. */
	source: LangfusePromptVariableMappingSourceInput;
	/** Optional JSONPath selector applied to the selected source before it is passed to the evaluator prompt. Requirements: - Must start with `$` - Must be a syntactically valid JSONPath expression - Most useful with `source=metadata` */
	jsonPath?: string | null;
};

/** Source field used to populate a prompt variable. Use these values when mapping evaluator prompt variables to live data. Source semantics: - `input`: the observation input payload - `output`: the observation output payload - `metadata`: the observation metadata object. Combine with `jsonPath`… */
export type LangfusePromptVariableMappingSourceInput =
	| 'input'
	| 'output'
	| 'metadata'
	| 'tool_calls'
	| 'expected_output'
	| 'experiment_item_metadata';

export type LangfusePublicEvaluatorBooleanScoreInput =
	LangfuseEvaluatorOutputDefinitionBaseInput & {
		/** Boolean score output. */
		dataType: 'BOOLEAN';
	};

export type LangfusePublicEvaluatorCategoricalScoreInput =
	LangfuseEvaluatorOutputDefinitionBaseInput & {
		/** Categorical score output. */
		dataType: 'CATEGORICAL';
		/** Allowed category values. At least two unique values are required. */
		categories: Array<string>;
		/** Whether the evaluator may return more than one category. */
		shouldAllowMultipleMatches: boolean;
	};

export type LangfusePublicEvaluatorNumericScoreInput =
	LangfuseEvaluatorOutputDefinitionBaseInput & {
		/** Numeric score output. */
		dataType: 'NUMERIC';
		/** Optional inclusive minimum value. */
		minValue?: number | null;
		/** Optional inclusive maximum value. */
		maxValue?: number | null;
	};

export type LangfuseScimEmailInput = {
	primary: boolean;
	value: string;
	type: string;
};

export type LangfuseScimGroupMemberReferenceInput = {
	/** SCIM User ID */
	value: string;
};

export type LangfuseScimNameInput = {
	formatted?: string | null;
};

export type LangfuseScimPatchOperationInput = {
	/** One of `add`, `remove`, `replace` */
	op: string;
	path?: string | null;
	value?: LangfuseJsonValue | null;
};

export type LangfuseScoreConfigDataTypeInput =
	| 'NUMERIC'
	| 'BOOLEAN'
	| 'CATEGORICAL'
	| 'TEXT';

export type LangfuseScoreDataTypeInput =
	| 'NUMERIC'
	| 'BOOLEAN'
	| 'CATEGORICAL'
	| 'CORRECTION'
	| 'TEXT';

/** Provide exactly one of content or sha256Hash for each path. */
export type LangfuseSkillVersionFileCreateInputInput =
	| LangfuseSkillVersionFileInputInput
	| LangfuseSkillVersionFileReferenceInput;

export type LangfuseSkillVersionFileInputInput = {
	path: string;
	/** UTF-8 text content. The server computes the hash and byte length. */
	content: string;
};

export type LangfuseSkillVersionFileReferenceInput = {
	path: string;
	/** Canonical base64-encoded SHA-256 from a skill file manifest. The content must already exist in this project. */
	sha256Hash: string;
};

export type LangfuseStringEvaluationRuleFilterInput = {
	/** Column to filter on. */
	column: string;
	operator: LangfuseEvaluationRuleStringFilterOperatorInput;
	value: string;
};

export type LangfuseStringObjectEvaluationRuleFilterInput = {
	/** Object-valued column to filter on. Currently only `metadata` is supported. */
	column: string;
	/** Top-level key inside the object-valued column to filter on. */
	key: string;
	/** Use `is set` / `is not set` to filter on key presence. */
	operator: LangfuseEvaluationRuleStringObjectFilterOperatorInput;
	/** Value to compare against. Ignored for `is set` / `is not set`; send `""`. */
	value: string;
};

export type LangfuseStringOptionsEvaluationRuleFilterInput = {
	/** Column to filter on. */
	column: string;
	operator: LangfuseEvaluationRuleOptionsFilterOperatorInput;
	/** One or more allowed string values. */
	value: Array<string>;
};

export type LangfuseAnnotationQueue = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	scoreConfigIds?: Array<string> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LangfuseAnnotationQueueItem = {
	id?: string | null;
	queueId?: string | null;
	objectId?: string | null;
	objectType?: LangfuseAnnotationQueueObjectType | null;
	status?: LangfuseAnnotationQueueStatus | null;
	completedAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LangfuseAnnotationQueueObjectType = string;

export type LangfuseAnnotationQueueStatus = string;

/** Response for API key deletion */
export type LangfuseApiKeyDeletionResponse = {
	success?: boolean | null;
};

/** List of API keys for a project */
export type LangfuseApiKeyList = {
	apiKeys?: Array<LangfuseApiKeySummary> | null;
};

/** Response for API key creation */
export type LangfuseApiKeyResponse = {
	id?: string | null;
	createdAt?: string | null;
	/** Expiration timestamp. Null if the key does not expire. */
	expiresAt?: string | null;
	publicKey?: string | null;
	secretKey?: string | null;
	displaySecretKey?: string | null;
	/** Name of the API key. Contains the same value as note; null if no name was provided. */
	name?: string | null;
	/** Deprecated alias for name. Contains the same value as name. */
	note?: string | null;
};

/** Summary of an API key */
export type LangfuseApiKeySummary = {
	id?: string | null;
	createdAt?: string | null;
	/** Expiration timestamp. Null if the key does not expire. */
	expiresAt?: string | null;
	lastUsedAt?: string | null;
	/** Name of the API key. Contains the same value as note; null if no name was provided. */
	name?: string | null;
	/** Deprecated alias for name. Contains the same value as name. */
	note?: string | null;
	publicKey?: string | null;
	displaySecretKey?: string | null;
};

export type LangfuseAuthenticationScheme = {
	name?: string | null;
	description?: string | null;
	specUri?: string | null;
	type?: string | null;
	primary?: boolean | null;
};

export type LangfuseBasePrompt = {
	name?: string | null;
	version?: number | null;
	config?: LangfuseJsonValue | null;
	/** List of deployment labels of this prompt version. */
	labels?: Array<string> | null;
	/** List of tags. Used to filter via UI and API. The same across versions of a prompt. */
	tags?: Array<string> | null;
	/** Commit message for this prompt version. */
	commitMessage?: string | null;
	/** The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used. */
	resolutionGraph?: Record<string, LangfuseJsonValue> | null;
};

export type LangfuseBaseScoreV3 = {
	id?: string | null;
	projectId?: string | null;
	name?: string | null;
	source?: LangfuseScoreSource | null;
	timestamp?: string | null;
	/** The environment from which this score originated. */
	environment?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** Optional comment attached to the score. Present when "details" is included in the fields parameter. */
	comment?: string | null;
	/** The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter. */
	configId?: string | null;
	/** Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter. */
	metadata?: Record<string, LangfuseJsonValue> | null;
	/** The user who created this score, if available. Present when "annotation" is included in the fields parameter. */
	authorUserId?: string | null;
	/** The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter. */
	queueId?: string | null;
	/** The entity this score is attached to (trace, observation, session, or experiment). Present when "subject" is included in the fields parameter. */
	subject?: LangfuseScoreSubjectV3 | null;
};

/** Field group selecting which columns are included in the export. Applies to all export sources. - Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations… */
export type LangfuseBlobStorageExportFieldGroup = string;

export type LangfuseBlobStorageExportFrequency = string;

export type LangfuseBlobStorageExportMode = string;

/** What data the integration exports. - `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted. - `OBSERVATIONS_V2`: same data model as… */
export type LangfuseBlobStorageExportSource = string;

/** How Langfuse authenticates to the bucket. - `ACCESS_KEYS`: stored access key ID and secret access key. - `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`,… */
export type LangfuseBlobStorageIntegrationAuthType = string;

export type LangfuseBlobStorageIntegrationDeletionResponse = {
	message?: string | null;
};

/** File type reported for an existing integration. */
export type LangfuseBlobStorageIntegrationFileTypeResponse = string;

export type LangfuseBlobStorageIntegrationResponse = {
	id?: string | null;
	projectId?: string | null;
	type?: LangfuseBlobStorageIntegrationType | null;
	bucketName?: string | null;
	endpoint?: string | null;
	region?: string | null;
	authType?: LangfuseBlobStorageIntegrationAuthType | null;
	accessKeyId?: string | null;
	/** IAM role Langfuse assumes. May be set while `authType` is `ACCESS_KEYS` if the integration used `ROLE_ARN` before. */
	roleArn?: string | null;
	/** External ID Langfuse passes when assuming `roleArn`. Require it in the role's trust policy with an `sts:ExternalId` condition. Null until the integration first uses `ROLE_ARN`. */
	externalId?: string | null;
	/** Langfuse role that must be trusted by `roleArn`. Null when the deployment does not support IAM role auth or the organization is not on an Enterprise plan. */
	crossAccountRoleArn?: string | null;
	prefix?: string | null;
	exportFrequency?: LangfuseBlobStorageExportFrequency | null;
	enabled?: boolean | null;
	forcePathStyle?: boolean | null;
	fileType?: LangfuseBlobStorageIntegrationFileTypeResponse | null;
	exportMode?: LangfuseBlobStorageExportMode | null;
	exportStartDate?: string | null;
	compressed?: boolean | null;
	exportSource?: LangfuseBlobStorageExportSource | null;
	/** Field groups included in each exported observation and score row. An empty list is treated as all observation groups and no score groups during export. Core score columns are always exported. */
	exportFieldGroups?: Array<LangfuseBlobStorageExportFieldGroup> | null;
	nextSyncAt?: string | null;
	lastSyncAt?: string | null;
	lastError?: string | null;
	lastErrorAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LangfuseBlobStorageIntegrationStatusResponse = {
	id?: string | null;
	projectId?: string | null;
	syncStatus?: LangfuseBlobStorageSyncStatus | null;
	enabled?: boolean | null;
	/** End of the last successfully exported time window. Compare against your ETL bookmark to determine if new data is available. Null if the integration has never synced. */
	lastSyncAt?: string | null;
	/** When the next export is scheduled. Null if no sync has occurred yet. */
	nextSyncAt?: string | null;
	/** Raw error message from the storage provider (S3/Azure/GCS) if the last export failed. Cleared on successful export. */
	lastError?: string | null;
	/** When the last error occurred. Cleared on successful export. */
	lastErrorAt?: string | null;
};

export type LangfuseBlobStorageIntegrationType = string;

export type LangfuseBlobStorageIntegrationsResponse = {
	data?: Array<LangfuseBlobStorageIntegrationResponse> | null;
};

/** Sync status of the blob storage integration: - `disabled` — integration is not enabled - `error` — last export failed (see `lastError` for details) - `running` — an export job is currently being processed - `queued` — next export is overdue (`nextSyncAt` is in the past) and waiting to be picked… */
export type LangfuseBlobStorageSyncStatus = string;

export type LangfuseBooleanScoreV3 = LangfuseBaseScoreV3 & {
	/** The boolean value of the score. */
	value?: boolean | null;
};

export type LangfuseBulkConfig = {
	supported?: boolean | null;
	maxOperations?: number | null;
	maxPayloadSize?: number | null;
};

export type LangfuseCategoricalScoreV3 = LangfuseBaseScoreV3 & {
	/** The string category value of the score. */
	value?: string | null;
};

export type LangfuseChatMessage = {
	role?: string | null;
	content?: string | null;
	type?: LangfuseChatMessageType | null;
};

export type LangfuseChatMessageType = string;

export type LangfuseChatMessageWithPlaceholders =
	| LangfuseChatMessage
	| LangfusePlaceholderMessage;

export type LangfuseChatPrompt = LangfuseBasePrompt & {
	prompt?: Array<LangfuseChatMessageWithPlaceholders> | null;
};

export type LangfuseCodeEvaluator = LangfuseEvaluatorBase & {
	/** Evaluator type. */
	type?: string | null;
	/** Source code executed by the latest evaluator version. */
	sourceCode?: string | null;
	/** Runtime language used to execute the latest source code. */
	sourceCodeLanguage?: LangfuseCodeEvaluatorSourceCodeLanguage | null;
};

/** Code evaluator runtime language. */
export type LangfuseCodeEvaluatorSourceCodeLanguage = string;

export type LangfuseCodeEvaluatorVersion = LangfuseEvaluatorVersionBase & {
	/** Evaluator type. */
	type?: string | null;
	/** Source code executed for each matched observation. */
	sourceCode?: string | null;
	/** Runtime language used to execute the source code. */
	sourceCodeLanguage?: LangfuseCodeEvaluatorSourceCodeLanguage | null;
};

export type LangfuseComment = {
	id?: string | null;
	projectId?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	objectType?: LangfuseCommentObjectType | null;
	objectId?: string | null;
	content?: string | null;
	/** The user ID of the comment author */
	authorUserId?: string | null;
};

export type LangfuseCommentObjectType = string;

export type LangfuseConfigCategory = {
	value?: number | null;
	label?: string | null;
};

export type LangfuseCorrectionScoreV3 = LangfuseBaseScoreV3 & {
	/** The correction content of the score. Empty string if not set. */
	value?: string | null;
};

export type LangfuseCreateAnnotationQueueAssignmentResponse = {
	userId?: string | null;
	queueId?: string | null;
	projectId?: string | null;
};

export type LangfuseCreateCommentResponse = {
	/** The id of the created object in Langfuse */
	id?: string | null;
};

export type LangfuseCreateScoreBatchError = {
	message?: string | null;
};

/** Batch accepted (HTTP 202). */
export type LangfuseCreateScoreBatchResponse = {
	message?: string | null;
};

/** Acceptance counts and errors (HTTP 207). */
export type LangfuseCreateScoreBatchResults = {
	accepted?: number | null;
	rejected?: number | null;
	errors?: Array<LangfuseCreateScoreBatchError> | null;
};

export type LangfuseCreateScoresResponse =
	| LangfuseCreateScoreBatchResults
	| LangfuseCreateScoreBatchResponse;

/** User who created the resource, or `null` when no user can be resolved. */
export type LangfuseCreator = {
	/** User identifier. */
	id?: string | null;
	/** User name, or `null` when unavailable. */
	name?: string | null;
};

/** Cursor pagination metadata. */
export type LangfuseCursorMeta = LangfuseUtilsCursorMetaResponse;

export type LangfuseDataset = {
	id?: string | null;
	name?: string | null;
	/** Description of the dataset */
	description?: string | null;
	/** Metadata associated with the dataset */
	metadata?: LangfuseJsonValue | null;
	/** JSON Schema for validating dataset item inputs */
	inputSchema?: Record<string, LangfuseJsonValue> | null;
	/** JSON Schema for validating dataset item expected outputs */
	expectedOutputSchema?: Record<string, LangfuseJsonValue> | null;
	projectId?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LangfuseDatasetItem = {
	id?: string | null;
	status?: LangfuseDatasetStatus | null;
	/** Input data for the dataset item */
	input?: LangfuseJsonValue | null;
	/** Expected output for the dataset item */
	expectedOutput?: LangfuseJsonValue | null;
	/** Metadata associated with the dataset item */
	metadata?: LangfuseJsonValue | null;
	/** The trace ID that sourced this dataset item */
	sourceTraceId?: string | null;
	/** The observation ID that sourced this dataset item */
	sourceObservationId?: string | null;
	datasetId?: string | null;
	datasetName?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in… */
	version?: string | null;
	/** Resolved Langfuse media references found in input, expectedOutput, and metadata. */
	mediaReferences?: Array<LangfuseDatasetItemMediaReference> | null;
};

export type LangfuseDatasetItemMediaReference = {
	/** The dataset item field containing the reference */
	field?: LangfuseDatasetItemMediaReferenceField | null;
	/** The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@` */
	referenceString?: string | null;
	/** JSONPath of the string holding the reference within the field, e.g. `$['image']` */
	jsonPath?: string | null;
	/** The resolved media record. */
	media?: LangfuseDatasetItemMediaReferenceMedia | null;
};

export type LangfuseDatasetItemMediaReferenceField = string;

export type LangfuseDatasetItemMediaReferenceMedia = {
	/** The unique langfuse identifier of the media record */
	mediaId?: string | null;
	/** The MIME type of the media record */
	contentType?: string | null;
	/** The size of the media record in bytes */
	contentLength?: number | null;
	/** The signed download URL of the media record */
	url?: string | null;
	/** The expiry date and time of the download URL */
	urlExpiry?: string | null;
};

export type LangfuseDatasetStatus = string;

/** Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies. */
export type LangfuseDecisionModelBooleanCriteria = {
	/** When the statement is true. */
	true?: LangfuseDecisionModelBooleanCriterion | null;
	/** When the statement is false. */
	false?: LangfuseDecisionModelBooleanCriterion | null;
};

/** One answer of a `boolean` question. */
export type LangfuseDecisionModelBooleanCriterion = {
	/** Description of when this answer applies. */
	description?: LangfuseDecisionModelEntry | null;
};

/** Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true. */
export type LangfuseDecisionModelBooleanQuestion = {
	/** Question identifier. Must be unique within the evaluator. */
	id?: string | null;
	/** Name of the score this question produces. Must be unique within the evaluator. */
	scoreName?: string | null;
	/** Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``. */
	instructions?: LangfuseDecisionModelEntry | null;
	/** Optional descriptions of when the statement is true and when it is false. */
	criteria?: LangfuseDecisionModelBooleanCriteria | null;
};

/** One allowed answer of a `choice` question. */
export type LangfuseDecisionModelChoiceCriterion = {
	/** Answer value stored as the categorical score value. Must be unique within the question. */
	value?: string | null;
	/** Optional description of when this answer applies. */
	description?: LangfuseDecisionModelEntry | null;
};

/** Pick one of a fixed list of options. Produces a categorical score. */
export type LangfuseDecisionModelChoiceQuestion = {
	/** Question identifier. Must be unique within the evaluator. */
	id?: string | null;
	/** Name of the score this question produces. Must be unique within the evaluator. */
	scoreName?: string | null;
	/** Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``. */
	instructions?: LangfuseDecisionModelEntry | null;
	/** The allowed answers. Between 2 and 255, with unique values. */
	criteria?: Array<LangfuseDecisionModelChoiceCriterion> | null;
};

/** Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions. */
export type LangfuseDecisionModelEntry =
	| string
	| Record<string, LangfuseJsonValue>
	| Array<LangfuseJsonValue>
	| number
	| boolean;

export type LangfuseDecisionModelEvaluator = LangfuseEvaluatorBase & {
	/** Evaluator type. */
	type?: string | null;
	/** Typed questions answered by the latest evaluator version. */
	questions?: Array<LangfuseDecisionModelQuestion> | null;
	/** State keys available to the questions and evaluation-rule mappings. */
	variables?: Array<string> | null;
	/** Default mapping from observation data to state keys for the latest version. */
	variableMapping?: Array<LangfusePromptVariableMappingRead> | null;
	/** Decision-model connection and model used by the latest version. */
	modelConfig?: LangfuseEvaluatorModelConfig | null;
};

export type LangfuseDecisionModelEvaluatorVersion =
	LangfuseEvaluatorVersionBase & {
		/** Evaluator type. */
		type?: string | null;
		/** Typed questions answered during evaluation. */
		questions?: Array<LangfuseDecisionModelQuestion> | null;
		/** State keys available to the questions and evaluation-rule mappings. */
		variables?: Array<string> | null;
		/** Default mapping from observation data to state keys. */
		variableMapping?: Array<LangfusePromptVariableMappingRead> | null;
		/** Decision-model connection and model used for evaluation. */
		modelConfig?: LangfuseEvaluatorModelConfig | null;
	};

/** One typed question answered by a decision-model evaluator. Each question produces one score. */
export type LangfuseDecisionModelQuestion =
	| ({
			type?: string | null;
	  } & LangfuseDecisionModelChoiceQuestion)
	| ({
			type?: string | null;
	  } & LangfuseDecisionModelScoreQuestion)
	| ({
			type?: string | null;
	  } & LangfuseDecisionModelBooleanQuestion);

/** One level of a `score` question, ordered from lowest to highest. */
export type LangfuseDecisionModelScoreCriterion = {
	/** Description of this level. */
	description?: LangfuseDecisionModelEntry | null;
};

/** Rate on an ordered scale. Produces a numeric score. */
export type LangfuseDecisionModelScoreQuestion = {
	/** Question identifier. Must be unique within the evaluator. */
	id?: string | null;
	/** Name of the score this question produces. Must be unique within the evaluator. */
	scoreName?: string | null;
	/** Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``. */
	instructions?: LangfuseDecisionModelEntry | null;
	/** The levels of the scale. Between 2 and 10, ordered from lowest to highest. */
	criteria?: Array<LangfuseDecisionModelScoreCriterion> | null;
};

export type LangfuseDeleteAnnotationQueueAssignmentResponse = {
	success?: boolean | null;
};

export type LangfuseDeleteAnnotationQueueItemResponse = {
	success?: boolean | null;
	message?: string | null;
};

export type LangfuseDeleteDatasetItemResponse = {
	/** Success message after deletion */
	message?: string | null;
};

export type LangfuseDeleteLlmConnectionResponse = {
	message?: string | null;
};

export type LangfuseDeleteOrganizationModelResponse = {
	message?: string | null;
};

export type LangfuseDeleteSkillVersionResponse = {
	deleted?: boolean | null;
};

export type LangfuseDeleteTraceResponse = {
	message?: string | null;
};

/** Confirmation returned after successful evaluation-rule deletion. */
export type LangfuseDeletedEvaluationRule = {
	/** Identifier of the deleted evaluation rule. */
	id?: string | null;
};

/** Confirmation returned after successful evaluator deletion. */
export type LangfuseDeletedEvaluator = {
	/** Identifier of the deleted evaluator. */
	id?: string | null;
};

/** Empty response for 204 No Content responses */
export type LangfuseEmptyResponse = Record<string, LangfuseJsonValue>;

/** Live evaluation rule for incoming observations. A rule determines which evaluators should be used, which observations should trigger scoring, how often scoring should run, and which observation fields should populate prompt variables. */
export type LangfuseEvaluationRule = {
	/** Stable evaluation-rule identifier. */
	id?: string | null;
	/** Human-readable rule name. This is independent from evaluator names and does not need to be unique. */
	name?: string | null;
	/** User who created this rule, or `null` when no user can be resolved. */
	createdBy?: LangfuseCreator | null;
	/** Whether live execution is enabled for this rule. */
	enabled?: boolean | null;
	/** Fraction of matching observations that should be evaluated. Must be between `0` and `1`. - `1` evaluates every matching observation. - `0.25` evaluates approximately 25% of matching observations. */
	sampling?: number | null;
	/** List of stored filter conditions returned verbatim. Filters with a `key` use the keyed response shape; all others use the base shape. These response shapes are not broken down by internal filter type. An empty list matches every incoming object. */
	filter?: Array<LangfuseEvaluationRuleReadFilter> | null;
	/** Evaluators attached to this rule in deterministic assignment order. */
	evaluatorAssignments?: Array<LangfuseEvaluatorAssignment> | null;
	/** Timestamp when the evaluation rule was created. */
	createdAt?: string | null;
	/** Timestamp when the evaluation rule was last updated. */
	updatedAt?: string | null;
};

/** Evaluation-rule assignment associated with this evaluator. */
export type LangfuseEvaluationRuleAssignment = {
	/** Stable identifier of the assigned evaluation rule. */
	evaluationRuleId?: string | null;
	/** Rule-specific variable mapping override. Omitted when the evaluator's latest default mapping is inherited. Legacy mappings use the explicit `legacy` variant. */
	variableMappingOverride?: Array<LangfusePromptVariableMapping> | null;
};

/** Filter returned verbatim by evaluation-rule read endpoints. Filters with a stored `key` use the keyed shape. All other filters use the base shape. Response filters are intentionally not broken down by their internal `type` value. */
export type LangfuseEvaluationRuleReadFilter =
	| LangfuseEvaluationRuleReadFilterWithKey
	| LangfuseEvaluationRuleReadFilterBase;

/** Stored filter returned verbatim by evaluation-rule read endpoints. */
export type LangfuseEvaluationRuleReadFilterBase = {
	/** Stored filter type. This is not broken down into separate public response types. */
	type?: string | null;
	column?: string | null;
	operator?: string | null;
	/** Stored filter value. Its shape depends on the filter type. */
	value?: LangfuseJsonValue | null;
};

export type LangfuseEvaluationRuleReadFilterWithKey =
	LangfuseEvaluationRuleReadFilterBase & {
		/** Stored object or legacy filter key. */
		key?: string | null;
	};

export type LangfuseEvaluationRulesPage = {
	/** Evaluation rules for this page. */
	data?: Array<LangfuseEvaluationRule> | null;
	/** Cursor pagination metadata. */
	meta?: LangfuseCursorMeta | null;
};

/** One evaluator that can be used for scoring. An evaluator describes **how** to score data. Associated evaluation rules describe **which** live objects should be evaluated. */
export type LangfuseEvaluator =
	| ({
			type?: string | null;
	  } & LangfuseLlmAsJudgeEvaluator)
	| ({
			type?: string | null;
	  } & LangfuseCodeEvaluator)
	| ({
			type?: string | null;
	  } & LangfuseDecisionModelEvaluator);

export type LangfuseEvaluatorAssignment = {
	/** Stable identifier of the evaluator associated with this rule. */
	evaluatorId?: string | null;
	/** Stored rule-specific override, or `null` when the evaluator's latest default mapping is inherited. Legacy mappings are returned as an explicit `legacy` variant. */
	variableMapping?: Array<LangfusePromptVariableMapping> | null;
};

export type LangfuseEvaluatorBase = {
	/** Stable identifier of this evaluator across all versions. */
	id?: string | null;
	/** Human-readable evaluator name. Names are not identifiers and do not need to be unique. */
	name?: string | null;
	/** Optional human-readable evaluator description. */
	description?: string | null;
	/** User who created this evaluator, or `null` when no user can be resolved. */
	createdBy?: LangfuseCreator | null;
	/** Effective evaluator status after Langfuse validates its runtime configuration. */
	status?: LangfuseEvaluatorStatus | null;
	/** Timestamp when the evaluator was paused, otherwise `null`. */
	pausedAt?: string | null;
	/** Machine-readable reason when `status=paused`, otherwise `null`. */
	pausedReason?: string | null;
	/** Human-readable explanation when `status=paused`, otherwise `null`. */
	pausedMessage?: string | null;
	/** All modern and legacy evaluation-rule assignments in newest-assignment-first order. Rule-specific mappings are exposed as `variableMappingOverride`; inherited defaults are omitted. */
	evaluationRuleAssignments?: Array<LangfuseEvaluationRuleAssignment> | null;
	/** Timestamp when the evaluator was created. */
	createdAt?: string | null;
	/** Timestamp when the evaluator was last updated. */
	updatedAt?: string | null;
	/** Stable identifier of the latest evaluator version. */
	versionId?: string | null;
	/** Monotonically increasing latest evaluator version number. */
	version?: number | null;
	/** Timestamp when the latest evaluator version was created. */
	versionCreatedAt?: string | null;
	/** User who created the latest evaluator version, or `null` when no user can be resolved. */
	versionCreatedBy?: LangfuseCreator | null;
};

/** One chat message in an evaluator prompt. */
export type LangfuseEvaluatorChatMessage = {
	role?: LangfuseEvaluatorChatMessageRole | null;
	/** Message content. Evaluator variables use `{{variable}}` syntax. */
	content?: string | null;
};

/** Role of an evaluator prompt message. */
export type LangfuseEvaluatorChatMessageRole = string;

/** An ordered list of chat messages. A system message is only allowed as the first message. */
export type LangfuseEvaluatorChatPrompt = Array<LangfuseEvaluatorChatMessage>;

/** Explicit model configuration for an evaluator. If the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model. If provided, the model must be available to the project when the evaluator or evaluation rule is enabled. */
export type LangfuseEvaluatorModelConfig = {
	/** Provider identifier, for example `openai` or `anthropic`. To discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values. */
	provider?: string | null;
	/** Model identifier exposed by the provider, for example `gpt-4.1-mini`. */
	model?: string | null;
};

export type LangfuseEvaluatorOutputDefinitionBase = {
	/** Optional instructions for deriving the reasoning returned with the score. */
	scoreReasoningInstructions?: string | null;
	/** Optional instructions for deriving the score value. */
	scoreValueInstructions?: string | null;
};

/** Effective evaluator runtime status. - `active`: the evaluator can run. - `paused`: Langfuse paused execution until the underlying issue is resolved. */
export type LangfuseEvaluatorStatus = string;

export type LangfuseEvaluatorVersion =
	| ({
			type?: string | null;
	  } & LangfuseLlmAsJudgeEvaluatorVersion)
	| ({
			type?: string | null;
	  } & LangfuseCodeEvaluatorVersion)
	| ({
			type?: string | null;
	  } & LangfuseDecisionModelEvaluatorVersion);

export type LangfuseEvaluatorVersionBase = {
	/** Stable identifier of this evaluator version. */
	id?: string | null;
	/** Monotonically increasing evaluator version number. */
	version?: number | null;
	/** Timestamp when this evaluator version was created. */
	createdAt?: string | null;
	/** User who created this version, or `null` when no user can be resolved. */
	createdBy?: LangfuseCreator | null;
};

export type LangfuseEvaluatorVersionsPage = {
	/** Evaluator versions for this page in newest-first order. */
	data?: Array<LangfuseEvaluatorVersion> | null;
	/** Cursor pagination metadata. */
	meta?: LangfuseCursorMeta | null;
};

export type LangfuseEvaluatorsPage = {
	/** Evaluators for this page. */
	data?: Array<LangfuseEvaluator> | null;
	/** Cursor pagination metadata. */
	meta?: LangfuseCursorMeta | null;
};

export type LangfuseExperiment = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	/** Start of the experiment, i.e. the earliest event within the requested time range. Clipped to `fromStartTime` when the experiment started before the requested range. */
	startTime?: string | null;
	/** End of the experiment, i.e. the latest event end within the requested time range. */
	endTime?: string | null;
	/** Number of experiment items within the requested time range. */
	itemCount?: number | null;
	/** Null when the experiment is not associated with a dataset. */
	datasetId?: string | null;
	/** Included only when `fields=metadata` is requested. */
	metadata?: Record<string, LangfuseJsonValue> | null;
	/** Included only when `fields=scores` is requested. Contains scores directly attached to the experiment. */
	scores?: Array<LangfuseScoreV3> | null;
};

export type LangfuseExperimentItem = {
	id?: string | null;
	traceId?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	level?: LangfuseObservationLevel | null;
	environment?: string | null;
	experimentId?: string | null;
	experimentName?: string | null;
	experimentItemId?: string | null;
	/** Included when `fields=dataset` is requested. */
	experimentDatasetId?: string | null;
	/** Included when `fields=dataset` is requested. */
	experimentItemVersion?: string | null;
	/** Included when `fields=io` is requested. */
	input?: LangfuseJsonValue | null;
	/** Included when `fields=io` is requested. */
	output?: LangfuseJsonValue | null;
	/** Included when `fields=io` is requested. */
	expectedOutput?: LangfuseJsonValue | null;
	/** Included when `fields=metadata` is requested. */
	metadata?: Record<string, LangfuseJsonValue> | null;
	/** Included when `fields=itemMetadata` is requested. */
	experimentItemMetadata?: Record<string, LangfuseJsonValue> | null;
	/** Included when `fields=experimentMetadata` is requested. */
	experimentMetadata?: Record<string, LangfuseJsonValue> | null;
	/** Included when `fields=experimentMetadata` is requested. */
	experimentDescription?: string | null;
	/** Included only when `fields=scores` is requested. Contains item and trace scores only; experiment-level scores are returned by the experiments endpoint. */
	scores?: Array<LangfuseScoreV3> | null;
};

export type LangfuseExperimentItemsResponse = {
	data?: Array<LangfuseExperimentItem> | null;
	meta?: LangfuseExperimentsResponseMeta | null;
};

export type LangfuseExperimentsResponse = {
	data?: Array<LangfuseExperiment> | null;
	meta?: LangfuseExperimentsResponseMeta | null;
};

/** Metadata for cursor-based pagination. */
export type LangfuseExperimentsResponseMeta = LangfuseUtilsCursorMetaResponse;

export type LangfuseFilterConfig = {
	supported?: boolean | null;
	maxResults?: number | null;
};

export type LangfuseGetCommentsResponse = {
	data?: Array<LangfuseComment> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfuseGetMediaResponse = {
	/** The unique langfuse identifier of a media record */
	mediaId?: string | null;
	/** The MIME type of the media record */
	contentType?: string | null;
	/** The size of the media record in bytes */
	contentLength?: number | null;
	/** The date and time when the media record was uploaded */
	uploadedAt?: string | null;
	/** The download URL of the media record */
	url?: string | null;
	/** The expiry date and time of the media record download URL */
	urlExpiry?: string | null;
};

export type LangfuseGetMediaUploadUrlResponse = {
	/** The presigned upload URL. If the asset is already uploaded, this will be null */
	uploadUrl?: string | null;
	/** The unique langfuse identifier of a media record */
	mediaId?: string | null;
};

export type LangfuseGetScoresV3Meta = LangfuseUtilsCursorMetaResponse & {
	limit?: number | null;
};

export type LangfuseGetScoresV3Response = {
	data?: Array<LangfuseScoreV3> | null;
	meta?: LangfuseGetScoresV3Meta | null;
};

export type LangfuseGroupMeta = {
	resourceType?: string | null;
	created?: string | null;
	lastModified?: string | null;
	location?: string | null;
};

export type LangfuseHealthResponse = {
	/** Langfuse server version */
	version?: string | null;
	status?: string | null;
};

/** **Deprecated:** Legacy Langfuse object kind used by trace and dataset evaluation rules. */
export type LangfuseLegacyEvaluationObject = string;

/** **Deprecated:** Connects one prompt variable to data from a legacy trace or dataset evaluation rule. `langfuseObject` selects the object kind. `objectName` separately selects a named observation and is `null` for trace and dataset-item mappings. */
export type LangfuseLegacyPromptVariableMapping = {
	/** Explicitly marks this as a legacy mapping. */
	mappingType?: string | null;
	/** Prompt variable name without braces. */
	variable?: string | null;
	/** Legacy object kind selected as the mapping source. */
	langfuseObject?: LangfuseLegacyEvaluationObject | null;
	/** Observation name to match, or `null` when `langfuseObject` is `trace` or `dataset_item`. */
	objectName?: string | null;
	/** Field selected from the legacy object. */
	source?: string | null;
	/** Optional JSONPath selector applied to the selected field. */
	jsonPath?: string | null;
};

export type LangfuseLlmAsJudgeEvaluator = LangfuseEvaluatorBase & {
	/** Evaluator type. */
	type?: string | null;
	/** Ordered chat messages used by the latest evaluator version. */
	prompt?: LangfuseEvaluatorChatPrompt | null;
	/** Variables extracted from the latest prompt and available for evaluation-rule mappings. */
	variables?: Array<string> | null;
	/** Default variable mapping for the latest version, or `null` when no default is configured. */
	variableMapping?: Array<LangfusePromptVariableMappingRead> | null;
	/** Explicit model configuration for the latest version, or `null` when the project's default evaluation model is used. */
	modelConfig?: LangfuseEvaluatorModelConfig | null;
	/** Structured output schema returned by the latest evaluator version. */
	outputDefinition?: LangfusePublicEvaluatorOutputDefinition | null;
};

export type LangfuseLlmAsJudgeEvaluatorVersion =
	LangfuseEvaluatorVersionBase & {
		/** Evaluator type. */
		type?: string | null;
		/** Ordered chat messages used during evaluation. */
		prompt?: LangfuseEvaluatorChatPrompt | null;
		/** Variables extracted from the prompt and available for evaluation-rule mappings. Every variable must be mapped exactly once when a rule provides an explicit mapping. */
		variables?: Array<string> | null;
		/** Default variable mapping for this evaluator version, or `null` when no default is configured. */
		variableMapping?: Array<LangfusePromptVariableMappingRead> | null;
		/** Explicit model configuration, or `null` when the project's default evaluation model is used. */
		modelConfig?: LangfuseEvaluatorModelConfig | null;
		/** Structured output schema returned by this evaluator. Responses include `dataType` and omit the internal output-definition persistence version. */
		outputDefinition?: LangfusePublicEvaluatorOutputDefinition | null;
	};

/** LLM API connection configuration (secrets excluded) */
export type LangfuseLlmConnection = {
	id?: string | null;
	/** Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting. */
	provider?: string | null;
	/** The adapter used to interface with the LLM */
	adapter?: string | null;
	/** Masked version of the secret key for display purposes */
	displaySecretKey?: string | null;
	/** Custom base URL for the LLM API */
	baseURL?: string | null;
	/** List of custom model names available for this connection */
	customModels?: Array<string> | null;
	/** Whether to include default models for this adapter */
	withDefaultModels?: boolean | null;
	/** Keys of extra headers sent with requests (values excluded for security) */
	extraHeaderKeys?: Array<string> | null;
	/** Adapter-specific configuration. Required for Bedrock (`{"region":"us-east-1"}`, optionally with `"customModelConfig"`), optional for OpenAI (`{"useResponsesApi":true}`), optional for VertexAI (`{"location":"us-central1"}`), not used by other adapters. */
	config?: Record<string, LangfuseJsonValue> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LangfuseMembershipDeletionResponse = {
	message?: string | null;
	userId?: string | null;
};

export type LangfuseMembershipResponse = {
	userId?: string | null;
	role?: LangfuseMembershipRole | null;
	email?: string | null;
	name?: string | null;
};

export type LangfuseMembershipRole = string;

export type LangfuseMembershipsResponse = {
	memberships?: Array<LangfuseMembershipResponse> | null;
};

export type LangfuseMetricsV2Response = {
	/** The metrics data. Each item in the list contains the metric values and dimensions requested in the query. Format varies based on the query parameters. Histograms will return an array with [lower, upper, height] tuples. */
	data?: Array<Record<string, LangfuseJsonValue>> | null;
};

/** Model definition used for calculating USD cost from usage submitted with observations. Models can have either simple flat pricing or tiered pricing: - Flat pricing: Single price per usage type (legacy, but still supported) - Tiered pricing: Multiple pricing tiers with conditional matching based… */
export type LangfuseModel = {
	id?: string | null;
	/** Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime */
	modelName?: string | null;
	/** Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$` */
	matchPattern?: string | null;
	/** Apply only to generations which are newer than this ISO date. */
	startDate?: string | null;
	/** Unit used by this model. */
	unit?: LangfuseModelUsageUnit | null;
	/** Deprecated. See 'prices' instead. Price (USD) per input unit */
	inputPrice?: number | null;
	/** Deprecated. See 'prices' instead. Price (USD) per output unit */
	outputPrice?: number | null;
	/** Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set. */
	totalPrice?: number | null;
	/** Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
	tokenizerId?: string | null;
	/** Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
	tokenizerConfig?: LangfuseJsonValue | null;
	/** Owner of the model definition. Only `PROJECT` models can be changed through the project models API. */
	scope?: LangfuseModelScope | null;
	/** Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`. */
	isLangfuseManaged?: boolean | null;
	/** Timestamp when the model was created */
	createdAt?: string | null;
	/** Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations. This field shows prices by usage type from the default pricing tier. Maintained for backward compatibility. If the model uses tiered pricing, this field will be populated from the default tier's prices. */
	prices?: { [key: string]: LangfuseModelPrice } | null;
	/** Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes. Pricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns or request attributes (e.g., high-volume usage, large context windows, cached tokens, or… */
	pricingTiers?: Array<LangfusePricingTier> | null;
};

export type LangfuseModelPrice = {
	price?: number | null;
};

/** Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions. */
export type LangfuseModelScope = string;

/** Unit of usage in Langfuse */
export type LangfuseModelUsageUnit = string;

export type LangfuseNumericScoreV3 = LangfuseBaseScoreV3 & {
	/** The numeric value of the score. */
	value?: number | null;
};

export type LangfuseObservationLevel = string;

/** An observation from the v2 API with field-group-based selection. Core fields are always present. Other fields are included only when their field group is requested. */
export type LangfuseObservationV2 = {
	/** The unique identifier of the observation */
	id?: string | null;
	/** The trace ID associated with the observation */
	traceId?: string | null;
	/** The start time of the observation */
	startTime?: string | null;
	/** The end time of the observation */
	endTime?: string | null;
	/** The project ID this observation belongs to */
	projectId?: string | null;
	/** The physical parent observation ID, if present. Observations marked as app roots by the SDK may retain a non-null parent ID. */
	parentObservationId?: string | null;
	/** The type of the observation (e.g. GENERATION, SPAN, EVENT) */
	type?: string | null;
	/** Whether this observation is a logical root. This is true for observations without a physical parent and observations marked as app roots by the SDK. */
	isRootObservation?: boolean | null;
	/** The name of the observation */
	name?: string | null;
	/** The level of the observation */
	level?: LangfuseObservationLevel | null;
	/** The status message of the observation */
	statusMessage?: string | null;
	/** The version of the observation */
	version?: string | null;
	/** The environment from which this observation originated */
	environment?: string | null;
	/** Whether the observation is bookmarked */
	bookmarked?: boolean | null;
	/** Whether the observation is public */
	public?: boolean | null;
	/** The user ID associated with the observation */
	userId?: string | null;
	/** The session ID associated with the observation */
	sessionId?: string | null;
	/** The completion start time of the observation */
	completionStartTime?: string | null;
	/** The creation timestamp of the observation */
	createdAt?: string | null;
	/** The last update timestamp of the observation */
	updatedAt?: string | null;
	/** The input data of the observation */
	input?: LangfuseJsonValue | null;
	/** The output data of the observation */
	output?: LangfuseJsonValue | null;
	/** Additional metadata of the observation */
	metadata?: Record<string, LangfuseJsonValue> | null;
	/** The model name as provided by the user */
	model?: string | null;
	/** The internal model ID matched by Langfuse */
	internalModelId?: string | null;
	/** The parameters of the model used for the observation */
	modelParameters?: LangfuseJsonValue | null;
	/** The usage details of the observation. Key is the usage metric name, value is the number of units consumed. */
	usageDetails?: { [key: string]: number } | null;
	/** The cost details of the observation. Key is the cost metric name, value is the cost in USD. */
	costDetails?: { [key: string]: number } | null;
	/** The total cost of the observation in USD */
	totalCost?: number | null;
	/** The name of the pricing tier applied to this observation's usage costs */
	usagePricingTierName?: string | null;
	/** The prompt ID associated with the observation */
	promptId?: string | null;
	/** The prompt name associated with the observation */
	promptName?: string | null;
	/** The prompt version associated with the observation */
	promptVersion?: number | null;
	/** The latency in seconds */
	latency?: number | null;
	/** The time to first token in seconds */
	timeToFirstToken?: number | null;
	/** The matched model ID. Null when the `model` field group is not requested. */
	modelId?: string | null;
	/** The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested. */
	inputPrice?: string | null;
	/** The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested. */
	outputPrice?: string | null;
	/** The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested. */
	totalPrice?: string | null;
	/** The name of the parent trace */
	traceName?: string | null;
	/** Tags from the parent trace (denormalized onto the observation) */
	tags?: Array<string> | null;
	/** The release version of the parent trace */
	release?: string | null;
};

/** Metadata for cursor-based pagination. */
export type LangfuseObservationsV2Meta = LangfuseUtilsCursorMetaResponse & {
	/** Present when an empty page has a cursor; continue requesting pages until the cursor is absent. */
	comment?: string | null;
};

/** Response containing observations with field-group-based filtering and cursor-based pagination. The `data` array contains observation objects with only the requested field groups included. Use the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer than the… */
export type LangfuseObservationsV2Response = {
	/** Array of observation objects. Fields included depend on the `fields` parameter in the request. */
	data?: Array<LangfuseObservationV2> | null;
	meta?: LangfuseObservationsV2Meta | null;
};

export type LangfuseOrganization = {
	/** The unique identifier of the organization */
	id?: string | null;
	/** The name of the organization */
	name?: string | null;
};

export type LangfuseOrganizationApiKey = {
	id?: string | null;
	createdAt?: string | null;
	/** Expiration timestamp. Null if the key does not expire. */
	expiresAt?: string | null;
	lastUsedAt?: string | null;
	/** Name of the API key. Contains the same value as note; null if no name was provided. */
	name?: string | null;
	/** Deprecated alias for name. Contains the same value as name. */
	note?: string | null;
	publicKey?: string | null;
	displaySecretKey?: string | null;
};

export type LangfuseOrganizationApiKeysResponse = {
	apiKeys?: Array<LangfuseOrganizationApiKey> | null;
};

/** Model definition used to calculate the USD cost of observations in the organization's projects. */
export type LangfuseOrganizationModel = {
	id?: string | null;
	/** `ORGANIZATION` for the organization's own models, `LANGFUSE` for the read-only models Langfuse maintains. Never `PROJECT`. */
	scope?: LangfuseModelScope | null;
	/** Name of the model. Unique within the organization. */
	modelName?: string | null;
	/** Postgres regex matched against the `model` of an observation. */
	matchPattern?: string | null;
	/** Pricing tiers, ordered by priority. */
	pricingTiers?: Array<LangfusePricingTier> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LangfuseOrganizationProject = {
	id?: string | null;
	name?: string | null;
	metadata?: Record<string, LangfuseJsonValue> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LangfuseOrganizationProjectsResponse = {
	projects?: Array<LangfuseOrganizationProject> | null;
};

/** Response from trace export request. Empty object indicates success. */
export type LangfuseOtelTraceResponse = Record<string, LangfuseJsonValue>;

export type LangfusePaginatedAnnotationQueueItems = {
	data?: Array<LangfuseAnnotationQueueItem> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfusePaginatedAnnotationQueues = {
	data?: Array<LangfuseAnnotationQueue> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfusePaginatedDatasetItems = {
	data?: Array<LangfuseDatasetItem> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfusePaginatedDatasets = {
	data?: Array<LangfuseDataset> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfusePaginatedLlmConnections = {
	data?: Array<LangfuseLlmConnection> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfusePaginatedModels = {
	data?: Array<LangfuseModel> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfusePaginatedOrganizationModels = {
	data?: Array<LangfuseOrganizationModel> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfusePlaceholderMessage = {
	name?: string | null;
	type?: LangfusePlaceholderMessageType | null;
};

export type LangfusePlaceholderMessageType = string;

/** Pricing tier definition with conditional pricing based on usage thresholds or observation attributes. Pricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes. For example, some providers charge higher rates when… */
export type LangfusePricingTier = {
	/** Unique identifier for the pricing tier */
	id?: string | null;
	/** Name of the pricing tier for display and identification purposes. Examples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier" */
	name?: string | null;
	/** Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions. The default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds. It typically represents the base pricing for standard usage patterns. */
	isDefault?: boolean | null;
	/** Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first). The default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc. Example ordering: - Priority 0: Default tier (no conditions, always matches as fallback) - Priority 1: High… */
	priority?: number | null;
	/** Array of conditions that must ALL be met for this tier to match (AND logic). The default tier must have an empty conditions array. Conditional tiers should have one or more conditions that define when this tier's pricing applies. Multiple conditions enable complex matching scenarios (e.g., "high… */
	conditions?: Array<LangfusePricingTierCondition> | null;
	/** Prices (USD) by usage type for this tier. Common usage types: "input", "output", "total", "request", "image" Prices are specified in USD per unit (e.g., per token, per request, per second). Example: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million… */
	prices?: { [key: string]: number } | null;
};

/** Condition that matches any configured value for a top-level observation attribute. */
export type LangfusePricingTierAttributeCondition = {
	/** Observation attribute object evaluated by this condition. */
	source?: LangfusePricingTierAttributeSource | null;
	/** Exact top-level attribute key. */
	key?: string | null;
	/** Membership operator. */
	operator?: string | null;
	/** Accepted string attribute values. At least one value is required. */
	values?: Array<string> | null;
};

export type LangfusePricingTierAttributeSource = string;

/** Condition for matching a pricing tier against usage details or observation attributes. Usage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key… */
export type LangfusePricingTierCondition =
	| LangfusePricingTierUsageCondition
	| LangfusePricingTierAttributeCondition;

/** Comparison operators for pricing tier conditions */
export type LangfusePricingTierOperator = string;

/** Condition that sums usage details whose keys match a regex. */
export type LangfusePricingTierUsageCondition = {
	/** Regex pattern matched against usage detail keys. */
	usageDetailPattern?: string | null;
	operator?: LangfusePricingTierOperator | null;
	/** Numeric threshold for the summed matching usage values. */
	value?: number | null;
	/** Whether the usage-detail regex is case-sensitive. */
	caseSensitive?: boolean | null;
};

export type LangfuseProject = {
	id?: string | null;
	name?: string | null;
	/** The organization this project belongs to */
	organization?: LangfuseOrganization | null;
	/** Metadata for the project */
	metadata?: Record<string, LangfuseJsonValue> | null;
	/** Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured. */
	retentionDays?: number | null;
};

export type LangfuseProjectDeletionResponse = {
	success?: boolean | null;
	message?: string | null;
};

export type LangfuseProjects = {
	data?: Array<LangfuseProject> | null;
};

export type LangfusePrompt =
	| ({
			type?: string | null;
	  } & LangfuseChatPrompt)
	| ({
			type?: string | null;
	  } & LangfuseTextPrompt);

export type LangfusePromptMetaListV3Meta = LangfuseUtilsCursorMetaResponse & {
	limit?: number | null;
};

export type LangfusePromptMetaListV3Response = {
	data?: Array<LangfusePromptMetaV3> | null;
	meta?: LangfusePromptMetaListV3Meta | null;
};

/** A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config. */
export type LangfusePromptMetaV3 = {
	name?: string | null;
	/** Indicates whether the latest version is a text or chat prompt. */
	type?: LangfusePromptType | null;
	/** Tags of the prompt. Tags are shared across all versions. */
	tags?: Array<string> | null;
	latestVersion?: number | null;
	latestVersionCreatedAt?: string | null;
	/** Version assigned the production label, or null when no version is assigned. */
	productionVersion?: number | null;
	/** Creation time of the production version, or null when no version is assigned. */
	productionVersionCreatedAt?: string | null;
};

export type LangfusePromptType = string;

/** Connects one prompt variable to source data. */
export type LangfusePromptVariableMapping =
	| LangfusePromptVariableMappingRead
	| LangfuseLegacyPromptVariableMapping;

/** Connects one prompt variable to source data. `source` is `null` when the mapping is incomplete. */
export type LangfusePromptVariableMappingRead = {
	/** Prompt variable name without braces. */
	variable?: string | null;
	/** Stored source field populating the variable, or `null` when the mapping is incomplete. */
	source?: string | null;
	/** Optional JSONPath selector applied to the selected source. */
	jsonPath?: string | null;
};

export type LangfusePublicEvaluatorBooleanScore =
	LangfuseEvaluatorOutputDefinitionBase & {
		/** Boolean score output. */
		dataType?: string | null;
	};

export type LangfusePublicEvaluatorCategoricalScore =
	LangfuseEvaluatorOutputDefinitionBase & {
		/** Categorical score output. */
		dataType?: string | null;
		/** Allowed category values. At least two unique values are required. */
		categories?: Array<string> | null;
		/** Whether the evaluator may return more than one category. */
		shouldAllowMultipleMatches?: boolean | null;
	};

export type LangfusePublicEvaluatorNumericScore =
	LangfuseEvaluatorOutputDefinitionBase & {
		/** Numeric score output. */
		dataType?: string | null;
		/** Optional inclusive minimum value. */
		minValue?: number | null;
		/** Optional inclusive maximum value. */
		maxValue?: number | null;
	};

/** Flat evaluator output definition returned by the public API. This response always includes `dataType` and never includes an internal output-definition `version`. Optional empty descriptions from legacy definitions are omitted. */
export type LangfusePublicEvaluatorOutputDefinition =
	| ({
			dataType?: string | null;
	  } & LangfusePublicEvaluatorNumericScore)
	| ({
			dataType?: string | null;
	  } & LangfusePublicEvaluatorBooleanScore)
	| ({
			dataType?: string | null;
	  } & LangfusePublicEvaluatorCategoricalScore);

export type LangfuseResourceMeta = {
	resourceType?: string | null;
	location?: string | null;
};

export type LangfuseResourceType = {
	schemas?: Array<string> | null;
	id?: string | null;
	name?: string | null;
	endpoint?: string | null;
	description?: string | null;
	schema?: string | null;
	schemaExtensions?: Array<LangfuseSchemaExtension> | null;
	meta?: LangfuseResourceMeta | null;
};

export type LangfuseResourceTypesResponse = {
	schemas?: Array<string> | null;
	totalResults?: number | null;
	Resources?: Array<LangfuseResourceType> | null;
};

export type LangfuseSchemaExtension = {
	schema?: string | null;
	required?: boolean | null;
};

export type LangfuseSchemaResource = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	attributes?: Array<LangfuseJsonValue> | null;
	meta?: LangfuseResourceMeta | null;
};

export type LangfuseSchemasResponse = {
	schemas?: Array<string> | null;
	totalResults?: number | null;
	Resources?: Array<LangfuseSchemaResource> | null;
};

export type LangfuseScimEmail = {
	primary?: boolean | null;
	value?: string | null;
	type?: string | null;
};

export type LangfuseScimFeatureSupport = {
	supported?: boolean | null;
};

export type LangfuseScimGroup = {
	schemas?: Array<string> | null;
	id?: string | null;
	displayName?: string | null;
	externalId?: string | null;
	/** Omitted when `excludedAttributes=members` is set */
	members?: Array<LangfuseScimGroupMember> | null;
	meta?: LangfuseGroupMeta | null;
};

export type LangfuseScimGroupMember = {
	/** SCIM User ID */
	value?: string | null;
	/** User's email address */
	display?: string | null;
	$ref?: string | null;
	type?: string | null;
};

export type LangfuseScimGroupsListResponse = {
	schemas?: Array<string> | null;
	totalResults?: number | null;
	startIndex?: number | null;
	itemsPerPage?: number | null;
	Resources?: Array<LangfuseScimGroup> | null;
};

export type LangfuseScimName = {
	formatted?: string | null;
};

export type LangfuseScimUser = {
	schemas?: Array<string> | null;
	id?: string | null;
	userName?: string | null;
	displayName?: string | null;
	/** Always true for a returned organization member, false only in the response to a request that deactivated the user */
	active?: boolean | null;
	name?: LangfuseScimName | null;
	emails?: Array<LangfuseScimEmail> | null;
	meta?: LangfuseUserMeta | null;
};

export type LangfuseScimUsersListResponse = {
	schemas?: Array<string> | null;
	totalResults?: number | null;
	startIndex?: number | null;
	itemsPerPage?: number | null;
	Resources?: Array<LangfuseScimUser> | null;
};

/** Configuration for a score */
export type LangfuseScoreConfig = {
	id?: string | null;
	/** Score config name. Maximum 80 characters. */
	name?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	projectId?: string | null;
	dataType?: LangfuseScoreConfigDataType | null;
	/** Whether the score config is archived. Defaults to false */
	isArchived?: boolean | null;
	/** Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞ */
	minValue?: number | null;
	/** Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞ */
	maxValue?: number | null;
	/** Configures custom categories for categorical scores */
	categories?: Array<LangfuseConfigCategory> | null;
	/** Description of the score config */
	description?: string | null;
};

export type LangfuseScoreConfigDataType = string;

export type LangfuseScoreConfigs = {
	data?: Array<LangfuseScoreConfig> | null;
	meta?: LangfuseUtilsMetaResponse | null;
};

export type LangfuseScoreSource = string;

export type LangfuseScoreSubjectExperimentV3 = {
	/** The dataset run ID (experiment ID). */
	id?: string | null;
};

export type LangfuseScoreSubjectObservationV3 = {
	/** The observation ID. */
	id?: string | null;
	/** The parent trace ID, if available. */
	traceId?: string | null;
};

export type LangfuseScoreSubjectSessionV3 = {
	/** The session ID. */
	id?: string | null;
};

export type LangfuseScoreSubjectTraceV3 = {
	/** The trace ID. */
	id?: string | null;
};

/** A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment. */
export type LangfuseScoreSubjectV3 =
	| ({
			kind?: string | null;
	  } & LangfuseScoreSubjectTraceV3)
	| ({
			kind?: string | null;
	  } & LangfuseScoreSubjectObservationV3)
	| ({
			kind?: string | null;
	  } & LangfuseScoreSubjectSessionV3)
	| ({
			kind?: string | null;
	  } & LangfuseScoreSubjectExperimentV3);

export type LangfuseScoreV3 =
	| ({
			dataType?: string | null;
	  } & LangfuseNumericScoreV3)
	| ({
			dataType?: string | null;
	  } & LangfuseBooleanScoreV3)
	| ({
			dataType?: string | null;
	  } & LangfuseCategoricalScoreV3)
	| ({
			dataType?: string | null;
	  } & LangfuseTextScoreV3)
	| ({
			dataType?: string | null;
	  } & LangfuseCorrectionScoreV3);

export type LangfuseServiceProviderConfig = {
	schemas?: Array<string> | null;
	documentationUri?: string | null;
	patch?: LangfuseScimFeatureSupport | null;
	bulk?: LangfuseBulkConfig | null;
	filter?: LangfuseFilterConfig | null;
	changePassword?: LangfuseScimFeatureSupport | null;
	sort?: LangfuseScimFeatureSupport | null;
	etag?: LangfuseScimFeatureSupport | null;
	authenticationSchemes?: Array<LangfuseAuthenticationScheme> | null;
	meta?: LangfuseResourceMeta | null;
};

export type LangfuseSkillFile = {
	id?: string | null;
	path?: string | null;
	blobId?: string | null;
	sha256Hash?: string | null;
	contentType?: string | null;
	contentLength?: number | null;
	/** UTF-8 text content, included when fetching a skill with includeContent enabled. */
	content?: string | null;
};

export type LangfuseSkillFileContent = {
	sha256Hash?: string | null;
	content?: string | null;
};

export type LangfuseSkillFileContentsResponse = {
	data?: Array<LangfuseSkillFileContent> | null;
};

export type LangfuseSkillListPagination = LangfuseUtilsMetaResponse & {
	hasNextPage?: boolean | null;
};

export type LangfuseSkillMeta = {
	name?: string | null;
	description?: string | null;
	tags?: Array<string> | null;
	latestVersion?: number | null;
	latestVersionCreatedAt?: string | null;
	latestVersionLastUpdatedAt?: string | null;
	/** Version assigned the production label, or null when no version is assigned. */
	productionVersion?: number | null;
};

export type LangfuseSkillMetaListResponse = {
	data?: Array<LangfuseSkillMeta> | null;
	meta?: LangfuseSkillListPagination | null;
};

export type LangfuseSkillVersion = {
	id?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	projectId?: string | null;
	createdBy?: string | null;
	name?: string | null;
	description?: string | null;
	frontmatter?: LangfuseJsonValue | null;
	version?: number | null;
	tags?: Array<string> | null;
	labels?: Array<string> | null;
	commitMessage?: string | null;
	files?: Array<LangfuseSkillFile> | null;
};

export type LangfuseSubmitFeedbackResponse = {
	/** Correlation ID for the submitted feedback. */
	id?: string | null;
};

export type LangfuseTextPrompt = LangfuseBasePrompt & {
	prompt?: string | null;
};

export type LangfuseTextScoreV3 = LangfuseBaseScoreV3 & {
	/** The text content of the score. */
	value?: string | null;
};

export type LangfuseUserMeta = {
	resourceType?: string | null;
	created?: string | null;
	lastModified?: string | null;
};

/** Metadata for cursor-based pagination. */
export type LangfuseUtilsCursorMetaResponse = {
	/** Opaque cursor for the next page. Omitted when there is no next page. */
	cursor?: string | null;
};

export type LangfuseUtilsMetaResponse = {
	/** current page number */
	page?: number | null;
	/** number of items per page */
	limit?: number | null;
	/** number of total items given the current filters/selection (if any) */
	totalItems?: number | null;
	/** number of total pages given the current limit */
	totalPages?: number | null;
};

export type LangfuseOperationInputs = {
	'annotationQueues.assignments.create': {
		/** The unique identifier of the annotation queue */
		queueId: string;
		userId: string;
	};
	'annotationQueues.assignments.deleteMany': {
		/** The unique identifier of the annotation queue */
		queueId: string;
		userId: string;
	};
	'annotationQueues.create': {
		name: string;
		description?: string | null;
		scoreConfigIds: Array<string>;
	};
	'annotationQueues.get': {
		/** The unique identifier of the annotation queue */
		queueId: string;
	};
	'annotationQueues.items.create': {
		/** The unique identifier of the annotation queue */
		queueId: string;
		objectId: string;
		objectType: LangfuseAnnotationQueueObjectTypeInput;
		/** Defaults to PENDING for new queue items */
		status?: LangfuseAnnotationQueueStatusInput | null;
	};
	'annotationQueues.items.delete': {
		/** The unique identifier of the annotation queue */
		queueId: string;
		/** The unique identifier of the annotation queue item */
		itemId: string;
	};
	'annotationQueues.items.get': {
		/** The unique identifier of the annotation queue */
		queueId: string;
		/** The unique identifier of the annotation queue item */
		itemId: string;
	};
	'annotationQueues.items.list': {
		/** The unique identifier of the annotation queue */
		queueId: string;
		/** Filter by status */
		status?: LangfuseAnnotationQueueStatusInput | null;
		/** page number, starts at 1 */
		page?: number | null;
		/** limit of items per page */
		limit?: number | null;
	};
	'annotationQueues.items.update': {
		/** The unique identifier of the annotation queue */
		queueId: string;
		/** The unique identifier of the annotation queue item */
		itemId: string;
		status?: LangfuseAnnotationQueueStatusInput | null;
	};
	'annotationQueues.list': {
		/** page number, starts at 1 */
		page?: number | null;
		/** limit of items per page */
		limit?: number | null;
	};
	'comments.create': {
		/** The id of the project to attach the comment to. */
		projectId: string;
		/** The type of the object to attach the comment to (trace, observation, session, prompt). */
		objectType: string;
		/** The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown. */
		objectId: string;
		/** The content of the comment. May include markdown. Currently limited to 5000 characters. */
		content: string;
		/** The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown. */
		authorUserId?: string | null;
	};
	'comments.get': {
		/** The unique langfuse identifier of a comment */
		commentId: string;
	};
	'comments.list': {
		/** Page number, starts at 1. */
		page?: number | null;
		/** Limit of items per page. If you encounter api issues due to too large page sizes, try to reduce the limit */
		limit?: number | null;
		/** Filter comments by object type (trace, observation, session, prompt). */
		objectType?: string | null;
		/** Filter comments by object id. If objectType is not provided, an error will be thrown. */
		objectId?: string | null;
		/** Filter comments by author user id. */
		authorUserId?: string | null;
	};
	'datasetItems.create': {
		datasetName: string;
		input?: LangfuseJsonValue | null;
		expectedOutput?: LangfuseJsonValue | null;
		metadata?: LangfuseJsonValue | null;
		sourceTraceId?: string | null;
		sourceObservationId?: string | null;
		/** Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters. */
		id?: string | null;
		/** Defaults to ACTIVE for newly created items */
		status?: LangfuseDatasetStatusInput | null;
	};
	'datasetItems.delete': {
		id: string;
	};
	'datasetItems.get': {
		id: string;
	};
	'datasetItems.list': {
		datasetName?: string | null;
		sourceTraceId?: string | null;
		sourceObservationId?: string | null;
		/** ISO 8601 timestamp (RFC 3339, Section 5.6) in UTC (e.g., "2026-01-21T14:35:42Z"). If provided, returns state of dataset at this timestamp. If not provided, returns the latest version. Requires datasetName to be specified. */
		version?: string | null;
		/** page number, starts at 1 */
		page?: number | null;
		/** limit of items per page */
		limit?: number | null;
	};
	'datasets.create': {
		name: string;
		description?: string | null;
		metadata?: LangfuseJsonValue | null;
		/** JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema. */
		inputSchema?: LangfuseJsonValue | null;
		/** JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema. */
		expectedOutputSchema?: LangfuseJsonValue | null;
	};
	'datasets.get': {
		datasetName: string;
	};
	'datasets.list': {
		/** page number, starts at 1 */
		page?: number | null;
		/** limit of items per page */
		limit?: number | null;
	};
	'evaluationRules.create': {
		/** Human-readable rule name. Names are not identifiers and do not need to be unique. */
		name: string;
		/** Whether live execution should start immediately. Enabled rules require at least one evaluator assignment. */
		enabled: boolean;
		/** Fraction of matching observations to evaluate. Omit this field to use the default of `1`, which evaluates every match. `null` is not accepted. */
		sampling?: number | null;
		/** Conditions used to select observations. Defaults to an empty list, which matches every incoming observation. */
		filter?: Array<LangfuseEvaluationRuleFilterInput> | null;
		/** Evaluators to attach to this rule. Disabled rules may use an empty list as a draft. */
		evaluatorAssignments: Array<LangfuseEvaluationRuleEvaluatorAssignmentInputInput>;
	};
	'evaluationRules.delete': {
		/** Stable evaluation-rule identifier returned by the evaluation-rule endpoints. */
		evaluationRuleId: string;
	};
	'evaluationRules.get': {
		/** Stable evaluation-rule identifier returned by the evaluation-rule endpoints. */
		evaluationRuleId: string;
	};
	'evaluationRules.list': {
		/** Maximum number of items to return. Defaults to `50` and cannot exceed `100`. */
		limit?: number | null;
		/** Opaque cursor returned by the previous page. */
		cursor?: string | null;
	};
	'evaluationRules.update': {
		/** Stable evaluation-rule identifier returned by the evaluation-rule endpoints. */
		evaluationRuleId: string;
		/** New human-readable rule name. */
		name?: string | null;
		/** New desired live-execution state. */
		enabled?: boolean | null;
		/** New fraction of matching observations to evaluate. Omit to keep the current value. */
		sampling?: number | null;
		/** Complete replacement filter list. An empty list matches every incoming observation. */
		filter?: Array<LangfuseEvaluationRuleFilterInput> | null;
		/** Complete replacement assignment list. An empty list disables the rule. */
		evaluatorAssignments?: Array<LangfuseEvaluationRuleEvaluatorAssignmentInputInput> | null;
	};
	'evaluators.create': {
		/** Evaluator type. */
		type: 'llm_as_judge' | 'code' | 'decision_model';
		/** Human-readable evaluator name. Names are not identifiers and do not need to be unique. */
		name: string;
		/** Optional human-readable evaluator description. */
		description?: string | null;
		/** User prompt string shortcut or an ordered list of chat messages. */
		prompt?: LangfuseEvaluatorChatPromptInputInput;
		modelConfig?:
			| LangfuseEvaluatorModelConfigInput
			| null
			| LangfuseEvaluatorModelConfigInput;
		variableMapping?:
			| Array<LangfusePromptVariableMappingInputInput>
			| null
			| Array<LangfusePromptVariableMappingInputInput>;
		/** Structured output schema returned by this evaluator. Do not include an internal persistence version. */
		outputDefinition?: LangfuseEvaluatorOutputDefinitionInput;
		/** Source code executed for each matched observation. */
		sourceCode?: string;
		/** Runtime language used to execute the source code. */
		sourceCodeLanguage?: LangfuseCodeEvaluatorSourceCodeLanguageInput;
		/** Between 1 and 50 typed questions. Question ids and score names must be unique. */
		questions?: Array<LangfuseDecisionModelQuestionInput>;
	};
	'evaluators.delete': {
		/** Stable evaluator identifier returned by the evaluator endpoints. */
		evaluatorId: string;
	};
	'evaluators.get': {
		/** Stable evaluator identifier returned by the evaluator endpoints. */
		evaluatorId: string;
	};
	'evaluators.list': {
		/** Maximum number of items to return. Defaults to `50` and cannot exceed `100`. */
		limit?: number | null;
		/** Opaque cursor returned by the previous page. */
		cursor?: string | null;
	};
	'evaluators.update': {
		/** Stable evaluator identifier returned by the evaluator endpoints. */
		evaluatorId: string;
		/** New human-readable evaluator name. */
		name?: string | null;
		/** New description. Set to `null` to clear it. */
		description?: string | null;
		/** Evaluator type. The type of an existing evaluator cannot change. */
		type?: 'llm_as_judge' | 'code' | 'decision_model';
		/** Complete replacement user prompt string or an ordered list of chat messages. */
		prompt?: LangfuseEvaluatorChatPromptInputInput;
		modelConfig?:
			| LangfuseEvaluatorModelConfigInput
			| null
			| LangfuseEvaluatorModelConfigInput;
		variableMapping?:
			| Array<LangfusePromptVariableMappingInputInput>
			| null
			| Array<LangfusePromptVariableMappingInputInput>;
		/** Complete replacement output schema. Do not include an internal persistence version. */
		outputDefinition?: LangfuseEvaluatorOutputDefinitionInput;
		/** Complete replacement source code. */
		sourceCode?: string;
		/** Runtime language used to execute the source code. */
		sourceCodeLanguage?: LangfuseCodeEvaluatorSourceCodeLanguageInput;
		/** Complete replacement list of typed questions. */
		questions?: Array<LangfuseDecisionModelQuestionInput>;
	};
	'evaluators.versions.list': {
		/** Stable evaluator identifier returned by the evaluator endpoints. */
		evaluatorId: string;
		/** Maximum number of versions to return. Defaults to `50` and cannot exceed `100`. */
		limit?: number | null;
		/** Opaque cursor returned by the previous page. */
		cursor?: string | null;
	};
	'experimentItems.list': {
		/** Comma-separated list of field groups to include. Available groups: `core`, `dataset`, `io`, `metadata`, `itemMetadata`, `experimentMetadata`, `scores`. If omitted, `core,dataset` is returned. */
		fields?: string | null;
		/** Number of experiment items to return per page. Maximum 100, default 50. */
		limit?: number | null;
		/** Number of scores to return per experiment item when `fields=scores` is requested. Maximum 50, default 50. */
		scoreLimit?: number | null;
		/** Versioned base64url cursor from the previous response page. */
		cursor?: string | null;
		/** Required. Retrieve only experiment items started on or after this datetime. A lower bound is required so the query stays fast on large projects; pair it with an upper bound to select a specific window. */
		fromStartTime: string;
		/** Retrieve only experiment items started before this datetime. */
		toStartTime?: string | null;
		/** Comma-separated list of experiment IDs. */
		experimentId?: string | null;
		/** Comma-separated list of experiment names. */
		experimentName?: string | null;
		/** Comma-separated list of experiment item IDs. */
		experimentItemId?: string | null;
		/** Comma-separated list of dataset IDs. */
		datasetId?: string | null;
		/** JSON string containing an array of structured filter conditions. Supported columns are `experimentId`, `experimentName`, `experimentItemId`, and `datasetId`. */
		filter?: string | null;
	};
	'experiments.list': {
		/** Comma-separated list of field groups to include. Available groups: `core`, `metadata`, `scores`. If omitted, `core` is returned. */
		fields?: string | null;
		/** Number of experiments to return per page. Maximum 100, default 50. */
		limit?: number | null;
		/** Number of scores to return per experiment when `fields=scores` is requested. Maximum 50, default 50. */
		scoreLimit?: number | null;
		/** Versioned base64url cursor from the previous response page. */
		cursor?: string | null;
		/** Required. Retrieve only experiments with events on or after this datetime. A lower bound is required so the query stays fast on large projects; pair it with an upper bound to select a specific window. */
		fromStartTime: string;
		/** Retrieve only experiments before this datetime. */
		toStartTime?: string | null;
		/** Comma-separated list of experiment IDs. */
		id?: string | null;
		/** Comma-separated list of experiment names. */
		name?: string | null;
		/** Comma-separated list of dataset IDs. */
		datasetId?: string | null;
		/** JSON string containing an array of structured filter conditions. Supported columns are `id`, `name`, and `datasetId`. */
		filter?: string | null;
	};
	'feedback.create': {
		/** Category of the thing the feedback is about. */
		targetType: LangfuseFeedbackTargetTypeInput;
		/** The specific instance within targetType: the skill name, MCP tool name, CLI command, API endpoint path, or docs page path (e.g. 'queryMetrics', '/docs/mcp'). An identifier, not a sentence. Must be between 1 and 200 characters. */
		target: string;
		/** Concise feedback text approved by the user. Must be between 1 and 3000 characters. */
		feedback: string;
		/** Optional user-approved goal or use case they were trying to achieve. Must be between 1 and 1500 characters when provided. Do not include secrets, customer data, trace payloads, or broad unrelated context. */
		goal?: string | null;
		/** Optional HTTP(S) reference URL. Langfuse stores it as text for triage and does not fetch it. */
		referenceUrl?: string | null;
	};
	'health.list': Record<string, never>;
	'integrations.blobStorage.delete': {
		id: string;
	};
	'integrations.blobStorage.get': {
		id: string;
	};
	'integrations.blobStorage.list': Record<string, never>;
	'integrations.blobStorage.replace': {
		/** ID of the project in which to configure the blob storage integration */
		projectId: string;
		type: LangfuseBlobStorageIntegrationTypeInput;
		/** Name of the storage bucket. For AZURE_BLOB_STORAGE, must be a valid Azure container name (3-63 chars, lowercase letters, numbers, and hyphens only, must start and end with a letter or number, no consecutive hyphens). For GOOGLE_CLOUD_STORAGE with default credentials, the bucket must be listed in… */
		bucketName: string;
		/** Custom endpoint URL (required for S3_COMPATIBLE type). Ignored for GOOGLE_CLOUD_STORAGE. */
		endpoint?: string | null;
		/** Storage region used by S3-compatible clients (AWS, GCS, Cloudflare R2, MinIO, Azure location IDs such as eastus, OCI). Leading and trailing whitespace is removed. The remaining value must be 1-63 letters, numbers, or hyphens, and cannot start or end with a hyphen. Examples: us-east-1,… */
		region: string;
		/** Authentication method. `ROLE_ARN` requires type `S3`, a concrete AWS region (not `auto`), and `roleArn`; `accessKeyId` and `secretAccessKey` must then be omitted, and `endpoint` and `forcePathStyle` are ignored. When omitted, `ROLE_ARN` applies to type `S3` if the request sends `roleArn` or the… */
		authType?: LangfuseBlobStorageIntegrationAuthTypeInput | null;
		/** ARN of the IAM role in your AWS account that Langfuse assumes when `authType` is `ROLE_ARN`, e.g. `arn:aws:iam::123456789012:role/langfuse-export`. When omitted on update, the stored role ARN is kept. */
		roleArn?: string | null;
		/** Access key ID for authentication. Not used for GOOGLE_CLOUD_STORAGE or when `authType` is `ROLE_ARN`. */
		accessKeyId?: string | null;
		/** Secret access key for authentication (will be encrypted when stored). When omitted on update, the stored secret is kept, unless the type changes between GOOGLE_CLOUD_STORAGE and another type. For GOOGLE_CLOUD_STORAGE, a GCP service account JSON key. On self-hosted deployments, pass… */
		secretAccessKey?: string | null;
		/** Path prefix for exported files (must end with forward slash if provided) */
		prefix?: string | null;
		exportFrequency: LangfuseBlobStorageExportFrequencyInput;
		/** Whether the integration is active */
		enabled: boolean;
		/** Use path-style URLs for S3 requests */
		forcePathStyle: boolean;
		fileType: LangfuseBlobStorageIntegrationFileTypeInput;
		exportMode: LangfuseBlobStorageExportModeInput;
		/** Custom start date for exports (required when exportMode is FROM_CUSTOM_DATE). Must not be in the future (27 h tolerance for timezone differences). */
		exportStartDate?: string | null;
		/** Enable gzip compression for exported files (.csv.gz, .json.gz, .jsonl.gz). Defaults to true. */
		compressed?: boolean | null;
		/** Data to export. When omitted on update, the existing value is preserved. When omitted on create, the default is `OBSERVATIONS_V2` on Langfuse Cloud, and on self-hosted deployments `LEGACY_TRACES_OBSERVATIONS` — or `OBSERVATIONS_V2` where the deployment no longer populates the legacy tables. The… */
		exportSource?: LangfuseBlobStorageExportSourceInput | null;
		/** Field groups to include in each exported observation and score row. Applies to all export sources; must include the observation `core` group if provided. Core score columns are always exported; score groups add columns on top. When omitted on create, all observation groups are selected and no… */
		exportFieldGroups?: Array<LangfuseBlobStorageExportFieldGroupInput> | null;
	};
	'llmConnections.delete': {
		id: string;
	};
	'llmConnections.list': {
		/** page number, starts at 1 */
		page?: number | null;
		/** limit of items per page */
		limit?: number | null;
	};
	'llmConnections.replace': {
		/** Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting. */
		provider: string;
		/** The adapter used to interface with the LLM */
		adapter: LangfuseLlmAdapterInput;
		/** Secret key for the LLM API. */
		secretKey: string;
		/** Custom base URL for the LLM API */
		baseURL?: string | null;
		/** List of custom model names */
		customModels?: Array<string> | null;
		/** Whether to include default models. Default is true. */
		withDefaultModels?: boolean | null;
		/** Extra headers to send with requests */
		extraHeaders?: { [key: string]: string } | null;
		/** Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`) Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile… */
		config?: Record<string, LangfuseJsonValue> | null;
	};
	'media.create': {
		/** The trace the media is associated with. Null for dataset item media uploads. */
		traceId?: string | null;
		/** The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null. */
		observationId?: string | null;
		/** The dataset the media belongs to. Null for trace/observation media uploads. */
		datasetId?: string | null;
		/** The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads. */
		datasetItemId?: string | null;
		contentType: LangfuseMediaContentTypeInput;
		/** The size of the media record in bytes */
		contentLength: number;
		/** The SHA-256 hash of the media record */
		sha256Hash: string;
		/** The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item). */
		field: string;
	};
	'media.get': {
		/** The unique langfuse identifier of a media record */
		mediaId: string;
	};
	'media.update': {
		/** The unique langfuse identifier of a media record */
		mediaId: string;
		/** The date and time when the media record was uploaded */
		uploadedAt: string;
		/** The HTTP status code of the upload */
		uploadHttpStatus: number;
		/** The HTTP error message of the upload */
		uploadHttpError?: string | null;
		/** The time in milliseconds it took to upload the media record */
		uploadTimeMs?: number | null;
	};
	'metrics.list': {
		/** JSON string containing the query parameters with the following structure: ```json { "view": string, // Required. One of "observations", "scores-numeric", "scores-boolean", "scores-categorical", "billable-units" "dimensions": [ // Optional. Default: [] { "field": string // Field to group by (see… */
		query: string;
	};
	'models.create': {
		/** Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime */
		modelName: string;
		/** Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$` */
		matchPattern: string;
		/** Apply only to generations which are newer than this ISO date. */
		startDate?: string | null;
		/** Unit used by this model. */
		unit: LangfuseModelUsageUnitInput;
		/** Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided. */
		inputPrice?: number | null;
		/** Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided. */
		outputPrice?: number | null;
		/** Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided. */
		totalPrice?: number | null;
		/** Optional. Array of pricing tiers for this model. Use pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing: - For models with standard flat pricing: Create a single default tier with your prices (e.g., one tier with isDefault=true,… */
		pricingTiers?: Array<LangfusePricingTierInputInput> | null;
		/** Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
		tokenizerId?: LangfuseModelTokenizerIdInput | null;
		/** Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
		tokenizerConfig?: LangfuseJsonValue | null;
	};
	'models.delete': {
		id: string;
	};
	'models.get': {
		id: string;
	};
	'models.list': {
		/** page number, starts at 1 */
		page?: number | null;
		/** limit of items per page */
		limit?: number | null;
		/** Filter models by scope (`PROJECT`, `ORGANIZATION`, or `LANGFUSE`). Returns all visible scopes when omitted. */
		scope?: LangfuseModelScopeInput | null;
	};
	'models.replace': {
		id: string;
		/** Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime */
		modelName: string;
		/** Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$` */
		matchPattern: string;
		/** Apply only to generations which are newer than this ISO date. */
		startDate?: string | null;
		/** Unit used by this model. */
		unit: LangfuseModelUsageUnitInput;
		/** Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided. */
		inputPrice?: number | null;
		/** Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided. */
		outputPrice?: number | null;
		/** Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided. */
		totalPrice?: number | null;
		/** Optional. Array of pricing tiers for this model. Use pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing: - For models with standard flat pricing: Create a single default tier with your prices (e.g., one tier with isDefault=true,… */
		pricingTiers?: Array<LangfusePricingTierInputInput> | null;
		/** Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
		tokenizerId?: LangfuseModelTokenizerIdInput | null;
		/** Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
		tokenizerConfig?: LangfuseJsonValue | null;
	};
	'observations.list': {
		/** Comma-separated list of field groups to include in the response. Available groups: core, basic, time, io, metadata, model, usage, prompt, metrics, trace_context. If not specified, `core` and `basic` field groups are returned. Example: "basic,usage,model" */
		fields?: string | null;
		/** Comma-separated list of metadata keys to return non-truncated. By default, metadata values over 200 characters are truncated. Use this parameter to retrieve full values for specific keys. Example: "key1,key2" */
		expandMetadata?: string | null;
		/** Maximum number of items to return per page. A page may contain fewer items, including zero items, while meta.cursor is present. Maximum 1000, default 50. */
		limit?: number | null;
		/** Base64-encoded cursor for pagination. Use the cursor from the previous response to get the next page. */
		cursor?: string | null;
		/** **Deprecated.** Setting this to `true` will return a 400 error. Input/output fields are always returned as raw strings. Remove this parameter or set it to `false`. */
		parseIoAsJson?: boolean | null;
		name?: string | null;
		userId?: string | null;
		/** Filter by session ID. */
		sessionId?: string | null;
		/** Filter by observation type (e.g., "GENERATION", "SPAN", "EVENT", "AGENT", "TOOL", "CHAIN", "RETRIEVER", "EVALUATOR", "EMBEDDING", "GUARDRAIL") */
		type?: string | null;
		traceId?: string | null;
		/** Optional filter for observations with a specific level (e.g. "DEBUG", "DEFAULT", "WARNING", "ERROR"). */
		level?: LangfuseObservationLevelInput | null;
		/** Filter by the physical parent observation ID. An empty value matches only observations without a physical parent. Use `isRootObservation` to include observations marked as app roots by the SDK, which may retain a non-null `parentObservationId`. */
		parentObservationId?: string | null;
		/** Filter by whether an observation is a logical root. Root observations include observations without a physical parent and observations marked as app roots by the SDK. An app-root observation may have `isRootObservation=true` and a non-null `parentObservationId`. */
		isRootObservation?: boolean | null;
		/** Optional filter for observations where the environment is one of the provided values. */
		environment?: Array<string | null>;
		/** Retrieve only observations with a start_time on or after this datetime (ISO 8601). */
		fromStartTime?: string | null;
		/** Retrieve only observations with a start_time before this datetime (ISO 8601). */
		toStartTime?: string | null;
		/** Optional filter to only include observations with a certain version. */
		version?: string | null;
		/** JSON string containing an array of filter conditions. A condition on the same field as a query parameter filter (userId, name, type, level, environment, fromStartTime, ...) replaces that parameter. Query parameters for other fields still apply. A `startTime` condition replaces both… */
		filter?: string | null;
	};
	'organizations.apiKeys.list': Record<string, never>;
	'organizations.llmConnections.delete': {
		id: string;
	};
	'organizations.llmConnections.list': {
		/** page number, starts at 1 */
		page?: number | null;
		/** limit of items per page */
		limit?: number | null;
	};
	'organizations.llmConnections.replace': {
		/** Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting. */
		provider: string;
		/** The adapter used to interface with the LLM */
		adapter: LangfuseLlmAdapterInput;
		/** Secret key for the LLM API. */
		secretKey: string;
		/** Custom base URL for the LLM API */
		baseURL?: string | null;
		/** List of custom model names */
		customModels?: Array<string> | null;
		/** Whether to include default models. Default is true. */
		withDefaultModels?: boolean | null;
		/** Extra headers to send with requests */
		extraHeaders?: { [key: string]: string } | null;
		/** Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`) Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile… */
		config?: Record<string, LangfuseJsonValue> | null;
	};
	'organizations.memberships.deleteMany': {
		userId: string;
	};
	'organizations.memberships.list': Record<string, never>;
	'organizations.memberships.replace': {
		userId: string;
		role: LangfuseMembershipRoleInput;
	};
	'organizations.models.delete': {
		id: string;
	};
	'organizations.models.get': {
		id: string;
	};
	'organizations.models.list': {
		/** Page number, starts at 1. */
		page?: number | null;
		/** Number of items per page. Maximum 100, default 50. */
		limit?: number | null;
		/** Which definitions to return. Defaults to `ORGANIZATION`. */
		scope?: LangfuseOrganizationModelScopeFilterInput | null;
		/** Case-insensitive substring match on `modelName`. */
		search?: string | null;
	};
	'organizations.models.replace': {
		/** Name of the model, at most 255 characters and not blank. Identifies the model to create or replace, matched exactly, including case and surrounding whitespace. */
		modelName: string;
		/** Postgres regex matched against the `model` of an observation, at most 1,000 characters. Anchor it, for example `(?i)^(openai/)?gpt-4o$`. */
		matchPattern: string;
		/** At most 50 tiers. Exactly one tier is the default, with `priority: 0` and no conditions; every other tier has at least one condition. Every tier prices the same usage keys as the default tier, at most 100 keys per tier. Prices are in USD per single unit of the usage key, for example `{"input":… */
		pricingTiers: Array<LangfusePricingTierInputInput>;
	};
	'organizations.projects.list': Record<string, never>;
	'otel.traces.create': {
		/** Array of resource spans containing trace data as defined in the OTLP specification */
		resourceSpans: Array<LangfuseOtelResourceSpanInput>;
	};
	'projects.apiKeys.create': {
		projectId: string;
		/** Optional name for the API key. Cannot be provided together with note, even if either value is an empty string. */
		name?: string | null;
		/** Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string. */
		note?: string | null;
		/** Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire. */
		expiresAt?: string | null;
		/** Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided. */
		publicKey?: string | null;
		/** Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided. */
		secretKey?: string | null;
	};
	'projects.apiKeys.delete': {
		projectId: string;
		apiKeyId: string;
	};
	'projects.apiKeys.list': {
		projectId: string;
	};
	'projects.create': {
		name: string;
		/** Optional metadata for the project */
		metadata?: Record<string, LangfuseJsonValue> | null;
		/** Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional. */
		retention: number;
	};
	'projects.delete': {
		projectId: string;
	};
	'projects.list': Record<string, never>;
	'projects.memberships.deleteMany': {
		projectId: string;
		userId: string;
	};
	'projects.memberships.list': {
		projectId: string;
	};
	'projects.memberships.replace': {
		projectId: string;
		userId: string;
		role: LangfuseMembershipRoleInput;
	};
	'projects.replace': {
		projectId: string;
		name: string;
		/** Optional metadata for the project */
		metadata?: Record<string, LangfuseJsonValue> | null;
		/** Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional. Will retain existing retention setting if omitted. */
		retention?: number | null;
	};
	'prompts.create': {
		/** The full prompt name, including any folder path, with at most 255 characters. */
		name: string;
		prompt: Array<LangfuseChatMessageWithPlaceholdersInput> | string;
		config?: LangfuseJsonValue | null;
		type?:
			| LangfuseCreateChatPromptTypeInput
			| LangfuseCreateTextPromptTypeInput
			| null;
		/** List of deployment labels of this prompt version. At most 4000 labels, counting the "latest" label Langfuse adds. */
		labels?: Array<string> | null;
		/** List of tags to apply to all versions of this prompt. At most 200 tags. */
		tags?: Array<string> | null;
		/** Commit message for this prompt version. */
		commitMessage?: string | null;
	};
	'prompts.delete': {
		/** The name of the prompt */
		promptName: string;
		/** Optional label to filter deletion. If specified, deletes all prompt versions that have this label. */
		label?: string | null;
		/** Optional version to filter deletion. If specified, deletes only this specific version of the prompt. */
		version?: number | null;
	};
	'prompts.get': {
		/** The name of the prompt. If the prompt is in a folder (e.g., "folder/subfolder/prompt-name"), the folder path must be URL encoded. */
		promptName: string;
		/** Version of the prompt to be retrieved. */
		version?: number | null;
		/** Label of the prompt to be retrieved. Defaults to "production" if no label or version is set. */
		label?: string | null;
		/** Resolve prompt dependencies before returning the prompt. Defaults to `true`. Set to `false` to return the raw stored prompt with dependency tags intact. This bypasses prompt caching and is intended for debugging or one-off jobs, not production runtime fetches. */
		resolve?: boolean | null;
	};
	'prompts.list': {
		name?: string | null;
		label?: string | null;
		tag?: string | null;
		/** Only include prompts that have this version number. */
		version?: number | null;
		/** cursor from the previous response's meta.cursor, omit for the first page */
		cursor?: string | null;
		/** limit of items per page, between 1 and 100. Defaults to 10. */
		limit?: number | null;
		/** Optional filter to only include prompt versions created/updated on or after a certain datetime (ISO 8601) */
		fromUpdatedAt?: string | null;
		/** Optional filter to only include prompt versions created/updated before a certain datetime (ISO 8601) */
		toUpdatedAt?: string | null;
		/** JSON string containing an array of filter conditions, combined with AND. When provided, this takes precedence over name, version, label, tag, fromUpdatedAt, and toUpdatedAt. An empty array applies no filters. Project scoping and pagination always apply. Each condition requires `type`, `column`,… */
		filter?: string | null;
	};
	'prompts.versions.update': {
		/** The name of the prompt. If the prompt is in a folder (e.g., "folder/subfolder/prompt-name"), the folder path must be URL encoded. */
		name: string;
		/** Version of the prompt to update */
		version: number;
		/** New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse. A version can have at most 4000 labels. */
		newLabels?: Array<string> | null;
		/** Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse. */
		removeLabels?: Array<string> | null;
	};
	'scim.groups.create': {
		schemas?: Array<string> | null;
		displayName: string;
		/** Identifier of the group in the identity provider. Unique within the organization. */
		externalId?: string | null;
		/** Users to add to the group. Each user must be a member of the organization. */
		members?: Array<LangfuseScimGroupMemberReferenceInput> | null;
	};
	'scim.groups.delete': {
		groupId: string;
	};
	'scim.groups.get': {
		groupId: string;
		/** Comma-separated attributes to leave out of the response. Pass `members` to omit group members. */
		excludedAttributes?: string | null;
	};
	'scim.groups.list': {
		/** Filter expression. Supported are `displayName eq "value"` and `externalId eq "value"`. */
		filter?: string | null;
		/** 1-based index of the first result to return (default 1) */
		startIndex?: number | null;
		/** Maximum number of results to return (default and maximum 100) */
		count?: number | null;
		/** Comma-separated attributes to leave out of the response. Pass `members` to omit group members. */
		excludedAttributes?: string | null;
	};
	'scim.groups.replace': {
		groupId: string;
		/** Comma-separated attributes to leave out of the response. Pass `members` to omit group members. */
		excludedAttributes?: string | null;
		schemas?: Array<string> | null;
		displayName: string;
		/** Identifier of the group in the identity provider. Unique within the organization. */
		externalId?: string | null;
		/** Users to add to the group. Each user must be a member of the organization. */
		members?: Array<LangfuseScimGroupMemberReferenceInput> | null;
	};
	'scim.groups.update': {
		groupId: string;
		/** Comma-separated attributes to leave out of the response. Pass `members` to omit group members. */
		excludedAttributes?: string | null;
		/** Must include `urn:ietf:params:scim:api:messages:2.0:PatchOp` */
		schemas: Array<string>;
		Operations: Array<LangfuseScimPatchOperationInput>;
	};
	'scim.resourceTypes.get': Record<string, never>;
	'scim.schemas.get': Record<string, never>;
	'scim.serviceProviderConfig.get': Record<string, never>;
	'scim.users.create': {
		/** User's email address (required) */
		userName: string;
		/** User's name information */
		name: LangfuseScimNameInput;
		/** User's email addresses */
		emails?: Array<LangfuseScimEmailInput> | null;
		/** Whether the user is active */
		active?: boolean | null;
		/** Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through… */
		password?: string | null;
	};
	'scim.users.delete': {
		userId: string;
	};
	'scim.users.get': {
		userId: string;
	};
	'scim.users.list': {
		/** Filter expression (e.g. userName eq "value") */
		filter?: string | null;
		/** 1-based index of the first result to return (default 1) */
		startIndex?: number | null;
		/** Maximum number of results to return (default 100) */
		count?: number | null;
	};
	'scim.users.replace': {
		userId: string;
		/** Must include `urn:ietf:params:scim:schemas:core:2.0:User` */
		schemas: Array<string>;
		/** Whether the user should be a member of the organization */
		active?: boolean | null;
		/** Organization role to apply. Only the first entry is used. One of OWNER, ADMIN, MEMBER, VIEWER, NONE, AI_GATEWAY. */
		roles?: Array<string> | null;
	};
	'scim.users.update': {
		userId: string;
		/** Must include `urn:ietf:params:scim:api:messages:2.0:PatchOp` */
		schemas: Array<string>;
		Operations: Array<LangfuseScimPatchOperationInput>;
	};
	'scoreConfigs.create': {
		/** Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed. */
		name: string;
		dataType: LangfuseScoreConfigDataTypeInput;
		/** Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed */
		categories?: Array<LangfuseConfigCategoryInput> | null;
		/** Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞ */
		minValue?: number | null;
		/** Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞ */
		maxValue?: number | null;
		/** Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage */
		description?: string | null;
	};
	'scoreConfigs.get': {
		/** The unique langfuse identifier of a score config */
		configId: string;
	};
	'scoreConfigs.list': {
		/** Page number, starts at 1. */
		page?: number | null;
		/** Limit of items per page. If you encounter api issues due to too large page sizes, try to reduce the limit */
		limit?: number | null;
	};
	'scoreConfigs.update': {
		/** The unique langfuse identifier of a score config */
		configId: string;
		/** The status of the score config showing if it is archived or not */
		isArchived?: boolean | null;
		/** Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed. */
		name?: string | null;
		/** Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed */
		categories?: Array<LangfuseConfigCategoryInput> | null;
		/** Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞ */
		minValue?: number | null;
		/** Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞ */
		maxValue?: number | null;
		/** Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage */
		description?: string | null;
	};
	'scores.create': {
		body: LangfuseCreateScoresRequestInput;
	};
	'scores.delete': {
		/** The unique langfuse identifier of a score */
		scoreId: string;
	};
	'scores.list': {
		/** Number of items per page. Maximum 100, default 50. Requests with a limit greater than 100 return HTTP 400. */
		limit?: number | null;
		/** URL-safe base64 (base64url) cursor for pagination. Use the cursor from the previous response to get the next page. Absent on the final page. */
		cursor?: string | null;
		/** Comma-separated field groups to include in addition to the always-returned core fields. Allowed: details, subject, annotation — see the endpoint description for the fields each group adds. Unknown names return HTTP 400. */
		fields?: string | null;
		/** Comma-separated list of score IDs to filter by (OR within, AND across filters). */
		id?: string | null;
		/** Comma-separated list of score names to filter by. */
		name?: string | null;
		/** Comma-separated list of score sources to filter by (e.g. API, ANNOTATION, EVAL). Case-insensitive — `api` and `API` are equivalent. */
		source?: string | null;
		/** Comma-separated list of data types to filter by (NUMERIC, BOOLEAN, CATEGORICAL, TEXT, CORRECTION). Case-insensitive — `numeric` and `NUMERIC` are equivalent. Must be a single value when used with value, valueMin, or valueMax; otherwise the request returns HTTP 400. Must be NUMERIC when used with… */
		dataType?: string | null;
		/** Comma-separated list of environments to filter by. */
		environment?: string | null;
		/** Comma-separated list of score config IDs to filter by. */
		configId?: string | null;
		/** Comma-separated list of annotation queue IDs to filter by. */
		queueId?: string | null;
		/** Comma-separated list of author user IDs to filter by. */
		authorUserId?: string | null;
		/** Comma-separated list of exact values to filter by. Requires a single dataType from NUMERIC, BOOLEAN, or CATEGORICAL; any other dataType, multiple dataTypes, or omitting dataType returns HTTP 400. For BOOLEAN, each value must be "true" or "false"; for NUMERIC, each value must be a finite number.… */
		value?: string | null;
		/** Inclusive lower bound on the numeric value. Requires dataType=NUMERIC as a single value; otherwise the request returns HTTP 400. */
		valueMin?: number | null;
		/** Inclusive upper bound on the numeric value. Requires dataType=NUMERIC as a single value; otherwise the request returns HTTP 400. */
		valueMax?: number | null;
		/** Comma-separated list of trace IDs to filter by. Mutually exclusive with sessionId, experimentId. May be combined with observationId to scope the observation lookup to a specific trace. */
		traceId?: string | null;
		/** Comma-separated list of session IDs to filter by. Mutually exclusive with traceId, observationId, experimentId. */
		sessionId?: string | null;
		/** Comma-separated list of observation IDs to filter by. Requires traceId to be specified, because observation IDs are scoped to a trace. Mutually exclusive with sessionId, experimentId. Returns HTTP 400 when used without traceId. */
		observationId?: string | null;
		/** Comma-separated list of dataset run IDs (experiment IDs) to filter by. Mutually exclusive with traceId, sessionId, observationId. */
		experimentId?: string | null;
		/** Inclusive lower bound on the score timestamp. */
		fromTimestamp?: string | null;
		/** Exclusive upper bound on the score timestamp. */
		toTimestamp?: string | null;
	};
	'skills.create': {
		files: Array<LangfuseSkillVersionFileCreateInputInput>;
		commitMessage?: string | null;
	};
	'skills.filesContent.get': {
		/** Comma-separated list of one to 50 canonical base64-encoded SHA-256 hashes from skill file manifests. URL-encode the value, including +, /, and = characters. */
		sha256Hashes: string;
	};
	'skills.get': {
		skillName: string;
		version?: number | null;
		label?: string | null;
		/** Include UTF-8 text content in each file. Defaults to false. */
		includeContent?: boolean | null;
	};
	'skills.list': {
		/** Filter by exact skill name. */
		name?: string | null;
		/** Case-insensitive search across skill names and latest-version descriptions. */
		search?: string | null;
		/** Filter by a shared skill tag. */
		tag?: string | null;
		page?: number | null;
		limit?: number | null;
		/** Include skills whose latest version was updated at or after this timestamp. */
		fromUpdatedAt?: string | null;
		/** Include skills whose latest version was updated before this timestamp. */
		toUpdatedAt?: string | null;
	};
	'skills.update': {
		skillName: string;
		/** The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags. */
		tags: Array<string>;
	};
	'skills.versions.delete': {
		skillName: string;
		skillVersion: number;
	};
	'skills.versions.update': {
		skillName: string;
		skillVersion: number;
		labels: Array<string>;
	};
	'traces.delete': {
		/** The unique langfuse identifier of the trace to delete */
		traceId: string;
	};
	'traces.deleteMany': {
		/** List of trace IDs to delete */
		traceIds: Array<string>;
	};
};

export type LangfuseOperationOutputs = {
	'annotationQueues.assignments.create': LangfuseCreateAnnotationQueueAssignmentResponse;
	'annotationQueues.assignments.deleteMany': LangfuseDeleteAnnotationQueueAssignmentResponse;
	'annotationQueues.create': LangfuseAnnotationQueue;
	'annotationQueues.get': LangfuseAnnotationQueue;
	'annotationQueues.items.create': LangfuseAnnotationQueueItem;
	'annotationQueues.items.delete': LangfuseDeleteAnnotationQueueItemResponse;
	'annotationQueues.items.get': LangfuseAnnotationQueueItem;
	'annotationQueues.items.list': LangfusePaginatedAnnotationQueueItems;
	'annotationQueues.items.update': LangfuseAnnotationQueueItem;
	'annotationQueues.list': LangfusePaginatedAnnotationQueues;
	'comments.create': LangfuseCreateCommentResponse;
	'comments.get': LangfuseComment;
	'comments.list': LangfuseGetCommentsResponse;
	'datasetItems.create': LangfuseDatasetItem;
	'datasetItems.delete': LangfuseDeleteDatasetItemResponse;
	'datasetItems.get': LangfuseDatasetItem;
	'datasetItems.list': LangfusePaginatedDatasetItems;
	'datasets.create': LangfuseDataset;
	'datasets.get': LangfuseDataset;
	'datasets.list': LangfusePaginatedDatasets;
	'evaluationRules.create': LangfuseEvaluationRule;
	'evaluationRules.delete': LangfuseDeletedEvaluationRule;
	'evaluationRules.get': LangfuseEvaluationRule;
	'evaluationRules.list': LangfuseEvaluationRulesPage;
	'evaluationRules.update': LangfuseEvaluationRule;
	'evaluators.create': LangfuseEvaluator;
	'evaluators.delete': LangfuseDeletedEvaluator;
	'evaluators.get': LangfuseEvaluator;
	'evaluators.list': LangfuseEvaluatorsPage;
	'evaluators.update': LangfuseEvaluator;
	'evaluators.versions.list': LangfuseEvaluatorVersionsPage;
	'experimentItems.list': LangfuseExperimentItemsResponse;
	'experiments.list': LangfuseExperimentsResponse;
	'feedback.create': LangfuseSubmitFeedbackResponse;
	'health.list': LangfuseHealthResponse;
	'integrations.blobStorage.delete': LangfuseBlobStorageIntegrationDeletionResponse;
	'integrations.blobStorage.get': LangfuseBlobStorageIntegrationStatusResponse;
	'integrations.blobStorage.list': LangfuseBlobStorageIntegrationsResponse;
	'integrations.blobStorage.replace': LangfuseBlobStorageIntegrationResponse;
	'llmConnections.delete': LangfuseDeleteLlmConnectionResponse;
	'llmConnections.list': LangfusePaginatedLlmConnections;
	'llmConnections.replace': LangfuseLlmConnection;
	'media.create': LangfuseGetMediaUploadUrlResponse;
	'media.get': LangfuseGetMediaResponse;
	'media.update': {
		/** Langfuse accepted the call; it answered with no body. */
		success: true;
	};
	'metrics.list': LangfuseMetricsV2Response;
	'models.create': LangfuseModel;
	'models.delete': {
		/** Langfuse accepted the call; it answered with no body. */
		success: true;
	};
	'models.get': LangfuseModel;
	'models.list': LangfusePaginatedModels;
	'models.replace': LangfuseModel;
	'observations.list': LangfuseObservationsV2Response;
	'organizations.apiKeys.list': LangfuseOrganizationApiKeysResponse;
	'organizations.llmConnections.delete': LangfuseDeleteLlmConnectionResponse;
	'organizations.llmConnections.list': LangfusePaginatedLlmConnections;
	'organizations.llmConnections.replace': LangfuseLlmConnection;
	'organizations.memberships.deleteMany': LangfuseMembershipDeletionResponse;
	'organizations.memberships.list': LangfuseMembershipsResponse;
	'organizations.memberships.replace': LangfuseMembershipResponse;
	'organizations.models.delete': LangfuseDeleteOrganizationModelResponse;
	'organizations.models.get': LangfuseOrganizationModel;
	'organizations.models.list': LangfusePaginatedOrganizationModels;
	'organizations.models.replace': LangfuseOrganizationModel;
	'organizations.projects.list': LangfuseOrganizationProjectsResponse;
	'otel.traces.create': LangfuseOtelTraceResponse;
	'projects.apiKeys.create': LangfuseApiKeyResponse;
	'projects.apiKeys.delete': LangfuseApiKeyDeletionResponse;
	'projects.apiKeys.list': LangfuseApiKeyList;
	'projects.create': LangfuseProject;
	'projects.delete': LangfuseProjectDeletionResponse;
	'projects.list': LangfuseProjects;
	'projects.memberships.deleteMany': LangfuseMembershipDeletionResponse;
	'projects.memberships.list': LangfuseMembershipsResponse;
	'projects.memberships.replace': LangfuseMembershipResponse;
	'projects.replace': LangfuseProject;
	'prompts.create': LangfusePrompt;
	'prompts.delete': {
		/** Langfuse accepted the call; it answered with no body. */
		success: true;
	};
	'prompts.get': LangfusePrompt;
	'prompts.list': LangfusePromptMetaListV3Response;
	'prompts.versions.update': LangfusePrompt;
	'scim.groups.create': LangfuseScimGroup;
	'scim.groups.delete':
		| LangfuseEmptyResponse
		| {
				/** Langfuse accepted the call; it answered with no body. */ success: true;
		  };
	'scim.groups.get': LangfuseScimGroup;
	'scim.groups.list': LangfuseScimGroupsListResponse;
	'scim.groups.replace': LangfuseScimGroup;
	'scim.groups.update': LangfuseScimGroup;
	'scim.resourceTypes.get': LangfuseResourceTypesResponse;
	'scim.schemas.get': LangfuseSchemasResponse;
	'scim.serviceProviderConfig.get': LangfuseServiceProviderConfig;
	'scim.users.create': LangfuseScimUser;
	'scim.users.delete':
		| LangfuseEmptyResponse
		| {
				/** Langfuse accepted the call; it answered with no body. */ success: true;
		  };
	'scim.users.get': LangfuseScimUser;
	'scim.users.list': LangfuseScimUsersListResponse;
	'scim.users.replace': LangfuseScimUser;
	'scim.users.update': LangfuseScimUser;
	'scoreConfigs.create': LangfuseScoreConfig;
	'scoreConfigs.get': LangfuseScoreConfig;
	'scoreConfigs.list': LangfuseScoreConfigs;
	'scoreConfigs.update': LangfuseScoreConfig;
	'scores.create': LangfuseCreateScoresResponse;
	'scores.delete': {
		/** Langfuse accepted the call; it answered with no body. */
		success: true;
	};
	'scores.list': LangfuseGetScoresV3Response;
	'skills.create': LangfuseSkillVersion;
	'skills.filesContent.get': LangfuseSkillFileContentsResponse;
	'skills.get': LangfuseSkillVersion;
	'skills.list': LangfuseSkillMetaListResponse;
	'skills.update': LangfuseSkillVersion;
	'skills.versions.delete': LangfuseDeleteSkillVersionResponse;
	'skills.versions.update': LangfuseSkillVersion;
	'traces.delete': LangfuseDeleteTraceResponse;
	'traces.deleteMany': LangfuseDeleteTraceResponse;
};
