// Generated from VlmRun's OpenAPI spec (https://api.vlm.run/openapi.json,
// fetched 2026-12-09); vlmrun-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type VlmRunJsonValue =
	| null
	| boolean
	| number
	| string
	| VlmRunJsonValue[]
	| { [key: string]: VlmRunJsonValue | undefined };

export const VLMRUN_OPERATION_IDS = [
	'agentChat.create',
	'agentExecutions.create',
	'agentExecutions.get',
	'agentExecutions.list',
	'agents.create',
	'agents.getModel',
	'agents.list',
	'agents.listModels',
	'agents.lookup',
	'artifacts.download',
	'artifacts.list',
	'audio.generate',
	'chats.list',
	'chats.downloadMedia',
	'chats.listMessages',
	'decisions.create',
	'decisions.listModels',
	'documents.generate',
	'domains.getSchema',
	'domains.list',
	'embeddings.create',
	'evaluations.optimize',
	'evaluations.rerun',
	'evaluations.run',
	'feedback.list',
	'feedback.submit',
	'files.createUploadUrl',
	'files.delete',
	'files.findByHash',
	'files.download',
	'files.get',
	'files.list',
	'files.upload',
	'files.verifyUpload',
	'gatewayChat.create',
	'gatewayCompletions.get',
	'gatewayFiles.download',
	'gatewayFiles.get',
	'gatewayFiles.upload',
	'gatewayModels.get',
	'gatewayModels.list',
	'health.get',
	'hub.getVersion',
	'images.generate',
	'models.list',
	'predictions.get',
	'predictions.getDomain',
	'predictions.list',
	'skills.create',
	'skills.get',
	'skills.getDownloadUrl',
	'skills.list',
	'skills.lookup',
	'skills.update',
	'transcriptions.create',
	'videos.generate',
] as const;

export type VlmRunOperationId = (typeof VLMRUN_OPERATION_IDS)[number];

/** Configuration for the agent creation request. */
export type VlmRunAgentCreationConfigInput = {
	/** The prompt to guide the creation of the agent. */
	prompt?: string | null;
	/** The JSON schema to the agent */
	json_schema?: Record<string, VlmRunJsonValue> | null;
	/** The type of tools to use for the agent */
	tools_type?: 'document' | 'image' | 'video' | 'multimodal' | null;
	/** List of agent skills to enable for this execution. Skills provide domain-specific expertise and capabilities. */
	skills?: Array<VlmRunAgentSkillInput> | null;
	/** List of tool names to use for this agent execution. If provided, only these tools will be loaded. Tool names should match function names exactly. */
	selected_tools?: Array<string> | null;
	/** Reuse cached representations of large document/video inputs across calls in the same session to reduce input-token cost and latency. */
	use_context_cache?: boolean;
	/** Delivery tier for the agent run. `auto`/`default`/`None` resolves to `standard` (baseline 1.0× billing); `flex` is 0.5× billing with higher latency, and `priority` is 1.8× billing with a premium latency SLO. */
	service_tier?: 'auto' | 'default' | 'standard' | 'flex' | 'priority' | null;
};

/** Configuration for the agent execution request. */
export type VlmRunAgentExecutionConfigInput = {
	/** The prompt to guide the execution of the agent. */
	prompt?: string | null;
	/** The JSON schema to the agent */
	json_schema?: Record<string, VlmRunJsonValue> | null;
	/** The type of tools to use for the agent */
	tools_type?: 'document' | 'image' | 'video' | 'multimodal' | null;
	/** List of agent skills to enable for this execution. Skills provide domain-specific expertise and capabilities. */
	skills?: Array<VlmRunAgentSkillInput> | null;
	/** List of tool names to use for this agent execution. If provided, only these tools will be loaded. Tool names should match function names exactly. */
	selected_tools?: Array<string> | null;
	/** Reuse cached representations of large document/video inputs across calls in the same session to reduce input-token cost and latency. */
	use_context_cache?: boolean;
	/** Delivery tier for the agent run. `auto`/`default`/`None` resolves to `standard` (baseline 1.0× billing); `flex` is 0.5× billing with higher latency, and `priority` is 1.8× billing with a premium latency SLO. */
	service_tier?: 'auto' | 'default' | 'standard' | 'flex' | 'priority' | null;
	/** Orion-2 only (ignored for other models and the document/image/video generate APIs). `agent` (default): run the full LLM agent loop (the agent decides at runtime). `program`: run cached skill pipeline.py as fixed code when available. */
	mode?: 'agent' | 'program';
};

/** Base class for agent execution inputs. Users can subclass this to create typed input models for their agents. For example: class MyAgentInputs(AgentExecutionInputs): image: MessageContent prompt: str request = AgentExecutionRequest( name="my-agent", inputs=MyAgentInputs(image=..., prompt=...) ) */
export type VlmRunAgentExecutionInputsInput = Record<string, VlmRunJsonValue>;

/** A modular capability that extends the agent's functionality. Agent Skills are reusable, filesystem-based resources that provide the agent with domain-specific expertise: workflows, context, and best practices. Each skill packages instructions, metadata, and optional resources (scripts,… */
export type VlmRunAgentSkillInput = {
	/** The type of the skill. Use 'skill_reference' for DB-stored skills referenced by id/name. Use 'inline' to provide the skill as a base64-encoded zip bundle. */
	type?: string;
	/** The unique identifier of the skill — a UUID or a name string (e.g., 'pillow', 'batch-processing'). */
	skill_id?: string | null;
	/** Human-readable skill name for lookup (e.g., 'invoice-extraction'). Alternative to skill_id. Deprecated in favour of skill_id. */
	skill_name?: string | null;
	/** The version of the skill — an integer (e.g. 2) or 'latest'. */
	skill_version?: number | string;
	/** DEPRECATED: Use 'skill_version' instead. The version of the skill. */
	version?: (number | string) | null;
	/** Human-readable name for the inline skill (used for discovery and logging). */
	name?: string | null;
	/** Short description of what the inline skill does. */
	description?: string | null;
	/** Source payload for inline skills. Contains the base64-encoded zip bundle with type, media_type, and data fields. */
	source?: VlmRunInlineSkillSourceInput | null;
	/** DEPRECATED: Use 'source.data' instead. Base64-encoded zip bundle containing the skill files (inline skills only). */
	bundle?: string | null;
};

/** A call to a function tool created by the model. */
export type VlmRunChatCompletionMessageFunctionToolCallParamInput = {
	id: string;
	function: VlmRunFunctionInput;
	type: 'function';
};

/** The function that the model called. */
export type VlmRunFunctionInput = {
	arguments: string;
	name: string;
};

/** Audio referenced by URL or base64 data URI; resampled to 16 kHz mono. */
export type VlmRunGatewayAudioUrlInput = {
	url: string;
};

/** Where something is in an image. Takes no ``criteria``; the answer is one box. */
export type VlmRunGatewayBoxQuestionInput = {
	type: 'box';
	instructions?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
};

/** A single message in the conversation. */
export type VlmRunGatewayChatMessageInput = {
	role: 'system' | 'user' | 'assistant' | 'tool';
	content?: (string | Array<VlmRunGatewayContentPartInput>) | null;
	tool_calls?: Array<Record<string, VlmRunJsonValue>> | null;
	tool_call_id?: string | null;
	name?: string | null;
};

/** Pick one of the named options; each may carry a description. */
export type VlmRunGatewayChoiceQuestionInput = {
	type: 'choice';
	instructions?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
	criteria: Record<
		string,
		(string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>) | null
	>;
};

/** A single content part in a multi-modal message. */
export type VlmRunGatewayContentPartInput = {
	type:
		| 'text'
		| 'image_url'
		| 'video_url'
		| 'document_url'
		| 'file_url'
		| 'file';
	text?: string | null;
	image_url?: VlmRunGatewayvlmrtChatTypesImageUrlInput | null;
	video_url?: VlmRunGatewayVideoUrlInput | null;
	document_url?: VlmRunGatewayvlmrtChatTypesDocumentUrlInput | null;
	file_url?: VlmRunGatewayFileUrlInput | null;
	file?: VlmRunGatewayvlmrtChatTypesFileContentInput | null;
};

/** A calendar date, answered as ``YYYY-MM-DD``. */
export type VlmRunGatewayDateQuestionInput = {
	type: 'date';
	instructions?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
};

/** ``{"type": "document_url", "document_url": {"url": ..., "detail": ...}}`` — the same PDF as a ``file`` part, named for callers that already speak this shape. */
export type VlmRunGatewayDocumentUrlPartInput = {
	type: 'document_url';
	document_url: VlmRunGatewayvlmrtSystemoneTypesDocumentUrlInput;
};

/** A single content part in a multimodal embedding input. Scoped to the parts that make sense for embeddings (no ``role`` and no assistant turns): text, an image, a video, a clip of audio, or a PDF whose pages are rasterised and read as images. ``type`` is the discriminant. */
export type VlmRunGatewayEmbeddingContentPartInput = {
	type:
		| 'text'
		| 'image_url'
		| 'video_url'
		| 'audio_url'
		| 'input_audio'
		| 'document_url'
		| 'file';
	text?: string | null;
	image_url?: VlmRunGatewayvlmrtChatTypesImageUrlInput | null;
	video_url?: VlmRunGatewayVideoUrlInput | null;
	audio_url?: VlmRunGatewayAudioUrlInput | null;
	input_audio?: VlmRunGatewayInputAudioInput | null;
	document_url?: VlmRunGatewayvlmrtChatTypesDocumentUrlInput | null;
	file?: VlmRunGatewayvlmrtChatTypesFileContentInput | null;
};

/** ``{"type": "file", "file": {"filename": ..., "file_data": ...}}`` — the OpenAI content part, so a caller sends a PDF here exactly as it does to ``/openai/chat/completions``. */
export type VlmRunGatewayFilePartInput = {
	type: 'file';
	file: VlmRunGatewayvlmrtSystemoneTypesFileContentInput;
};

/** Alias for :class:`DocumentUrl` — accepted for PDF document inputs. */
export type VlmRunGatewayFileUrlInput = {
	url: string;
};

/** One image in ``assets``, named by the reference that stands for it. The file rides inline in ``data_base64`` (with ``format``), or in the upload part ``part`` names. With both, ``part`` wins. ``detail`` is this gateway's addition and follows the same convention as an ``image_url`` part. */
export type VlmRunGatewayImageAssetInput = {
	type?: 'image';
	format?: 'png' | 'jpg' | 'jpeg' | null;
	data_base64?: string | null;
	part?: string | null;
	detail?: 'auto' | 'low' | 'high';
};

/** ``{"type": "image_url", "image_url": {"url": ..., "detail": ...}}`` — the OpenAI chat content part, so a caller can reuse what it already sends to ``/openai/chat/completions``. */
export type VlmRunGatewayImageUrlPartInput = {
	type: 'image_url';
	image_url: VlmRunGatewayvlmrtSystemoneTypesImageUrlInput;
};

/** OpenAI's ``input_audio``: the clip inline, base64, with its container. */
export type VlmRunGatewayInputAudioInput = {
	data: string;
	format?: string | null;
};

/** Every match in the state, in order of appearance. */
export type VlmRunGatewayListQuestionInput = {
	type: 'list';
	instructions?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
	items?: 'text' | 'number' | 'date';
};

/** Optional descriptions of the yes and no outcomes. */
export type VlmRunGatewayNoulCriteriaInput = {
	true?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
	false?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
};

/** A yes/no question. The answer is ``P(yes)``. */
export type VlmRunGatewayNoulQuestionInput = {
	type: 'noul';
	instructions?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
	criteria?: VlmRunGatewayNoulCriteriaInput | null;
};

/** A number read or computed from the state, without separators or units. */
export type VlmRunGatewayNumberQuestionInput = {
	type: 'number';
	instructions?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
	/** Digits after the point; 0 is an integer. */
	decimals?: number | null;
};

/** Requested serialization of the assistant reply. Mirrors the OpenAI ``response_format`` object so existing client code keeps working: - ``{"type": "text"}`` (the default) returns the reply verbatim. - ``{"type": "json_object"}`` returns the reply as a single valid JSON object string: structured… */
export type VlmRunGatewayResponseFormatInput = {
	type?: 'text' | 'json_object' | 'json_schema';
	json_schema?: Record<string, VlmRunJsonValue> | null;
};

/** An ordered rubric; the answer is the expected level, 0-indexed. */
export type VlmRunGatewayScoreQuestionInput = {
	type: 'score';
	instructions?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
	criteria: Array<
		string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>
	>;
};

/** ``{"type": "text", "text": ...}`` — appended after the state. */
export type VlmRunGatewayTextPartInput = {
	type: 'text';
	text: string;
};

/** Text copied from the state; the answer locates it with a ``span``. */
export type VlmRunGatewayTextQuestionInput = {
	type: 'text';
	instructions?:
		| (string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>)
		| null;
};

export type VlmRunGatewayVideoUrlInput = {
	url: string;
};

/** PDF document referenced by URL or base64 data URI. */
export type VlmRunGatewayvlmrtChatTypesDocumentUrlInput = {
	url: string;
};

/** OpenAI-compatible file attachment (Pydantic AI ``DocumentUrl`` maps here). */
export type VlmRunGatewayvlmrtChatTypesFileContentInput = {
	filename?: string | null;
	file_data: string;
};

export type VlmRunGatewayvlmrtChatTypesImageUrlInput = {
	url: string;
	detail?: 'auto' | 'low' | 'high';
};

export type VlmRunGatewayvlmrtSystemoneTypesDocumentUrlInput = {
	url: string;
	detail?: 'auto' | 'low' | 'high';
};

/** OpenAI's ``file`` object: the PDF inline in ``file_data``. ``detail`` is ours. */
export type VlmRunGatewayvlmrtSystemoneTypesFileContentInput = {
	filename?: string | null;
	file_data: string;
	detail?: 'auto' | 'low' | 'high';
};

export type VlmRunGatewayvlmrtSystemoneTypesImageUrlInput = {
	url: string;
	detail?: 'auto' | 'low' | 'high';
};

/** Request configuration for image/document/video generation. */
export type VlmRunGenerationConfigInput = {
	/** Additional user instructions appended to the application or skill prompt for this request. */
	prompt?: string | null;
	/** The detail level to use for processing multimodal data. */
	detail?: 'auto' | 'hi' | 'lo';
	/** The overridden JSON schema to use for the model. To be used instead of the response model. */
	json_schema?: Record<string, VlmRunJsonValue> | null;
	/** List of agent skills to enable for this generation request. */
	skills?: Array<VlmRunAgentSkillInput> | null;
	/** The GraphQL statement to use for the application. If provided, the response model will be generated from the GraphQL statement. */
	gql_stmt?: string | null;
	/** The maximum number of retries to use for the application. */
	max_retries?: number;
	/** The maximum number of tokens to use for the application. */
	max_tokens?: number;
	/** The temperature to use for the application. */
	temperature?: number;
	/** Include confidence scores in the response (included in the `_metadata` field). */
	confidence?: boolean;
	/** Include grounding in the response (included in the `_metadata` field). */
	grounding?: boolean;
	/** Include keyframes in the video transcription response. */
	keyframes?: boolean;
	/** Duration in seconds for each video segment when chunking a video for transcription. Defaults to 150.0s. */
	video_segment_duration?: number | null;
	/** Number of frames to sample per video segment for captioning. Defaults to 8. */
	video_frames_per_segment?: number | null;
	/** Model ID to use for video segment captioning (e.g. 'vlmrun-orion-1:fast'). When omitted, the server default is used. */
	video_model?: string | null;
	/** How to pass video to the captioning model: 'frames' extracts N JPEG frames per segment, 'native_video' sends the mp4 clip directly via video_url for models with native video understanding. Defaults to 'native_video' for Qwen deployment models, 'frames' for others. */
	video_input_mode?: 'frames' | 'native_video' | null;
	/** When True, transcribe the audio track to align segment boundaries. When False (default), skip ASR and use fixed-duration video segments only (visual-only captioning). */
	video_transcribe_audio?: boolean;
	/** Plain-text chat transcript (prior turns + current request) used to ground video captioning / transcription on what the user wants extracted. */
	chat_context?: string | null;
	/** 0-indexed page indices to process for document files. If None, all pages are processed. */
	page_indices?: Array<number> | null;
	/** Reuse cached representations of document/video content across calls. When True (default), the file is cached after the first call so repeated queries against the same file skip re-transmitting its contents. Set to False to always send the full content. */
	use_context_cache?: boolean;
	/** Delivery tier for the request. 'standard'/'default' uses baseline rates, 'flex' applies a 50% discount with higher latency, 'priority' applies a 1.8x premium. When omitted (or 'auto'), the server default ('standard') applies. The chosen tier drives both billing and the latency/availability SLO. */
	service_tier?: 'auto' | 'default' | 'standard' | 'flex' | 'priority' | null;
};

/** Source payload for an inline skill bundle. Follows the OpenAI inline skill format:: { "type": "base64", "media_type": "application/zip", "data": "<base64-encoded-zip>" } */
export type VlmRunInlineSkillSourceInput = {
	/** Encoding type for the inline skill data. Currently only 'base64' is supported. */
	type?: 'base64';
	/** MIME type of the skill bundle. Must be 'application/zip'. */
	media_type?: string;
	/** Base64-encoded zip bundle containing the skill files. */
	data: string;
};

/** Response format for JSON object mode as per Fireworks AI specification. */
export type VlmRunJSONModeResponseFormatInput = {
	type?: 'json_object';
};

/** Response format for JSON schema mode as per Fireworks AI specification. */
export type VlmRunJSONSchemaResponseFormatInput = {
	type?: 'json_schema';
	/** JSON schema definition */
	schema: Record<string, VlmRunJsonValue>;
};

/** Response format for JSON schema mode as per Fireworks AI specification. */
export type VlmRunJSONSchemaResponseFormatStrictInput = {
	type?: 'json_schema';
	/** JSON schema definition */
	json_schema: Record<string, VlmRunJsonValue>;
	/** The name of the JSON schema */
	name: string;
	/** Whether to use strict mode for the JSON schema */
	strict?: boolean;
};

export type VlmRunMessageInput = {
	role?: 'user' | 'assistant' | 'system' | 'developer' | 'tool';
	content?: (string | Array<VlmRunMessageContentInput>) | null;
	name?: string | null;
	tool_call_id?: string | null;
	tool_calls?: Array<VlmRunChatCompletionMessageFunctionToolCallParamInput> | null;
};

export type VlmRunMessageContentInput = {
	type:
		| 'text'
		| 'image_url'
		| 'video_url'
		| 'audio_url'
		| 'file_url'
		| 'input_file';
	text?: string | null;
	image_url?: (VlmRunMessageContentImageUrlInput | string) | null;
	video_url?: VlmRunMessageContentVideoUrlInput | null;
	audio_url?: VlmRunMessageContentAudioUrlInput | null;
	file_url?: VlmRunMessageContentFileUrlInput | null;
	file_id?: string | null;
};

export type VlmRunMessageContentAudioUrlInput = {
	url: string;
};

export type VlmRunMessageContentFileUrlInput = {
	url: string;
};

export type VlmRunMessageContentImageUrlInput = {
	url: string;
	detail?: 'auto' | 'low' | 'high';
};

export type VlmRunMessageContentVideoUrlInput = {
	url: string;
};

/** Metadata for the request. Typically captured in {"vlmrun": {"metadata": {"environment": <environment>, ...}}. */
export type VlmRunRequestMetadataInput = {
	/** The environment where the request was made. */
	environment?: 'dev' | 'staging' | 'prod';
	/** The session ID of the request */
	session_id?: string | null;
	/** Whether to enable logs for this request. */
	allow_logging?: boolean;
	/** Whether the file can be used for training */
	allow_training?: boolean;
	/** Whether to allow retention of the data */
	allow_retention?: boolean;
	/** Extra metadata for the request (e.g. `dataset_id`, `subset_id`). */
	extra?: Record<string, VlmRunJsonValue>;
};

/** Response to the agent creation request. */
export type VlmRunAgentCreationResponse = {
	/** ID of the agent */
	id?: string | null;
	/** Name of the agent */
	name?: string | null;
	/** The status of the job. */
	status?: string | null;
	/** Date and time when the agent was created (in UTC timezone) */
	created_at?: string | null;
	/** Date and time when the agent was updated (in UTC timezone) */
	updated_at?: string | null;
};

/** Response to the agent execution request. */
export type VlmRunAgentExecutionResponse = {
	/** The usage metrics for the request. */
	usage?: VlmRunCreditUsageResponse | null;
	/** Unique identifier of the agent execution response. */
	id?: string | null;
	/** Name of the agent */
	name?: string | null;
	/** The response from the model. */
	response?: VlmRunJsonValue | null;
	/** How the execution ran: `program` when a cached skill pipeline.py ran as fixed code (no LLM agent loop), else `agent`. Always `agent` for non-Orion-2 models. */
	execution_mode?: string | null;
	/** The status of the job. */
	status?: string | null;
	/** True when the JSON was produced by a fallback model. False when the primary model succeeded. */
	fallback?: boolean | null;
	/** Date and time when the execution was created (in UTC timezone) */
	created_at?: string | null;
	/** Date and time when the execution was completed (in UTC timezone) */
	completed_at?: string | null;
};

/** Response to the agent creation request. */
export type VlmRunAgentInfoResponse = {
	/** ID of the agent */
	id?: string | null;
	/** Name of the agent */
	name?: string | null;
	/** Description of the agent */
	description?: string | null;
	/** The prompt of the agent */
	prompt?: string | null;
	/** The JSON schema of the agent's sample response */
	json_schema?: Record<string, VlmRunJsonValue> | null;
	/** The sample JSON response from the model. */
	json_sample?: Record<string, VlmRunJsonValue> | null;
	/** Date and time when the agent was created (in UTC timezone) */
	created_at?: string | null;
	/** Date and time when the agent was updated (in UTC timezone) */
	updated_at?: string | null;
	/** The status of the job. */
	status?: string | null;
};

/** A call to a function tool created by the model. */
export type VlmRunChatCompletionMessageFunctionToolCallParam = {
	id?: string | null;
	function?: VlmRunFunction | null;
	type?: string | null;
};

export type VlmRunChatHistory = {
	messages?: Array<VlmRunMessage> | null;
	created_at?: string | null;
	updated_at?: string | null;
	media_token?: string | null;
};

export type VlmRunChatModel = {
	id?: string | null;
	object?: string | null;
	created?: number | null;
	owned_by?: string | null;
};

export type VlmRunChatThread = {
	session_id?: string | null;
	title?: string | null;
	summary?: string | null;
	messages_count?: number | null;
	source?: string | null;
	tags?: Array<string> | null;
	is_pinned?: boolean | null;
	created_at?: string | null;
	last_accessed_at?: string | null;
	updated_at?: string | null;
};

/** Response model for credit usage metrics. */
export type VlmRunCreditUsageResponse = {
	/** Number of elements processed. */
	elements_processed?: number | null;
	/** The type of element processed (e.g. image, page, video, audio). */
	element_type?: string | null;
	/** Amount of total credits used. */
	credits_used?: number | null;
	/** Number of steps processed, in case of agentic execution. */
	steps?: number | null;
	/** The message from the credit usage job. */
	message?: string | null;
	/** Duration of the request in seconds. */
	duration_seconds?: number | null;
	/** Delivery tier (standard, priority, flex). */
	service_tier?: string | null;
	/** Pricing multiplier applied to standard cost. */
	mode_multiplier?: number | null;
	/** Pre-multiplier customer cost in USD, derived from tokens and unit rates. */
	standard_cost_dollars?: number | null;
	/** Effective customer cost in USD after the service-tier multiplier. */
	cost_dollars?: number | null;
	/** Discount in USD when using flex (standard_cost_dollars - cost_dollars). */
	savings_dollars?: number | null;
};

export type VlmRunFeedbackItem = {
	/** The unique identifier for the request. */
	request_id?: string | null;
	/** The unique identifier for the agent execution. */
	agent_execution_id?: string | null;
	/** The unique identifier for the chat. */
	chat_id?: string | null;
	/** Date and time when the feedback was submitted (in UTC timezone) */
	created_at?: string | null;
	/** The updated response for the entity. */
	response?: Record<string, VlmRunJsonValue> | null;
	/** The notes for the feedback. */
	notes?: string | null;
};

/** Response model for feedback operations. */
export type VlmRunFeedbackListResponse = {
	/** The unique identifier for the request. */
	request_id?: string | null;
	/** The unique identifier for the agent execution. */
	agent_execution_id?: string | null;
	/** The unique identifier for the chat. */
	chat_id?: string | null;
	/** The list of feedback items for the entity. */
	items?: Array<VlmRunFeedbackItem> | null;
};

/** Response model for feedback operations. */
export type VlmRunFeedbackSubmitResponse = {
	/** The unique identifier for the feedback. */
	id?: string | null;
	/** The unique identifier for the request. */
	request_id?: string | null;
	/** The unique identifier for the agent execution. */
	agent_execution_id?: string | null;
	/** The unique identifier for the chat. */
	chat_id?: string | null;
	/** Date and time when the feedback was submitted (in UTC timezone) */
	created_at?: string | null;
	/** The notes for the feedback. */
	notes?: string | null;
};

/** The function that the model called. */
export type VlmRunFunction = {
	arguments?: string | null;
	name?: string | null;
};

export type VlmRunGatewayBoxAnswer = {
	type?: string | null;
	box?: VlmRunGatewayBoxCoordinates | null;
	confidence?: number | null;
};

/** A box's edges as fractions of the image: ``top``/``bottom`` of its height, ``left``/``right`` of its width, measured from the top-left corner. */
export type VlmRunGatewayBoxCoordinates = {
	top?: number | null;
	bottom?: number | null;
	left?: number | null;
	right?: number | null;
};

export type VlmRunGatewayChoiceAnswer = {
	type?: string | null;
	choice?: string | null;
	probabilities?: Record<string, number> | null;
	/** 1 - H(p)/ln K */
	confidence?: number | null;
};

/** Cost, token usage, and serving metadata for one gateway generation. */
export type VlmRunGatewayCompletionInfo = {
	/** The completion id (``chatcmpl-…`` or ``transcription-…``). */
	id?: string | null;
	/** The model id echoed on the response. */
	model?: string | null;
	/** Metered cost of the request in US dollars, or null when the request was not priced. */
	cost?: number | null;
	/** Usage block: prompt/completion/total tokens for chat, or input_tokens/output_tokens/input_audio_seconds for transcription. */
	usage?: Record<string, VlmRunJsonValue> | null;
	/** Billing status (completed / failed). */
	status?: string | null;
	/** End-to-end latency in milliseconds. */
	latency_ms?: number | null;
};

/** Single ``data`` entry in an embeddings response. */
export type VlmRunGatewayEmbeddingData = {
	object?: string | null;
	index?: number | null;
	embedding?: (Array<number> | string) | null;
};

/** OpenAI-compatible embeddings response. */
export type VlmRunGatewayEmbeddingResponse = {
	id?: string | null;
	object?: string | null;
	created?: number | null;
	model?: string | null;
	data?: Array<VlmRunGatewayEmbeddingData> | null;
	usage?: VlmRunGatewayEmbeddingUsage | null;
};

export type VlmRunGatewayEmbeddingUsage = {
	prompt_tokens?: number | null;
	total_tokens?: number | null;
	cost?: number | null;
};

/** An uploaded file, in the OpenAI Files shape, plus a short-lived ``url`` to read it. */
export type VlmRunGatewayFileObject = {
	id?: string | null;
	object?: string | null;
	bytes?: number | null;
	/** Upload time, Unix seconds. */
	created_at?: number | null;
	filename?: string | null;
	purpose?: string | null;
	/** Signed URL of the file. Pass it in any `*_url` content part; `GET /openai/files/{file_id}` returns a new one. */
	url?: string | null;
};

/** What the prompt was made of, in the shape the chat route reports usage. ``cached_tokens`` is the engine's own count (the schema prompt repeats, so a warm replica serves most of it from the prefix cache). ``image_tokens`` is derived from the budget this request applied, since the engine reports… */
export type VlmRunGatewayInputTokenDetails = {
	cached_tokens?: number | null;
	image_tokens?: number | null;
	text_tokens?: number | null;
};

export type VlmRunGatewayListModelsResponse = {
	models?: Array<VlmRunGatewayModelMetadata> | null;
};

export type VlmRunGatewayModelArchitecture = {
	input_modalities?: Array<string> | null;
	output_modalities?: Array<string> | null;
	modality?: string | null;
};

/** Declared input capabilities exposed via ``GET /openai/models``. Describes how many images / videos a model accepts, whether it supports text-only prompts, and whether it can constrain generation to a JSON schema, so clients can validate a request before sending it. ``None`` means unlimited (no… */
export type VlmRunGatewayModelCapabilities = {
	max_images?: number | null;
	max_videos?: number | null;
	supports_text_only?: boolean | null;
	supports_document_url?: boolean | null;
	supports_json_object?: boolean | null;
	supports_json_schema?: boolean | null;
	supports_reasoning?: boolean | null;
	supported_input_types?: Array<string> | null;
};

/** Flat JSON response for ``GET /openai/models/{model_id}``. Every field it shares with ``GET /openai/models`` carries the same value. */
export type VlmRunGatewayModelDetail = {
	id?: string | null;
	hf_model_id?: string | null;
	name?: string | null;
	description?: string | null;
	task?: string | null;
	context_length?: number | null;
	architecture?: VlmRunGatewayModelArchitecture | null;
	capabilities?: VlmRunGatewayModelCapabilities | null;
	aliases?: Array<string> | null;
	methods?: Array<string> | null;
	default_method?: string | null;
	task_capabilities?: Array<VlmRunGatewayTaskCapability> | null;
	supported_parameters?: Array<string> | null;
	pricing?: VlmRunGatewayModelPricing | null;
	realtime?: VlmRunGatewayModelRealtime | null;
};

export type VlmRunGatewayModelMetadata = {
	name?: string | null;
	description?: string | null;
	release_date?: string | null;
};

/** USD per 1M tokens (``image`` / ``video`` are per-1M input equivalents). */
export type VlmRunGatewayModelPricing = {
	prompt?: number | null;
	completion?: number | null;
	input_cache_read?: number | null;
	input_cache_write?: number | null;
	image?: number | null;
	video?: number | null;
};

/** How the model reads frames on ``WS /v1/ws``: one reply per frame, priced by the hour a session is open. */
export type VlmRunGatewayModelRealtime = {
	max_fps?: number | null;
	usd_per_hour?: number | null;
	streams?: Array<string> | null;
	socket_only?: boolean | null;
};

export type VlmRunGatewayNoulAnswer = {
	type?: string | null;
	/** P(yes) */
	noul?: number | null;
};

/** The model declined this question; the others in the request still have answers. */
export type VlmRunGatewayRefusalAnswer = {
	type?: string | null;
};

export type VlmRunGatewayScoreAnswer = {
	type?: string | null;
	/** Expected level, sum(i * p_i) */
	score?: number | null;
	legend?: Record<
		string,
		string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>
	> | null;
	probabilities?: Record<string, number> | null;
	confidence?: number | null;
};

export type VlmRunGatewaySystemOneResponse = {
	id?: string | null;
	model?: string | null;
	answers?: Record<
		string,
		| VlmRunGatewayNoulAnswer
		| VlmRunGatewayChoiceAnswer
		| VlmRunGatewayScoreAnswer
		| VlmRunGatewayBoxAnswer
		| VlmRunGatewayValueAnswer
		| VlmRunGatewayRefusalAnswer
	> | null;
	usage?: VlmRunGatewayvlmrtSystemoneTypesUsage | null;
};

export type VlmRunGatewayTaskCapability = string;

/** An extracted value of the field's type, or ``null`` when the state does not give one. */
export type VlmRunGatewayValueAnswer = {
	type?: string | null;
	value?: (number | string | Array<number | string>) | null;
	/** Probability of the value exactly as returned; null where the model reports none */
	confidence?: number | null;
	/** Probability that the state does not give a value; null where the model reports none */
	p_null?: number | null;
	/** Text: [start, end) of the value in a string state */
	span?: [number, number] | null;
	/** List: the span of each item */
	spans?: Array<[number, number] | null> | null;
};

/** Jev's two counters, plus what the gateway bills for them. ``cost`` is this gateway's addition. TypeSafe's decoder ignores a field it does not model, so the official SDK still parses the response; a client that reads the raw JSON (the ``vlmrun`` CLI) can show the price of a read. */
export type VlmRunGatewayvlmrtSystemoneTypesUsage = {
	input_tokens?: number | null;
	output_tokens?: number | null;
	input_tokens_details?: VlmRunGatewayInputTokenDetails | null;
	reads?: number | null;
	cost?: number | null;
};

/** Response model for the hub domain info: /v1/hub/domains */
export type VlmRunHubDomainInfo = {
	/** The domain to get the info for. */
	domain?: string | null;
};

export type VlmRunHubInfoResponse = {
	/** The version of the hub. */
	version?: string | null;
};

/** Response model for the hub schema: /v1/hub/schema */
export type VlmRunHubSchemaResponse = {
	/** The domain to get the schema for. */
	domain?: string | null;
	/** The description of the domain. */
	description?: string | null;
	/** The specific version of the schema. */
	schema_version?: string | null;
	/** The sha256 hash of the schema. */
	schema_hash?: string | null;
	/** The GraphQL statement for the domain. */
	gql_stmt?: string | null;
	/** The JSON schema for the domain. */
	json_schema?: Record<string, VlmRunJsonValue> | null;
	/** A sample JSON object that matches the schema. */
	json_sample?: Record<string, VlmRunJsonValue> | null;
};

export type VlmRunMessage = {
	role?: string | null;
	content?: (string | Array<VlmRunMessageContent>) | null;
	name?: string | null;
	tool_call_id?: string | null;
	tool_calls?: Array<VlmRunChatCompletionMessageFunctionToolCallParam> | null;
};

export type VlmRunMessageContent = {
	type?: string | null;
	text?: string | null;
	image_url?: (VlmRunMessageContentImageUrl | string) | null;
	video_url?: VlmRunMessageContentVideoUrl | null;
	audio_url?: VlmRunMessageContentAudioUrl | null;
	file_url?: VlmRunMessageContentFileUrl | null;
	file_id?: string | null;
};

export type VlmRunMessageContentAudioUrl = {
	url?: string | null;
};

export type VlmRunMessageContentFileUrl = {
	url?: string | null;
};

export type VlmRunMessageContentImageUrl = {
	url?: string | null;
	detail?: string | null;
};

export type VlmRunMessageContentVideoUrl = {
	url?: string | null;
};

export type VlmRunModel = {
	data?: Array<VlmRunChatModel> | null;
	object?: string | null;
};

/** Response model for the model info: /v1/models */
export type VlmRunModelInfo = {
	/** The domain to get the info for. */
	domain?: string | null;
	/** The model identifier. */
	model?: string | null;
};

/** Response for POST /evaluations/optimize. */
export type VlmRunOptimizeSkillResponse = {
	/** ID of the newly created optimized skill */
	skill_id?: string | null;
	/** Skill name (same as the original) */
	name?: string | null;
	/** Auto-generated version for the new skill */
	version?: string | null;
	/** ID of the original skill that was optimized */
	original_skill_id?: string | null;
	/** Number of response/correction pairs available */
	total_pairs?: number | null;
	/** Number of pairs actually sent to the LLM */
	sampled_pairs?: number | null;
	/** Creation timestamp of the new skill */
	created_at?: string | null;
};

/** Response model for prediction domain info: /v1/predictions/{id}/domain */
export type VlmRunPredictionDomainInfo = {
	/** The domain to get the info for. */
	domain?: string | null;
	/** The model used for the prediction. */
	model?: string | null;
	/** The type of prediction (file, image, etc.). */
	type?: string | null;
	/** The status of the prediction. */
	status?: string | null;
	/** When the prediction was created. */
	created_at?: string | null;
};

/** Base prediction response for all API responses. */
export type VlmRunPredictionResponse = {
	/** The usage metrics for the request. */
	usage?: VlmRunCreditUsageResponse | null;
	/** Unique identifier of the response. */
	id?: string | null;
	/** Date and time when the request was created (in UTC timezone) */
	created_at?: string | null;
	/** Date and time when the response was completed (in UTC timezone) */
	completed_at?: string | null;
	/** The response from the model. May be an empty dict/list when the model found no extractable content (valid for status=completed). */
	response?: VlmRunJsonValue | null;
	/** The status of the job. */
	status?: string | null;
	/** The domain of the prediction (e.g. document.invoice, image.caption). */
	domain?: string | null;
	/** True when the JSON was produced by a fallback model. False when the primary model succeeded. */
	fallback?: boolean | null;
	/** Why the job failed. Set only when status=failed. */
	error?: string | null;
};

/** Response containing a presigned URL for file upload. */
export type VlmRunPresignedUrlResponse = {
	/** Unique identifier of the file */
	id?: string | null;
	/** The filename of the file */
	filename?: string | null;
	/** Content type of the file */
	content_type?: string | null;
	/** The presigned URL for uploading the file */
	url?: string | null;
	/** HTTP method to use for uploading */
	upload_method?: string | null;
	/** URL for previewing the file after upload */
	public_url?: string | null;
	/** Date and time when the file was created (in UTC timezone) */
	created_at?: string | null;
};

/** Response for POST /evaluations/rerun — returned immediately. */
export type VlmRunRerunResponse = {
	/** ID of the new evaluation run */
	evaluation_id?: string | null;
	/** Skill ID being used for the rerun */
	skill_id?: string | null;
	/** Status of the evaluation run; always 'running' on return. Poll by ID for 'completed' or 'failed'. */
	status?: string | null;
};

/** Response for skill creation. */
export type VlmRunSkillCreateResponse = {
	/** ID of the created skill */
	id?: string | null;
	/** Name of the skill (may differ from request if LLM-generated) */
	name?: string | null;
	/** Description of the skill (may differ from request if LLM-generated) */
	description?: string | null;
	/** Auto-generated version of the skill (e.g. '20260512-abc12345') */
	skill_version?: string | null;
	/** Status of the skill creation */
	status?: string | null;
	/** Date and time when the skill was created */
	created_at?: string | null;
	/** Date and time when the skill was updated */
	updated_at?: string | null;
};

/** Response with presigned download URL for a skill. */
export type VlmRunSkillDownloadResponse = {
	/** Skill ID */
	id?: string | null;
	/** Skill name */
	name?: string | null;
	/** Skill version */
	skill_version?: string | null;
	/** Presigned URL for downloading the skill zip */
	download_url?: string | null;
	/** URL expiration time in seconds */
	expires_in?: number | null;
};

/** Skill information response. */
export type VlmRunSkillInfoResponse = {
	/** Unique skill identifier */
	id?: string | null;
	/** Name of the skill */
	name?: string | null;
	/** Description of the skill */
	description?: string | null;
	/** Version of the skill */
	skill_version?: string | null;
	/** GCS URI of the skill zip file */
	skill_uri?: string | null;
	/** Whether the skill is publicly accessible */
	is_public?: boolean | null;
	/** Date and time when the skill was created */
	created_at?: string | null;
	/** Date and time when the skill was updated */
	updated_at?: string | null;
};

/** Response to the file upload API. */
export type VlmRunStoreFileResponse = {
	/** Unique identifier of the file */
	id?: string | null;
	/** Name of the file */
	filename?: string | null;
	/** Size of the file in bytes */
	bytes?: number | null;
	/** Purpose of the file */
	purpose?: string | null;
	/** Date and time when the file was created (in UTC timezone) */
	created_at?: string | null;
	/** Type of the file */
	object?: string | null;
	/** Presigned URL of the file */
	public_url?: string | null;
};

export type VlmRunOperationInputs = {
	'agentChat.create': {
		/** ID of the completion */
		id?: string;
		/** VLM Run Agent model to use for completion. When omitted, the skill's vlmrun.yaml model is used; otherwise the agent default. */
		model?:
			| (
					| 'vlmrun-orion-1'
					| 'vlmrun-orion-1:auto'
					| 'vlmrun-orion-1:fast'
					| 'vlmrun-orion-1:pro'
					| 'vlmrun-orion-2'
					| 'vlmrun-orion-2:auto'
					| string
			  )
			| null;
		/** Messages to complete */
		messages: Array<VlmRunMessageInput>;
		/** Maximum number of tokens to generate */
		max_tokens?: number;
		/** Number of completions to generate */
		n?: number | null;
		/** Temperature of the sampling distribution */
		temperature?: number;
		/** Cumulative probability of parameter highest probability vocabulary tokens to keep for nucleus sampling */
		top_p?: number;
		/** Number of highest probability vocabulary tokens to keep for top-k-filtering */
		top_k?: number | null;
		/** Include the log probabilities on the logprobs most likely tokens, as well the chosen tokens */
		logprobs?: number | null;
		/** This operation returns a JSON completion. Leave stream off. */
		stream?: false;
		/** OpenAI-compatible client tool definitions. By default (``tool_execution=client``) the endpoint returns model ``tool_calls`` for the client to execute (OpenRouter / OpenAI / pydantic-ai protocol). Set ``tool_execution=hybrid`` to also enable server-side tools such as ``execute_code``. */
		tools?: Array<Record<string, VlmRunJsonValue>> | null;
		/** OpenAI-compatible tool_choice (``none`` / ``auto`` / ``required`` / specific function). Only used when ``tools`` is set. */
		tool_choice?: (string | Record<string, VlmRunJsonValue>) | null;
		/** How tools are executed when ``tools`` is set. ``client`` (default): passthrough — all tool_calls returned to the caller. ``hybrid``: server tools (see ``server_tools``) run in-process; only client tool_calls are returned with ``finish_reason=tool_calls``. */
		tool_execution?: 'client' | 'hybrid' | null;
		/** Server-owned tool names to inject and execute when ``tool_execution=hybrid``. Defaults to ``["execute_code"]``. Unknown names are rejected. */
		server_tools?: Array<string> | null;
		/** When True on the native (no client ``tools``) path, stream OpenAI-compatible ``delta.tool_calls`` for server-side tool invocations. Default False keeps the opaque server harness loop (text / preview / think markers only). External agent harnesses that need visible tool_calls should prefer… */
		expose_server_tool_calls?: boolean;
		/** Preview card selection for the agent. Accepts: ``True`` to enable all known card types, a ``list[str]`` of card discriminator names (e.g. ``["preview.image", "preview.grid"]``) for a focused set, or ``False``/``None`` to disable structured preview output. When enabled, the agent streams… */
		preview?: (boolean | Array<string>) | null;
		/** Format of the response */
		response_format?:
			| (
					| VlmRunJSONSchemaResponseFormatInput
					| VlmRunJSONModeResponseFormatInput
					| VlmRunJSONSchemaResponseFormatStrictInput
			  )
			| null;
		/** Delivery tier for the request. 'standard'/'default' uses baseline rates, 'flex' applies a 50% discount with higher latency, and 'priority' applies a 1.8x premium for highest reliability. When omitted (or 'auto'), the server default ('standard') applies — opt into 'flex'/'priority' explicitly. */
		service_tier?: 'auto' | 'default' | 'standard' | 'flex' | 'priority' | null;
		/** Session UUID for persisting the chat history */
		session_id?: string;
		/** Client-minted session token for IDOR protection (base64url, >=256-bit) */
		session_token?: string | null;
		/** Additional metadata for the request (e.g., dataset_name, experiment_id, etc.) */
		metadata?: Record<string, VlmRunJsonValue> | null;
		/** List of agent skills to enable for this request. */
		skills?: Array<VlmRunAgentSkillInput> | null;
	};
	'agentExecutions.create': {
		/** Optional metadata to pass to the model. */
		metadata?: VlmRunRequestMetadataInput;
		/** The configuration for the agent execution request. */
		config?: VlmRunAgentExecutionConfigInput;
		/** Unique identifier of the request. */
		id?: string;
		/** Date and time when the request was created (in UTC timezone) */
		created_at?: string;
		/** The URL to call when the request is completed. */
		callback_url?: string | null;
		/** VLM Run Agent model to use for execution. When omitted, the skill's vlmrun.yaml model is used; otherwise the agent default. */
		model?:
			| (
					| 'vlmrun-orion-1'
					| 'vlmrun-orion-1:auto'
					| 'vlmrun-orion-1:fast'
					| 'vlmrun-orion-1:pro'
					| 'vlmrun-orion-2'
					| 'vlmrun-orion-2:auto'
					| 'vlmrun-orion-2:pro'
					| string
			  )
			| null;
		/** Name of the agent. If not provided, we use the prompt to identify the unique agent. */
		name?: string | null;
		/** Whether to process the document in batch mode (async). */
		batch?: boolean;
		/** The inputs to the agent. */
		inputs?: VlmRunAgentExecutionInputsInput | null;
	};
	'agentExecutions.get': {
		id: string;
	};
	'agentExecutions.list': {
		/** Number of items to skip */
		skip?: number;
		/** Maximum number of items to return */
		limit?: number | null;
	};
	'agents.create': {
		/** The configuration for the agent creation request. */
		config?: VlmRunAgentCreationConfigInput;
		/** Unique identifier of the request. */
		id?: string;
		/** Date and time when the request was created (in UTC timezone) */
		created_at?: string;
		/** The URL to call when the request is completed. */
		callback_url?: string | null;
		/** VLM Run Agent model to use for agent creation. When omitted, the skill's vlmrun.yaml model is used; otherwise the agent default. */
		model?:
			| (
					| 'vlmrun-orion-1'
					| 'vlmrun-orion-1:auto'
					| 'vlmrun-orion-1:fast'
					| 'vlmrun-orion-1:pro'
					| 'vlmrun-orion-2'
					| 'vlmrun-orion-2:auto'
					| 'vlmrun-orion-2:pro'
					| string
			  )
			| null;
		/** Name of the agent. If not provided, a pretty-name will be generated. */
		name?: string | null;
		/** The inputs to the agent. */
		inputs?: VlmRunAgentExecutionInputsInput | null;
	};
	'agents.getModel': {
		model: string;
	};
	'agents.list': Record<string, never>;
	'agents.listModels': Record<string, never>;
	'agents.lookup': {
		/** The full name of the agent (e.g. 'accounting-invoice:latest') */
		name?: string | null;
		/** The ID of the agent (lookup either by name + version or by id alone) */
		id?: string | null;
		/** The prompt of the agent (if not provided, the latest version will be returned). */
		prompt?: string | null;
	};
	'artifacts.download': {
		/** Session ID for the artifacts */
		session_id?: string | null;
		/** Execution ID for the artifacts */
		execution_id?: string | null;
		/** Object ID to retrieve a single artifact */
		object_id?: string;
		filename?: string;
	};
	'artifacts.list': {
		session_id?: string | null;
		execution_id?: string | null;
		limit?: number;
		offset?: number;
	};
	'audio.generate': {
		/** Optional metadata to pass to the model. */
		metadata?: VlmRunRequestMetadataInput;
		/** The VLM generation config to be used for /<dtype>/generate. */
		config?: VlmRunGenerationConfigInput;
		/** The URL of the file (provide either `file_id` or `url`). */
		url?: string | null;
		/** The ID of the uploaded file (provide either `file_id` or `url`). */
		file_id?: string | null;
		/** Unique identifier of the request. */
		id?: string;
		/** Date and time when the request was created (in UTC timezone) */
		created_at?: string;
		/** The URL to call when the request is completed. */
		callback_url?: string | null;
		/** The model to use for generating the response. */
		model?: 'vlm-1' | 'vlm-1:auto' | 'vlm-1:fast' | 'vlm-1:pro' | string;
		/** The domain identifier for the model (e.g. `audio.transcription`). */
		domain: 'audio.transcription' | 'audio.transcription-summary' | string;
		/** Whether to process the document in batch mode (async). */
		batch?: boolean;
	};
	'chats.list': {
		/** Number of items to skip */
		skip?: number;
		/** Maximum number of items to return */
		limit?: number;
	};
	'chats.downloadMedia': {
		session_id: string;
		session_token?: string;
		message_index: number;
		content_index: number;
	};
	'chats.listMessages': {
		session_id: string;
		session_token?: string;
	};
	'decisions.create': {
		state: string | Record<string, VlmRunJsonValue> | Array<VlmRunJsonValue>;
		model: string;
		/** Typed questions to answer, keyed by caller id. At most 16 per decision. */
		questions: Record<
			string,
			| VlmRunGatewayNoulQuestionInput
			| VlmRunGatewayChoiceQuestionInput
			| VlmRunGatewayScoreQuestionInput
			| VlmRunGatewayBoxQuestionInput
			| VlmRunGatewayTextQuestionInput
			| VlmRunGatewayNumberQuestionInput
			| VlmRunGatewayDateQuestionInput
			| VlmRunGatewayListQuestionInput
		>;
		/** Images for this request, keyed by the reference that stands for each one. A reference is replaced by its image wherever it appears in the state, in a question's instructions or in its criteria; an asset nothing references is a 422. */
		assets?: Record<string, VlmRunGatewayImageAssetInput> | null;
		/** Media for this request, as OpenAI content parts: `image_url` (max 8, data:image/…;base64 or http(s), ≤5 MB each), or one `file` or `document_url` PDF whose first `document_max_pages` (≤16) pages are read as images. Text is read after the state. */
		content?: Array<
			| VlmRunGatewayTextPartInput
			| VlmRunGatewayImageUrlPartInput
			| VlmRunGatewayFilePartInput
			| VlmRunGatewayDocumentUrlPartInput
		> | null;
		/** Pages of the document to read, from the first. Default and maximum 16. */
		document_max_pages?: number | null;
		/** Which pages to read, 0-indexed: page indices or half-open `[start, stop]` ranges, negative counting from the end, read in the order given. Unset reads from the first page. `document_max_pages` caps the selection. */
		document_pages?: Array<number | Array<VlmRunJsonValue>> | null;
		/** Resolution the document's pages are rendered at. Default 96; raise it for small or faint print. */
		document_dpi?: number | null;
		reasoning_effort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | null;
		/** Denoise steps per read; Jev's contract is 1. */
		steps?: number | null;
		/** Fixed number of noise draws to average. Unset: one read, re-read on high entropy. */
		samples?: number | null;
	};
	'decisions.listModels': Record<string, never>;
	'documents.generate': {
		/** Optional metadata to pass to the model. */
		metadata?: VlmRunRequestMetadataInput;
		/** The VLM generation config to be used for /<dtype>/generate. */
		config?: VlmRunGenerationConfigInput;
		/** The URL of the file (provide either `file_id` or `url`). */
		url?: string | null;
		/** The ID of the uploaded file (provide either `file_id` or `url`). */
		file_id?: string | null;
		/** Unique identifier of the request. */
		id?: string;
		/** Date and time when the request was created (in UTC timezone) */
		created_at?: string;
		/** The URL to call when the request is completed. */
		callback_url?: string | null;
		/** The model to use for generating the response. */
		model?: 'vlm-1' | 'vlm-1:auto' | 'vlm-1:fast' | 'vlm-1:pro' | string;
		/** The domain identifier (e.g. `document.invoice`). Optional when a skill is provided via config.skills. */
		domain?:
			| (
					| 'document.invoice'
					| 'document.markdown'
					| 'document.receipt'
					| 'document.resume'
					| 'document.us-drivers-license'
					| 'document.layout-detection'
					| 'construction.blueprint'
					| 'healthcare.patient-referral'
					| 'healthcare.patient-identification'
					| 'healthcare.physician-order'
					| 'healthcare.claims-processing'
					| 'healthcare.phi-redaction'
					| 'healthcare.phi-edit-replace'
					| 'healthcare.lab-report'
					| 'healthcare.prior-authorization-request'
					| 'healthcare.explanation-of-benefits'
					| string
			  )
			| null;
		/** Whether to process the document in batch mode (async). */
		batch?: boolean;
	};
	'domains.getSchema': {
		/** The VLM generation config to be used for /<dtype>/generate. */
		config?: VlmRunGenerationConfigInput;
		/** The domain to get the schema for (e.g. document.invoice). */
		domain: string;
	};
	'domains.list': Record<string, never>;
	'embeddings.create': {
		model: string;
		input:
			| string
			| Array<string>
			| Array<number>
			| Array<Array<number>>
			| Array<VlmRunGatewayEmbeddingContentPartInput>
			| Array<Array<VlmRunGatewayEmbeddingContentPartInput>>
			| Array<string | Array<VlmRunGatewayEmbeddingContentPartInput>>;
		encoding_format?: 'float' | 'base64';
		dimensions?: number | null;
		user?: string | null;
		prompt_name?: string | null;
		video_fps?: number | null;
		video_max_frames?: number | null;
		detail?: 'low' | 'auto' | 'high' | null;
		video_detail?: 'low' | 'auto' | 'high' | null;
		document_pages?: Array<VlmRunJsonValue> | null;
		document_max_pages?: number | null;
		truncate_prompt_tokens?: number | null;
	};
	'evaluations.optimize': {
		/** Skill ID (UUID) to optimize */
		skill_id: string;
		/** Additional skill IDs whose executions should be included in the evaluation data. */
		skill_ids?: Array<string> | null;
		/** ISO date filter start */
		data_from?: string | null;
		/** ISO date filter end */
		data_to?: string | null;
		/** Use LLM to produce corrected JSON from notes-only feedback. */
		infer_corrections?: boolean;
		/** Number of response/correction pairs to randomly sample for the LLM optimization. */
		n_samples?: number;
	};
	'evaluations.rerun': {
		/** Existing evaluation run ID to rerun against */
		evaluation_id: string;
		/** New skill ID to evaluate. If omitted, the source skill is optimized first. */
		skill_id?: string | null;
		/** Evaluators to run on the re-processed responses. When omitted, inherited from the original run's stored config (falls back to ['field_accuracy'] for legacy runs without config). */
		evaluators?: Array<
			'field_accuracy' | 'fuzzy_field_match' | 'llm_judge' | 'equals_expected'
		> | null;
		/** Use LLM to produce corrected JSON from notes-only feedback. When omitted, inherited from the original run's stored config (defaults to True for legacy runs). */
		infer_corrections?: boolean | null;
		/** Number of response/correction pairs to sample when auto-optimizing. */
		n_samples?: number;
		/** Restrict evaluation to these field names (top-level keys or dotted leaf-path prefixes, e.g. ['name', 'address', 'items']). When omitted, inherited from the original run's stored config (defaults to all fields for legacy runs). */
		fields?: Array<string> | null;
		/** When true, fields where the ground-truth (expected) value is null are excluded from evaluation. When omitted, inherited from the original run's stored config (defaults to True for legacy runs). */
		skip_null_expected?: boolean | null;
		/** Model to use when re-running inference (e.g. 'vlmrun-orion-2:pro'). When omitted, uses the model from the original requests. If results for this model already exist on the target skill, inference is skipped and the evaluation runs directly on those existing results. */
		model?: string | null;
	};
	'evaluations.run': {
		/** 'agent', 'request_domain', or 'skill' */
		source_type: string;
		/** Agent ID, domain name, or skill ID */
		source_id: string;
		/** Display label for the source */
		source_label: string;
		/** Model used to produce the evaluated responses (e.g. 'vlmrun-orion-1:fast'). Stored with the run and reported in the performance section. */
		model?: string | null;
		/** Agent execution IDs to evaluate */
		execution_ids?: Array<string> | null;
		/** Request IDs to evaluate */
		request_ids?: Array<string> | null;
		/** Skill IDs to evaluate */
		skill_ids?: Array<string> | null;
		/** ISO date filter start */
		data_from?: string | null;
		/** ISO date filter end */
		data_to?: string | null;
		/** Evaluators to run; each produces its own section in the response. */
		evaluators?: Array<
			'field_accuracy' | 'fuzzy_field_match' | 'llm_judge' | 'equals_expected'
		>;
		/** Use LLM to produce corrected JSON from notes-only feedback. */
		infer_corrections?: boolean;
		/** Restrict evaluation to these field names (top-level keys or dotted leaf-path prefixes, e.g. ['name', 'address', 'items']). When omitted, all fields are evaluated. */
		fields?: Array<string> | null;
		/** When true (default), fields where the ground-truth (expected) value is null are excluded from evaluation. This avoids penalizing the model for extracting values that the ground-truth left empty. */
		skip_null_expected?: boolean;
	};
	'feedback.list': {
		entity_id: string;
		/** Type of entity: request, agent_execution, or chat */
		type?: string;
		limit?: number;
		offset?: number;
	};
	'feedback.submit': {
		/** The unique identifier for the request. */
		request_id?: string | null;
		/** The unique identifier for the agent execution. */
		agent_execution_id?: string | null;
		/** The unique identifier for the chat. */
		chat_id?: string | null;
		/** The updated response for the entity. */
		response?: Record<string, VlmRunJsonValue> | null;
		/** The notes for the feedback. */
		notes?: string | null;
	};
	'files.createUploadUrl': {
		/** Name of the file to be uploaded */
		filename: string;
		/** Purpose of the file */
		purpose?: 'assistants' | 'batch' | 'fine-tune' | 'vision' | 'datasets';
	};
	'files.delete': {
		file_id: string;
	};
	'files.findByHash': {
		file_hash: string;
	};
	'files.download': { file_id: string };
	'files.get': {
		file_id: string;
	};
	'files.list': {
		/** Number of items to skip */
		skip?: number;
		/** Maximum number of items to return */
		limit?: number | null;
	};
	'files.upload': {
		purpose?: 'assistants' | 'batch' | 'fine-tune' | 'vision' | 'datasets';
		/** Whether to generate a public URL for the uploaded file */
		generate_public_url?: boolean;
		file: FileInput;
	};
	'files.verifyUpload': {
		file_id: string;
	};
	'gatewayChat.create': {
		model: string;
		messages: Array<VlmRunGatewayChatMessageInput>;
		temperature?: number | null;
		max_tokens?: number | null;
		top_p?: number;
		frequency_penalty?: number;
		presence_penalty?: number;
		stop?: (string | Array<string>) | null;
		/** This operation returns a JSON completion. Leave stream off. */
		stream?: false;
		n?: number;
		reasoning_effort?:
			| 'none'
			| 'minimal'
			| 'low'
			| 'medium'
			| 'high'
			| 'xhigh'
			| null;
		chat_template_kwargs?: Record<string, VlmRunJsonValue> | null;
		llm?: string | null;
		method?: string | null;
		document_method?: string | null;
		method_params?: Record<string, VlmRunJsonValue> | null;
		video_max_frames?: number | null;
		video_fps?: number | null;
		video_encoder?: 'native' | null;
		video_encoder_params?: Record<string, VlmRunJsonValue> | null;
		image_resolution?:
			| '224x224'
			| '336x336'
			| '384x384'
			| '448x448'
			| '512x512'
			| '768x768'
			| null;
		video_resolution?:
			| '256x192'
			| '320x240'
			| '448x336'
			| '512x384'
			| '640x480'
			| null;
		document_dpi?: number;
		document_max_pages?: number | null;
		document_pages?: Array<number | Array<VlmRunJsonValue>> | null;
		document_mode?: 'page' | 'document' | null;
		response_format?: VlmRunGatewayResponseFormatInput | null;
		precision?: number;
	};
	'gatewayCompletions.get': {
		completion_id: string;
	};
	'gatewayFiles.download': { file_id: string };
	'gatewayFiles.get': {
		file_id: string;
	};
	'gatewayFiles.upload': {
		file: FileInput;
		purpose?: 'assistants' | 'batch' | 'fine-tune' | 'vision' | 'datasets';
	};
	'gatewayModels.get': {
		model_id: string;
	};
	'gatewayModels.list': Record<string, never>;
	'health.get': Record<string, never>;
	'hub.getVersion': Record<string, never>;
	'images.generate': {
		/** Optional metadata to pass to the model. */
		metadata?: VlmRunRequestMetadataInput;
		/** The VLM generation config to be used for /<dtype>/generate. */
		config?: VlmRunGenerationConfigInput;
		/** Unique identifier of the request. */
		id?: string;
		/** Date and time when the request was created (in UTC timezone) */
		created_at?: string;
		/** The URL to call when the request is completed. */
		callback_url?: string | null;
		/** List of base64 encoded images or URLs to the images. */
		images: Array<string>;
		/** The model to use for generating the response. */
		model?: 'vlm-1' | 'vlm-1:auto' | 'vlm-1:fast' | 'vlm-1:pro' | string;
		/** The domain identifier (e.g. `image.caption`). Optional when a skill is provided via config.skills. */
		domain?:
			| (
					| 'aerospace.remote-sensing'
					| 'document.invoice'
					| 'document.markdown'
					| 'document.receipt'
					| 'document.resume'
					| 'image.caption'
					| 'image.object-detection'
					| 'image.person-detection'
					| 'retail.product-catalog'
					| 'document.invoice'
					| 'document.markdown'
					| 'document.receipt'
					| 'document.resume'
					| 'document.us-drivers-license'
					| 'document.layout-detection'
					| 'construction.blueprint'
					| 'healthcare.patient-referral'
					| 'healthcare.patient-identification'
					| 'healthcare.physician-order'
					| 'healthcare.claims-processing'
					| 'healthcare.phi-redaction'
					| 'healthcare.phi-edit-replace'
					| 'healthcare.lab-report'
					| 'healthcare.prior-authorization-request'
					| 'healthcare.explanation-of-benefits'
					| string
			  )
			| null;
		/** Whether to process the image in batch mode (async). */
		batch?: boolean;
	};
	'models.list': Record<string, never>;
	'predictions.get': {
		id: string;
	};
	'predictions.getDomain': {
		id: string;
	};
	'predictions.list': {
		/** Number of items to skip */
		skip?: number;
		/** Maximum number of items to return */
		limit?: number | null;
	};
	'skills.create': {
		/** Name of the skill (required for file_id, auto-generated for prompt/session_id) */
		name?: string | null;
		/** Description of the skill (required for file_id, auto-generated for prompt/session_id) */
		description?: string | null;
		/** File ID from file upload API (the uploaded skill zip) */
		file_id?: string | null;
		/** Prompt text that becomes the SKILL.md body (auto-generates skill zip) */
		prompt?: string | null;
		/** JSON schema that becomes schema.json in the skill zip */
		json_schema?: Record<string, VlmRunJsonValue> | null;
		/** Chat session ID to retrieve chat history as the prompt */
		session_id?: string | null;
		/** Whether the skill is publicly accessible */
		is_public?: boolean;
	};
	'skills.get': {
		skill_id: string;
	};
	'skills.getDownloadUrl': {
		skill_id: string;
		/** URL expiration time in seconds */
		expires?: number;
	};
	'skills.list': {
		/** Maximum number of items to return */
		limit?: number;
		/** Number of items to skip */
		offset?: number;
		/** Field to order by (created_at, updated_at, name) */
		order_by?: string;
		/** Sort in descending order */
		descending?: boolean;
		/** Group by skill name, returning only the latest version of each */
		grouped?: boolean;
	};
	'skills.lookup': {
		/** The name of the skill (e.g. 'pillow', 'batch-processing') */
		name?: string | null;
		/** The ID of the skill (UUID) */
		id?: string | null;
		/** Skill version to look up (e.g. '20260219-abc123'). When provided with name, filters by exact version instead of returning latest. */
		skill_version?: string | null;
		/** DEPRECATED: Use 'skill_version' instead. */
		version?: string | null;
	};
	'skills.update': {
		skill_id: string;
		/** File ID from file upload API (the new skill zip) */
		file_id: string;
		/** Updated description of the skill */
		description?: string | null;
		/** Updated public accessibility */
		is_public?: boolean | null;
	};
	'transcriptions.create': {
		file?: FileInput | null;
		url?: string | null;
		model: string;
		language?: string | null;
		prompt?: string | null;
		response_format?: 'json' | 'verbose_json' | 'text' | 'srt' | 'vtt';
		temperature?: number;
		'timestamp_granularities[]'?: Array<'segment' | 'word'> | null;
	};
	'videos.generate': {
		/** Optional metadata to pass to the model. */
		metadata?: VlmRunRequestMetadataInput;
		/** The VLM generation config to be used for /<dtype>/generate. */
		config?: VlmRunGenerationConfigInput;
		/** The URL of the file (provide either `file_id` or `url`). */
		url?: string | null;
		/** The ID of the uploaded file (provide either `file_id` or `url`). */
		file_id?: string | null;
		/** Unique identifier of the request. */
		id?: string;
		/** Date and time when the request was created (in UTC timezone) */
		created_at?: string;
		/** The URL to call when the request is completed. */
		callback_url?: string | null;
		/** The model to use for generating the response. */
		model?: 'vlm-1' | 'vlm-1:auto' | 'vlm-1:fast' | 'vlm-1:pro' | string;
		/** The domain identifier for the model (e.g. `video.transcription`). Optional when a skill is provided via config.skills. */
		domain?:
			| (
					| 'video.transcription'
					| 'video.transcription-summary'
					| 'video.summary'
					| string
			  )
			| null;
		/** Whether to process the document in batch mode (async). */
		batch?: boolean;
	};
};

/** OpenAI-compatible completion with assistant choices and usage. */
export type VlmRunGatewayChatCompletionResponse = {
	id?: string | null;
	object?: string | null;
	created?: number | null;
	model?: string | null;
	choices?:
		| {
				index?: number | null;
				message?: {
					role?: string | null;
					content?: string | null;
					reasoning?: string | null;
					refusal?: string | null;
				} | null;
				logprobs?: Record<string, VlmRunJsonValue> | null;
				finish_reason?: string | null;
		  }[]
		| null;
	service_tier?: string | null;
	usage?: {
		prompt_tokens?: number | null;
		completion_tokens?: number | null;
		total_tokens?: number | null;
		cost?: number | null;
		prompt_tokens_details?: Record<string, VlmRunJsonValue> | null;
		completion_tokens_details?: Record<string, VlmRunJsonValue> | null;
	} | null;
};

export type VlmRunOperationOutputs = {
	'agentChat.create': Record<string, VlmRunJsonValue> | VlmRunJsonValue;
	'agentExecutions.create': VlmRunAgentExecutionResponse;
	'agentExecutions.get': VlmRunAgentExecutionResponse;
	'agentExecutions.list': Array<VlmRunAgentExecutionResponse>;
	'agents.create': VlmRunAgentCreationResponse;
	'agents.getModel': VlmRunChatModel;
	'agents.list': Array<VlmRunAgentInfoResponse>;
	'agents.listModels': VlmRunModel;
	'agents.lookup': VlmRunAgentInfoResponse;
	'artifacts.download': FileOutput;
	'artifacts.list': Record<string, VlmRunJsonValue>;
	'audio.generate': VlmRunJsonValue;
	'chats.list': Array<VlmRunChatThread>;
	'chats.downloadMedia': FileOutput;
	'chats.listMessages': VlmRunChatHistory;
	'decisions.create': VlmRunGatewaySystemOneResponse;
	'decisions.listModels': VlmRunGatewayListModelsResponse;
	'documents.generate': VlmRunPredictionResponse;
	'domains.getSchema': VlmRunHubSchemaResponse;
	'domains.list': Array<VlmRunHubDomainInfo>;
	'embeddings.create': VlmRunGatewayEmbeddingResponse;
	'evaluations.optimize': VlmRunOptimizeSkillResponse;
	'evaluations.rerun': VlmRunRerunResponse;
	'evaluations.run': Record<string, VlmRunJsonValue>;
	'feedback.list': VlmRunFeedbackListResponse;
	'feedback.submit': VlmRunFeedbackSubmitResponse;
	'files.createUploadUrl': VlmRunPresignedUrlResponse;
	'files.delete': VlmRunStoreFileResponse;
	'files.findByHash': Omit<VlmRunStoreFileResponse, 'public_url'>;
	'files.download': FileOutput;
	'files.get': Omit<VlmRunStoreFileResponse, 'public_url'>;
	'files.list': Array<Omit<VlmRunStoreFileResponse, 'public_url'>>;
	'files.upload': VlmRunStoreFileResponse;
	'files.verifyUpload': Omit<VlmRunStoreFileResponse, 'public_url'>;
	'gatewayChat.create': VlmRunGatewayChatCompletionResponse;
	'gatewayCompletions.get': VlmRunGatewayCompletionInfo;
	'gatewayFiles.download': FileOutput;
	'gatewayFiles.get': Omit<VlmRunGatewayFileObject, 'url'>;
	'gatewayFiles.upload': VlmRunGatewayFileObject;
	'gatewayModels.get': VlmRunGatewayModelDetail;
	'gatewayModels.list': VlmRunJsonValue;
	'health.get': VlmRunJsonValue;
	'hub.getVersion': VlmRunHubInfoResponse;
	'images.generate': VlmRunPredictionResponse;
	'models.list': Array<VlmRunModelInfo>;
	'predictions.get': VlmRunPredictionResponse;
	'predictions.getDomain': VlmRunPredictionDomainInfo;
	'predictions.list': Array<VlmRunPredictionResponse>;
	'skills.create': VlmRunSkillCreateResponse;
	'skills.get': VlmRunSkillInfoResponse;
	'skills.getDownloadUrl': VlmRunSkillDownloadResponse;
	'skills.list': Array<VlmRunSkillInfoResponse>;
	'skills.lookup': VlmRunSkillInfoResponse;
	'skills.update': VlmRunSkillCreateResponse;
	'transcriptions.create': VlmRunJsonValue;
	'videos.generate': VlmRunJsonValue;
};
