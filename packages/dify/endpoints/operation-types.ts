// Generated from Dify's OpenAPI spec (https://github.com/langgenius/dify-docs/blob/aa6a2bff7f92069f427b14826b9870423ca9a1c6/en/api-reference/openapi_service.json,
// fetched 2026-12-08); dify-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type DifyJsonValue =
	| null
	| boolean
	| number
	| string
	| DifyJsonValue[]
	| { [key: string]: DifyJsonValue | undefined };

export const DIFY_OPERATION_IDS = [
	'annotations.create',
	'annotations.delete',
	'annotations.getReplyJobStatus',
	'annotations.list',
	'annotations.setReply',
	'annotations.update',
	'app.getInfo',
	'app.getMeta',
	'app.getParameters',
	'app.getWebAppSettings',
	'audio.synthesize',
	'audio.transcribe',
	'chat.getSuggestedQuestions',
	'chat.send',
	'chat.stop',
	'childChunks.create',
	'childChunks.delete',
	'childChunks.list',
	'childChunks.update',
	'completions.create',
	'completions.stop',
	'conversations.delete',
	'conversations.list',
	'conversations.listVariables',
	'conversations.rename',
	'conversations.updateVariable',
	'deletionJobs.get',
	'deletionJobs.getBatch',
	'documentFiles.delete',
	'documentFiles.deleteMany',
	'documentFiles.get',
	'documentFiles.getChunk',
	'documentFiles.getOutline',
	'documentFiles.list',
	'documentFiles.listChunks',
	'documentFiles.listRevisions',
	'documentFiles.reindex',
	'documentFiles.resolve',
	'documentFiles.updateMetadata',
	'documents.createFromFile',
	'documents.createFromText',
	'documents.delete',
	'documents.download',
	'documents.downloadZip',
	'documents.get',
	'documents.getIndexingStatus',
	'documents.list',
	'documents.update',
	'documents.updateFromText',
	'documents.updateStatus',
	'endUsers.get',
	'feedback.list',
	'feedback.submit',
	'files.preview',
	'files.upload',
	'humanInput.getForm',
	'humanInput.submitForm',
	'indexingTasks.cancel',
	'indexingTasks.get',
	'indexingTasks.getBulk',
	'indexingTasks.getForDocument',
	'indexingTasks.listBackground',
	'indexingTasks.listForDocument',
	'indexingTasks.retry',
	'knowledgeBases.create',
	'knowledgeBases.delete',
	'knowledgeBases.get',
	'knowledgeBases.list',
	'knowledgeBases.retrieve',
	'knowledgeBases.update',
	'logicalDocuments.delete',
	'logicalDocuments.get',
	'logicalDocuments.list',
	'messages.list',
	'metadata.create',
	'metadata.delete',
	'metadata.list',
	'metadata.listBuiltIn',
	'metadata.toggleBuiltIn',
	'metadata.update',
	'metadata.updateDocuments',
	'models.list',
	'pipeline.listDatasourcePlugins',
	'pipeline.run',
	'pipeline.uploadFile',
	'queryRecords.get',
	'queryRecords.list',
	'queryRecords.listConflicts',
	'queryRecords.listEvidence',
	'queryRecords.listMissing',
	'researchTasks.cancel',
	'researchTasks.create',
	'researchTasks.get',
	'researchTasks.list',
	'researchTasks.listPartials',
	'researchTasks.plan',
	'segments.create',
	'segments.delete',
	'segments.get',
	'segments.list',
	'segments.update',
	'sourceRuns.cancel',
	'sourceRuns.get',
	'sourceRuns.importSelected',
	'sourceRuns.list',
	'sourceRuns.listPreviewPages',
	'sourceRuns.retry',
	'sources.create',
	'sources.delete',
	'sources.get',
	'sources.getSyncPolicy',
	'sources.importItems',
	'sources.importWebsite',
	'sources.list',
	'sources.listConnections',
	'sources.listFiles',
	'sources.listPages',
	'sources.previewCrawl',
	'sources.sync',
	'sources.testCredentials',
	'sources.update',
	'sources.updateSyncPolicy',
	'spaceSettings.get',
	'spaceSettings.getMigration',
	'spaceSettings.update',
	'tags.bind',
	'tags.create',
	'tags.delete',
	'tags.list',
	'tags.listForKnowledgeBase',
	'tags.unbind',
	'tags.update',
	'workflows.getRun',
	'workflows.listLogs',
	'workflows.run',
	'workflows.runVersion',
	'workflows.stop',
] as const;

export type DifyOperationId = (typeof DIFY_OPERATION_IDS)[number];

export type DifyInputFileObjectInput =
	| {
			/** Transfer method: `remote_url` for file URL, `local_file` for uploaded file. */
			transfer_method: 'remote_url';
			/** File URL (when `transfer_method` is `remote_url`). */
			url: string;
			/** File type. */
			type: 'image' | 'document' | 'audio' | 'video' | 'custom';
	  }
	| {
			/** Transfer method: `remote_url` for file URL, `local_file` for uploaded file. */
			transfer_method: 'local_file';
			/** Uploaded file ID, obtained by uploading through the [Upload File](https://docs.dify.ai/en/api-reference/files/upload-file) API in advance (when `transfer_method` is `local_file`). */
			upload_file_id: string;
			/** File type. */
			type: 'image' | 'document' | 'audio' | 'video' | 'custom';
	  };

export type DifyRetrievalModelInput = {
	/** Restrict retrieval to chunks whose document metadata matches the given conditions. Conditions are evaluated server-side against document metadata fields. */
	metadata_filtering_conditions?: {
		/** List of metadata conditions to evaluate. */
		conditions?: Array<{
			/** Comparison to apply, by metadata type: - String or array metadata: `contains`, `not contains`, `start with`, `end with`, `is`, `is not`, `empty`, `not empty`, `in`, `not in` - Numeric metadata: `=`, `≠`, `>`, `<`, `≥`, `≤` - Time metadata: `before`, `after` The negative operators `not contains`,… */
			comparison_operator:
				| 'contains'
				| 'not contains'
				| 'start with'
				| 'end with'
				| 'is'
				| 'is not'
				| 'empty'
				| 'not empty'
				| 'in'
				| 'not in'
				| '='
				| '\u2260'
				| '>'
				| '<'
				| '\u2265'
				| '\u2264'
				| 'before'
				| 'after';
			/** Metadata field name to compare against. */
			name: string;
			/** Value to compare against. Type depends on `comparison_operator`: string for most string operators, array of strings for `in` and `not in`, number for numeric operators, and omitted for `empty` and `not empty`. */
			value?: (string | Array<string> | number) | null;
		}> | null;
		/** How to combine multiple conditions. */
		logical_operator?: 'and' | 'or' | null;
	} | null;
	/** Whether reranking is enabled. */
	reranking_enable: boolean;
	/** Reranking mode. Required when `reranking_enable` is `true`. */
	reranking_mode?: 'reranking_model' | 'weighted_score' | null;
	/** Reranking model configuration. */
	reranking_model?: {
		/** Name of the reranking model. */
		reranking_model_name?: string;
		/** Reranking model provider identifier, formatted as `organization/plugin_name/provider_name` (e.g. `langgenius/cohere/cohere`). A bare name like `cohere` expands to `langgenius/<name>/<name>` and works only for langgenius-published plugins. Get valid values from the `provider` field of [Get… */
		reranking_provider_name?: string;
	};
	/** Minimum similarity score for results. Only effective when `score_threshold_enabled` is `true`. */
	score_threshold?: number | null;
	/** Whether score threshold filtering is enabled. */
	score_threshold_enabled: boolean;
	/** Search method used for retrieval. */
	search_method:
		| 'keyword_search'
		| 'semantic_search'
		| 'full_text_search'
		| 'hybrid_search';
	/** Maximum number of results to return. */
	top_k: number;
	/** Weight configuration for hybrid search. */
	weights?: {
		/** Keyword search weight settings. */
		keyword_setting?: {
			/** Weight assigned to keyword search results. */
			keyword_weight?: number;
		};
		/** Semantic search weight settings. */
		vector_setting?: {
			/** Name of the embedding model used for vector search. */
			embedding_model_name?: string;
			/** Provider of the embedding model used for vector search. */
			embedding_provider_name?: string;
			/** Weight assigned to semantic (vector) search results. */
			vector_weight?: number;
		};
		/** Strategy for balancing semantic and keyword search weights. */
		weight_type?: 'semantic_first' | 'keyword_first' | 'customized';
	} | null;
};

/** An agent thought step in the message. */
export type DifyAgentThoughtItem = {
	/** Chain ID for this thought. */
	chain_id?: string | null;
	/** Creation timestamp. */
	created_at?: number | null;
	/** File IDs related to this thought. */
	files?: Array<string> | null;
	/** Agent thought ID. */
	id?: string | null;
	/** Unique message ID this thought belongs to. */
	message_id?: string | null;
	/** Response from tool calls. */
	observation?: string | null;
	/** Position of this thought. */
	position?: number | null;
	/** What LLM is thinking. */
	thought?: string | null;
	/** Tools called, split by `;`. */
	tool?: string | null;
	/** Input of tools in JSON format. */
	tool_input?: string | null;
	/** Labels for tools used. */
	tool_labels?: Record<string, DifyJsonValue> | null;
};

export type DifyAnnotationItem = {
	/** Predefined answer returned when the annotation is matched. */
	answer?: string | null;
	/** Creation timestamp (Unix epoch seconds). */
	created_at?: number | null;
	/** Number of times this annotation has been matched and returned as a reply. */
	hit_count?: number | null;
	/** Unique annotation identifier. */
	id?: string | null;
	/** Question text that triggers this annotation. */
	question?: string | null;
};

export type DifyAnnotationListResponse = {
	/** List of annotation items for the current page. */
	data?: Array<DifyAnnotationItem> | null;
	/** `true` if more pages are available beyond the current result set. */
	has_more?: boolean | null;
	/** Number of items per page. */
	limit?: number | null;
	/** Current page number. */
	page?: number | null;
	/** Total number of annotations matching the query. */
	total?: number | null;
};

export type DifyAppFeedbacksResponse = {
	/** List of feedback items. */
	data?: Array<DifyFeedbackItem> | null;
};

export type DifyAppInfoResponse = {
	/** Name of the application author. */
	author_name?: string | null;
	/** Application description. */
	description?: string | null;
	/** Application mode. `completion` for Text Generator apps, `chat` for Chatbot apps, `agent-chat` for Legacy Agent apps, `advanced-chat` for Chatflow apps, `workflow` for Workflow apps, `agent` for Agent apps. */
	mode?: string | null;
	/** Application name. */
	name?: string | null;
	/** Application tags. */
	tags?: Array<string> | null;
};

export type DifyAppMetaResponse = {
	/** Tool icons. Keys are tool names. */
	tool_icons?: Record<string, string | DifyToolIconDetail> | null;
};

export type DifyAppParametersResponse = {
	/** Annotation reply feature configuration. */
	annotation_reply?: {
		/** Whether this feature is enabled. */
		enabled?: boolean | null;
	} | null;
	/** File upload configuration. */
	file_upload?: {
		image?: {
			/** Image detail level for vision models. */
			detail?: string | null;
			/** Whether image upload is enabled. */
			enabled?: boolean | null;
			/** Maximum number of images that can be uploaded. */
			number_limits?: number | null;
			/** Allowed transfer methods for image upload. `remote_url` for file URL, `local_file` for uploaded file. */
			transfer_methods?: Array<string> | null;
		} | null;
	} | null;
	/** More-like-this feature configuration. */
	more_like_this?: {
		/** Whether this feature is enabled. */
		enabled?: boolean | null;
	} | null;
	/** Opening statement text. */
	opening_statement?: string | null;
	/** Knowledge retrieval citation resource configuration. */
	retriever_resource?: {
		/** Whether this feature is enabled. */
		enabled?: boolean | null;
	} | null;
	/** Content moderation feature configuration. */
	sensitive_word_avoidance?: {
		/** Whether this feature is enabled. */
		enabled?: boolean | null;
	} | null;
	/** Whether the published Agent shows the model's thinking in its chat (**Show thinking** in **Chat Features**). Other app types have no such setting and return `false`. For an Agent, `agent_thought` events carry the thinking either way; use this flag to decide whether your front end shows it. */
	show_thoughts?: {
		/** Whether this feature is enabled. */
		enabled?: boolean | null;
	} | null;
	/** Speech-to-text feature configuration. */
	speech_to_text?: {
		/** Whether this feature is enabled. */
		enabled?: boolean | null;
	} | null;
	/** List of suggested questions. */
	suggested_questions?: Array<string> | null;
	/** Configuration for suggested questions after an answer. */
	suggested_questions_after_answer?: {
		/** Whether this feature is enabled. */
		enabled?: boolean | null;
	} | null;
	/** System-level parameter limits. */
	system_parameters?: {
		/** Maximum audio file size in MB. */
		audio_file_size_limit?: number | null;
		/** Maximum general file size in MB. */
		file_size_limit?: number | null;
		/** Maximum image file size in MB. */
		image_file_size_limit?: number | null;
		/** Maximum video file size in MB. */
		video_file_size_limit?: number | null;
		/** Maximum number of files per workflow execution. */
		workflow_file_upload_limit?: number | null;
	} | null;
	/** Text-to-speech feature configuration. */
	text_to_speech?: {
		/** Auto-play setting. `enabled` to auto-play audio, `disabled` to require manual play. */
		autoPlay?: string | null;
		/** Whether this feature is enabled. */
		enabled?: boolean | null;
		/** Language for TTS. */
		language?: string | null;
		/** Voice identifier for TTS. */
		voice?: string | null;
	} | null;
	/** User input form configuration. */
	user_input_form?: Array<
		| {
				'text-input'?: {
					/** Default value for the input field. */
					default?: string | null;
					/** Display label for the input field. */
					label?: string | null;
					/** Whether this field is required. */
					required?: boolean | null;
					/** Variable name used in the workflow. */
					variable?: string | null;
				} | null;
		  }
		| {
				paragraph?: {
					/** Default value for the paragraph field. */
					default?: string | null;
					/** Display label for the paragraph field. */
					label?: string | null;
					/** Whether this field is required. */
					required?: boolean | null;
					/** Variable name used in the workflow. */
					variable?: string | null;
				} | null;
		  }
		| {
				select?: {
					/** Default selected value. */
					default?: string | null;
					/** Display label for the select field. */
					label?: string | null;
					/** List of selectable values for this form control. */
					options?: Array<string> | null;
					/** Whether this field is required. */
					required?: boolean | null;
					/** Variable name used in the workflow. */
					variable?: string | null;
				} | null;
		  }
	> | null;
};

export type DifyAudioToTextResponse = {
	/** Output text from speech recognition. */
	text?: string | null;
};

export type DifyChatCompletionResponse = {
	/** Complete response content. */
	answer?: string | null;
	/** Conversation ID. */
	conversation_id?: string | null;
	/** Message creation timestamp (Unix epoch seconds). */
	created_at?: number | null;
	/** Event type, fixed as `message`. */
	event?: string | null;
	/** Unique ID of this response event. */
	id?: string | null;
	/** Unique message ID. Use this as the `message_id` parameter when calling feedback or suggested questions endpoints. */
	message_id?: string | null;
	/** Metadata including usage and retriever resources. */
	metadata?: {
		/** List of retriever resources used. */
		retriever_resources?: Array<DifyRetrieverResource> | null;
		usage?: DifyUsage | null;
	} | null;
	/** App mode. `chat` for Chatbot apps, `agent-chat` for Legacy Agent apps, `advanced-chat` for Chatflow apps. */
	mode?: string | null;
	/** Task ID for request tracking and stop response API. */
	task_id?: string | null;
};

export type DifyChildChunk = {
	/** Text content of the child chunk. */
	content?: string | null;
	/** Creation timestamp (Unix epoch in seconds). */
	created_at?: number | null;
	/** Unique identifier of the child chunk. */
	id?: string | null;
	/** Position of the child chunk within the parent chunk. */
	position?: number | null;
	/** ID of the parent chunk this child chunk belongs to. */
	segment_id?: string | null;
	/** How the child chunk was created. Child chunks created or updated through the API are always `customized`. System-generated child chunks are `automatic`. */
	type?: string | null;
	/** Last update timestamp (Unix epoch in seconds). */
	updated_at?: number | null;
	/** Word count of the child chunk content. */
	word_count?: number | null;
};

export type DifyCompletionResponse = {
	/** Complete response content. */
	answer?: string | null;
	/** Message creation timestamp (Unix epoch seconds). */
	created_at?: number | null;
	/** Event type, fixed as `message`. */
	event?: string | null;
	/** Unique ID of this response event. */
	id?: string | null;
	/** Unique message ID. Use this as the `message_id` parameter when calling feedback or suggested questions endpoints. */
	message_id?: string | null;
	/** Metadata including usage and retriever resources. */
	metadata?: {
		/** List of retriever resources used. */
		retriever_resources?: Array<DifyRetrieverResource> | null;
		usage?: DifyUsage | null;
	} | null;
	/** App mode, fixed as `completion`. */
	mode?: string | null;
	/** Task ID for request tracking and the [Stop Completion Message Generation](https://docs.dify.ai/en/api-reference/completion-messages/stop-completion-message-generation) API. */
	task_id?: string | null;
};

export type DifyConversationHistoryResponse = {
	/** List of messages. */
	data?: Array<DifyConversationMessageItem> | null;
	/** Whether there are more messages. */
	has_more?: boolean | null;
	/** Number of items per page. */
	limit?: number | null;
};

export type DifyConversationListItem = {
	/** Creation timestamp. */
	created_at?: number | null;
	/** Conversation ID. */
	id?: string | null;
	/** Input variables for the conversation. */
	inputs?: Record<string, DifyJsonValue> | null;
	/** Conversation introduction. */
	introduction?: string | null;
	/** Conversation name. */
	name?: string | null;
	/** Conversation status. `normal` for active conversations. */
	status?: string | null;
	/** Last update timestamp. */
	updated_at?: number | null;
};

export type DifyConversationMessageItem = {
	/** Agent thoughts for this message. */
	agent_thoughts?: Array<DifyAgentThoughtItem> | null;
	/** Assistant answer text. */
	answer?: string | null;
	/** Number of tokens in the generated answer. */
	answer_tokens?: number | null;
	/** Conversation ID. */
	conversation_id?: string | null;
	/** Creation timestamp (Unix epoch seconds). */
	created_at?: number | null;
	/** Currency for `total_price` (for example, `USD`), or `null` when pricing is unavailable. */
	currency?: string | null;
	/** Error message if `status` is `error`. */
	error?: string | null;
	/** Additional execution content associated with this message, such as human input form data from Human Input nodes in Chatflow workflows. */
	extra_contents?: Array<DifyHumanInputContent> | null;
	/** User feedback for this message. */
	feedback?: {
		/** Feedback rating. `like` for positive, `dislike` for negative. */
		rating?: string | null;
	} | null;
	/** Message ID. */
	id?: string | null;
	/** Input variables for this message. */
	inputs?: Record<string, DifyJsonValue> | null;
	/** Files attached to this message. */
	message_files?: Array<DifyMessageFileItem> | null;
	/** Number of tokens in the input message. */
	message_tokens?: number | null;
	/** Parent message ID for threaded conversations. */
	parent_message_id?: string | null;
	/** Model provider response latency in seconds. */
	provider_response_latency?: number | null;
	/** User query text. */
	query?: string | null;
	/** Retriever resources used for this message. */
	retriever_resources?: Array<DifyRetrieverResource> | null;
	/** Message status. `normal` for successful messages, `error` when generation failed. */
	status?: string | null;
	/** Total price for the tokens used, or `null` when pricing is unavailable. */
	total_price?: string | null;
	/** Total tokens used, the sum of `message_tokens` and `answer_tokens`. */
	total_tokens?: number | null;
};

export type DifyConversationVariableItem = {
	/** Creation timestamp. */
	created_at?: number | null;
	/** Variable description. */
	description?: string | null;
	/** Variable ID. */
	id?: string | null;
	/** Variable name. */
	name?: string | null;
	/** Last update timestamp. */
	updated_at?: number | null;
	/** Variable value (can be a JSON string for complex types). */
	value?: string | null;
	/** Variable value type. Possible values: `string`, `number`, `object`, `secret`, `file`, `boolean`, `array[any]`, `array[string]`, `array[number]`, `array[object]`, `array[file]`, `array[boolean]`. */
	value_type?: string | null;
};

export type DifyConversationVariablesResponse = {
	/** List of conversation variables. */
	data?: Array<DifyConversationVariableItem> | null;
	/** Whether there is a next page. */
	has_more?: boolean | null;
	/** Number of items per page. */
	limit?: number | null;
};

export type DifyConversationsListResponse = {
	/** List of conversations. */
	data?: Array<DifyConversationListItem> | null;
	/** Whether there are more conversations. */
	has_more?: boolean | null;
	/** Number of items per page. */
	limit?: number | null;
};

export type DifyDataset = {
	/** Number of applications currently using this knowledge base. */
	app_count?: number | null;
	/** Display name of the creator. */
	author_name?: string | null;
	/** Whether built-in metadata fields (e.g., `document_name`, `uploader`) are enabled. */
	built_in_field_enabled?: boolean | null;
	/** Chunk structure configuration. */
	chunk_structure?: string | null;
	/** Creation timestamp (Unix epoch in seconds). */
	created_at?: number | null;
	/** ID of the user who created the knowledge base. */
	created_by?: string | null;
	/** Data source type of the documents, `null` if not yet configured. */
	data_source_type?: string | null;
	/** Optional text describing the purpose or contents of the knowledge base. */
	description?: string | null;
	/** Document chunking mode. `text_model` for standard text chunking, `hierarchical_model` for parent-child structure, `qa_model` for QA pair extraction. */
	doc_form?: string | null;
	/** Metadata field definitions for the knowledge base. */
	doc_metadata?: Array<{
		/** Metadata field identifier. */
		id?: string | null;
		/** Metadata field name. */
		name?: string | null;
		/** Metadata field value type. */
		type?: string | null;
	}> | null;
	/** Total number of documents in the knowledge base. */
	document_count?: number | null;
	/** Whether the configured embedding model is currently available. */
	embedding_available?: boolean | null;
	/** Name of the embedding model used for indexing. */
	embedding_model?: string | null;
	/** Embedding model provider identifier, formatted as `organization/plugin_name/provider_name` (e.g. `langgenius/openai/openai`). Legacy knowledge bases may return the bare short form (e.g. `openai`). */
	embedding_model_provider?: string | null;
	/** Whether API access is enabled for this knowledge base. */
	enable_api?: boolean | null;
	/** Connection details for external knowledge bases. Present when `provider` is `external`. */
	external_knowledge_info?: {
		/** Endpoint URL of the external knowledge API. */
		external_knowledge_api_endpoint?: string | null;
		/** ID of the external knowledge API connection. */
		external_knowledge_api_id?: string | null;
		/** Display name of the external knowledge API. */
		external_knowledge_api_name?: string | null;
		/** ID of the external knowledge base. */
		external_knowledge_id?: string | null;
	} | null;
	/** Retrieval settings for external knowledge bases. `null` for internal knowledge bases. */
	external_retrieval_model?: {
		/** Minimum similarity score threshold. */
		score_threshold?: number | null;
		/** Whether score threshold filtering is enabled. */
		score_threshold_enabled?: boolean | null;
		/** Maximum number of results to return from the external knowledge base. */
		top_k?: number | null;
	} | null;
	/** Icon display configuration for the knowledge base. */
	icon_info?: {
		/** Icon identifier or emoji. */
		icon?: string | null;
		/** Background color for the icon. */
		icon_background?: string | null;
		/** Type of icon. */
		icon_type?: string | null;
		/** URL of a custom icon image. */
		icon_url?: string | null;
	} | null;
	/** Unique identifier of the knowledge base. */
	id?: string | null;
	/** `high_quality` uses embedding models for precise search; `economy` uses keyword-based indexing. */
	indexing_technique?: string | null;
	/** Whether multimodal content processing is enabled. */
	is_multimodal?: boolean | null;
	/** Whether the knowledge base is published. */
	is_published?: boolean | null;
	/** Display name of the knowledge base maintainer. `null` if not set. */
	maintainer?: string | null;
	/** Display name of the knowledge base. Unique within the workspace. */
	name?: string | null;
	/** Account IDs of members granted access when `permission` is `partial_members`. Always present on the update response; on the detail response, present only when `permission` is `partial_members`. */
	partial_member_list?: Array<string> | null;
	/** Controls who can access this knowledge base. Possible values: `only_me`, `all_team_members`, `partial_members`. */
	permission?: string | null;
	/** Pipeline ID, if a custom processing pipeline is configured. */
	pipeline_id?: string | null;
	/** Provider type. `vendor` for internally managed, `external` for external knowledge base connections. */
	provider?: string | null;
	/** Retrieval configuration for the knowledge base. */
	retrieval_model_dict?: {
		/** Whether reranking is enabled. */
		reranking_enable?: boolean | null;
		/** Reranking mode. `reranking_model` for model-based reranking, `weighted_score` for score-based weighting. `null` if reranking is disabled. */
		reranking_mode?: string | null;
		/** Reranking model configuration. */
		reranking_model?: {
			/** Name of the reranking model. */
			reranking_model_name?: string | null;
			/** Reranking model provider identifier, formatted as `organization/plugin_name/provider_name` (e.g. `langgenius/cohere/cohere`). Legacy knowledge bases may return the bare short form (e.g. `cohere`). */
			reranking_provider_name?: string | null;
		} | null;
		/** Minimum similarity score for results. Only effective when `score_threshold_enabled` is `true`. */
		score_threshold?: number | null;
		/** Whether score threshold filtering is enabled. */
		score_threshold_enabled?: boolean | null;
		/** Search method used for retrieval. `keyword_search` for keyword matching, `semantic_search` for embedding-based similarity, `full_text_search` for full-text indexing, `hybrid_search` for a combination of semantic and keyword approaches. */
		search_method?: string | null;
		/** Maximum number of results to return. */
		top_k?: number | null;
		/** Weight configuration for hybrid search. */
		weights?: {
			/** Keyword search weight settings. */
			keyword_setting?: {
				/** Weight assigned to keyword search results. */
				keyword_weight?: number | null;
			} | null;
			/** Semantic search weight settings. */
			vector_setting?: {
				/** Name of the embedding model used for vector search. */
				embedding_model_name?: string | null;
				/** Provider of the embedding model used for vector search. */
				embedding_provider_name?: string | null;
				/** Weight assigned to semantic (vector) search results. */
				vector_weight?: number | null;
			} | null;
			/** Strategy for balancing semantic and keyword search weights. */
			weight_type?: string | null;
		} | null;
	} | null;
	/** Runtime processing mode. */
	runtime_mode?: string | null;
	/** Summary index configuration. */
	summary_index_setting?: {
		/** Whether summary indexing is enabled. */
		enable?: boolean | null;
		/** Name of the model used for generating summaries. */
		model_name?: string | null;
		/** Provider of the summary generation model. */
		model_provider_name?: string | null;
		/** Prompt template used for summary generation. */
		summary_prompt?: string | null;
	} | null;
	/** Tags associated with this knowledge base. */
	tags?: Array<{
		/** Tag identifier. */
		id?: string | null;
		/** Tag name. */
		name?: string | null;
		/** Tag type. Always `knowledge` for knowledge base tags. */
		type?: string | null;
	}> | null;
	/** Number of documents that are enabled and available. */
	total_available_documents?: number | null;
	/** Total number of documents. */
	total_documents?: number | null;
	/** Last update timestamp (Unix epoch in seconds). */
	updated_at?: number | null;
	/** ID of the user who last updated the knowledge base. */
	updated_by?: string | null;
	/** Total word count across all documents. */
	word_count?: number | null;
};

export type DifyDocument = {
	/** Whether the document is archived. */
	archived?: boolean | null;
	/** Creation timestamp (Unix epoch in seconds). */
	created_at?: number | null;
	/** ID of the user who created the document. */
	created_by?: string | null;
	/** Origin of the document. `api` for API creation, `web` for UI creation. */
	created_from?: string | null;
	/** Detailed data source information including file details. */
	data_source_detail_dict?: Record<string, DifyJsonValue> | null;
	/** Raw data source information, varies by `data_source_type`. */
	data_source_info?: Record<string, DifyJsonValue> | null;
	/** How the document was created. `upload_file` for file uploads, `notion_import` for Notion imports. */
	data_source_type?: string | null;
	/** ID of the processing rule applied to this document. */
	dataset_process_rule_id?: string | null;
	/** Timestamp when the document was disabled. `null` if enabled. */
	disabled_at?: number | null;
	/** ID of the user who disabled the document. `null` if enabled. */
	disabled_by?: string | null;
	/** User-facing display status derived from `indexing_status` and `enabled` state. */
	display_status?: string | null;
	/** Document chunking mode. `text_model` for standard text chunking, `hierarchical_model` for parent-child structure, `qa_model` for QA pair extraction. */
	doc_form?: string | null;
	/** Metadata values assigned to this document. */
	doc_metadata?: Array<{
		/** Metadata field identifier. */
		id?: string | null;
		/** Metadata field name. */
		name?: string | null;
		/** Metadata field value type. */
		type?: string | null;
		/** Metadata value for this document. */
		value?: string | null;
	}> | null;
	/** Whether the document is enabled for retrieval. */
	enabled?: boolean | null;
	/** Error message if indexing failed. `null` when no error. */
	error?: string | null;
	/** Number of times the document has been matched in retrieval queries. */
	hit_count?: number | null;
	/** Unique identifier of the document. */
	id?: string | null;
	/** Current indexing status. `waiting` for queued, `parsing` while extracting content, `cleaning` while removing noise, `splitting` while chunking, `indexing` while building vectors, `completed` when ready, `error` if failed, `paused` if manually paused. */
	indexing_status?: string | null;
	/** Document name. */
	name?: string | null;
	/** Whether a summary needs to be generated for this document. */
	need_summary?: boolean | null;
	/** Display position of the document in the list. */
	position?: number | null;
	/** Status of the summary index for this document. `null` if summary indexing is not configured. */
	summary_index_status?: string | null;
	/** Total number of tokens in the document. */
	tokens?: number | null;
	/** Total word count of the document. */
	word_count?: number | null;
};

export type DifyEndUserDetail = {
	/** Application ID. */
	app_id?: string | null;
	/** Creation timestamp. */
	created_at?: string | null;
	/** The `user` identifier provided in API requests (e.g., the `user` field in [Send Chat Message](https://docs.dify.ai/en/api-reference/chat-messages/send-chat-message)). */
	external_user_id?: string | null;
	/** End user ID. */
	id?: string | null;
	/** Whether the user is anonymous. `true` when no `user` identifier was provided in the original API request. */
	is_anonymous?: boolean | null;
	/** End user name. */
	name?: string | null;
	/** Session identifier. Defaults to the `external_user_id` value. */
	session_id?: string | null;
	/** Tenant ID. */
	tenant_id?: string | null;
	/** End user type. Always `service-api` for Service API users. */
	type?: string | null;
	/** Last update timestamp. */
	updated_at?: string | null;
};

export type DifyEndUserSummary = {
	/** End user ID. */
	id?: string | null;
	/** Whether the end user is anonymous. */
	is_anonymous?: boolean | null;
	/** Session identifier. */
	session_id?: string | null;
	/** End user type. */
	type?: string | null;
};

/** A single feedback item. */
export type DifyFeedbackItem = {
	/** Application ID. */
	app_id?: string | null;
	/** Optional text feedback. */
	content?: string | null;
	/** Conversation ID. */
	conversation_id?: string | null;
	/** Creation timestamp. */
	created_at?: string | null;
	/** Account ID who submitted the feedback. Present when `from_source` is `admin`. */
	from_account_id?: string | null;
	/** End user ID who submitted the feedback. Present when `from_source` is `user`. */
	from_end_user_id?: string | null;
	/** Feedback source. `user` for end-user feedback submitted via API, `admin` for feedback submitted from the console. */
	from_source?: string | null;
	/** Feedback ID. */
	id?: string | null;
	/** Message ID. */
	message_id?: string | null;
	/** Feedback rating. `like` for positive, `dislike` for negative. */
	rating?: string | null;
	/** Last update timestamp. */
	updated_at?: string | null;
};

export type DifyFileUploadResponse = {
	/** ID of the associated conversation. */
	conversation_id?: string | null;
	/** Upload timestamp (Unix epoch seconds). */
	created_at?: number | null;
	/** End-user ID of the uploader. Look up details with [Get End User Info](https://docs.dify.ai/en/api-reference/end-users/get-end-user-info). */
	created_by?: string | null;
	/** File extension. */
	extension?: string | null;
	/** Unused; always `null`. */
	file_key?: string | null;
	/** Unique file ID. */
	id?: string | null;
	/** MIME type of the file. */
	mime_type?: string | null;
	/** File name. */
	name?: string | null;
	/** Original URL of the file. */
	original_url?: string | null;
	/** Preview URL for the file. */
	preview_url?: string | null;
	/** Opaque file reference used internally when attaching files in agent and tool contexts. Always `null` for files uploaded through this endpoint. */
	reference?: string | null;
	/** File size in bytes. */
	size?: number | null;
	/** Signed URL for downloading the file. */
	source_url?: string | null;
	/** ID of the associated tenant. */
	tenant_id?: string | null;
	/** Unused; always `null`. */
	user_id?: string | null;
};

/** A form input field definition. */
export type DifyFormInput = {
	/** File extensions allowed when `allowed_file_types` includes `custom`, as the builder entered them, such as `.md`. Dify ignores case and the leading `.` when it checks a file against them. Present for `file` and `file-list` inputs. */
	allowed_file_extensions?: Array<string> | null;
	/** File categories the recipient may upload. Present for `file` and `file-list` inputs. Values: `image`, `document`, `audio`, `video`, `custom`. */
	allowed_file_types?: Array<string> | null;
	/** Upload methods the recipient may use. Values: `local_file`, `remote_url`. Present for `file` and `file-list` inputs. */
	allowed_file_upload_methods?: Array<string> | null;
	/** A `paragraph` input's default; absent from other input types. To pre-fill the field, use `value` when `type` is `constant`, and `resolved_default_values[output_variable_name]` when `type` is `variable`. Leave the field empty when `default` is `null`. */
	default?: DifyFormInputDefault | null;
	/** Maximum number of files the recipient may upload. Present only for `file-list` inputs. */
	number_limits?: number | null;
	/** A `select` input's options, listed in `value`. Absent from other input types. */
	option_source?: {
		/** Can hold a variable's path on forms from the old Human Input node. To list the options, use `value` instead. */
		selector?: Array<string> | null;
		/** `constant` once Dify has resolved the options. On a form from the old Human Input node, it stays `variable` when the options' variable is missing from the run, and `value` then holds the options as the builder configured them. You don't need to branch on this field: either way, offer the options… */
		type?: string | null;
		/** The options the recipient can choose from, already resolved when the builder took them from a variable. */
		value?: Array<string> | null;
	} | null;
	/** Variable name used to reference this input's submitted value inside the workflow. Corresponds to the key in the submission `inputs` object. */
	output_variable_name?: string | null;
	/** Form input control type. Available values: `paragraph` (multi-line text input), `select` (single-choice from a list), `file` (single file upload), and `file-list` (multiple file uploads). */
	type?: string | null;
};

/** Default value configuration for a form input. */
export type DifyFormInputDefault = {
	/** The variable's path when `type` is `variable`. You don't need it to pre-fill the field. */
	selector?: Array<string> | null;
	/** `constant` when the text to pre-fill is in `value`, or `variable` when it's in `resolved_default_values`. */
	type?: string | null;
	/** The text to pre-fill when `type` is `constant`. When `type` is `variable`, ignore it: it isn't the run's value and is often `""`. */
	value?: string | null;
};

/** Execution content from a Human Input node, including form definition and submission data. */
export type DifyHumanInputContent = {
	/** The form as the Human Input node sent it, whether or not it has been submitted. */
	form_definition?: DifyHumanInputFormDefinition | null;
	/** Submitted form data. `null` when the form has not been submitted yet. */
	form_submission_data?: DifyHumanInputFormSubmissionData | null;
	/** Whether the human input form has been submitted. */
	submitted?: boolean | null;
	/** `human_input` for human input content. */
	type?: string | null;
	/** ID of the workflow run this content belongs to. */
	workflow_run_id?: string | null;
};

/** Definition of a human input form rendered by a Human Input node. */
export type DifyHumanInputFormDefinition = {
	/** Action buttons available on the form. */
	actions?: Array<DifyUserAction> | null;
	/** Whether your end user can answer the form. On a form from the old Human Input node, it stays `true` after the form is submitted; check `form_token` to tell whether the form still takes an answer. */
	display_in_ui?: boolean | null;
	/** Unix timestamp when the form expires. */
	expiration_time?: number | null;
	/** The form's body in Markdown, with the run's variables already filled in. Place each input where its placeholder, `{{#$output.<output_variable_name>#}}`, appears. The placeholders remain after the form is submitted. To show the body with the answers filled in, use… */
	form_content?: string | null;
	/** Unique form identifier. */
	form_id?: string | null;
	/** Access token for [Get Human Input Form](https://docs.dify.ai/en/api-reference/human-input/get-human-input-form) and [Submit Human Input Form](https://docs.dify.ai/en/api-reference/human-input/submit-human-input-form). `null` once the form is no longer waiting for a response, and when the Human… */
	form_token?: string | null;
	/** Which Human Input node made the form: `"1"` for the old Human Input node, `"2"` for the new one. */
	form_version?: string | null;
	/** The fields the recipient fills in. */
	inputs?: Array<DifyFormInput> | null;
	/** ID of the Human Input node that generated this form. */
	node_id?: string | null;
	/** Title of the Human Input node. */
	node_title?: string | null;
	/** This run's values for `paragraph` defaults, keyed by `output_variable_name`. Pre-fill a field from here when its `default.type` is `variable`. If its key is missing, leave the field empty. On forms from the old Human Input node, each value keeps the variable's JSON type, such as a number or an… */
	resolved_default_values?: Record<string, DifyJsonValue> | null;
};

/** Data from a submitted human input form. */
export type DifyHumanInputFormSubmissionData = {
	/** ID of the action button that was clicked. */
	action_id?: string | null;
	/** Display text of the action button that was clicked. */
	action_text?: string | null;
	/** ID of the Human Input node. */
	node_id?: string | null;
	/** Title of the Human Input node. */
	node_title?: string | null;
	/** The form's body with the submitted answers filled in. */
	rendered_content?: string | null;
	/** The submitted values, keyed by each input's `output_variable_name`. `{}` when the form had no inputs. */
	submitted_data?: Record<string, DifyJsonValue> | null;
};

export type DifyInitialAnnotationReplySettingsResponse = {
	/** Asynchronous job ID. Use with [Get Annotation Reply Job Status](https://docs.dify.ai/en/api-reference/annotations/get-annotation-reply-job-status) to track progress. */
	job_id?: string | null;
	/** Current job status: `waiting` (queued) or `processing` (in progress). `completed` and `error` are returned only by [Get Annotation Reply Job Status](https://docs.dify.ai/en/api-reference/annotations/get-annotation-reply-job-status). */
	job_status?: string | null;
};

export type DifyInitialAnnotationReplySettingsStatusResponse = {
	/** Error message describing why the job failed. Empty string when `job_status` is not `error`. */
	error_msg?: string | null;
	/** Job ID from the [Configure Annotation Reply](https://docs.dify.ai/en/api-reference/annotations/configure-annotation-reply) call. */
	job_id?: string | null;
	/** Current job status. `waiting` for queued, `processing` for in progress, `completed` when finished, `error` if failed. */
	job_status?: string | null;
};

export type DifyKnowledgeBaseBackgroundTask = {
	/** Whether the task can be canceled now. For `task_kind: document`, cancel it with [Cancel Indexing Task](https://docs.dify.ai/en/api-reference/indexing-tasks/cancel-indexing-task) using `id`. A bulk task has no cancel operation in this API, even when `can_cancel` is `true`. */
	can_cancel?: boolean | null;
	/** Whether the task can be retried now. For `task_kind: document`, retry it with [Retry Indexing Task](https://docs.dify.ai/en/api-reference/indexing-tasks/retry-indexing-task) using `id`. */
	can_retry?: boolean | null;
	/** When the task ended, ISO 8601. `null` while it runs. */
	completed_at?: string | null;
	/** When the task was created, ISO 8601. */
	created_at?: string | null;
	/** Document ID of an indexing task. For a bulk task, set only when it has one document. */
	document_id?: string | null;
	/** Revision an indexing task builds. */
	document_revision?: number | null;
	/** Document title, set only for a bulk task with one document. */
	document_title?: string | null;
	/** Error code when `state` is `failed`. */
	error_code?: string | null;
	/** The message for `error_code`. Can differ from `failure.message`. */
	error_message?: string | null;
	/** Error details when `state` is `failed`. `null` otherwise. */
	failure?: DifyKnowledgeBaseErrorDetails | null;
	/** For a bulk task, one entry per document that failed. `null` for other kinds. */
	failures?: Array<{
		/** Document ID. */
		document_id?: string | null;
		/** Document title. */
		document_title?: string | null;
		/** Error code of the failure. */
		error_code?: string | null;
		/** The message for `error_code`. */
		error_message?: string | null;
		failure?: DifyKnowledgeBaseErrorDetails | null;
		/** ID of the document's task, when there is one. */
		job_id?: string | null;
	}> | null;
	/** Task ID: an indexing task ID for `task_kind: document`, a bulk task ID for `document_bulk`, or a source run ID for `source`. For a `document_delete` task from [Delete Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/delete-document), it's the deletion job ID: poll [Get… */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** What the task does: - `document_processing`: an indexing task. - `document_reindex`, `document_upload`, `document_delete`: a bulk task. Bulk uploads and deletions come from Dify. A deletion with [Delete Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/delete-document) also… */
	operation?: string | null;
	/** Items completed: the document of an indexing task, the documents of a bulk task, or the items of a source run. */
	progress_completed?: number | null;
	/** Items that failed, counted like `progress_completed`. */
	progress_failed?: number | null;
	/** Progress from 0 to 100. For an indexing task it follows the task's stage. */
	progress_percent?: number | null;
	/** Items in the task, counted like `progress_completed`. `1` for an indexing task. */
	progress_total?: number | null;
	/** Knowledge graph building after an indexing task publishes; `null` for other kinds. Indexing finishes the knowledge graph before publishing, so it doesn't schedule this step. `state` is `not_scheduled` while the task runs and `disabled` once it has ended. `nodes_completed` stays `0`. */
	semantic_enrichment?: DifyKnowledgeBaseSemanticEnrichment | null;
	/** Source of a source run. */
	source_id?: string | null;
	/** Name of the source of a source run. Set only when listing without `task_ids`. */
	source_title?: string | null;
	/** `queued`, `running`, `completed`, `failed`, or `canceled`, mapped from the task's own state. A crawl preview waiting for its pages to be selected is `completed`. For the exact state, read an indexing task with [Get Indexing… */
	state?: string | null;
	/** `document` (an indexing task), `document_bulk` (a bulk task), or `source` (a source run). */
	task_kind?: string | null;
	/** When the task last changed, ISO 8601. */
	updated_at?: string | null;
};

/** Offsets refer to the parsed document text. They are not positions in the original file. */
export type DifyKnowledgeBaseChunk = {
	/** When the chunk was created, ISO 8601. */
	created_at?: string | null;
	/** Document ID: the `id` of [Get Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document). */
	document_id?: string | null;
	/** Revision the chunk belongs to. Each revision has its own chunks. A chunk ID is addressable only through its own revision. */
	document_revision?: number | null;
	/** Whether the chunk takes part in retrieval. No operation in this API changes it. */
	enabled?: boolean | null;
	/** Zero-based UTF-8 byte offset in the parsed document text. Exclusive end. `null` when unknown. */
	end_offset?: number | null;
	/** Chunk ID. The `chunk_id` path value for [Get Chunk](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-chunk). */
	id?: string | null;
	/** What the chunk was built from: `chunk` for a run of body text (the default), `section` for a heading section, `table` for a table, `image` for an image, `summary` for a generated summary. */
	kind?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** Position of the chunk within the revision, starting at `0`. Sort by it to read chunks in document order. */
	ordinal?: number | null;
	/** ID of the parent chunk for parent-child chunking. `null` for top-level chunks. */
	parent_chunk_id?: string | null;
	/** IDs of the parsed elements the chunk was built from. */
	parse_element_ids?: Array<string> | null;
	/** Headings from the document root to the chunk's section. */
	section_path?: Array<string> | null;
	/** Zero-based UTF-8 byte offset in the parsed document text. Inclusive start. `null` when unknown. */
	start_offset?: number | null;
	/** Chunk content. */
	text?: string | null;
	/** Number of tokens in `text`. */
	token_count?: number | null;
	/** Metadata attached to the chunk. Free-form object. */
	user_metadata?: Record<string, DifyJsonValue> | null;
};

export type DifyKnowledgeBaseDeletionAccepted = {
	/** The document's title, for a [Delete Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/delete-document) request. It's `null` when you resend the request with the same `Idempotency-Key`, and always `null` for document file deletions. */
	document_title?: string | null;
	job?: DifyKnowledgeBaseDeletionJob | null;
	/** URL of [Get Deletion Job](https://docs.dify.ai/en/api-reference/deletion-jobs/get-deletion-job) for this job: absolute when the deployment sets `SERVICE_API_URL`, otherwise a path that starts with `/v1/`. The same value is sent in the `Location` response header. */
	status_url?: string | null;
};

export type DifyKnowledgeBaseDeletionBatch = {
	/** ID of the batch that records this request. */
	batch_id?: string | null;
	/** One entry per accepted file. */
	items?: Array<{
		/** The document file ID. */
		document_id?: string | null;
		/** Always `null` for document file deletions. */
		document_title?: string | null;
		job?: DifyKnowledgeBaseDeletionJob | null;
		/** URL of the file's job in [Get Deletion Job](https://docs.dify.ai/en/api-reference/deletion-jobs/get-deletion-job). */
		status_url?: string | null;
	}> | null;
	/** One entry per requested file, with its outcome. */
	results?: Array<{
		/** The document file ID. */
		document_id?: string | null;
		/** Why the file was rejected. `null` otherwise. */
		error?: {
			/** Error code: `DURABLE_DELETION_NOT_FOUND`, `DURABLE_DELETION_REVISION_CONFLICT`, `DURABLE_DELETION_STATE_CONFLICT`, or `DURABLE_DELETION_FORBIDDEN`. */
			code?: string | null;
			/** Always `Deletion request was rejected`. */
			message?: string | null;
			/** Always `false`. */
			retryable?: boolean | null;
		} | null;
		/** The deletion job when `status` is `accepted`. `null` otherwise. */
		job?: DifyKnowledgeBaseDeletionJob | null;
		/** - `accepted`: deletion was accepted, and `job` and `status_url` are set. - `rejected`: the file was not deleted. `error` says why. - `pending`: the file was not accepted yet. To retry it, send the original request again with the same `Idempotency-Key`. */
		status?: string | null;
		/** URL of [Get Deletion Job](https://docs.dify.ai/en/api-reference/deletion-jobs/get-deletion-job) for the file's job. `null` unless `status` is `accepted`. */
		status_url?: string | null;
	}> | null;
	/** URL of [Get Deletion Batch](https://docs.dify.ai/en/api-reference/deletion-jobs/get-deletion-batch) for this batch: absolute when the deployment sets `SERVICE_API_URL`, otherwise a path that starts with `/v1/`. [Delete Document Files in… */
	status_url?: string | null;
	/** Number of files in the original request. */
	total?: number | null;
};

export type DifyKnowledgeBaseDeletionJob = {
	/** How far the deletion has progressed: `requested` (newly accepted), then `quiescing`, `deleting_objects`, `deleting_derived_data`, `deleting_primary_data`, and `completed`. */
	checkpoint?: string | null;
	/** When the job completed, ISO 8601. `null` until then, and on a `failed` job. */
	completed_at?: string | null;
	/** When the job was accepted, ISO 8601. */
	created_at?: string | null;
	/** The last error, or `null` when there is none. It is also set while `run_state` is `retry_wait`, so read `run_state`, not `error`, to tell whether the job failed. */
	error?: {
		/** Code of the last error. */
		code?: string | null;
		/** Public message for the last error. Internal error details are omitted. */
		message?: string | null;
		/** `true` when `run_state` is `failed`. This API can't retry a failed deletion. */
		retryable?: boolean | null;
	} | null;
	/** Deletion job ID. */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** How a source deletion treats the source's documents: `cascade` deletes them, `keep` keeps them. Ignore it on a deletion of a document file or a document. */
	mode?: string | null;
	/** Item counts of a multi-item deletion. Not populated by this API. Always `null`. */
	progress?: {
		/** Items deleted so far. */
		completed_items?: number | null;
		/** Kind of the item being deleted. */
		current_item_kind?: string | null;
		/** Items to delete. */
		total_items?: number | null;
	} | null;
	/** When the next automatic retry runs, ISO 8601. `null` when none is scheduled. */
	retry_at?: string | null;
	/** Scheduler state: - `dispatch_pending` (newly accepted), `queued`, `running`: in progress. - `retry_wait`: an automatic retry is scheduled at `retry_at`. - `completed`: everything was removed. - `failed`: cleanup stopped, and the target stays hidden. It can't be retried. */
	run_state?: string | null;
	/** ID of the target: the document file ID for `document`, the document ID for `logical_document`, the source ID for `source`. */
	target_id?: string | null;
	/** What the job deletes: `document` for a document file, `logical_document` for a whole document, `source` for a source. */
	target_type?: string | null;
	/** When the job last changed, ISO 8601. */
	updated_at?: string | null;
};

export type DifyKnowledgeBaseDocument = {
	/** The active revision: the content the knowledge base serves. Pass its `revision` to [List Chunks](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-chunks) and its `document_asset_id` to [Get Document… */
	active?: DifyKnowledgeBaseDocumentRevision | null;
	/** Number of the active revision. `null` while none is active. */
	active_revision?: number | null;
	/** When the document was created, ISO 8601. */
	created_at?: string | null;
	/** When the document was disabled in Dify, ISO 8601. */
	disabled_at?: string | null;
	/** Internal ID of whoever disabled the document. Not needed to call this API. */
	disabled_by_subject_id?: string | null;
	/** `false` after the document is disabled in Dify. [Re-index Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/re-index-documents) skips disabled documents. */
	enabled?: boolean | null;
	/** Document ID. It stays the same when the document's content is updated. */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** The newest indexing task behind the document's revisions, with `task_kind: document`. Follow it with [Get Document Indexing Task](https://docs.dify.ai/en/api-reference/indexing-tasks/get-document-indexing-task) using its `id`. `null` when there is none, and always `null` in the [Update Document… */
	latest_task?: DifyKnowledgeBaseBackgroundTask | null;
	/** For a document imported from a source, the item's identifier there: the `providerItemId` sent to [Import Source Items](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/import-source-items), or the `page_id` of a website page. */
	provider_item_id?: string | null;
	/** Change counter. Send it as `expectedRowVersion` on [Update Document Metadata](https://docs.dify.ai/en/api-reference/documents-and-chunks/update-document-metadata), and as `expectedRevision` on [Delete Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/delete-document). It… */
	row_version?: number | null;
	/** Source the document came from. `null` for uploaded files. */
	source_id?: string | null;
	/** `pending` (no revision active yet), `ready` (a revision is active), `failed` (the first revision failed to index and none is active), or `deleting`. A `ready` document stays `ready` when a later revision fails. */
	status?: string | null;
	/** Document title. */
	title?: string | null;
	/** When the document last changed, ISO 8601. */
	updated_at?: string | null;
	/** Custom metadata, keyed by metadata field name. Change it with [Update Document Metadata](https://docs.dify.ai/en/api-reference/documents-and-chunks/update-document-metadata) or in Dify. */
	user_metadata?: Record<string, DifyJsonValue> | null;
};

export type DifyKnowledgeBaseDocumentFile = {
	/** When the file was stored, ISO 8601. */
	created_at?: string | null;
	/** Original file name. */
	filename?: string | null;
	/** Document file ID. Different from the document ID in the address bar of the open document in Dify. */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** Metadata recorded with the file when it was uploaded or imported. */
	metadata?: Record<string, DifyJsonValue> | null;
	/** MIME type of the file. */
	mime_type?: string | null;
	/** Key of the file in object storage. No operation in this API returns the file's content. */
	object_key?: string | null;
	/** Parse state of this version of the file: `pending`, `parsed`, or `failed`. Parsing is one step of indexing. A `parsed` file can still have no outline and no chunks. */
	parser_status?: string | null;
	/** SHA-256 hash of the file content, hex-encoded. */
	sha256?: string | null;
	/** File size in bytes. */
	size_bytes?: number | null;
	/** ID of the source the file was imported from. `null` for uploaded files. */
	source_id?: string | null;
	/** When the file record last changed, ISO 8601. `null` when it has not changed since creation. */
	updated_at?: string | null;
	/** Always `1` for this file ID. A content update, including a source sync, creates a different file ID rather than incrementing this value. This is separate from the document's content revision. Send it as `expectedRevision` to [Delete Document… */
	version?: number | null;
};

export type DifyKnowledgeBaseDocumentIndexingTask = {
	/** Operations under way in the current phase, such as `parse`, `chunk`, `embedding`, or `publication`. */
	active_operations?: Array<string> | null;
	/** When the task ended, ISO 8601. `null` while it runs. */
	completed_at?: string | null;
	/** When the task was created, ISO 8601. [Get Indexing Task](https://docs.dify.ai/en/api-reference/indexing-tasks/get-indexing-task) reports the same task's times in epoch milliseconds. */
	created_at?: string | null;
	/** Document ID. */
	document_id?: string | null;
	/** Revision this task builds. */
	document_revision?: number | null;
	/** Error code when `state` is `failed`. */
	error_code?: string | null;
	/** The message for `error_code`. Can differ from `failure.message`. */
	error_message?: string | null;
	/** Error details when `state` is `failed`. `stage` is the `phase` the task failed in, and `traceId` is the task ID. `null` otherwise. */
	failure?: DifyKnowledgeBaseErrorDetails | null;
	/** Indexing task ID. The same ID works with [Get Indexing Task](https://docs.dify.ai/en/api-reference/indexing-tasks/get-indexing-task), [Cancel Indexing Task](https://docs.dify.ai/en/api-reference/indexing-tasks/cancel-indexing-task), and [Retry Indexing… */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** What the task is doing: `queued`, `parsing`, `outline_summary`, `chunking_indexing`, `graph_admission`, `publication`, or `complete`. */
	phase?: string | null;
	/** Progress from 0 to 100, derived from `stage`. */
	progress_percent?: number | null;
	/** When the automatic retry runs, ISO 8601. Set while `state` is `retry_wait`. */
	retry_at?: string | null;
	/** Knowledge graph building after the revision publishes. Indexing finishes the knowledge graph before publishing, so it doesn't schedule this step. `state` is `not_scheduled` while the task runs and `disabled` once it has ended. `nodes_completed` stays `0`. */
	semantic_enrichment?: DifyKnowledgeBaseSemanticEnrichment | null;
	/** Last checkpoint reached, in forward order: `queued`, `parsed`, `outline_built`, `nodes_generated`, `projection_built`, `smoke_eval_passed`, `published`. It stays at the last checkpoint when the task fails or is canceled, so read `state` for the outcome. */
	stage?: string | null;
	/** Run state: - `dispatch_pending`, `queued`: waiting for a worker. - `retry_wait`: an automatic retry is scheduled at `retry_at`. - `running`: a worker is indexing. - `succeeded`: the revision is published and serves queries. - `failed`: see `failure`. Restart it with [Retry Indexing… */
	state?: string | null;
	/** When the task last changed, ISO 8601. */
	updated_at?: string | null;
};

export type DifyKnowledgeBaseDocumentRevision = {
	/** When the revision became active, ISO 8601. `null` for a revision that never became active. */
	activated_at?: string | null;
	/** SHA-256 hash of the content, hex-encoded. */
	content_hash?: string | null;
	/** When the revision was created, ISO 8601. */
	created_at?: string | null;
	/** ID of the document file behind this revision. Use it with [Get Document File](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document-file). */
	document_asset_id?: string | null;
	/** The document file's `version` when this revision was created. */
	document_asset_version?: number | null;
	/** Document ID: the `id` of [Get Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document). */
	document_id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** MIME type of the document file. */
	mime_type?: string | null;
	/** Revision number, starting at `1`. The `revision` path value for [List Chunks](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-chunks). */
	revision?: number | null;
	/** Size of the document file in bytes. */
	size_bytes?: number | null;
	/** `candidate` while the revision is being indexed, `active` for the revision the knowledge base serves, `superseded` after a newer revision became active, `failed` when indexing failed. */
	state?: string | null;
};

export type DifyKnowledgeBaseErrorDetails = {
	/** Suggested next step, when there is one: `configure_model`, `configure_parser`, `configure_source`, `contact_admin`, `reupload`, or `retry`. `null` when not applicable; omitted from HTTP error bodies. */
	action?: string | null;
	/** Kind of failure: `authorization`, `canceled`, `configuration`, `conflict`, `dependency`, `internal`, `not_found`, `rate_limit`, `timeout`, or `validation`. */
	category?: string | null;
	/** Stable error code in upper snake case, for example `KNOWLEDGE_FS_CONFLICT` or `SOURCE_CREDENTIAL_TEST_FAILED`. */
	code?: string | null;
	/** Public message for the error code or failure category. Provider error details are not exposed. */
	message?: string | null;
	/** Up to 8 values that qualify the failure, with keys among `attempt`, `currentRowVersion`, `documentCount`, `expectedRowVersion`, `fileSizeBytes`, `limit`, `maxFileSizeBytes`, `maxItems`, `modelType`, `providerKind`, `retryAfterSeconds`, and `status`. `null` when there are none; omitted from HTTP… */
	parameters?: Record<string, DifyJsonValue> | null;
	/** Whether a retry can help: `automatic` (the service retries on its own), `manual` (retry yourself), `after_configuration` (fix the knowledge base's setup in Dify first), or `never` (change the request). */
	retryPolicy?: string | null;
	/** Stage the failure belongs to, for example `query_generation` or `credential-test`. `null` when not applicable; omitted from HTTP error bodies. */
	stage?: string | null;
	/** Reference to quote when contacting an administrator. May be `null` in a successful response containing failure details, or omitted from an HTTP error body. */
	traceId?: string | null;
};

export type DifyKnowledgeBaseIndexingTask = {
	/** Internal. Not needed to follow the task. */
	base_head_revision?: number | null;
	/** Internal. Not needed to follow the task. */
	candidate_fingerprint?: string | null;
	/** Internal. Not needed to follow the task. */
	candidate_publication_id?: string | null;
	/** When the task reached a terminal stage, in epoch milliseconds. `null` while it runs and after a retry. */
	completed_at?: number | null;
	/** When the task was created, in epoch milliseconds. */
	created_at?: number | null;
	/** ID of the document file being indexed. Usable with [Get Document File](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document-file). It is the `asset.id` of the [Re-index Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/re-index-documents) item that started… */
	document_asset_id?: string | null;
	/** Short failure message. Can differ from `failure.message`. Set only when `stage` or `run_state` is `failed`. Otherwise `null`, including on canceled tasks. */
	error?: string | null;
	/** Attempts made so far. [Retry Indexing Task](https://docs.dify.ai/en/api-reference/indexing-tasks/retry-indexing-task) resets it to `0`, so repeated retries never exhaust the attempt budget on their own. */
	execution_attempts?: number | null;
	/** Error details when the task failed. `null` otherwise. */
	failure?: DifyKnowledgeBaseErrorDetails | null;
	/** Indexing task ID. */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** Attempts allowed before the task fails. */
	max_execution_attempts?: number | null;
	/** Scheduler state of the current attempt: - `dispatch_pending`: accepted, waiting to be dispatched to a worker. - `queued`: dispatched, waiting for a worker. - `running`: a worker is executing the task. - `retry_wait`: an automatic retry is scheduled, and `stage` stays unchanged. - `succeeded`:… */
	run_state?: string | null;
	/** Indexing stage, in forward order: - `queued` - `parsed` - `outline_built` - `nodes_generated` - `projection_built` - `smoke_eval_passed` - `published` `published` means the new revision is active. `failed` and `canceled` are the other terminal values. [Retry Indexing… */
	stage?: string | null;
	/** When the task last changed, in epoch milliseconds. */
	updated_at?: number | null;
	/** Version of the document file being indexed. */
	version?: number | null;
};

/** Offsets refer to the parsed document text. They are not positions in the original file. */
export type DifyKnowledgeBaseOutlineHeading = {
	/** IDs of the headings in `children`. */
	child_node_ids?: Array<string> | null;
	/** Nested headings, in document order. */
	children?: Array<DifyKnowledgeBaseOutlineHeading> | null;
	/** Zero-based UTF-8 byte offset in the parsed document text. Exclusive end. `null` when unknown. */
	end_offset?: number | null;
	/** Last page of the section, starting at `1`. `null` when the file has no pages. */
	end_page?: number | null;
	/** Heading ID. */
	id?: string | null;
	/** Heading depth, starting at `1`. */
	level?: number | null;
	/** Additional heading details. Free-form object. */
	metadata?: Record<string, DifyJsonValue> | null;
	/** Headings from the document root to this heading, itself included. */
	section_path?: Array<string> | null;
	/** IDs of the parsed elements the heading was detected from. */
	source_element_ids?: Array<string> | null;
	/** Internal. Not needed to read the outline. */
	source_node_ids?: Array<string> | null;
	/** Zero-based UTF-8 byte offset in the parsed document text. Inclusive start. `null` when unknown. */
	start_offset?: number | null;
	/** First page of the section, starting at `1`. `null` when the file has no pages. */
	start_page?: number | null;
	/** Generated summary of the section. `null` when none was generated. */
	summary?: string | null;
	/** Heading text. */
	title?: string | null;
	/** Where the heading sits in the file. `null` when unknown. */
	title_location?: Record<string, DifyJsonValue> | null;
	/** How the heading was detected: `native-toc`, `llm-inferred`, `parser-heading`, or `fallback`. */
	toc_source?: string | null;
};

export type DifyKnowledgeBaseQueryRecordEntries = {
	/** Always `null` in these views. */
	consistency_class?: string | null;
	/** Entries of this page, in the order the run recorded them. */
	data?: Array<{
		/** Always `resource` for these views. */
		kind?: string | null;
		/** Details of the entry. The available keys depend on the view. In the missing-chunks view, `metadata` also carries the missing item's own metadata keys. */
		metadata?: {
			/** `available`, or `unavailable` when the chunk was deleted or is no longer readable. */
			availability?: string | null;
			/** Chunks view: number of citations on the chunk. */
			citationCount?: number | null;
			/** Chunks view: number of conflicts recorded on the chunk. `0` when the chunk is unavailable. */
			conflictCount?: number | null;
			/** Chunks view: document file ID of the primary citation. Usable with [Get Document File](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document-file). Present only when the chunk has a citation. */
			documentId?: string | null;
			/** Chunks view: version of that document file. Present only when the chunk has a citation. */
			documentVersion?: number | null;
			/** Chunks view. How current the chunk was at retrieval time. */
			freshness?: {
				/** When the chunk was last observed, ISO 8601. Present when known. */
				observedAt?: string | null;
				/** When the source last changed, ISO 8601. Present when known. */
				sourceUpdatedAt?: string | null;
				/** `fresh`, `stale`, or `unknown`. */
				status?: string | null;
			} | null;
			/** Conflicts view: ID of the chunk that holds the conflict. */
			nodeId?: string | null;
			/** Conflicts view: free-text explanation of the conflict. Missing-chunks view: why the chunk was not used, one of `not-retrieved`, `permission-filtered`, `stale`, `conflict`, or `unknown`. `permission-filtered`: An access check excluded the chunk. */
			reason?: string | null;
			/** Chunks view: relevance score of the chunk, from 0 to 1. */
			score?: number | null;
			/** Chunks view: score breakdown, each from 0 to 1. */
			scores?: {
				/** Final score after all stages. */
				final?: number | null;
				/** Freshness score. Present when computed. */
				freshness?: number | null;
				/** Rerank score. Present when a reranker ran. */
				rerank?: number | null;
				/** Retrieval score. */
				retrieval?: number | null;
			} | null;
			/** Chunks view: heading path of the primary citation, outermost first. Present only when the chunk has a citation. */
			sectionPath?: Array<string> | null;
			/** Conflicts view: `info`, `warning`, or `blocking`. `blocking` conflicts are the ones that keep the run from answering. */
			severity?: string | null;
			/** Chunks view. Text of the chunk. A placeholder when the chunk is unavailable. */
			text?: string | null;
			/** Chunks view: last element of `sectionPath`. Present only when `sectionPath` is not empty. */
			title?: string | null;
			/** Why the chunk is unavailable, for example `evidence-unavailable`. Present only when `availability` is `unavailable`. */
			unavailableReason?: string | null;
		} | null;
		/** Entry name. Chunks view: the chunk ID. Conflicts view: `conflict-<n>`, numbered from 1 within the chunk. Missing-chunks view: `missing-<n>`, numbered from 1. */
		name?: string | null;
		/** Internal path of the entry. Informational. This API does not serve it. */
		path?: string | null;
		/** `node` in the chunks and conflicts views, `evidence` in the missing-chunks view. */
		resource_type?: string | null;
		/** The entry's target: - Chunks view: the chunk ID. - Conflicts view: the chunk it conflicts with, or its own chunk ID when none is recorded. - Missing-chunks view: the expected chunk ID when recorded, else the entry `name`. May not resolve to a live chunk when `metadata.availability` is `unavailable`. */
		target_id?: string | null;
		/** Always `null` in these views. */
		version?: number | null;
	}> | null;
	/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
	next_cursor?: string | null;
	/** Internal path of the view, for example `/queries/<query_record_id>/evidence`. Informational. This API does not serve it. */
	path?: string | null;
	/** Always `null` in these views. */
	preview?: boolean | null;
	/** `true` when more entries exist beyond this page. Follow `next_cursor` to read them. */
	truncated?: boolean | null;
};

export type DifyKnowledgeBaseResearchTask = {
	/** Spend ceiling from the request in USD. `null` when none was set. */
	budget_usd?: number | null;
	/** When the task reached `completed`, `failed`, or `canceled`, in epoch milliseconds. `null` while the task is running. */
	completed_at?: number | null;
	/** Spend recorded so far. */
	cost?: {
		/** `true` when spend crossed `budgetUsd` and the task was canceled for that reason. Absent otherwise. */
		budgetExceeded?: boolean | null;
		/** The request's `budgetUsd`. Absent when no budget was set. */
		budgetUsd?: number | null;
		/** One entry per recorded model call, oldest first. */
		entries?: Array<{
			/** Cost of the call in USD. */
			costUsd?: number | null;
			/** Model provider that served the call. */
			provider?: string | null;
			/** Epoch milliseconds when the cost was recorded. */
			recordedAt?: number | null;
			/** Step that made the call: `pageindex.layer`, `pageindex.semantic`, `pageindex.whole-tree`, `research.judge`, `research.plan`, `graph.plan`, `query.answer`, or `query.image-expand`. */
			step?: string | null;
			/** Token usage of the call: `promptTokens`, `completionTokens`, `totalTokens`, `estimated`, `reserved`, `status` (`reserved`, `succeeded`, or `failed`), and `researchModelCallId`. A reservation for a call still in flight is an entry too, and counts toward `totalUsd`. */
			usage?: Record<string, DifyJsonValue> | null;
		}> | null;
		/** Sum of `entries[].costUsd` in USD. `0` until the first model call is recorded. */
		totalUsd?: number | null;
	} | null;
	/** Epoch milliseconds when the task was created. */
	created_at?: number | null;
	/** Failure code, the same value as `failure.code`. Present only when `stage` is `failed`, and `null` otherwise, including for canceled tasks. On a failed research task, `failure.code` is one of `RESEARCH_TASK_CAPABILITY_REVOKED`, `RESEARCH_TASK_DISPATCH_DEAD`,… */
	error?: string | null;
	/** Error details. Present only when `stage` is `failed`, and `null` otherwise. Members without a value are `null` here. `traceId` is the task ID. When `action` is `retry`, create a new task with [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task). */
	failure?: {
		/** Suggested next step, when there is one: `configure_model`, `configure_parser`, `configure_source`, `contact_admin`, `reupload`, or `retry`. `null` when not applicable. */
		action?: string | null;
		/** Kind of failure: `authorization`, `canceled`, `configuration`, `conflict`, `dependency`, `internal`, `not_found`, `rate_limit`, `timeout`, or `validation`. */
		category?: string | null;
		/** Research-task failure code, matching this task's `error`. */
		code?: string | null;
		/** Public message for the task failure. Provider error details are not exposed. */
		message?: string | null;
		/** Up to 8 values that qualify the failure, with keys among `attempt`, `currentRowVersion`, `documentCount`, `expectedRowVersion`, `fileSizeBytes`, `limit`, `maxFileSizeBytes`, `maxItems`, `modelType`, `providerKind`, `retryAfterSeconds`, and `status`. `null` when there are none. */
		parameters?: Record<string, DifyJsonValue> | null;
		/** Whether a retry can help: `automatic` (the service retries on its own), `manual` (retry yourself), `after_configuration` (fix the knowledge base's setup in Dify first), or `never` (change the request). */
		retryPolicy?: string | null;
		/** Always `research`. */
		stage?: string | null;
		/** Research task ID. Quote it when contacting an administrator. */
		traceId?: string | null;
	} | null;
	/** Research task ID. Use it as `research_task_id` in the task operations. */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** Limits from the request, with snake_case keys. `null` when the request carried no `limits`. A member that was not sent is `null`. Convert the keys back to camelCase before sending them to [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task) again. */
	limits?: {
		/** Value of the request's `limits.maxRetrievalSteps`. */
		max_retrieval_steps?: number | null;
		/** Value of the request's `limits.maxScannedResources`. */
		max_scanned_resources?: number | null;
		/** Value of the request's `limits.maxToolCalls`. */
		max_tool_calls?: number | null;
		/** Value of the request's `limits.timeoutMs`. */
		timeout_ms?: number | null;
	} | null;
	/** The `metadata` object sent at creation, without keys that start with `__knowledgeFs`. */
	metadata?: Record<string, DifyJsonValue> | null;
	/** Retrieval depth of the task: `fast`, `deep`, or `research`. */
	mode?: string | null;
	/** The research question as stored. */
	query?: string | null;
	/** Images used in the original query. Omitted for text-only queries. */
	query_images?: Array<{
		/** Always `null` in this API. */
		byte_size?: number | null;
		/** Always `null` in this API. */
		mime_type?: string | null;
		/** Always `null` in this API. */
		name?: string | null;
		/** Always `null` in this API. */
		preview_url?: string | null;
		/** ID of the image file used in the original query. */
		upload_file_id?: string | null;
	}> | null;
	/** Where the task is in its lifecycle. Tasks move forward one stage at a time: - `queued`: accepted, waiting for a worker. - `planning`: resolving the retrieval plan. - `retrieving`: searching the knowledge base. A retrieval checkpoint may be written. - `analyzing`: reading and weighing the… */
	stage?: string | null;
	/** Maximum number of chunks kept after the search results are merged and reranked: the request's `topK`, or the knowledge base's **TOP K** when omitted. */
	top_k?: number | null;
	/** Epoch milliseconds of the last update to the task record, including internal checkpoints and retry scheduling. */
	updated_at?: number | null;
};

export type DifyKnowledgeBaseSemanticEnrichment = {
	/** Error code when `state` is `failed`. */
	error_code?: string | null;
	/** The message for `error_code`. Can differ from `failure.message`. */
	error_message?: string | null;
	/** Error details when `state` is `failed`. `null` otherwise. */
	failure?: DifyKnowledgeBaseErrorDetails | null;
	/** Knowledge graph nodes built: `0` until `state` is `ready`, then the same as `nodes_total`. */
	nodes_completed?: number | null;
	/** Knowledge graph nodes to build. `null` until known. */
	nodes_total?: number | null;
	/** Model calls made so far. */
	provider_calls?: number | null;
	/** Most model calls knowledge graph building may make. */
	provider_calls_maximum?: number | null;
	/** `not_scheduled`, `pending`, `running`, `ready`, `failed`, or `disabled`. */
	state?: string | null;
	/** When the enrichment last changed, ISO 8601. */
	updated_at?: string | null;
};

export type DifyKnowledgeBaseSettings = {
	/** `true` when both an embedding model and retrieval settings are live, which happens after the first document is indexed. */
	active_profile_available?: boolean | null;
	/** Revisions of the live models. Each is `null` until the first document is indexed. Once a profile is active, a change through [Update Knowledge Base Settings](https://docs.dify.ai/en/api-reference/settings/update-knowledge-base-settings) runs as a migration. */
	active_profile_revisions?: {
		/** Revision of the live embedding model. */
		embedding?: number | null;
		/** Revision of the live retrieval settings. */
		retrieval?: number | null;
	} | null;
	/** Readiness of the published settings. Three flags stand for retrieval depths, with `query` standing for `fast`. To check readiness for a specific depth, send that depth explicitly as `mode` and check its flag. Do not use a pending `retrieval.default_mode` to identify the depth of a query that… */
	capabilities?: {
		/** Queries at `deep` depth can run. */
		deep?: boolean | null;
		/** Documents can be indexed. The models are live. */
		index?: boolean | null;
		/** Documents can be added. The models are live, or complete pending settings are ready to be activated by the first document. */
		ingest?: boolean | null;
		/** Queries at `fast` depth can run. */
		query?: boolean | null;
		/** Queries at `research` depth can run. */
		research?: boolean | null;
		/** Sources can sync. Same condition as `ingest`. */
		source_sync?: boolean | null;
	} | null;
	/** `active` when an embedding model and complete retrieval settings (with an enabled rerank model) are stored. `setup-required` when either is missing. `validation-failed` when the pending settings failed validation while the first document was indexed. `issues` names the settings that failed. */
	configuration_state?: string | null;
	/** Embedding model. The pending selection when one is stored, otherwise the live model. A pending selection can differ from the model queries use now. `null` when none is set. Its `dimension`, `revision`, and `vector_space_id` are informational, and no operation takes them. */
	embedding?: {
		/** Vector dimension, observed when the model is first used. `null` until the model is live. */
		dimension?: number | null;
		/** Model name. */
		model?: string | null;
		/** Plugin that provides the model, as `organization/plugin_name`. */
		plugin_id?: string | null;
		/** Provider name inside the plugin. */
		provider?: string | null;
		/** Revision of the live embedding model. `null` until the model is live. */
		revision?: number | null;
		/** Identifies where the model's vectors are stored. `null` until the model is live. */
		vector_space_id?: string | null;
	} | null;
	/** What keeps the knowledge base from being ready. Empty when nothing does. */
	issues?: Array<{
		/** What is wrong with the setting: - `missing`: the selection is absent, or rerank is disabled. - `validation_failed`, `unavailable`, or `incompatible`: the pending settings failed validation. For `incompatible`, check the model's supported task, embedding dimension, and whether the provider… */
		code?: string | null;
		/** The setting concerned: `embedding`, `reasoning`, `rerank`, or `publication` (the published content). */
		field?: string | null;
		/** Whether waiting and retrying can clear the issue without a settings change. */
		retryable?: boolean | null;
	}> | null;
	/** Retrieval settings. The pending selection when one is stored, otherwise the live settings. A pending selection can differ from the settings queries use now. `null` when none is set. */
	retrieval?: {
		/** Default depth in the returned retrieval settings: `fast`, `deep`, or `research`. When a query omits `mode`, it uses the published default, which can differ from this value if pending settings are returned. */
		default_mode?: string | null;
		/** System reasoning model. Its `dimension`, `revision`, and `vector_space_id` are always `null`. */
		reasoning_model?: {
			/** Always `null`. */
			dimension?: number | null;
			/** Model name. */
			model?: string | null;
			/** Plugin that provides the model, as `organization/plugin_name`. */
			plugin_id?: string | null;
			/** Provider name inside the plugin. */
			provider?: string | null;
			/** Always `null`. */
			revision?: number | null;
			/** Always `null`. */
			vector_space_id?: string | null;
		} | null;
		/** Rerank model. Its `model` object uses the camelCase key `pluginId`, unlike the rest of this response. */
		rerank?: {
			/** Whether retrieved chunks are reranked. */
			enabled?: boolean | null;
			/** Rerank model selection. `null` when no rerank model is set. */
			model?: {
				/** Model name. */
				model?: string | null;
				/** Plugin that provides the model, as `organization/plugin_name`. */
				pluginId?: string | null;
				/** Provider name inside the plugin. */
				provider?: string | null;
			} | null;
		} | null;
		/** Revision of the live retrieval settings. `null` while the settings are pending. */
		revision?: number | null;
		/** Score cutoff that drops low-scoring chunks. */
		score_threshold?: {
			/** Whether the cutoff applies. */
			enabled?: boolean | null;
			/** Where the cutoff applies. `mode-final` applies it to the final score of the depth that runs: the rerank score at `fast` and `deep`, the PageIndex score at `research`. `rerank` is the same thing under its old name. */
			stage?: string | null;
			/** The cutoff score, 0 to 1. `null` when not set. */
			value?: number | null;
		} | null;
		/** Maximum number of chunks each search returns. */
		top_k?: number | null;
	} | null;
	/** Settings revision. Send it as `expectedRevision` in [Update Knowledge Base Settings](https://docs.dify.ai/en/api-reference/settings/update-knowledge-base-settings). The other revision fields in this response are not that value. */
	revision?: number | null;
};

export type DifyKnowledgeBaseSettingsMigration = {
	/** Internal. Not needed to follow the migration. */
	candidate_publication_fingerprint?: string | null;
	/** What the change touched: `embedding` or `retrieval`. */
	changed_kind?: string | null;
	/** Last step reached: `queued`, `candidate-built`, `evaluated`, or `activated`. To tell when the migration ends, read `run_state`. */
	checkpoint?: string | null;
	/** When the migration ended (`succeeded`, `failed`, or `canceled`), ISO 8601. `null` while it runs. */
	completed_at?: string | null;
	/** When the migration started, ISO 8601. */
	created_at?: string | null;
	/** Code of the last failure, for example `PROFILE_MIGRATION_ATTEMPTS_EXHAUSTED` or `VECTOR_SPACE_QUOTA_EXCEEDED`. `null` when none. */
	error_code?: string | null;
	/** Flat map of results recorded for the migration. Not needed to follow the migration. `null` when none was recorded. */
	evaluation_summary?: Record<string, DifyJsonValue> | null;
	/** Migration ID. Pass it to [Get Settings Migration](https://docs.dify.ai/en/api-reference/settings/get-settings-migration). */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** What the migration rebuilds: - `full-vector-space`: an embedding model change re-embeds every document. - `clone-publication`: any retrieval change reuses the current index. - `full-page-index-summary-outline`: deprecated. Older migrations may still report it; a reasoning model change reports… */
	rebuild_scope?: string | null;
	/** Progress of the migration: - `queued`, `running`: in progress. - `succeeded`: the new settings are in effect. - `failed`: stopped. `error_code` says why. Check the models in [Get Knowledge Base Settings](https://docs.dify.ai/en/api-reference/settings/get-knowledge-base-settings) before trying… */
	run_state?: string | null;
	/** When the migration last changed, ISO 8601. */
	updated_at?: string | null;
};

export type DifyKnowledgeBaseSource = {
	/** Connection the source uses for credentials. Pass it as `connectionId` when binding another source to the same connection. `null` when unbound. */
	connection_id?: string | null;
	/** Creation time, ISO 8601. */
	created_at?: string | null;
	/** `true` when the source holds a credential reference of its own. `null` when it holds none, as with sources bound to a connection. */
	credential_configured?: boolean | null;
	/** Source ID. */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** Completion time of the latest completed sync (`completed` or `zero_results`) or completed import. Set by [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources) only. `null` elsewhere and when the source has never synced. */
	last_synced_at?: string | null;
	/** Provider settings and server-managed sync or page-selection data. May include provider identifiers and `parameters`; connection-managed settings need not appear here. Credential-like keys are removed. Do not copy the entire object when creating another source. */
	metadata?: Record<string, DifyJsonValue> | null;
	/** Display name. */
	name?: string | null;
	/** Content scopes required to read this source. An empty list adds no content restriction within the knowledge base. Knowledge base authorization still applies. */
	permission_scope?: Array<string> | null;
	/** `active`, `syncing`, `error`, or `disabled`. Most operations return the stored value. [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources) derives it from the latest sync run: - `failed` or `canceled` run: `error` - `completed` or `zero_results` run: `active` - Any live… */
	status?: string | null;
	/** The source's sync schedule. Set by [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources) only. `null` elsewhere and when no schedule exists. Read it on its own with [Get Sync Policy](https://docs.dify.ai/en/api-reference/sources/get-sync-policy) and change it with [Update… */
	sync_policy?: DifyKnowledgeBaseSyncPolicy | null;
	/** The source's active sync or import run (`crawl-import`, `online-document-import`, or `online-drive-import`), or else its latest sync run. [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources) sets it when a run is active or newer than the source. [Update… */
	sync_workflow?: DifyKnowledgeBaseSourceRun | null;
	/** `web` (website crawl), `connector` (online document or online drive), `upload`, or `object-storage`. For a `connector` source, `metadata.providerKind` is `online-document` or `online-drive`. For a `web` source it is `website`. Dify fills `upload` and `object-storage` sources. */
	type?: string | null;
	/** Last change, ISO 8601. */
	updated_at?: string | null;
	/** Crawl root URL for `web` sources. `connector://<connection_id>` for Dify-created connector sources. */
	uri?: string | null;
	/** Source version, increased on every write. Send it as `expectedVersion` on [Update Source](https://docs.dify.ai/en/api-reference/sources/update-source), as `expectedRevision` on [Delete Source](https://docs.dify.ai/en/api-reference/sources/delete-source), and as `expectedSourceVersion` on [Update… */
	version?: number | null;
};

export type DifyKnowledgeBaseSourceConnection = {
	/** How the connection authenticates. `endpoint` for connections Dify manages. */
	auth_kind?: string | null;
	/** Non-secret settings: `credentialId` (the Dify credential the connection reads with), `pluginId`, `provider`, `datasource`, and `providerKind` (`website`, `online-document`, or `online-drive`). Match them to pick the connection for a provider and credential. */
	configuration?: Record<string, DifyJsonValue> | null;
	/** Creation time, ISO 8601. */
	created_at?: string | null;
	/** Error code when `status` is `error`. */
	error_code?: string | null;
	/** When the connection expires, ISO 8601. `null` for connections Dify manages. */
	expires_at?: string | null;
	/** Connection ID. Pass it as `connectionId` to [Create Source](https://docs.dify.ai/en/api-reference/sources/create-source). */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** The credential's name in Dify, or the provider's name. */
	name?: string | null;
	/** Provider: `plugin-daemon-website`, `plugin-daemon-online-document`, or `plugin-daemon-online-drive`. */
	provider_id?: string | null;
	/** Empty for connections Dify manages. */
	scopes?: Array<string> | null;
	/** `provisioning`, `active`, `expired`, `error`, or `revoked`. [Create Source](https://docs.dify.ai/en/api-reference/sources/create-source) needs an `active` connection. */
	status?: string | null;
	/** Last change, ISO 8601. */
	updated_at?: string | null;
	/** Connection version. */
	version?: number | null;
};

export type DifyKnowledgeBaseSourceRun = {
	/** When the run was canceled. `null` unless `state` is `canceled`. */
	canceled_at?: string | null;
	/** Last step the run reached: `queued`, `provider-read`, `preview-staged`, `selection-frozen`, `materialized`, `cleanup-staging`, or `source-committed`. [Retry Source Run](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/retry-source-run) starts the run over whatever its checkpoint. */
	checkpoint?: string | null;
	/** When the run ended (`completed`, `zero_results`, `failed`, or `canceled`), ISO 8601. `null` while it runs. */
	completed_at?: string | null;
	/** Creation time, ISO 8601. */
	created_at?: string | null;
	/** Provider cursor the run resumes from. `null` when the run has not paged. */
	cursor?: string | null;
	/** Times a worker has picked up the run, including after [Retry Source Run](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/retry-source-run), which does not reset it. */
	execution_attempts?: number | null;
	/** Error details when `state` is `failed`. `stage` is the run's `checkpoint` at the failure, and `traceId` is the run ID. `null` otherwise. */
	failure?: DifyKnowledgeBaseErrorDetails | null;
	/** Run ID. Pass it to [Get Source Run](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/get-source-run), [Cancel Source Run](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/cancel-source-run), or [Retry Source… */
	id?: string | null;
	/** What the run does: - `sync`: started by [Sync Source](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/sync-source), [Update Source](https://docs.dify.ai/en/api-reference/sources/update-source), a schedule, or Dify. - `crawl-preview`: started by [Preview Website… */
	kind?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** `failure.code` when `state` is `failed`. `null` otherwise. */
	last_error_code?: string | null;
	/** Limit on `execution_attempts`. Once it is reached, [Retry Source Run](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/retry-source-run) answers `409`. */
	max_execution_attempts?: number | null;
	/** Items finished, including unchanged items a sync checked. */
	progress_completed?: number | null;
	/** Always `0` for source runs: a failing item fails the whole run. */
	progress_failed?: number | null;
	/** Always `0` for source runs. */
	progress_skipped?: number | null;
	/** Items the run expects to process: the pages or items an import requested, the pages a crawl preview has staged so far, or the source's items once a sync has listed them. `null` until known. While an [Import Website… */
	progress_total?: number | null;
	/** Source the run belongs to. */
	source_id?: string | null;
	/** Progress of the run. Live states: - `queued`: waiting for a worker - `crawling`: a crawl preview is fetching pages - `preview_ready`: a crawl preview is waiting for [Import Selected Pages](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/import-selected-pages) or [Cancel Source… */
	state?: string | null;
	/** Last change, ISO 8601. */
	updated_at?: string | null;
};

export type DifyKnowledgeBaseSyncPolicy = {
	/** Creation time, ISO 8601. */
	created_at?: string | null;
	/** Interval in seconds for `mode: custom`. `null` for the other modes. */
	custom_interval_seconds?: number | null;
	/** Whether scheduled syncs run. Always `false` with `mode: manual`. */
	enabled?: boolean | null;
	/** Source `version` the schedule is bound to. */
	expected_source_version?: number | null;
	/** Sync policy ID. It stays the same across updates. */
	id?: string | null;
	/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
	knowledge_space_id?: string | null;
	/** `manual` (no schedule), `interval` (every 24 hours), or `custom` (every `custom_interval_seconds`). */
	mode?: string | null;
	/** When the next scheduled sync is due, ISO 8601. `null` when nothing is scheduled. */
	next_run_at?: string | null;
	/** Schedule revision. Send it as `expectedRevision` on [Update Sync Policy](https://docs.dify.ai/en/api-reference/sources/update-sync-policy). It increases on every update and every time a scheduled sync starts. */
	revision?: number | null;
	/** Source the schedule belongs to. */
	source_id?: string | null;
	/** Last change, ISO 8601. Also moves when a scheduled sync starts. */
	updated_at?: string | null;
};

/** A file attached to a message. */
export type DifyMessageFileItem = {
	/** Who this file belongs to. `user` for user-uploaded files, `assistant` for assistant-generated files. */
	belongs_to?: string | null;
	/** Original filename. */
	filename?: string | null;
	/** File ID. */
	id?: string | null;
	/** MIME type of the file. */
	mime_type?: string | null;
	/** File size in bytes. */
	size?: number | null;
	/** Transfer method used. `remote_url` for URL-based files, `local_file` for uploaded files, `tool_file` for tool-generated files. */
	transfer_method?: string | null;
	/** File type, e.g., `image`. */
	type?: string | null;
	/** Upload file ID if transferred via `local_file`. */
	upload_file_id?: string | null;
	/** Preview URL for the file. */
	url?: string | null;
};

/** Citation and attribution information for a retriever resource. */
export type DifyRetrieverResource = {
	/** Content snippet from the resource. */
	content?: string | null;
	/** Creation timestamp (Unix epoch seconds). */
	created_at?: number | null;
	/** Type of the data source. */
	data_source_type?: string | null;
	/** ID of the knowledge base. */
	dataset_id?: string | null;
	/** Name of the knowledge base. */
	dataset_name?: string | null;
	/** Metadata values of the source document, keyed by metadata field name. Includes the built-in fields when they are enabled for the knowledge base. `null` if the document has no metadata. For a record from an external knowledge base, it's filled in Chatflow, Chatbot, and Text Generator apps, with… */
	doc_metadata?: Record<string, DifyJsonValue> | null;
	/** ID of the document. */
	document_id?: string | null;
	/** Name of the document. */
	document_name?: string | null;
	/** Images in the retrieved chunk that matched the query. Returned only by Chatflow apps, and only when the match came from an image; `null` otherwise, including when the chunk matched on its text. */
	files?: Array<{
		/** File extension, including the leading dot (for example, `.png`). */
		extension?: string | null;
		/** ID of the uploaded image file. */
		id?: string | null;
		/** MIME type of the file. */
		mime_type?: string | null;
		/** File name. */
		name?: string | null;
		/** File size in bytes. */
		size?: number | null;
		/** Signed preview URL for the image, valid for the time set by the `FILES_ACCESS_TIMEOUT` [environment variable](https://docs.dify.ai/en/self-host/deploy/configuration/environments#files_access_timeout) (300 seconds by default). */
		source_url?: string | null;
	}> | null;
	/** Number of times this chunk was hit. */
	hit_count?: number | null;
	/** Unique ID of the retriever resource. */
	id?: string | null;
	/** Hash of the index node. */
	index_node_hash?: string | null;
	/** ID of the message this resource belongs to. */
	message_id?: string | null;
	/** Position of the resource in the list. */
	position?: number | null;
	/** Similarity score of the resource. */
	score?: number | null;
	/** ID of the specific chunk within the document. */
	segment_id?: string | null;
	/** Position of the chunk within the document. */
	segment_position?: number | null;
	/** Summary of the chunk content. */
	summary?: string | null;
	/** Title of the external knowledge base record, the same value as `document_name`. Returned only for external knowledge base records retrieved by Legacy Agent apps; otherwise `null`. */
	title?: string | null;
	/** Word count of the chunk. */
	word_count?: number | null;
};

export type DifySegment = {
	/** Answer content, used in Q&A mode documents. */
	answer?: string | null;
	/** Files attached to this chunk. */
	attachments?: Array<{
		/** File extension. */
		extension?: string | null;
		/** Attachment file identifier. */
		id?: string | null;
		/** MIME type of the file. */
		mime_type?: string | null;
		/** Original file name. */
		name?: string | null;
		/** File size in bytes. */
		size?: number | null;
		/** URL to access the attachment. */
		source_url?: string | null;
	}> | null;
	/** Child chunks belonging to this chunk. Only present for hierarchical mode documents. */
	child_chunks?: Array<DifyChildChunk> | null;
	/** Timestamp when indexing completed. `null` if not yet completed. */
	completed_at?: number | null;
	/** Text content of the chunk. */
	content?: string | null;
	/** Creation timestamp (Unix epoch in seconds). */
	created_at?: number | null;
	/** ID of the user who created the chunk. */
	created_by?: string | null;
	/** Timestamp when the chunk was disabled. `null` if enabled. */
	disabled_at?: number | null;
	/** ID of the user who disabled the chunk. `null` if enabled. */
	disabled_by?: string | null;
	/** ID of the document this chunk belongs to. */
	document_id?: string | null;
	/** Whether the chunk is enabled for retrieval. */
	enabled?: boolean | null;
	/** Error message if indexing failed. `null` when no error. */
	error?: string | null;
	/** Number of times this chunk has been matched in retrieval queries. */
	hit_count?: number | null;
	/** Unique identifier of the chunk. */
	id?: string | null;
	/** Hash of the indexed content, used to detect changes. */
	index_node_hash?: string | null;
	/** ID of the index node in the vector store. */
	index_node_id?: string | null;
	/** Timestamp when indexing started. `null` if not yet started. */
	indexing_at?: number | null;
	/** Keywords associated with this chunk for keyword-based retrieval. */
	keywords?: Array<string> | null;
	/** Position of the chunk within the document. */
	position?: number | null;
	/** Signed content hash for integrity verification. */
	sign_content?: string | null;
	/** Current indexing status of the chunk, e.g. `completed`, `indexing`, `error`. */
	status?: string | null;
	/** Timestamp when indexing was stopped. `null` if not stopped. */
	stopped_at?: number | null;
	/** AI-generated summary of the chunk content. `null` if summary indexing is not enabled. */
	summary?: string | null;
	/** Token count of the chunk content. */
	tokens?: number | null;
	/** Last update timestamp (Unix epoch in seconds). */
	updated_at?: number | null;
	/** ID of the user who last updated the chunk. */
	updated_by?: string | null;
	/** Word count of the chunk content. */
	word_count?: number | null;
};

export type DifySuggestedQuestionsResponse = {
	/** List of suggested questions. */
	data?: Array<string> | null;
	/** Result status. */
	result?: string | null;
};

/** Detail of a tool icon using emoji. */
export type DifyToolIconDetail = {
	/** Background color in hex format. */
	background?: string | null;
	/** Emoji content. */
	content?: string | null;
};

/** Model usage information. */
export type DifyUsage = {
	/** Total price for completion tokens. */
	completion_price?: string | null;
	/** Price unit for completion tokens. */
	completion_price_unit?: string | null;
	/** Number of tokens in the completion. */
	completion_tokens?: number | null;
	/** Unit price per completion token. */
	completion_unit_price?: string | null;
	/** Currency for pricing. */
	currency?: string | null;
	/** Latency in seconds. */
	latency?: number | null;
	/** Total price for prompt tokens. */
	prompt_price?: string | null;
	/** Price unit for prompt tokens. */
	prompt_price_unit?: string | null;
	/** Number of tokens in the prompt. */
	prompt_tokens?: number | null;
	/** Unit price per prompt token. */
	prompt_unit_price?: string | null;
	/** Total price for all tokens. */
	total_price?: string | null;
	/** Total number of tokens used. */
	total_tokens?: number | null;
};

/** An action button on a human input form. */
export type DifyUserAction = {
	/** `primary`, `default`, `accent`, or `ghost`. */
	button_style?: string | null;
	/** Unique action identifier. */
	id?: string | null;
	/** Button display text. */
	title?: string | null;
};

export type DifyWebAppSettingsResponse = {
	/** Chat color theme. */
	chat_color_theme?: string | null;
	/** Whether the chat color theme is inverted. */
	chat_color_theme_inverted?: boolean | null;
	/** Copyright text. */
	copyright?: string | null;
	/** Custom disclaimer text. */
	custom_disclaimer?: string | null;
	/** Default language code. */
	default_language?: string | null;
	/** Web app description. */
	description?: string | null;
	/** Icon content (emoji or image ID). */
	icon?: string | null;
	/** Icon background color. */
	icon_background?: string | null;
	/** Type of icon used. `emoji` for emoji icons, `image` for uploaded image icons. */
	icon_type?: string | null;
	/** URL of the icon image. */
	icon_url?: string | null;
	/** Placeholder text shown in the web app message input box. `null` when not configured. */
	input_placeholder?: string | null;
	/** Privacy policy URL. */
	privacy_policy?: string | null;
	/** Whether to show workflow steps. */
	show_workflow_steps?: boolean | null;
	/** Web app title. */
	title?: string | null;
	/** Whether to use the app icon as the answer icon. */
	use_icon_as_answer_icon?: boolean | null;
};

export type DifyWorkflowBlockingResponse = {
	data?: DifyWorkflowFinishedData | null;
	/** Task ID for the in-progress execution. Use this with [Stop Workflow Task](https://docs.dify.ai/en/api-reference/workflow-runs/stop-workflow-task) to cancel a running workflow. Only valid during execution. */
	task_id?: string | null;
	/** Persistent identifier for this workflow run record. Use this with [Get Workflow Run Detail](https://docs.dify.ai/en/api-reference/workflow-runs/get-workflow-run-detail) to retrieve results after execution. */
	workflow_run_id?: string | null;
};

export type DifyWorkflowFinishedData = {
	/** Unix timestamp of when the workflow run was created. */
	created_at?: number | null;
	/** Creator information. Only present in streaming `workflow_finished` events. */
	created_by?: Record<string, DifyJsonValue> | null;
	/** Total time elapsed in seconds, excluding time the run spent paused. */
	elapsed_time?: number | null;
	/** Error message if the workflow failed. */
	error?: string | null;
	/** Number of exceptions encountered during execution. Only present in streaming `workflow_finished` events. */
	exceptions_count?: number | null;
	/** Files generated during workflow execution. Only present in streaming `workflow_finished` events. */
	files?: Array<Record<string, DifyJsonValue>> | null;
	/** Unix timestamp of when the workflow run finished. */
	finished_at?: number | null;
	/** Workflow run ID. */
	id?: string | null;
	/** Output data from the workflow. */
	outputs?: Record<string, DifyJsonValue> | null;
	/** Workflow execution status. `running` for in-progress executions, `succeeded` when completed successfully, `failed` when execution encountered an error, `stopped` when manually halted, `partial-succeeded` when some nodes succeeded but others failed, `paused` when awaiting human input. */
	status?: string | null;
	/** Total number of workflow steps executed. */
	total_steps?: number | null;
	/** Total tokens consumed across all nodes. */
	total_tokens?: number | null;
	/** Workflow ID. */
	workflow_id?: string | null;
};

export type DifyWorkflowLogItem = {
	/** Unix timestamp of when the log entry was created. */
	created_at?: number | null;
	/** Account details if created by an admin user. */
	created_by_account?: {
		/** Account email address. */
		email?: string | null;
		/** Account ID. */
		id?: string | null;
		/** Account display name. */
		name?: string | null;
	} | null;
	created_by_end_user?: DifyEndUserSummary | null;
	/** Role of the creator (e.g., `end_user`, `account`). */
	created_by_role?: string | null;
	/** Source of the workflow run (e.g., `service-api`). */
	created_from?: string | null;
	/** Additional details for the log entry. */
	details?: Record<string, DifyJsonValue> | null;
	/** Log entry ID. */
	id?: string | null;
	workflow_run?: DifyWorkflowRunSummary | null;
};

export type DifyWorkflowLogsResponse = {
	/** List of workflow log entries. */
	data?: Array<DifyWorkflowLogItem> | null;
	/** Whether more pages are available. */
	has_more?: boolean | null;
	/** Number of items per page. */
	limit?: number | null;
	/** Current page number. */
	page?: number | null;
	/** Total number of log entries. */
	total?: number | null;
};

export type DifyWorkflowRunDetailResponse = {
	/** Unix timestamp of when the workflow run was created. */
	created_at?: number | null;
	/** Total time elapsed in seconds, excluding time the run spent paused. */
	elapsed_time?: number | null;
	/** Error message if the workflow failed. */
	error?: string | null;
	/** Unix timestamp of when the workflow run finished. */
	finished_at?: number | null;
	/** Workflow run ID. */
	id?: string | null;
	/** Input variables of the workflow run, returned as a raw JSON string that clients must parse (e.g., `{"query": "..."}`). May be `null`. */
	inputs?: string | null;
	/** Output data from the workflow. An empty object until outputs are available. */
	outputs?: Record<string, DifyJsonValue> | null;
	/** Workflow execution status. `running` for in-progress executions, `succeeded` when completed successfully, `failed` when execution encountered an error, `stopped` when manually halted, `partial-succeeded` when some nodes succeeded but others failed, `paused` when awaiting human input. */
	status?: string | null;
	/** Total number of workflow steps executed. */
	total_steps?: number | null;
	/** Total tokens consumed. */
	total_tokens?: number | null;
	/** Workflow ID. */
	workflow_id?: string | null;
};

export type DifyWorkflowRunSummary = {
	/** Unix timestamp of when the workflow run was created. */
	created_at?: number | null;
	/** Total time elapsed in seconds, excluding time the run spent paused. */
	elapsed_time?: number | null;
	/** Error message if the workflow failed. */
	error?: string | null;
	/** Number of exceptions that occurred during execution. */
	exceptions_count?: number | null;
	/** Unix timestamp of when the workflow run finished. */
	finished_at?: number | null;
	/** Workflow run ID. */
	id?: string | null;
	/** Workflow execution status. `running` for in-progress executions, `succeeded` when completed successfully, `failed` when execution encountered an error, `stopped` when manually halted, `partial-succeeded` when some nodes succeeded but others failed, `paused` when awaiting human input. */
	status?: string | null;
	/** Total number of workflow steps executed. */
	total_steps?: number | null;
	/** Total tokens consumed. */
	total_tokens?: number | null;
	/** Source that triggered the workflow run. `app-run` for runs started from the app or API, `webhook` for runs started by a webhook trigger, `schedule` for runs started by a schedule trigger, `plugin` for runs started by an integration trigger. */
	triggered_from?: string | null;
	/** Workflow version identifier. */
	version?: string | null;
};

export type DifyOperationInputs = {
	'annotations.create': {
		/** Answer returned when this annotation is matched. */
		answer: string;
		/** Question text the app matches incoming user input against. */
		question: string;
	};
	'annotations.delete': {
		/** ID of the annotation to delete. Get annotation IDs from [List Annotations](https://docs.dify.ai/en/api-reference/annotations/list-annotations). */
		annotation_id: string;
	};
	'annotations.getReplyJobStatus': {
		/** Action type, must match the [Configure Annotation Reply](https://docs.dify.ai/en/api-reference/annotations/configure-annotation-reply) call. */
		action: 'enable' | 'disable';
		/** Job ID returned by [Configure Annotation Reply](https://docs.dify.ai/en/api-reference/annotations/configure-annotation-reply). */
		job_id: string;
	};
	'annotations.list': {
		/** Page number. */
		page?: number;
		/** Number of items per page. Requests above 100 are capped at 100. */
		limit?: number;
		/** Keyword to filter annotations by question or answer content. */
		keyword?: string;
	};
	'annotations.setReply': {
		/** Whether to enable or disable annotation reply. */
		action: 'enable' | 'disable';
		/** Embedding model used to vectorize annotations for matching (for example, `text-embedding-3-small`). */
		embedding_model_name: string;
		/** Embedding model provider (for example, `openai`). Get available providers from [Get Available Models](https://docs.dify.ai/en/api-reference/models/get-available-models). */
		embedding_provider_name: string;
		/** Minimum similarity score for an annotation to be considered a match. Higher values require closer matches. */
		score_threshold: number;
	};
	'annotations.update': {
		/** ID of the annotation to update. Get annotation IDs from [List Annotations](https://docs.dify.ai/en/api-reference/annotations/list-annotations). */
		annotation_id: string;
		/** New answer text for the annotation. */
		answer: string;
		/** New question text for the annotation. */
		question: string;
	};
	'app.getInfo': Record<string, never>;
	'app.getMeta': Record<string, never>;
	'app.getParameters': Record<string, never>;
	'app.getWebAppSettings': Record<string, never>;
	'audio.synthesize': {
		/** ID of the message whose answer to voice. Takes priority over `text` when both are provided. Get message IDs from [List Conversation Messages](https://docs.dify.ai/en/api-reference/conversations/list-conversation-messages). */
		message_id?: string;
		/** Accepted for backward compatibility but has no effect. Whether the audio is streamed is determined by the configured TTS provider's output, not by this field. */
		streaming?: boolean;
		/** Text to synthesize into speech. */
		text?: string;
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
		/** Voice to use for text-to-speech. Available voices depend on the TTS provider configured for this app. Use the `voice` value from [Get App Parameters](https://docs.dify.ai/en/api-reference/applications/get-app-parameters) → `text_to_speech.voice` for the default. */
		voice?: string;
	};
	'audio.transcribe': {
		/** Audio file to transcribe. Accepted MIME types: `audio/mp3`, `audio/m4a` (also accepted as `audio/x-m4a`), `audio/wav`, `audio/amr`, `audio/mpga`. Other types, including the common `audio/mpeg`, are rejected with `unsupported_audio_type`. Maximum size `30 MB`. */
		file: FileInput;
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
	};
	'chat.getSuggestedQuestions': {
		/** ID of the message to get suggestions for. Get it from a chat response or [List Conversation Messages](https://docs.dify.ai/en/api-reference/conversations/list-conversation-messages). */
		message_id: string;
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
	'chat.send': {
		/** Auto-generate conversation title. If `false`, use the [Rename Conversation](https://docs.dify.ai/en/api-reference/conversations/rename-conversation) API with `auto_generate: true` for async title generation. */
		auto_generate_name?: boolean;
		/** ID of the conversation to continue. Omit it or pass an empty string to start a new conversation; the response returns a `conversation_id` to send with the next message. To resume an earlier conversation, get its ID from [List… */
		conversation_id?: string;
		/** Files to attach to the message. For a local file, first upload it via [Upload File](https://docs.dify.ai/en/api-reference/files/upload-file), then reference the returned `id` as `upload_file_id` with `transfer_method: local_file`. Agent apps accept file references but do not process their contents. */
		files?: Array<{
			/** Transfer method: `remote_url` for file URL, `local_file` for uploaded file. */
			transfer_method: 'remote_url' | 'local_file';
			/** File type. */
			type: 'image' | 'document' | 'audio' | 'video' | 'custom';
			/** Uploaded file ID obtained from the [Upload File](https://docs.dify.ai/en/api-reference/files/upload-file) API (required when `transfer_method` is `local_file`). */
			upload_file_id?: string;
			/** File URL (required when `transfer_method` is `remote_url`). */
			url?: string;
		}>;
		/** Values for the app's input variables, keyed by variable name. The expected names and types come from the `user_input_form` field of [Get App Parameters](https://docs.dify.ai/en/api-reference/applications/get-app-parameters). When a file or file-list input is omitted or `null`, the app uses the… */
		inputs: Record<string, DifyJsonValue>;
		/** The user's message. */
		query: string;
		/** Response mode. Only `blocking` is available here: the call returns once generation finishes. On Dify Cloud a response that takes longer than about 100 seconds can be cut off by the edge proxy; Agent apps only stream and cannot be called in blocking mode. */
		response_mode?: 'blocking';
		/** End-user identifier, defined by your app and unique within it. Conversations, messages, and files are visible only to requests carrying the same `user`. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
		/** Chatflow apps only. Specify a published workflow version ID to execute. If not provided, the latest published version is used. On Dify Cloud, pinning a version requires a paid plan. */
		workflow_id?: string;
	};
	'chat.stop': {
		/** Task ID, from the streaming events of [Send Chat Message](https://docs.dify.ai/en/api-reference/chat-messages/send-chat-message), or from the `blocking` response of a Chatflow run that paused. */
		task_id: string;
		/** End-user identifier, defined by your app and unique within it. Must match the `user` sent with the original message; if it differs, the stop silently does nothing and still returns success. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
	'childChunks.create': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Parent chunk ID. Obtain it from [List Chunks](https://docs.dify.ai/en/api-reference/chunks/list-chunks). */
		segment_id: string;
		/** Child chunk text content. */
		content: string;
	};
	'childChunks.delete': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Parent chunk ID. Obtain it from [List Chunks](https://docs.dify.ai/en/api-reference/chunks/list-chunks). */
		segment_id: string;
		/** Child chunk ID. */
		child_chunk_id: string;
	};
	'childChunks.list': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Parent chunk ID. Obtain it from [List Chunks](https://docs.dify.ai/en/api-reference/chunks/list-chunks). */
		segment_id: string;
		/** Page number. */
		page?: number;
		/** Number of items per page. Server caps at `100`. */
		limit?: number;
		/** Search keyword. */
		keyword?: string;
	};
	'childChunks.update': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Parent chunk ID. Obtain it from [List Chunks](https://docs.dify.ai/en/api-reference/chunks/list-chunks). */
		segment_id: string;
		/** Child chunk ID. */
		child_chunk_id: string;
		/** Child chunk text content. */
		content: string;
	};
	'completions.create': {
		/** Files to attach to the request. For a local file, first upload it via [Upload File](https://docs.dify.ai/en/api-reference/files/upload-file), then reference the returned `id` as `upload_file_id` with `transfer_method: local_file`. */
		files?: Array<DifyInputFileObjectInput>;
		/** Values for the app's input variables, keyed by variable name. The expected names and types come from the `user_input_form` field of [Get App Parameters](https://docs.dify.ai/en/api-reference/applications/get-app-parameters). When a file or file-list input is omitted or `null`, the app uses the… */
		inputs: Record<string, DifyJsonValue>;
		/** The text to process. Legacy field; newer apps pass this inside `inputs` instead. */
		query?: string;
		/** Response mode. Only `blocking` is available here: the call returns once generation finishes. On Dify Cloud a response that takes longer than about 100 seconds can be cut off by the edge proxy; Agent apps only stream and cannot be called in blocking mode. */
		response_mode?: 'blocking';
		/** End-user identifier, defined by your app and unique within it. Messages and files are visible only to requests carrying the same `user`. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
	'completions.stop': {
		/** Task ID, from the streaming events of [Send Completion Message](https://docs.dify.ai/en/api-reference/completion-messages/send-completion-message). */
		task_id: string;
		/** End-user identifier, defined by your app and unique within it. Must match the `user` sent with the original message; if it differs, the stop silently does nothing and still returns success. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
	'conversations.delete': {
		/** ID of the conversation to delete. Get conversation IDs from [List Conversations](https://docs.dify.ai/en/api-reference/conversations/list-conversations). */
		conversation_id: string;
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
	};
	'conversations.list': {
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
		/** Pagination cursor: the `id` of the last conversation on the current page. Omit to fetch the first page. */
		last_id?: string;
		/** Number of records to return. */
		limit?: number;
		/** Field to sort by. Prefix with `-` for descending order. */
		sort_by?: 'created_at' | '-created_at' | 'updated_at' | '-updated_at';
	};
	'conversations.listVariables': {
		/** ID of the conversation whose variables to list. Get conversation IDs from [List Conversations](https://docs.dify.ai/en/api-reference/conversations/list-conversations). */
		conversation_id: string;
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
		/** Pagination cursor: the `id` of the last variable on the current page. Omit to fetch the first page. */
		last_id?: string;
		/** Number of records to return. */
		limit?: number;
		/** Filter variables by a specific name. */
		variable_name?: string;
	};
	'conversations.rename': {
		/** ID of the conversation to rename. Get conversation IDs from [List Conversations](https://docs.dify.ai/en/api-reference/conversations/list-conversations). */
		conversation_id: string;
		/** Automatically generate the conversation name. When `true`, the `name` field is ignored. */
		auto_generate?: boolean;
		/** New conversation name. Required unless `auto_generate` is `true`. */
		name?: string;
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
	};
	'conversations.updateVariable': {
		/** ID of the conversation that owns the variable. Get conversation IDs from [List Conversations](https://docs.dify.ai/en/api-reference/conversations/list-conversations). */
		conversation_id: string;
		/** ID of the variable to update. Get variable IDs from [List Conversation Variables](https://docs.dify.ai/en/api-reference/conversations/list-conversation-variables). */
		variable_id: string;
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
		/** The new value for the variable. Must match the variable's expected type. */
		value: DifyJsonValue;
	};
	'deletionJobs.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Deletion job ID: `job.id` from [Delete Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/delete-document), [Delete Document File](https://docs.dify.ai/en/api-reference/documents-and-chunks/delete-document-file), or [Delete… */
		deletion_job_id: string;
	};
	'deletionJobs.getBatch': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Deletion batch ID: `batch_id` from [Delete Document Files in Batch](https://docs.dify.ai/en/api-reference/documents-and-chunks/delete-document-files-in-batch). Its `status_url` points here. */
		deletion_batch_id: string;
	};
	'documentFiles.delete': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Document file ID. From [List Document Files](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-files). */
		document_file_id: string;
		/** Repeating the same key and request with the same API key returns the original job with `202`. Reusing the key for a different request, or from another API key, answers `409`. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
		/** The document file's current `version`, from [List Document Files](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-files) or [Get Document File](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document-file). A document file's `version` is always `1`. Not… */
		expectedRevision: number;
	};
	'documentFiles.deleteMany': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Repeating the same key and request with the same API key returns the original batch and retries its `pending` files. Reusing the key for a different request, or from another API key, answers `409`. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
		/** Files to delete. Each `documentId` must appear once. A larger batch answers `400`. The deployment may set a lower cap. */
		documents: Array<{
			/** Document file ID. From [List Document Files](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-files). */
			documentId: string;
			/** The document file's current `version`, from [List Document Files](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-files) or [Get Document File](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document-file). A document file's `version` is always `1`. Not… */
			expectedRevision: number;
		}>;
	};
	'documentFiles.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Document file ID. From [List Document Files](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-files). */
		document_file_id: string;
	};
	'documentFiles.getChunk': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** The document ID, from [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents) or from the address bar of the open document (`/datasets/new/<knowledge base ID>/documents/<document ID>`). */
		document_id: string;
		/** Revision number. From [List Document Revisions](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-revisions). */
		revision: number;
		/** Chunk ID. From [List Chunks](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-chunks). */
		chunk_id: string;
	};
	'documentFiles.getOutline': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Document file ID. From [List Document Files](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-files). */
		document_file_id: string;
	};
	'documentFiles.list': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Document files per page. */
		limit?: number;
	};
	'documentFiles.listChunks': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** The document ID, from [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents) or from the address bar of the open document (`/datasets/new/<knowledge base ID>/documents/<document ID>`). */
		document_id: string;
		/** Revision number. From [List Document Revisions](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-revisions). */
		revision: number;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Case-insensitive substring to match against `text`. Not a semantic search. Omit it to list every chunk. */
		query?: string;
		/** Chunks per page. */
		limit?: number;
	};
	'documentFiles.listRevisions': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** The document ID, from [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents) or from the address bar of the open document (`/datasets/new/<knowledge base ID>/documents/<document ID>`). */
		document_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Revisions per page. */
		limit?: number;
	};
	'documentFiles.reindex': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Send a key on every call. It makes the call safe to retry. Use 8 to 255 printable ASCII characters without leading or trailing whitespace; a malformed key answers `400`. Repeating the same key and body returns the original bulk task instead of starting new indexing tasks. Reusing the key with a… */
		idempotencyKey?: string;
		all?: boolean | null | true | false | null;
		documentIds?: Array<string> | null | never | null | Array<DifyJsonValue>;
	};
	'documentFiles.resolve': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Document file ID: `id` from [List Document Files](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-document-files), or `documentAssetId` in a citation. Must be a UUID. */
		document_asset_id: string;
		/** The document file's `version`, or `documentVersion` in a citation. A document file's `version` is always `1`. */
		document_asset_version: number;
	};
	'documentFiles.updateMetadata': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** The document ID: `id` from [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents) or [Get Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document), or `document_id` from [Get Document by… */
		document_file_id: string;
		/** The document's current `row_version`, from [Get Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document) or [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents), or the `row_version` this operation last returned. A newly active… */
		expectedRowVersion: number;
		/** Keys to merge into `user_metadata`: - A key with a value sets that key. - A key with `null` removes it. - Keys you leave out stay as they are. Each key names a metadata field, in lowercase snake case. The field must already exist: create it in Dify first. The value must match the field's type: a… */
		patch: Record<string, DifyJsonValue>;
	};
	'documents.createFromFile': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** JSON string containing configuration. Accepts the same fields as [Create Document by Text](https://docs.dify.ai/en/api-reference/documents/create-document-by-text) (`indexing_technique`, `doc_form`, `doc_language`, `process_rule`, `retrieval_model`, `embedding_model`, `embedding_model_provider`)… */
		data?: string;
		/** File to upload, capped at 15 MB by default. Self-hosted deployments adjust the limit with the `UPLOAD_FILE_SIZE_LIMIT` [environment variable](https://docs.dify.ai/en/self-host/deploy/configuration/environments). On Dify Cloud, Professional and Team plans raise the cap to 50 MB. */
		file: FileInput;
	};
	'documents.createFromText': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Chunk structure: `text_model` for standard text chunking, `hierarchical_model` for parent-child chunks, `qa_model` for question-answer pairs. Must match the knowledge base's existing chunk structure. When omitted, the knowledge base's existing structure is used, or `text_model` if it doesn't… */
		doc_form?: 'text_model' | 'hierarchical_model' | 'qa_model';
		/** Language of the document for processing optimization. */
		doc_language?: string;
		/** Embedding model name. Use the `model` field from [Get Available Models](https://docs.dify.ai/en/api-reference/models/get-available-models) with `model_type=text-embedding`. */
		embedding_model?: string;
		/** Embedding model provider. Use the `provider` field from [Get Available Models](https://docs.dify.ai/en/api-reference/models/get-available-models) with `model_type=text-embedding`. */
		embedding_model_provider?: string;
		/** Required when adding the first document to a knowledge base. Subsequent documents inherit the knowledge base's indexing technique if omitted. `high_quality` uses embedding models for precise search; `economy` uses keyword-based indexing. */
		indexing_technique?: 'high_quality' | 'economy';
		/** Document name. */
		name: string;
		/** Original document ID for versioning. Get it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		original_document_id?: string;
		/** Processing rules for chunking. */
		process_rule?: {
			/** `automatic` uses built-in rules, `custom` allows manual configuration, `hierarchical` enables parent-child chunk structure (use with `doc_form: hierarchical_model`). */
			mode: 'automatic' | 'custom' | 'hierarchical';
			rules?: {
				pre_processing_rules?: Array<{
					/** Whether this preprocessing rule is enabled. */
					enabled?: boolean;
					/** Rule identifier. */
					id?:
						| 'remove_stopwords'
						| 'remove_extra_spaces'
						| 'remove_urls_emails';
				}>;
				segmentation?: {
					/** Token overlap between chunks. */
					chunk_overlap?: number;
					/** Maximum token count per chunk. */
					max_tokens?: number;
					/** Custom separator for splitting text. */
					separator?: string;
				};
			};
		};
		/** Controls how chunks are searched and ranked when querying this knowledge base. */
		retrieval_model?: DifyRetrievalModelInput;
		/** Document text content. */
		text: string;
	};
	'documents.delete': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. From [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
	};
	'documents.download': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. From [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
	};
	'documents.downloadZip': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document IDs to include in the archive. Get them from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_ids: Array<string>;
	};
	'documents.get': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. From [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** `all` returns all fields including metadata. `only` returns only `id`, `doc_type`, and `doc_metadata`. `without` returns all fields except `doc_type` and `doc_metadata`. */
		metadata?: 'all' | 'only' | 'without';
	};
	'documents.getIndexingStatus': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Batch ID returned when you create or update a document. */
		batch: string;
	};
	'documents.list': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Page number. Values below `1` are treated as `1`. */
		page?: number;
		/** Number of items per page. Server caps at `100`, and values below `1` are treated as `1`. */
		limit?: number;
		/** Search keyword to filter by document name. */
		keyword?: string;
		/** Filter by display status. */
		status?:
			| 'queuing'
			| 'indexing'
			| 'paused'
			| 'error'
			| 'available'
			| 'disabled'
			| 'archived';
	};
	'documents.update': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. From [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** JSON string containing configuration. Accepts the same fields as [Create Document by Text](https://docs.dify.ai/en/api-reference/documents/create-document-by-text) (`doc_form`, `doc_language`, `process_rule`, `retrieval_model`, `embedding_model`, `embedding_model_provider`) except `name` and `text`. */
		data?: string;
		/** File to upload, capped at 15 MB by default. Self-hosted deployments adjust the limit with the `UPLOAD_FILE_SIZE_LIMIT` [environment variable](https://docs.dify.ai/en/self-host/deploy/configuration/environments). On Dify Cloud, Professional and Team plans raise the cap to 50 MB. */
		file?: FileInput;
	};
	'documents.updateFromText': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. From [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Chunk structure: `text_model` for standard text chunking, `hierarchical_model` for parent-child chunks, `qa_model` for question-answer pairs. Must match the knowledge base's existing chunk structure. When omitted, the knowledge base's existing structure is used, or `text_model` if it doesn't… */
		doc_form?: 'text_model' | 'hierarchical_model' | 'qa_model';
		/** Language of the document for processing optimization. */
		doc_language?: string;
		/** Document name. Required when `text` is provided. */
		name?: string;
		/** Processing rules for chunking. */
		process_rule?: {
			/** `automatic` uses built-in rules, `custom` allows manual configuration, `hierarchical` enables parent-child chunk structure (use with `doc_form: hierarchical_model`). */
			mode: 'automatic' | 'custom' | 'hierarchical';
			rules?: {
				pre_processing_rules?: Array<{
					/** Whether this preprocessing rule is enabled. */
					enabled?: boolean;
					/** Rule identifier. */
					id?:
						| 'remove_stopwords'
						| 'remove_extra_spaces'
						| 'remove_urls_emails';
				}>;
				segmentation?: {
					/** Token overlap between chunks. */
					chunk_overlap?: number;
					/** Maximum token count per chunk. */
					max_tokens?: number;
					/** Custom separator for splitting text. */
					separator?: string;
				};
			};
		};
		/** Controls how chunks are searched and ranked when querying this knowledge base. */
		retrieval_model?: DifyRetrievalModelInput;
		/** Document text content. */
		text?: string;
	};
	'documents.updateStatus': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** `enable` activates documents for retrieval, `disable` deactivates them, `archive` moves them to the archive, `un_archive` restores them from the archive. */
		action: 'enable' | 'disable' | 'archive' | 'un_archive';
		/** Document IDs to update. Get them from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_ids: Array<string>;
	};
	'endUsers.get': {
		/** ID of the end user to look up. */
		end_user_id: string;
	};
	'feedback.list': {
		/** Page number. */
		page?: number;
		/** Feedback items per page. */
		limit?: number;
	};
	'feedback.submit': {
		/** ID of the message to give feedback on. Get message IDs from [List Conversation Messages](https://docs.dify.ai/en/api-reference/conversations/list-conversation-messages). */
		message_id: string;
		/** Optional text feedback providing additional detail. */
		content?: string;
		/** Feedback rating. Set to `null` to revoke previously submitted feedback. */
		rating?: 'like' | 'dislike' | null;
		/** End-user identifier, defined by your app and unique within it. Must match the `user` that received the message, since feedback is scoped to that end user. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
	'files.preview': {
		/** ID of the file to download, from the Upload File response. */
		file_id: string;
		/** When `true`, the file downloads as an attachment instead of rendering inline in the browser. */
		as_attachment?: boolean;
		/** End-user identifier, defined by your app and unique within it. It has no effect on file access here, which is scoped by app and message rather than by `user`. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
	};
	'files.upload': {
		/** The file to upload, as one `multipart/form-data` part. The filename must not contain `/` or `\`. Any extension is accepted unless it is on the deployment's security blacklist (`UPLOAD_FILE_EXTENSION_BLACKLIST`, empty by default). Size limits per category: images 10 MB, audio 50 MB, video 100 MB,… */
		file: FileInput;
		/** End-user identifier this upload belongs to, defined by your app and unique within it. Omit it to attribute the upload to the shared `DEFAULT-USER`. Only later requests with the same `user` can reference the file. See [End User… */
		user?: string;
	};
	'humanInput.getForm': {
		/** Access token for the paused form, returned in the `human_input_required` event from the Run Workflow or Send Chat Message endpoint in streaming mode. */
		form_token: string;
	};
	'humanInput.submitForm': {
		/** Access token for the paused form, returned in the `human_input_required` event from the Run Workflow or Send Chat Message endpoint in streaming mode. */
		form_token: string;
		/** ID of the action button the recipient selected. Must match one of the `id` values from the form's `user_actions` list (returned by [Get Human Input Form](https://docs.dify.ai/en/api-reference/human-input/get-human-input-form)). */
		action: string;
		/** Submitted values keyed by each input's `output_variable_name`. Paragraph and select inputs take a string; a `file` input takes one file mapping; a `file-list` input takes an array of file mappings. A file mapping is `{transfer_method: local_file, upload_file_id, type}` or `{transfer_method:… */
		inputs: Record<string, DifyJsonValue>;
		/** End-user identifier, defined by your app and unique within it. Service API and web app user IDs are separate, even when identical. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
	'indexingTasks.cancel': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Indexing task ID, the same in every place it appears: `compilation_job.id` of a `queued` item in the [Re-index Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/re-index-documents) response, `latest_task.id` from [Get… */
		task_id: string;
	};
	'indexingTasks.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Indexing task ID, the same in every place it appears: `compilation_job.id` of a `queued` item in the [Re-index Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/re-index-documents) response, `latest_task.id` from [Get… */
		task_id: string;
	};
	'indexingTasks.getBulk': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Bulk task ID: `bulk_job_id` of the [Re-index Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/re-index-documents) response. [List Background Tasks](https://docs.dify.ai/en/api-reference/indexing-tasks/list-background-tasks) also returns it, as the `id` of a `document_bulk`… */
		bulk_task_id: string;
	};
	'indexingTasks.getForDocument': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** The document ID, from [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents). */
		document_id: string;
		/** Indexing task ID: `latest_task.id` from [Get Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document) or [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents), or `id` from [List Document Indexing… */
		task_id: string;
	};
	'indexingTasks.listBackground': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Comma-separated indexing task or bulk task IDs to look up, up to 100. Cannot be combined with `cursor`. */
		task_ids?: string;
		/** Cursor from the previous page's `next_cursor`. Not accepted together with `task_ids`. */
		cursor?: string;
		/** Tasks per page. Ignored with `task_ids`. */
		limit?: number;
	};
	'indexingTasks.listForDocument': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** The document ID, from [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents). */
		document_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Tasks per page. */
		limit?: number;
	};
	'indexingTasks.retry': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Indexing task ID, the same in every place it appears: `compilation_job.id` of a `queued` item in the [Re-index Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/re-index-documents) response, `latest_task.id` from [Get… */
		task_id: string;
	};
	'knowledgeBases.create': {
		/** Description of the knowledge base. Self-hosted deployments adjust the length limit with the `DATASET_DESCRIPTION_MAX_LENGTH` [environment variable](https://docs.dify.ai/en/self-host/deploy/configuration/environments). */
		description?: string;
		/** Embedding model name. Use the `model` field from [Get Available Models](https://docs.dify.ai/en/api-reference/models/get-available-models) with `model_type=text-embedding`. */
		embedding_model?: string;
		/** Embedding model provider identifier, formatted as `organization/plugin_name/provider_name` (e.g. `langgenius/openai/openai`). A bare name like `openai` expands to `langgenius/<name>/<name>` and works only for langgenius-published plugins. Get valid values from the `provider` field of [Get… */
		embedding_model_provider?: string;
		/** ID of the external knowledge API connection. */
		external_knowledge_api_id?: string;
		/** ID of the external knowledge base. */
		external_knowledge_id?: string;
		/** `high_quality` uses embedding models for precise search; `economy` uses keyword-based indexing. */
		indexing_technique?: 'high_quality' | 'economy' | null;
		/** Name of the knowledge base. */
		name: string;
		/** Controls who can access this knowledge base. `only_me` restricts to the creator, `all_team_members` grants access to the entire workspace, `partial_members` grants access to specified members. */
		permission?: 'only_me' | 'all_team_members' | 'partial_members';
		/** `vendor` for internal knowledge base, `external` for external knowledge base. */
		provider?: 'vendor' | 'external';
		/** Retrieval model configuration. Controls how chunks are searched and ranked when querying this knowledge base. */
		retrieval_model?: DifyRetrievalModelInput;
		/** Summary index configuration. */
		summary_index_setting?: {
			/** Whether to enable summary indexing. */
			enable?: boolean;
			/** Name of the model used for generating summaries. */
			model_name?: string;
			/** Provider of the summary generation model. */
			model_provider_name?: string;
			/** Custom prompt template for summary generation. */
			summary_prompt?: string;
		} | null;
	};
	'knowledgeBases.delete': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
	};
	'knowledgeBases.get': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
	};
	'knowledgeBases.list': {
		/** Page number. Values below `1` are treated as `1`. */
		page?: number;
		/** Number of items per page. Server caps at `100`, and values below `1` are treated as `1`. */
		limit?: number;
		/** Search keyword to filter by name. */
		keyword?: string;
		/** Has no effect. The list isn't filtered by knowledge base permission settings. */
		include_all?: boolean;
		/** Tag IDs to filter by. Get tag IDs from [List Knowledge Type Tags](https://docs.dify.ai/en/api-reference/tags/list-knowledge-tags). */
		tag_ids?: Array<string>;
	};
	'knowledgeBases.retrieve': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** IDs of uploaded image files to search with, alongside `query`. A single ID that isn't a valid UUID rejects the whole request. */
		attachment_ids?: Array<string> | null;
		/** Retrieval settings for external knowledge bases. */
		external_retrieval_model?: {
			/** Minimum similarity score threshold for filtering results. */
			score_threshold?: number;
			/** Whether score threshold filtering is enabled. */
			score_threshold_enabled?: boolean;
			/** Maximum number of results to return. */
			top_k?: number;
		};
		/** Search query text. */
		query: string;
		/** Retrieval model configuration. Controls how chunks are searched and ranked when querying this knowledge base. */
		retrieval_model?: DifyRetrievalModelInput;
	};
	'knowledgeBases.update': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Description of the knowledge base. Self-hosted deployments adjust the length limit with the `DATASET_DESCRIPTION_MAX_LENGTH` [environment variable](https://docs.dify.ai/en/self-host/deploy/configuration/environments). */
		description?: string;
		/** Embedding model name. Use the `model` field from [Get Available Models](https://docs.dify.ai/en/api-reference/models/get-available-models) with `model_type=text-embedding`. */
		embedding_model?: string;
		/** Embedding model provider identifier, formatted as `organization/plugin_name/provider_name` (e.g. `langgenius/openai/openai`). A bare name like `openai` expands to `langgenius/<name>/<name>` and works only for langgenius-published plugins. Get valid values from the `provider` field of [Get… */
		embedding_model_provider?: string;
		/** ID of the external knowledge API connection. */
		external_knowledge_api_id?: string;
		/** ID of the external knowledge base. */
		external_knowledge_id?: string;
		/** Retrieval settings for external knowledge bases. */
		external_retrieval_model?: {
			/** Minimum similarity score threshold for filtering results. */
			score_threshold?: number;
			/** Whether score threshold filtering is enabled. */
			score_threshold_enabled?: boolean;
			/** Maximum number of results to return. */
			top_k?: number;
		};
		/** `high_quality` uses embedding models for precise search; `economy` uses keyword-based indexing. */
		indexing_technique?: 'high_quality' | 'economy' | null;
		/** Name of the knowledge base. */
		name?: string;
		/** List of team members with access when `permission` is `partial_members`. */
		partial_member_list?: Array<{
			/** ID of the team member to grant access. */
			user_id?: string;
		}>;
		/** Controls who can access this knowledge base. `only_me` restricts to the creator, `all_team_members` grants access to the entire workspace, `partial_members` grants access to specified members. */
		permission?: 'only_me' | 'all_team_members' | 'partial_members';
		/** Retrieval model configuration. Controls how chunks are searched and ranked when querying this knowledge base. */
		retrieval_model?: DifyRetrievalModelInput;
	};
	'logicalDocuments.delete': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Document ID. From [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents). To get it from a document file ID, use [Get Document by File](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document-by-file). */
		document_id: string;
		/** Repeating the same key and request with the same API key returns the original job with `202`. Reusing the key for a different request, or from another API key, answers `409`. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
		/** The document's current `row_version`, from [Get Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document) or [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents). It can be `0`. Not a revision number such as `active.revision`, and… */
		expectedRevision: number;
	};
	'logicalDocuments.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** The document ID, from [List Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-documents). */
		document_id: string;
	};
	'logicalDocuments.list': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Documents per page. */
		limit?: number;
	};
	'messages.list': {
		/** ID of the conversation to read. Get conversation IDs from [List Conversations](https://docs.dify.ai/en/api-reference/conversations/list-conversations). */
		conversation_id: string;
		/** End-user identifier, defined by your app and unique within it. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user?: string;
		/** Pagination cursor: the `id` of the first message on the current page. Pass it to fetch the previous (older) page; omit to fetch the latest messages. */
		first_id?: string;
		/** Number of chat history messages to return per request. */
		limit?: number;
	};
	'metadata.create': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Name for the metadata field. Must be unique among the knowledge base's fields and at most 255 characters. */
		name: string;
		/** `string` for text values, `number` for numeric values, `time` for date/time values. */
		type: 'string' | 'number' | 'time';
	};
	'metadata.delete': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** ID of the metadata field to delete. See [List Metadata Fields](https://docs.dify.ai/en/api-reference/metadata/list-metadata-fields). */
		metadata_id: string;
	};
	'metadata.list': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
	};
	'metadata.listBuiltIn': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
	};
	'metadata.toggleBuiltIn': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** `enable` to activate built-in metadata fields, `disable` to deactivate them. */
		action: 'enable' | 'disable';
	};
	'metadata.update': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** ID of the metadata field to rename. See [List Metadata Fields](https://docs.dify.ai/en/api-reference/metadata/list-metadata-fields). */
		metadata_id: string;
		/** New name for the field. Must be unique among the knowledge base's fields and at most 255 characters. */
		name: string;
	};
	'metadata.updateDocuments': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document metadata update operations, one entry per document. */
		operation_data: Array<{
			/** ID of the document to update. See [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
			document_id: string;
			/** Metadata fields to set on the document. */
			metadata_list: Array<{
				/** Metadata field ID. See [List Metadata Fields](https://docs.dify.ai/en/api-reference/metadata/list-metadata-fields). */
				id: string;
				/** Metadata field name. */
				name: string;
				/** Metadata value. Can be a string, number, or `null`. */
				value?: DifyJsonValue;
			}>;
			/** Whether to partially update metadata, keeping existing values for unspecified fields. */
			partial_update?: boolean;
		}>;
	};
	'models.list': {
		/** Type of model to retrieve. For knowledge base configuration, use `text-embedding` for embedding models or `rerank` for reranking models. */
		model_type:
			| 'text-embedding'
			| 'rerank'
			| 'llm'
			| 'tts'
			| 'speech2text'
			| 'moderation';
	};
	'pipeline.listDatasourcePlugins': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Whether to read nodes from the published pipeline version rather than the draft. */
		is_published?: boolean;
	};
	'pipeline.run': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** List of datasource objects to process. The expected item structure depends on `datasource_type`. */
		datasource_info_list: Array<
			| {
					/** Document title. Surrounding whitespace is trimmed and anything past 255 characters is cut. Defaults to `"untitled"` when omitted or blank. */
					name?: string;
					/** Use the `id` returned by the [Upload Pipeline File](https://docs.dify.ai/en/api-reference/knowledge-pipeline/upload-pipeline-file) endpoint. `related_id` is accepted as an alias. */
					reference: string;
			  }
			| {
					/** Credential for authenticating with the external platform. Managed via the Dify console. If omitted, the provider's default credential is used. */
					credential_id?: string;
					/** Page details. */
					page: {
						/** Page identifier. */
						page_id: string;
						/** Display name, used as the document name. Surrounding whitespace is trimmed and anything past 255 characters is cut. Defaults to `"untitled"` when omitted or blank. */
						page_name?: string;
						/** Page type defined by the datasource plugin (e.g., `"page"`, `"database"`). */
						type: string;
					};
					/** ID of the workspace or database in the external platform (e.g., a Notion workspace ID). */
					workspace_id: string;
			  }
			| {
					/** Used as the document name. Surrounding whitespace is trimmed and anything past 255 characters is cut. Defaults to `"untitled"` when omitted or blank. */
					title?: string;
					/** URL to crawl. */
					url: string;
			  }
			| {
					/** Storage bucket name. Required by some drive providers (e.g., S3-compatible stores); omit if the provider does not use buckets. */
					bucket?: string;
					/** File or folder ID. */
					id: string;
					/** File name. Surrounding whitespace is trimmed and anything past 255 characters is cut. Defaults to `"untitled"` when omitted or blank. */
					name?: string;
					/** Whether this entry is a single file or a folder to expand. */
					type: 'file' | 'folder';
			  }
		>;
		/** Type of the datasource. Determines which fields are expected in `datasource_info_list` items. */
		datasource_type:
			| 'local_file'
			| 'online_document'
			| 'website_crawl'
			| 'online_drive';
		/** Key-value pairs for pipeline input variables defined in the workflow. Pass `{}` if the pipeline has no input variables. */
		inputs: Record<string, DifyJsonValue>;
		/** Whether to run the published version of the pipeline instead of the current draft. Run the draft to test unpublished changes. */
		is_published: boolean;
		/** Response mode. Only `blocking` is available here: the call returns once generation finishes. On Dify Cloud a response that takes longer than about 100 seconds can be cut off by the edge proxy; Agent apps only stream and cannot be called in blocking mode. */
		response_mode: 'blocking';
		/** ID of the node to start execution from, from [List Datasource Plugins](https://docs.dify.ai/en/api-reference/knowledge-pipeline/list-datasource-plugins). */
		start_node_id: string;
	};
	'pipeline.uploadFile': {
		/** The file to upload, as one `multipart/form-data` part. Document files are capped at 15 MB by default. Self-hosted deployments adjust the limit with the `UPLOAD_FILE_SIZE_LIMIT` [environment variable](https://docs.dify.ai/en/self-host/deploy/configuration/environments). On Dify Cloud,… */
		file: FileInput;
	};
	'queryRecords.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Query record ID: the `x-query-run-id` response header of [Run Query](https://docs.dify.ai/en/api-reference/queries/run-query), or `id` from [List Query Records](https://docs.dify.ai/en/api-reference/query-records/list-query-records). */
		query_record_id: string;
	};
	'queryRecords.list': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Return only records produced by one kind of caller: `service_api` for API keys, `workflow` for workflow nodes, `agent` or `mcp` for those clients. `retrieval_test` is accepted but returns no records through this API. */
		source?: 'retrieval_test' | 'workflow' | 'service_api' | 'agent' | 'mcp';
		/** Records per page. */
		limit?: number;
	};
	'queryRecords.listConflicts': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Query record ID: the `x-query-run-id` response header of [Run Query](https://docs.dify.ai/en/api-reference/queries/run-query), or `id` from [List Query Records](https://docs.dify.ai/en/api-reference/query-records/list-query-records). */
		query_record_id: string;
		/** Cursor from the previous page's `next_cursor`. Entries are addressed by offset, so `0` starts from the first entry. */
		cursor?: string;
		/** Entries per page. */
		limit?: number;
	};
	'queryRecords.listEvidence': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Query record ID: the `x-query-run-id` response header of [Run Query](https://docs.dify.ai/en/api-reference/queries/run-query), or `id` from [List Query Records](https://docs.dify.ai/en/api-reference/query-records/list-query-records). */
		query_record_id: string;
		/** Cursor from the previous page's `next_cursor`. Entries are addressed by offset, so `0` starts from the first entry. */
		cursor?: string;
		/** Entries per page. */
		limit?: number;
	};
	'queryRecords.listMissing': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Query record ID: the `x-query-run-id` response header of [Run Query](https://docs.dify.ai/en/api-reference/queries/run-query), or `id` from [List Query Records](https://docs.dify.ai/en/api-reference/query-records/list-query-records). */
		query_record_id: string;
		/** Cursor from the previous page's `next_cursor`. Entries are addressed by offset, so `0` starts from the first entry. */
		cursor?: string;
		/** Entries per page. */
		limit?: number;
	};
	'researchTasks.cancel': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Research task ID. From [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task). */
		research_task_id: string;
	};
	'researchTasks.create': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Optional key that makes creation safe to retry. Use 8 to 255 printable ASCII characters without leading or trailing whitespace; a malformed key answers `400`. Repeating the same key and body with the same API key returns the original task, in its current state, with `202` instead of creating… */
		idempotencyKey?: string;
		/** Spend ceiling in USD. Enforced while the task runs, not at creation. The task is accepted even when the [Plan Research Task](https://docs.dify.ai/en/api-reference/research-tasks/plan-research-task) estimate exceeds it. Before each model call, the task checks the call's worst-case cost against… */
		budgetUsd?: number | null;
		/** Checked once, at creation, against the plan's estimates. A task whose estimates exceed a limit is rejected with `422`. Omitting `limits` skips these checks. Use `budgetUsd` to bound spending while the task runs. An estimate equal to its limit passes. Size these against the `estimates` from [Plan… */
		limits?: {
			/** Checked against `estimates.retrievalSteps`. */
			maxRetrievalSteps?: number | null;
			/** Checked against `estimates.scannedResources`. */
			maxScannedResources?: number | null;
			/** Checked against `estimates.toolCalls`. */
			maxToolCalls?: number | null;
			/** Checked against `estimates.latencyMs.p95`, in milliseconds. */
			timeoutMs?: number | null;
		} | null;
		/** Free-form object stored with the task and returned as `metadata`. Keys that start with `__knowledgeFs` are reserved and dropped. Include a unique value such as `client_request_id` to recognize the task if the creation response is lost. This helps you find the task. To make a retry return the… */
		metadata?: Record<string, DifyJsonValue>;
		/** Retrieval depth: `fast`, `deep`, or `research` (see [Retrieval Depth](https://docs.dify.ai/en/cloud/use-dify/knowledge-base/retrieval-settings#retrieval-depth)). Omit it to use the knowledge base's default depth, `retrieval.default_mode` in [Get Knowledge Base… */
		mode?: 'fast' | 'deep' | 'research' | null;
		/** The question. Use a nonblank query. Also limited to 16,384 UTF-8 bytes. */
		query: string;
		/** Maximum number of chunks kept after the search results are merged and reranked. Explicit values must be between 1 and 50. If omitted, uses the knowledge base's published **TOP K** setting, which can be up to 100. Higher values give the model more context and more noise. Lower values stay focused… */
		topK?: number | null;
	};
	'researchTasks.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Research task ID. From [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task). */
		research_task_id: string;
	};
	'researchTasks.list': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Tasks per page. */
		limit?: number;
	};
	'researchTasks.listPartials': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Research task ID. From [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task). */
		research_task_id: string;
		/** Opaque cursor: send the previous page's `next_cursor` unchanged. */
		cursor?: string;
		/** Entries per page. */
		limit?: number;
	};
	'researchTasks.plan': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Spend ceiling in USD to compare with the cost estimate. Sets `budget.exceeds_budget` and `budget.remaining_budget_usd` in the response. */
		budgetUsd?: number | null;
		/** Retrieval depth: `fast`, `deep`, or `research` (see [Retrieval Depth](https://docs.dify.ai/en/cloud/use-dify/knowledge-base/retrieval-settings#retrieval-depth)). Omit it to use the knowledge base's default depth, `retrieval.default_mode` in [Get Knowledge Base… */
		mode?: 'fast' | 'deep' | 'research' | null;
		/** The question. Use a nonblank query. Also limited to 16,384 UTF-8 bytes. */
		query: string;
		/** Maximum number of chunks kept after the search results are merged and reranked. Explicit values must be between 1 and 50. If omitted, uses the knowledge base's published **TOP K** setting, which can be up to 100. Higher values give the model more context and more noise. Lower values stay focused… */
		topK?: number | null;
	};
	'segments.create': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Array of chunk objects to create. */
		segments: Array<{
			/** Answer text. Required for Q&A-mode (`qa_model`) documents. */
			answer?: string;
			/** Attachment file IDs. */
			attachment_ids?: Array<string>;
			/** Chunk text content. */
			content: string;
			/** Keywords for the chunk. */
			keywords?: Array<string>;
		}>;
	};
	'segments.delete': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Chunk ID. Obtain it from [List Chunks](https://docs.dify.ai/en/api-reference/chunks/list-chunks). */
		segment_id: string;
	};
	'segments.get': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Chunk ID. Obtain it from [List Chunks](https://docs.dify.ai/en/api-reference/chunks/list-chunks). */
		segment_id: string;
	};
	'segments.list': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Page number. */
		page?: number;
		/** Number of items per page. Server caps at `100`. */
		limit?: number;
		/** Filter chunks by indexing status, e.g. `completed`, `indexing`, `error`. */
		status?: Array<string>;
		/** Search keyword. */
		keyword?: string;
	};
	'segments.update': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
		/** Document ID. Obtain it from [List Documents](https://docs.dify.ai/en/api-reference/documents/list-documents). */
		document_id: string;
		/** Chunk ID. Obtain it from [List Chunks](https://docs.dify.ai/en/api-reference/chunks/list-chunks). */
		segment_id: string;
		/** Chunk data to update. */
		segment: {
			/** Answer text for Q&A-mode (`qa_model`) documents. Omit it to keep the current answer. */
			answer?: string;
			/** Attachment file IDs. */
			attachment_ids?: Array<string>;
			/** Chunk text content. */
			content?: string;
			/** Whether the chunk is enabled. */
			enabled?: boolean;
			/** Keywords for the chunk. */
			keywords?: Array<string>;
			/** Whether to regenerate child chunks. */
			regenerate_child_chunks?: boolean;
			/** Summary content for summary index. */
			summary?: string | null;
		};
	};
	'sourceRuns.cancel': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Run ID: `id` from the response that started the run, or from [List Source Runs](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/list-source-runs). */
		run_id: string;
		/** Why you canceled the run. */
		reason?: string;
	};
	'sourceRuns.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Run ID, from the response that started the run (`id`), from [Update Source](https://docs.dify.ai/en/api-reference/sources/update-source) (`sync_workflow.id`), or from [List Source Runs](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/list-source-runs) (`id`). */
		run_id: string;
	};
	'sourceRuns.importSelected': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Run ID of a crawl preview whose `state` is `preview_ready`: `id` from [Preview Website Crawl](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/preview-website-crawl). */
		run_id: string;
		/** Repeating the same key and page set returns the run instead of importing again. Once the run has a selection, any other key or page set answers `409`. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
		/** `page_id` values from [List Crawl Preview Pages](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/list-crawl-preview-pages). Duplicates are collapsed. */
		pageIds: Array<string>;
	};
	'sourceRuns.list': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID from [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources), to list only that source's runs. Must be a UUID. */
		sourceId?: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Runs per page. */
		limit?: number;
	};
	'sourceRuns.listPreviewPages': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Run ID of a crawl preview: `id` from [Preview Website Crawl](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/preview-website-crawl), [List Source Runs](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/list-source-runs), or [Get Source… */
		run_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Pages per response. */
		limit?: number;
	};
	'sourceRuns.retry': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Run ID: `id` from the response that started the run, or from [List Source Runs](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/list-source-runs). */
		run_id: string;
	};
	'sources.create': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Connection that supplies the credentials the source reads with. It must belong to this knowledge base and be `active`. From `id` of [List Source Connections](https://docs.dify.ai/en/api-reference/sources/list-source-connections). */
		connectionId?: string | null;
		/** Provider settings and your own non-sensitive metadata. Add a unique `client_request_id` to recognize this source if the creation response is lost. It is returned with the source, but the API does not enforce uniqueness or deduplicate requests. Set `providerKind` to the connection's… */
		metadata?: Record<string, DifyJsonValue>;
		/** Display name. */
		name: string;
		/** Leave empty or omit. Only an empty list is accepted. */
		permissionScope?: Array<string>;
		/** `disabled` pauses scheduled syncs. */
		status?: 'active' | 'disabled' | null;
		/** Send `web` for a website crawl, or `connector` for an online document or online drive provider (set `metadata.providerKind`). `upload` and `object-storage` are for sources Dify fills. */
		type: 'connector' | 'object-storage' | 'upload' | 'web';
		/** Crawl root URL for `web`. `connector://<connectionId>` for `connector`, matching what Dify writes. */
		uri: string;
	};
	'sources.delete': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** Repeating the same key and request with the same API key returns the original job with `202`. Reusing the key for a different request, or from another API key, answers `409`. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
		/** `cascade` also deletes the documents the source produced. `keep` keeps them: they are hidden while the deletion job runs and come back when it completes, with `source_id` set to `null` and no longer refreshed. Before deleting with `keep`, save the IDs of files with this `source_id` from [List… */
		documents?: 'cascade' | 'keep';
		/** The source's current `version` from [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources) or [Get Source](https://docs.dify.ai/en/api-reference/sources/get-source). A stale value answers `409` and nothing changes. */
		expectedRevision: number;
	};
	'sources.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
	};
	'sources.getSyncPolicy': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
	};
	'sources.importItems': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** Repeating the same key and request from the same API key returns the original run in its current state. Use a new key for each import you start. Reusing the key on this source and `kind` with different `items` returns `409`. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
		items:
			| Array<{
					/** The provider's version tag for the page, when you have one. */
					etag?: string;
					/** `last_edited_time` of the page in [List Source Pages](https://docs.dify.ai/en/api-reference/sources/list-source-pages). */
					lastEditedTime?: string;
					/** `page_name` of the page. Becomes the document title. */
					name?: string;
					/** `page_id` of the page in [List Source Pages](https://docs.dify.ai/en/api-reference/sources/list-source-pages). */
					pageId: string;
					/** The item's identity in the source. The source matches its documents by this value, so build it the way Dify does: the compact JSON array `["<workspaceId>","<pageId>"]`. */
					providerItemId: string;
					/** `type` of the page. */
					type: string;
					/** `workspace_id` of the workspace the page is in. */
					workspaceId: string;
			  }>
			| Array<{
					/** `bucket` the file is in, from [List Source Files](https://docs.dify.ai/en/api-reference/sources/list-source-files). */
					bucket?: string;
					/** The provider's version tag for the file, when you have one. */
					etag?: string;
					/** `id` of the file in [List Source Files](https://docs.dify.ai/en/api-reference/sources/list-source-files). */
					id: string;
					/** MIME type of the file. `application/octet-stream` when omitted. */
					mimeType?: string;
					/** `name` of the file. Becomes the file name. */
					name: string;
					/** The item's identity in the source. The source matches its documents by this value, so build it the way Dify does: the compact JSON array `["<bucket>","<id>"]`, with an empty string when there is no bucket. */
					providerItemId: string;
			  }>;
		/** For a source whose `metadata.providerKind` is `online-document`. */
		kind: 'online-document-import' | 'online-drive-import';
	};
	'sources.importWebsite': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** Repeating the same key and request from the same API key returns the original run in its current state. Use a new key for each import you start. Reusing the key on this source with a different body returns `409`. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
		/** Set to `true` to delete, in the same run, the source's documents for pages not in `sourceUrls`. */
		replaceExistingSelection?: boolean;
		/** URLs to import, each listed once. Leading and trailing whitespace is trimmed. */
		sourceUrls: Array<string>;
	};
	'sources.list': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Sources per page. */
		limit?: number;
	};
	'sources.listConnections': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Cursor from the previous page's `next_cursor`. */
		cursor?: string;
		/** Connections per page. */
		limit?: number;
	};
	'sources.listFiles': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** Bucket to browse, as named by the provider. Omit it to use the bucket configured on the source. */
		bucket?: string;
		/** To open a folder, send its returned `id` as `prefix`. Do not send its display name or construct a path. Omit this parameter to use the source's configured starting location. */
		prefix?: string;
		/** A bucket's `continuation_token` from the previous response. Keep the same `prefix` and bucket selection. When no bucket was selected and the response's `bucket` is `null`, omit the `bucket` parameter. */
		continuationToken?: string;
		/** Files per bucket per response. When omitted, the source's configured value applies, or 20 if none is configured. */
		maxKeys?: number;
	};
	'sources.listPages': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** The `next_cursor` from the previous response. Treat it as an opaque string. In tree view, send it with the same `view`, `parentId`, and `limit`. */
		cursor?: string;
		/** Pages per response. */
		limit?: number;
		/** Send `tree` to list one level of the page tree: the top level, or the pages under `parentId`. Leave it out for the flat list. Among the official data source plugins, only GitHub supports tree view, from plugin version 0.4.12. On GitHub, use tree view to reach a repository's files. Both views… */
		view?: 'tree';
		/** The `page_id` of the page to expand, from an earlier tree-view response in which its `has_children` is `true`. Requires `view=tree`. Spell it in camelCase as shown, even though the matching response field is `parent_id`. */
		parentId?: string;
	};
	'sources.previewCrawl': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** Repeating the same key for the same source from the same API key returns the original run, in its current state, instead of starting another. Use a new key for each preview you mean to start. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
	};
	'sources.sync': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** Repeating the same key for the same source from the same API key returns the original run, in its current state, instead of starting another. Use a new key for each sync you mean to start. Use printable ASCII characters without leading or trailing whitespace. */
		idempotencyKey: string;
	};
	'sources.testCredentials': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
	};
	'sources.update': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** The source's current `version` from [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources) or [Get Source](https://docs.dify.ai/en/api-reference/sources/get-source). A stale value answers `409` and nothing changes. Omit it to let the last write win. */
		expectedVersion?: number | null;
		/** Keys to merge into the stored metadata. Nested objects merge; arrays are replaced. Must not contain `parameters` (use `providerParameters`) or credentials. `datasource`, `pluginId`, `provider`, `providerId`, and `providerKind` cannot change. `tenantId` is overwritten by the service. */
		metadata?: Record<string, DifyJsonValue> | null;
		/** New display name. */
		name?: string | null;
		/** Parameters defined by the selected data source. This replaces the entire stored `metadata.parameters` object, so include every value you need to keep. Values are booleans, finite numbers, or strings. Credential-like keys are rejected. If [Get… */
		providerParameters?: Record<string, DifyJsonValue> | null;
		/** New status. Set `active` or `disabled`. `error` and `syncing` are set by sync runs. `disabled` prevents new scheduled syncs and prevents this update from starting a sync. It does not cancel a sync that was already accepted. */
		status?: 'active' | 'disabled' | null;
		/** When `true`, asks for a sync run after the write. The response carries the run as `sync_workflow`, or `sync_workflow: null` when the call started none. A sync starts only when this call changes `uri`, `providerParameters`, or a `metadata` value, and the source's `status` is not `disabled`.… */
		syncAfterUpdate?: boolean | null;
		/** New URI. For `web` sources it must be an HTTP or HTTPS URL without embedded credentials. `metadata.parameters.url` is updated to match. */
		uri?: string | null;
	};
	'sources.updateSyncPolicy': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Source ID. From [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). */
		source_id: string;
		/** Seconds between scheduled syncs, from 1 hour to 30 days. Required with `mode: custom` and rejected with the other modes. */
		customIntervalSeconds?: number;
		/** Whether scheduled syncs run. Must be `false` with `mode: manual`. */
		enabled: boolean;
		/** The schedule's current `revision`, from [Get Sync Policy](https://docs.dify.ai/en/api-reference/sources/get-sync-policy). Send `0` when the source has no schedule yet. The revision also increases every time a scheduled sync starts, so read it right before updating. A stale value answers `409`… */
		expectedRevision: number;
		/** The source's current `version`, from [Get Source](https://docs.dify.ai/en/api-reference/sources/get-source) or [List Sources](https://docs.dify.ai/en/api-reference/sources/list-sources). It changes after every [Update Source](https://docs.dify.ai/en/api-reference/sources/update-source) call and… */
		expectedSourceVersion: number;
		/** `manual` turns scheduled syncs off, `interval` syncs every 24 hours, and `custom` syncs every `customIntervalSeconds`. */
		mode: 'manual' | 'interval' | 'custom';
	};
	'spaceSettings.get': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
	};
	'spaceSettings.getMigration': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** Migration ID: `migration.id` from the `202` response of [Update Knowledge Base Settings](https://docs.dify.ai/en/api-reference/settings/update-knowledge-base-settings). No other operation returns it. */
		migration_id: string;
	};
	'spaceSettings.update': {
		/** Knowledge base ID: the last segment of the Service API endpoint shown in the knowledge base's **API Access** dialog (`…/knowledge-fs/spaces/<knowledge base ID>`), and the segment after `/datasets/new/` in the address bar. */
		knowledge_base_id: string;
		/** The embedding model used to index content. Once a model is active, changing it starts a migration that re-embeds every document. Find the values with [Get Available Models](https://docs.dify.ai/en/api-reference/models/get-available-models): `text-embedding` for embedding models, `llm` for the… */
		embedding?: {
			/** Model name as the provider plugin lists it, for example `text-embedding-3-small`. */
			model: string;
			/** Plugin that provides the model, as `organization/plugin_name` (for example `langgenius/openai`). */
			pluginId: string;
			/** Provider name inside the plugin, for example `openai`. */
			provider: string;
		} | null;
		/** The current `revision` from [Get Knowledge Base Settings](https://docs.dify.ai/en/api-reference/settings/get-knowledge-base-settings). A stale value answers `409` and nothing changes. */
		expectedRevision: number;
		/** The retrieval settings a query uses: reasoning model, rerank model, score threshold, `topK`, and the depth to fall back on. */
		retrieval?: {
			/** Retrieval depth used when a query omits `mode`. See [Retrieval Depth](https://docs.dify.ai/en/cloud/use-dify/knowledge-base/retrieval-settings#retrieval-depth). */
			defaultMode: 'fast' | 'deep' | 'research';
			/** System reasoning model: used during indexing and by `research` queries. Find the values with [Get Available Models](https://docs.dify.ai/en/api-reference/models/get-available-models). */
			reasoningModel: {
				/** Model name as the provider plugin lists it. */
				model: string;
				/** Plugin that provides the model, as `organization/plugin_name`. */
				pluginId: string;
				/** Provider name inside the plugin. */
				provider: string;
			};
			/** The rerank model applied to retrieved chunks. This operation requires `enabled: true` and a non-null model. */
			rerank: {
				/** Whether retrieved chunks are reranked. */
				enabled: true;
				/** Rerank model selection. Find the values with [Get Available Models](https://docs.dify.ai/en/api-reference/models/get-available-models). */
				model: {
					/** Model name as the provider plugin lists it. */
					model: string;
					/** Plugin that provides the model, as `organization/plugin_name`. */
					pluginId: string;
					/** Provider name inside the plugin. */
					provider: string;
				};
			};
			/** Score cutoff that drops low-scoring chunks. */
			scoreThreshold:
				| {
						/** Whether the cutoff applies. When `true`, send `value`. */
						enabled: false;
						/** Where the cutoff applies. `mode-final` applies it to the final score of the depth that runs: the rerank score at `fast` and `deep`, the PageIndex score at `research`. `rerank` is the same thing under its old name. */
						stage?: 'mode-final' | 'rerank';
						/** The cutoff score. Chunks scoring below it are dropped. Higher cutoffs keep only close matches and risk returning nothing. Lower cutoffs let broader matches through. */
						value?: number | null;
				  }
				| {
						/** Whether the cutoff applies. When `true`, send `value`. */
						enabled: true;
						/** The cutoff score. Chunks scoring below it are dropped. Higher cutoffs keep only close matches and risk returning nothing. Lower cutoffs let broader matches through. */
						value: number;
						/** Where the cutoff applies. `mode-final` applies it to the final score of the depth that runs: the rerank score at `fast` and `deep`, the PageIndex score at `research`. `rerank` is the same thing under its old name. */
						stage?: 'mode-final' | 'rerank';
				  };
			/** Maximum number of chunks each search returns. Higher values give the model more context and more noise. Lower values stay focused and can miss relevant chunks. */
			topK: number;
		} | null;
	};
	'tags.bind': {
		/** IDs of the tags to bind. See [List Knowledge Type Tags](https://docs.dify.ai/en/api-reference/tags/list-knowledge-tags). Unknown tag IDs are silently ignored. */
		tag_ids: Array<string>;
		/** Knowledge base to bind the tags to. See [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). */
		target_id: string;
	};
	'tags.create': {
		/** Tag name. Must be unique within the workspace. */
		name: string;
	};
	'tags.delete': {
		/** ID of the tag to delete. See [List Knowledge Type Tags](https://docs.dify.ai/en/api-reference/tags/list-knowledge-tags). */
		tag_id: string;
	};
	'tags.list': Record<string, never>;
	'tags.listForKnowledgeBase': {
		/** Knowledge base ID, from [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). For a scoped key, [copy the ID from the Dify URL](https://docs.dify.ai/en/api-reference/guides/knowledge#knowledge-base-id). */
		dataset_id: string;
	};
	'tags.unbind': {
		/** Legacy single-tag form. Normalized into `tag_ids` server-side. Use `tag_ids` for new integrations. */
		tag_id?: string;
		/** Tag IDs to unbind. Required unless the legacy `tag_id` is provided. See [List Knowledge Type Tags](https://docs.dify.ai/en/api-reference/tags/list-knowledge-tags). */
		tag_ids?: Array<string>;
		/** Knowledge base to unbind the tags from. See [List Knowledge Bases](https://docs.dify.ai/en/api-reference/knowledge-bases/list-knowledge-bases). */
		target_id: string;
	};
	'tags.update': {
		/** New name for the tag. Must be unique within the workspace. */
		name: string;
		/** ID of the tag to rename. See [List Knowledge Type Tags](https://docs.dify.ai/en/api-reference/tags/list-knowledge-tags). */
		tag_id: string;
	};
	'workflows.getRun': {
		/** Workflow run ID, from the response or streaming events of [Run Workflow](https://docs.dify.ai/en/api-reference/workflow-runs/run-workflow), or from message metadata in Chatflow apps. */
		workflow_run_id: string;
	};
	'workflows.listLogs': {
		/** Keyword to search in logs. */
		keyword?: string;
		/** Filter by execution status. */
		status?: 'succeeded' | 'failed' | 'stopped';
		/** Page number. */
		page?: number;
		/** Number of items per page. */
		limit?: number;
		/** Filter logs created before this ISO 8601 timestamp. */
		created_at__before?: string;
		/** Filter logs created after this ISO 8601 timestamp. */
		created_at__after?: string;
		/** Filter by end user session ID. */
		created_by_end_user_session_id?: string;
		/** Filter by the creator's account email (e.g., `name@example.com`). */
		created_by_account?: string;
	};
	'workflows.run': {
		/** File list. Suitable when files need to be combined with text for input, available only when the model supports Vision capability. To attach a local file, first upload it via [Upload File](https://docs.dify.ai/en/api-reference/files/upload-file) and use the returned `id` as `upload_file_id` with… */
		files?: Array<DifyInputFileObjectInput> | null;
		/** Key-value pairs for workflow input variables. Discover the variable names and types your app expects from the `user_input_form` field of [Get App Parameters](https://docs.dify.ai/en/api-reference/applications/get-app-parameters). File-type variables take an array of file objects with `type`,… */
		inputs: Record<
			string,
			| string
			| number
			| boolean
			| Record<string, DifyJsonValue>
			| Array<DifyInputFileObjectInput>
			| null
		>;
		/** Response mode. Only `blocking` is available here: the call returns once generation finishes. On Dify Cloud a response that takes longer than about 100 seconds can be cut off by the edge proxy; Agent apps only stream and cannot be called in blocking mode. */
		response_mode?: 'blocking';
		/** End-user identifier, defined by your app and unique within it. Scopes data access: a workflow run and its files are only visible to later requests that carry the same `user`. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
	'workflows.runVersion': {
		/** Published workflow version to run. Returned in the `workflow_id` field of [Run Workflow](https://docs.dify.ai/en/api-reference/workflow-runs/run-workflow) responses and [Get Workflow Run Detail](https://docs.dify.ai/en/api-reference/workflow-runs/get-workflow-run-detail). Must reference a… */
		workflow_id: string;
		/** File list. Suitable when files need to be combined with text for input, available only when the model supports Vision capability. To attach a local file, first upload it via [Upload File](https://docs.dify.ai/en/api-reference/files/upload-file) and use the returned `id` as `upload_file_id` with… */
		files?: Array<DifyInputFileObjectInput> | null;
		/** Key-value pairs for workflow input variables. Discover the variable names and types your app expects from the `user_input_form` field of [Get App Parameters](https://docs.dify.ai/en/api-reference/applications/get-app-parameters). File-type variables take an array of file objects with `type`,… */
		inputs: Record<
			string,
			| string
			| number
			| boolean
			| Record<string, DifyJsonValue>
			| Array<DifyInputFileObjectInput>
			| null
		>;
		/** Response mode. Only `blocking` is available here: the call returns once generation finishes. On Dify Cloud a response that takes longer than about 100 seconds can be cut off by the edge proxy; Agent apps only stream and cannot be called in blocking mode. */
		response_mode?: 'blocking';
		/** End-user identifier, defined by your app and unique within it. Scopes data access: a workflow run and its files are only visible to later requests that carry the same `user`. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
	'workflows.stop': {
		/** Task ID, from the streaming events of [Run Workflow](https://docs.dify.ai/en/api-reference/workflow-runs/run-workflow), or from the `blocking` response of a run that paused. */
		task_id: string;
		/** End-user identifier, defined by your app and unique within it. Need not match the `user` that started the run; the stop applies to the task regardless of `user`. See [End User Identity](https://docs.dify.ai/en/api-reference/guides/end-user-identity). */
		user: string;
	};
};

export type DifyOperationOutputs = {
	'annotations.create': DifyAnnotationItem;
	'annotations.delete': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'annotations.getReplyJobStatus': DifyInitialAnnotationReplySettingsStatusResponse;
	'annotations.list': DifyAnnotationListResponse;
	'annotations.setReply': DifyInitialAnnotationReplySettingsResponse;
	'annotations.update': DifyAnnotationItem;
	'app.getInfo': DifyAppInfoResponse;
	'app.getMeta': DifyAppMetaResponse;
	'app.getParameters': DifyAppParametersResponse;
	'app.getWebAppSettings': DifyWebAppSettingsResponse;
	'audio.synthesize': FileOutput;
	'audio.transcribe': DifyAudioToTextResponse;
	'chat.getSuggestedQuestions': DifySuggestedQuestionsResponse;
	'chat.send': DifyChatCompletionResponse;
	'chat.stop': {
		/** Operation result. Always `success`. */
		result?: string | null;
	};
	'childChunks.create': {
		data?: DifyChildChunk | null;
	};
	'childChunks.delete': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'childChunks.list': {
		/** List of child chunks. */
		data?: Array<DifyChildChunk> | null;
		/** Number of items per page. */
		limit?: number | null;
		/** Current page number. */
		page?: number | null;
		/** Total number of child chunks. */
		total?: number | null;
		/** Total number of pages. */
		total_pages?: number | null;
	};
	'childChunks.update': {
		data?: DifyChildChunk | null;
	};
	'completions.create': DifyCompletionResponse;
	'completions.stop': {
		/** Operation result. Always `success`. */
		result?: string | null;
	};
	'conversations.delete': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.list': DifyConversationsListResponse;
	'conversations.listVariables': DifyConversationVariablesResponse;
	'conversations.rename': DifyConversationListItem;
	'conversations.updateVariable': DifyConversationVariableItem;
	'deletionJobs.get': DifyKnowledgeBaseDeletionJob;
	'deletionJobs.getBatch': DifyKnowledgeBaseDeletionBatch;
	'documentFiles.delete': DifyKnowledgeBaseDeletionAccepted;
	'documentFiles.deleteMany': DifyKnowledgeBaseDeletionBatch;
	'documentFiles.get': DifyKnowledgeBaseDocumentFile;
	'documentFiles.getChunk': DifyKnowledgeBaseChunk;
	'documentFiles.getOutline': {
		/** Internal. Not needed to read the outline. */
		artifact_hash?: string | null;
		/** When the outline was built, ISO 8601. */
		created_at?: string | null;
		/** ID of the document file the outline was built for. */
		document_asset_id?: string | null;
		/** Outline ID. */
		id?: string | null;
		/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
		knowledge_space_id?: string | null;
		/** Additional outline details. Free-form object. */
		metadata?: Record<string, DifyJsonValue> | null;
		/** Top-level headings, in document order. Nested headings are in each heading's `children`. */
		nodes?: Array<DifyKnowledgeBaseOutlineHeading> | null;
		/** Internal. Not needed to read the outline. */
		outline_version?: string | null;
		/** Internal. Not needed to read the outline. */
		parse_artifact_id?: string | null;
		/** When the outline last changed, ISO 8601. `null` when it has not changed since it was built. */
		updated_at?: string | null;
		/** The document file's `version` the outline belongs to. It does not change when a re-index rebuilds the outline, because a document file's `version` never changes. */
		version?: number | null;
	};
	'documentFiles.list': {
		/** One page of document files, ordered by document file ID, ascending. */
		data?: Array<DifyKnowledgeBaseDocumentFile> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'documentFiles.listChunks': {
		/** One page of chunks, ordered by chunk ID. */
		data?: Array<DifyKnowledgeBaseChunk> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'documentFiles.listRevisions': {
		/** One page of revisions, newest first. The newest revision is not always the `active` one. */
		data?: Array<DifyKnowledgeBaseDocumentRevision> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'documentFiles.reindex': {
		/** Bulk task ID. Poll it with [Get Bulk Task](https://docs.dify.ai/en/api-reference/indexing-tasks/get-bulk-task). */
		bulk_job_id?: string | null;
		/** One entry per distinct ID sent, in request order, followed by one entry per selected file when `all` is `true`. IDs that resolve to the same document file share one entry. */
		items?: Array<{
			/** The document file being re-indexed. `null` unless `status` is `queued`. */
			asset?: DifyKnowledgeBaseDocumentFile | null;
			/** Failure code when `status` is `failed`. `null` otherwise. */
			code?: string | null;
			/** The indexing task. `null` unless `status` is `queued`. */
			compilation_job?: {
				/** Indexing task ID. Poll it with [Get Indexing Task](https://docs.dify.ai/en/api-reference/indexing-tasks/get-indexing-task). */
				id?: string | null;
				/** Always `queued` at this point. */
				stage?: string | null;
			} | null;
			/** The ID as sent, or the document file ID for items selected by `all: true`. Set when `status` is `disabled`, `not_found`, `failed`, or `pending`. `null` for `queued` items, whose document file ID is `asset.id`. */
			document_id?: string | null;
			/** Failure message when `status` is `failed`. `null` otherwise. */
			error?: string | null;
			/** - `queued`: an indexing task was started, and `asset`, `compilation_job`, and `status_url` are set. - `disabled`: the document is disabled, so nothing was queued, and the bulk task counts it as canceled. No operation in this API enables a document. - `not_found`: no readable document file… */
			status?: string | null;
			/** Internal path of the task. Informational. Follow the task with [Get Bulk Task](https://docs.dify.ai/en/api-reference/indexing-tasks/get-bulk-task) instead. `null` unless `status` is `queued`. */
			status_url?: string | null;
		}> | null;
		/** Number of entries in `items`. */
		total?: number | null;
	};
	'documentFiles.resolve': {
		/** The document ID. Pass it to [Get Document](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document) or [List Chunks](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-chunks). */
		document_id?: string | null;
		/** The revision built from this file version. Pass it with `document_id` to [List Chunks](https://docs.dify.ai/en/api-reference/documents-and-chunks/list-chunks). */
		revision?: number | null;
	};
	'documentFiles.updateMetadata': DifyKnowledgeBaseDocument;
	'documents.createFromFile': {
		/** Batch ID for tracking indexing progress. */
		batch?: string | null;
		document?: DifyDocument | null;
	};
	'documents.createFromText': {
		/** Batch ID for tracking indexing progress. */
		batch?: string | null;
		document?: DifyDocument | null;
	};
	'documents.delete': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'documents.download': {
		/** Signed URL to download the original uploaded file. */
		url?: string | null;
	};
	'documents.downloadZip': FileOutput;
	'documents.get': {
		/** Whether the document is archived. */
		archived?: boolean | null;
		/** Average character length of chunks. */
		average_segment_length?: number | null;
		/** Unix timestamp when processing completed, `null` if not yet completed. */
		completed_at?: number | null;
		/** Unix timestamp of document creation. */
		created_at?: number | null;
		/** ID of the user who created the document. */
		created_by?: string | null;
		/** Origin of the document. `api` for API creation, `web` for UI creation. */
		created_from?: string | null;
		/** Data source details. For file uploads, this detail endpoint returns the full file object under `upload_file` (the list endpoint returns only `upload_file_id`). */
		data_source_info?: {
			/** Uploaded file details. Present when `data_source_type` is `upload_file`. */
			upload_file?: {
				/** Unix timestamp of file upload. */
				created_at?: number | null;
				/** ID of the user who uploaded the file. */
				created_by?: string | null;
				/** File extension. */
				extension?: string | null;
				/** File identifier. */
				id?: string | null;
				/** File MIME type. */
				mime_type?: string | null;
				/** Original file name. */
				name?: string | null;
				/** File size in bytes. */
				size?: number | null;
			} | null;
		} | null;
		/** How the document was uploaded. `upload_file` for file uploads, `notion_import` for Notion imports. */
		data_source_type?: string | null;
		/** Knowledge-base-level processing rule configuration. */
		dataset_process_rule?: Record<string, DifyJsonValue> | null;
		/** ID of the processing rule applied to this document. */
		dataset_process_rule_id?: string | null;
		/** Unix timestamp when the document was disabled, `null` if enabled. */
		disabled_at?: number | null;
		/** ID of the user who disabled the document, `null` if enabled. */
		disabled_by?: string | null;
		/** Display-friendly indexing status for the UI. */
		display_status?: string | null;
		/** Document chunking mode. `text_model` for standard text, `hierarchical_model` for parent-child, `qa_model` for QA pairs. */
		doc_form?: string | null;
		/** Language of the document content. */
		doc_language?: string | null;
		/** Custom metadata key-value pairs for this document. */
		doc_metadata?: Array<{
			/** Metadata field identifier. */
			id?: string | null;
			/** Metadata field name. */
			name?: string | null;
			/** Metadata field type. */
			type?: string | null;
			/** Metadata field value for this document. */
			value?: string | null;
		}> | null;
		/** Document type classification, `null` if not set. */
		doc_type?: string | null;
		/** Document-level processing rule configuration. */
		document_process_rule?: Record<string, DifyJsonValue> | null;
		/** Whether the document is enabled for retrieval. */
		enabled?: boolean | null;
		/** Error message if indexing failed, `null` otherwise. */
		error?: string | null;
		/** Number of times this document has been retrieved. */
		hit_count?: number | null;
		/** Document identifier. */
		id?: string | null;
		/** Time taken for indexing in seconds, `null` if not completed. */
		indexing_latency?: number | null;
		/** Current indexing status, e.g. `waiting`, `parsing`, `cleaning`, `splitting`, `indexing`, `completed`, `error`, `paused`. */
		indexing_status?: string | null;
		/** Document name. */
		name?: string | null;
		/** Whether the document needs summary generation. */
		need_summary?: boolean | null;
		/** Position index within the knowledge base. */
		position?: number | null;
		/** Number of chunks in the document. */
		segment_count?: number | null;
		/** Status of summary indexing, `null` if summary index is not enabled. */
		summary_index_status?: string | null;
		/** Number of tokens in the document. */
		tokens?: number | null;
		/** Unix timestamp of last update, `null` if never updated. */
		updated_at?: number | null;
	};
	'documents.getIndexingStatus': {
		/** List of indexing status entries. */
		data?: Array<{
			/** Unix timestamp when cleaning completed. */
			cleaning_completed_at?: number | null;
			/** Unix timestamp when indexing completed. */
			completed_at?: number | null;
			/** Number of chunks that have been indexed. */
			completed_segments?: number | null;
			/** Error message if indexing failed. `null` if no error. If the knowledge base's file security scan blocks a document's file, `indexing_status` is `error` and this field says why. */
			error?: string | null;
			/** Document identifier. */
			id?: string | null;
			/** Current indexing status: `waiting`, `parsing`, `cleaning`, `splitting`, `indexing`, `completed`, or `error`. */
			indexing_status?: string | null;
			/** Unix timestamp when parsing completed. */
			parsing_completed_at?: number | null;
			/** Timestamp when indexing was paused. `null` if not paused. */
			paused_at?: number | null;
			/** Unix timestamp when processing started. */
			processing_started_at?: number | null;
			/** Unix timestamp when splitting completed. */
			splitting_completed_at?: number | null;
			/** Timestamp when indexing was stopped. `null` if not stopped. */
			stopped_at?: number | null;
			/** Total number of chunks to be indexed. */
			total_segments?: number | null;
		}> | null;
	};
	'documents.list': {
		/** Array of document objects. */
		data?: Array<DifyDocument> | null;
		/** Whether more items exist on the next page. */
		has_more?: boolean | null;
		/** Number of items per page. */
		limit?: number | null;
		/** Current page number. */
		page?: number | null;
		/** Total number of matching items. */
		total?: number | null;
	};
	'documents.update': {
		/** Batch ID for tracking indexing progress. */
		batch?: string | null;
		document?: DifyDocument | null;
	};
	'documents.updateFromText': {
		/** Batch ID for tracking indexing progress. */
		batch?: string | null;
		document?: DifyDocument | null;
	};
	'documents.updateStatus': {
		/** Operation result. */
		result?: string | null;
	};
	'endUsers.get': DifyEndUserDetail;
	'feedback.list': DifyAppFeedbacksResponse;
	'feedback.submit': {
		/** Operation result. Always `success`. */
		result?: string | null;
	};
	'files.preview': FileOutput;
	'files.upload': DifyFileUploadResponse;
	'humanInput.getForm': {
		/** Unix timestamp (seconds) after which this form can no longer be submitted. */
		expiration_time?: number | null;
		/** The form's body in Markdown, with the run's variables already filled in. Place each input where its placeholder, `{{#$output.<output_variable_name>#}}`, appears. */
		form_content?: string | null;
		/** Form input field definitions. */
		inputs?: Array<{
			/** File extensions allowed when `allowed_file_types` includes `custom`, as the builder entered them, such as `.md`. Dify ignores case and the leading `.` when it checks a file against them. Present for `file` and `file-list` inputs. */
			allowed_file_extensions?: Array<string> | null;
			/** File categories the recipient may upload. Present for `file` and `file-list` inputs. Values: `image`, `document`, `audio`, `video`, `custom`. */
			allowed_file_types?: Array<string> | null;
			/** Upload methods the recipient may use. Values: `local_file`, `remote_url`. Present for `file` and `file-list` inputs. */
			allowed_file_upload_methods?: Array<string> | null;
			/** A `paragraph` input's default, as the builder configured it; `null` when it has none. Absent from other input types. To pre-fill the field, use `value` when `type` is `constant`, and `resolved_default_values[output_variable_name]` when `type` is `variable`. */
			default?: {
				/** Legacy field: the variable's path when `type` is `variable`. Use `resolved_default_values` instead. */
				selector?: Array<string> | null;
				/** `constant` for fixed text in `value`, or `variable` for a workflow variable whose value in this run is in `resolved_default_values`. */
				type?: string | null;
				/** The text to pre-fill when `type` is `constant`. When `type` is `variable`, ignore it: it isn't the run's value and is often `""`. */
				value?: string | null;
			} | null;
			/** Maximum number of files the recipient may upload. Present only for `file-list` inputs. */
			number_limits?: number | null;
			/** A `select` input's options, listed in `value`. Absent from other input types. */
			option_source?: {
				/** Legacy field. Use the options in `value`. */
				selector?: Array<string> | null;
				/** Always `constant` on this endpoint. */
				type?: string | null;
				/** The options the recipient can choose from, already resolved when the builder took them from a variable. */
				value?: Array<string> | null;
			} | null;
			/** Variable name used to reference this input's submitted value inside the workflow. Corresponds to the key in the submission `inputs` object. */
			output_variable_name?: string | null;
			/** Form input control type. Available values: `paragraph` (multi-line text input), `select` (single-choice from a list), `file` (single file upload), and `file-list` (multiple file uploads). */
			type?: string | null;
		}> | null;
		/** Each variable default's value in this run, keyed by the `paragraph` input's `output_variable_name`. Pre-fill a field from here when its `default.type` is `variable`. Constant defaults aren't included: pre-fill those from `default.value`. Values are strings; an object or list arrives as JSON… */
		resolved_default_values?: Record<string, string> | null;
		/** Available submission actions. */
		user_actions?: Array<{
			/** Visual style of the button. Available values: `primary`, `default`, `accent`, `ghost`. */
			button_style?: string | null;
			/** Identifier of the action button. Pass as `action` on [Submit Human Input Form](https://docs.dify.ai/en/api-reference/human-input/submit-human-input-form) when the recipient selects this button. */
			id?: string | null;
			/** Button label shown to the recipient. */
			title?: string | null;
		}> | null;
	};
	'humanInput.submitForm': Record<string, DifyJsonValue>;
	'indexingTasks.cancel': DifyKnowledgeBaseIndexingTask;
	'indexingTasks.get': DifyKnowledgeBaseIndexingTask;
	'indexingTasks.getBulk': {
		/** Items whose task was canceled, including documents that were disabled when the re-index was requested. */
		canceled_items?: number | null;
		/** Items that completed or were reported as `not_found`. */
		completed_items?: number | null;
		/** When the bulk task was created, ISO 8601. */
		created_at?: string | null;
		/** IDs of the failed items, as submitted to [Re-index Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/re-index-documents). They are not indexing task IDs. Map them to tasks with the `items` entries you kept from that response. */
		failed_item_ids?: Array<string> | null;
		/** Items whose task failed. */
		failed_items?: number | null;
		/** One entry per failed item. Empty when none failed. */
		failures?: Array<{
			/** The item's ID, as submitted to [Re-index Documents](https://docs.dify.ai/en/api-reference/documents-and-chunks/re-index-documents). */
			document_id?: string | null;
			/** Title of the document. `null` when unknown. */
			document_title?: string | null;
			/** Failure code. */
			error_code?: string | null;
			/** Failure message. */
			error_message?: string | null;
			/** Error details. `null` when none were recorded. */
			failure?: DifyKnowledgeBaseErrorDetails | null;
			/** ID of the item's job. `null` when none was recorded. */
			job_id?: string | null;
		}> | null;
		/** Bulk task ID. */
		id?: string | null;
		/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
		knowledge_space_id?: string | null;
		/** Aggregate state: - `running`: at least one item is still in progress. - `completed`: every item completed (reached at least `projection_built`, which comes before `published`) or was reported as `not_found`. - `failed`: every item is terminal and at least one failed. - `canceled`: every item is… */
		status?: string | null;
		/** Number of items submitted. */
		total_items?: number | null;
		/** `document_reindex` for bulk tasks from this API. `document_upload` and `document_delete` arise only from Dify operations. A deletion over this API answers with a deletion job, which is not a bulk task: follow it with [Get Deletion… */
		type?: string | null;
		/** Latest change across the bulk task and its indexing tasks, ISO 8601. */
		updated_at?: string | null;
	};
	'indexingTasks.getForDocument': DifyKnowledgeBaseDocumentIndexingTask;
	'indexingTasks.listBackground': {
		/** Tasks, newest first. With `task_ids`, the indexing tasks found, then the bulk tasks found. */
		data?: Array<DifyKnowledgeBaseBackgroundTask> | null;
		/** Cursor for older tasks, or `null` on the last page and with `task_ids`. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'indexingTasks.listForDocument': {
		/** One page of indexing tasks, oldest first. */
		data?: Array<DifyKnowledgeBaseDocumentIndexingTask> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'indexingTasks.retry': DifyKnowledgeBaseIndexingTask;
	'knowledgeBases.create': DifyDataset;
	'knowledgeBases.delete': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBases.get': DifyDataset;
	'knowledgeBases.list': {
		/** Array of knowledge base objects. */
		data?: Array<DifyDataset> | null;
		/** Whether more items exist on the next page. */
		has_more?: boolean | null;
		/** Number of items per page. */
		limit?: number | null;
		/** Current page number. */
		page?: number | null;
		/** Total number of matching items. */
		total?: number | null;
	};
	'knowledgeBases.retrieve': {
		/** The original query object. */
		query?: {
			/** The query text. */
			content?: string | null;
		} | null;
		/** List of matched retrieval records. */
		records?: Array<{
			/** Matched child chunks within the chunk, if using hierarchical indexing. */
			child_chunks?: Array<{
				/** Text content of the child chunk. */
				content?: string | null;
				/** Unique identifier of the child chunk. */
				id?: string | null;
				/** Position of the child chunk within the parent chunk. */
				position?: number | null;
				/** Similarity score of the child chunk. */
				score?: number | null;
			}> | null;
			/** Files attached to this chunk. */
			files?: Array<{
				/** File extension. */
				extension?: string | null;
				/** Attachment file identifier. */
				id?: string | null;
				/** MIME type of the file. */
				mime_type?: string | null;
				/** Original file name. */
				name?: string | null;
				/** File size in bytes. */
				size?: number | null;
				/** URL to access the attachment. */
				source_url?: string | null;
			}> | null;
			/** Similarity score. */
			score?: number | null;
			/** Matched chunk from the knowledge base. */
			segment?: {
				/** Answer content, used in Q&A mode documents. */
				answer?: string | null;
				/** Timestamp when indexing completed. `null` if not yet completed. */
				completed_at?: number | null;
				/** Text content of the chunk. */
				content?: string | null;
				/** Creation timestamp (Unix epoch in seconds). */
				created_at?: number | null;
				/** ID of the user who created the chunk. */
				created_by?: string | null;
				/** Timestamp when the chunk was disabled. `null` if enabled. */
				disabled_at?: number | null;
				/** ID of the user who disabled the chunk. `null` if enabled. */
				disabled_by?: string | null;
				/** Parent document information for the matched chunk. */
				document?: {
					/** How the document was created. */
					data_source_type?: string | null;
					/** Metadata values for the document. `null` if no metadata is configured. */
					doc_metadata?: Record<string, DifyJsonValue> | null;
					/** Document type classification. `null` if not set. */
					doc_type?: string | null;
					/** Unique identifier of the document. */
					id?: string | null;
					/** Document name. */
					name?: string | null;
				} | null;
				/** ID of the document this chunk belongs to. */
				document_id?: string | null;
				/** Whether the chunk is enabled for retrieval. */
				enabled?: boolean | null;
				/** Error message if indexing failed. `null` when no error. */
				error?: string | null;
				/** Number of times this chunk has been matched in retrieval queries. */
				hit_count?: number | null;
				/** Unique identifier of the chunk. */
				id?: string | null;
				/** Hash of the indexed content, used to detect changes. */
				index_node_hash?: string | null;
				/** ID of the index node in the vector store. */
				index_node_id?: string | null;
				/** Timestamp when indexing started. `null` if not yet started. */
				indexing_at?: number | null;
				/** Keywords associated with this chunk for keyword-based retrieval. */
				keywords?: Array<string> | null;
				/** Position of the chunk within the document. */
				position?: number | null;
				/** Signed content hash for integrity verification. */
				sign_content?: string | null;
				/** Indexing status of the chunk. */
				status?: string | null;
				/** Timestamp when indexing was stopped. `null` if not stopped. */
				stopped_at?: number | null;
				/** Token count of the chunk content. */
				tokens?: number | null;
				/** Word count of the chunk content. */
				word_count?: number | null;
			} | null;
			/** Summary content if retrieved via summary index. */
			summary?: string | null;
			/** t-SNE visualization position. */
			tsne_position?: Record<string, DifyJsonValue> | null;
		}> | null;
	};
	'knowledgeBases.update': DifyDataset;
	'logicalDocuments.delete': DifyKnowledgeBaseDeletionAccepted;
	'logicalDocuments.get': DifyKnowledgeBaseDocument;
	'logicalDocuments.list': {
		/** One page of documents, oldest first. */
		data?: Array<DifyKnowledgeBaseDocument> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'messages.list': DifyConversationHistoryResponse;
	'metadata.create': {
		/** Metadata field identifier. */
		id?: string | null;
		/** Metadata field name. */
		name?: string | null;
		/** Metadata field type. */
		type?: string | null;
	};
	'metadata.delete': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.list': {
		/** Whether built-in metadata fields are enabled for this knowledge base. */
		built_in_field_enabled?: boolean | null;
		/** List of metadata field definitions. */
		doc_metadata?: Array<{
			/** Number of documents using this metadata field. */
			count?: number | null;
			/** Metadata field identifier. */
			id?: string | null;
			/** Metadata field name. */
			name?: string | null;
			/** Metadata field type. */
			type?: string | null;
		}> | null;
	};
	'metadata.listBuiltIn': {
		/** List of system-provided metadata fields. */
		fields?: Array<{
			/** Built-in field identifier. `document_name` for the document title, `uploader` for the creator, `upload_date` for creation time, `last_update_date` for last modification time, `source` for the document origin. */
			name?: string | null;
			/** Field data type. `string` for text values, `time` for date/time values. */
			type?: string | null;
		}> | null;
	};
	'metadata.toggleBuiltIn': {
		/** Operation result. */
		result?: string | null;
	};
	'metadata.update': {
		/** Metadata field identifier. */
		id?: string | null;
		/** Metadata field name. */
		name?: string | null;
		/** Metadata field type. */
		type?: string | null;
	};
	'metadata.updateDocuments': {
		/** Operation result. */
		result?: string | null;
	};
	'models.list': {
		/** List of model providers with their available models. */
		data?: Array<{
			/** URL of the provider's small icon. */
			icon_small?: {
				/** Small icon URL. */
				en_US?: string | null;
				/** Chinese icon URL. */
				zh_Hans?: string | null;
			} | null;
			/** Dark-mode icon URLs; `null` when the provider has none. */
			icon_small_dark?: {
				en_US?: string | null;
				zh_Hans?: string | null;
			} | null;
			/** Localized display name of the provider. */
			label?: {
				/** English display name. */
				en_US?: string | null;
				/** Chinese display name. */
				zh_Hans?: string | null;
			} | null;
			/** List of available models from this provider. */
			models?: Array<{
				/** Whether the model is deprecated. */
				deprecated?: boolean | null;
				/** Supported features of the model, `null` if none. */
				features?: Array<string> | null;
				/** Where the model definition comes from. `predefined-model` for built-in models, `customizable-model` for user-configured models. */
				fetch_from?: string | null;
				/** Whether the model has invalid load-balancing configurations. */
				has_invalid_load_balancing_configs?: boolean | null;
				/** Localized display name of the model. */
				label?: {
					/** English model name. */
					en_US?: string | null;
					/** Chinese model name. */
					zh_Hans?: string | null;
				} | null;
				/** Whether load balancing is enabled for the model. */
				load_balancing_enabled?: boolean | null;
				/** Model identifier. Use this as the `embedding_model` value when creating or updating a knowledge base. */
				model?: string | null;
				/** Model-specific properties such as `context_size`. */
				model_properties?: Record<string, DifyJsonValue> | null;
				/** Type of the model, matching the `model_type` path parameter. */
				model_type?: string | null;
				/** Model availability status. `active` when ready to use. */
				status?: string | null;
			}> | null;
			/** Model provider identifier, formatted as `organization/plugin_name/provider_name` (e.g. `langgenius/openai/openai`). Legacy providers may return the bare short form (e.g. `openai`). */
			provider?: string | null;
			/** Provider status. `active` when credentials are configured and valid. */
			status?: string | null;
			/** Workspace ID the provider configuration belongs to. */
			tenant_id?: string | null;
		}> | null;
	};
	'pipeline.listDatasourcePlugins': Array<{
		/** Credentials available for authenticating with this datasource. */
		credentials?: Array<{
			/** Credential ID. Pass this as `credential_id` to [Run Datasource Node](https://docs.dify.ai/en/api-reference/knowledge-pipeline/run-datasource-node) or in per-item `credential_id` fields of [Run Pipeline](https://docs.dify.ai/en/api-reference/knowledge-pipeline/run-pipeline). */
			id?: string | null;
			/** Whether this credential is the default for the provider. */
			is_default?: boolean | null;
			/** Display name of the credential. */
			name?: string | null;
			/** Credential type defined by the datasource plugin. */
			type?: string | null;
		}> | null;
		/** Type of datasource. One of `local_file`, `online_document`, `online_drive`, `website_crawl`. */
		datasource_type?: string | null;
		/** ID of the datasource node in the pipeline workflow. Pass this as `node_id` to [Run Datasource Node](https://docs.dify.ai/en/api-reference/knowledge-pipeline/run-datasource-node), or as `start_node_id` to [Run Pipeline](https://docs.dify.ai/en/api-reference/knowledge-pipeline/run-pipeline). */
		node_id?: string | null;
		/** ID of the datasource plugin providing this node. */
		plugin_id?: string | null;
		/** Provider name registered by the datasource plugin. */
		provider_name?: string | null;
		/** Display title configured for the node. */
		title?: string | null;
		/** Pipeline input variables the caller must supply for this datasource, derived from `{{#...#}}` references in the node's datasource parameters. Each item follows the pipeline variable schema used by the workflow. */
		user_input_variables?: Array<Record<string, DifyJsonValue>> | null;
	}>;
	'pipeline.run': Record<string, DifyJsonValue>;
	'pipeline.uploadFile': {
		/** Upload timestamp in ISO 8601 format. May be `null` while the record is being created. */
		created_at?: string | null;
		/** ID of the user who uploaded the file. */
		created_by?: string | null;
		/** File extension. */
		extension?: string | null;
		/** Unique identifier of the uploaded file. */
		id?: string | null;
		/** MIME type of the file. May be `null` if the upload did not include one. */
		mime_type?: string | null;
		/** Original file name. */
		name?: string | null;
		/** File size in bytes. */
		size?: number | null;
	};
	'queryRecords.get': {
		/** When the run was recorded, ISO 8601. */
		created_at?: string | null;
		/** ID of the set of retrieved chunks the record refers to. No operation takes this ID. The chunks themselves are embedded in the `query.generate` step. `null` when the run recorded none. */
		evidence_bundle_id?: string | null;
		/** Query record ID. */
		id?: string | null;
		/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
		knowledge_space_id?: string | null;
		/** Retrieval depth of the run: `fast`, `deep`, or `research`. */
		mode?: string | null;
		/** The query text. */
		query?: string | null;
		/** Images used in the original query, when present. Omitted for text-only queries. */
		query_images?: Array<{
			/** File size in bytes, or `null` when unavailable. */
			byte_size?: number | null;
			/** Media type, or `null` when unavailable. */
			mime_type?: string | null;
			/** Always `null` in this API. */
			name?: string | null;
			/** Always `null` in this API. */
			preview_url?: string | null;
			/** ID of the image file used in the original query. */
			upload_file_id?: string | null;
		}> | null;
		/** Who produced the record: `service_api`, `workflow`, `agent`, `mcp`, or `retrieval_test`. */
		source?: string | null;
		/** Steps of the run, in execution order. */
		steps?: Array<{
			/** When the step ended, ISO 8601. `null` when not recorded. */
			ended_at?: string | null;
			/** Step details. The available keys depend on the step. Handle additional metadata keys without assuming a fixed set. */
			metadata?: {
				/** `query.route`: whether the depth decision fell back because the reasoning model's depth call failed. */
				degraded?: boolean | null;
				/** `query.route`: time the depth decision took, in milliseconds. */
				durationMs?: number | null;
				/** `query.generate`: number of events the run recorded, including internal ones. Not the number of stream events sent. */
				eventCount?: number | null;
				/** Recorded on the `query.generate` step. Find it by scanning `steps[]` for this key rather than by step name. The retrieved chunks the three list views are derived from. Citation `startOffset` and `endOffset` values are zero-based UTF-8 byte offsets in parsed document text, with an inclusive start… */
				evidenceBundle?: {
					/** When the chunks were recorded, ISO 8601. */
					createdAt?: string | null;
					/** ID of this set of retrieved chunks. */
					id?: string | null;
					/** The retrieved chunks, in the order the run ranked them. */
					items?: Array<{
						/** Where the chunk comes from. The first is the primary citation. */
						citations?: Array<{
							/** Document file ID. To find its document, pass it with `documentVersion` to [Get Document by File](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document-by-file). */
							documentAssetId?: string | null;
							/** Document file version. */
							documentVersion?: number | null;
							/** Heading path, outermost first. */
							sectionPath?: Array<string> | null;
						}> | null;
						/** Conflicts recorded on the chunk. */
						conflicts?: Array<{
							/** Why the two chunks conflict. */
							reason?: string | null;
							/** `info`, `warning`, or `blocking`. */
							severity?: string | null;
							/** Chunk ID it conflicts with. Present when known. */
							withNodeId?: string | null;
						}> | null;
						/** `status` (`fresh`, `stale`, `unknown`) and optional `observedAt`, `sourceUpdatedAt`. */
						freshness?: {
							observedAt?: string | null;
							sourceUpdatedAt?: string | null;
							status?: string | null;
						} | null;
						/** Free-form chunk metadata. */
						metadata?: Record<string, DifyJsonValue> | null;
						/** Chunk ID. */
						nodeId?: string | null;
						/** Relevance score, 0 to 1. */
						score?: number | null;
						/** Score breakdown: `final`, `retrieval`, and optional `rerank`, `freshness`. */
						scores?: {
							final?: number | null;
							freshness?: number | null;
							rerank?: number | null;
							retrieval?: number | null;
						} | null;
						/** Chunk text. */
						text?: string | null;
					}> | null;
					/** Chunks the run expected but could not use. */
					missingEvidence?: Array<{
						/** Chunk ID that was expected. Present when known. */
						expectedEvidenceId?: string | null;
						/** Free-form record metadata. */
						metadata?: Record<string, DifyJsonValue> | null;
						/** `not-retrieved`, `permission-filtered`, `stale`, `conflict`, or `unknown`. `permission-filtered`: An access check excluded the chunk. */
						reason?: string | null;
						/** What was missing. Only available here. The missing-chunks view omits it. */
						text?: string | null;
					}> | null;
					/** Query text the chunks answer. */
					query?: string | null;
					/** `answerable`, `partial`, `not-enough-evidence`, `conflict`, or `permission-limited`. */
					state?: string | null;
				} | null;
				/** `query.generate`: why the run counts as a failed query: `no-retrieval-evidence` or `low-confidence`. Present only when `queryOutcome` is `no-evidence` or `low-confidence`. These runs still complete normally. */
				failedQueryTrigger?: string | null;
				/** `query.generate`: why generation stopped: `retrieval-evidence` when chunks were found, `no-retrieval-evidence` when nothing matched. */
				finishReason?: string | null;
				/** `query.retrieve`: number of chunks the retrieval returned. */
				itemCount?: number | null;
				/** `query.generate`: classification of the run, for example `answered`. */
				queryOutcome?: string | null;
				/** `query.route`: the depth the caller asked for, or the knowledge base's default depth when the caller omitted `mode`. `selectionSource` tells the two apart. */
				requestedMode?: string | null;
				/** `query.route`: depth the run used: `fast`, `deep`, or `research`. */
				resolvedMode?: string | null;
				/** `query.route`: how the depth was chosen, for example `explicit` when the request or the default named a depth. */
				resolver?: string | null;
				/** `query.route`: where the requested depth came from: `request`, `profile-default`, or `legacy-default`. */
				selectionSource?: string | null;
			} | null;
			/** Step name. `query.route` is the depth decision and `query.generate` the answer summary. Between them the retrieval pipeline writes `query.embed`, `query.retrieve`, and `query.answer`. */
			name?: string | null;
			/** When the step started, ISO 8601. */
			started_at?: string | null;
			/** `ok`, `error`, or `skipped`. */
			status?: string | null;
		}> | null;
	};
	'queryRecords.list': {
		/** Query records, newest first. */
		data?: Array<{
			/** `true` when the run answered, `false` when it failed. Every listed run has finished, so `false` never means still running. */
			completed?: boolean | null;
			/** When the run was recorded, ISO 8601. */
			created_at?: string | null;
			/** Duration of the run in milliseconds. `null` when not recorded. */
			duration_ms?: number | null;
			/** ID of the set of retrieved chunks the record refers to. No operation takes this ID. The three chunk views take the query record ID. `null` when the run recorded none. */
			evidence_bundle_id?: string | null;
			/** How well the retrieved chunks support an answer: `answerable`, `partial`, `not-enough-evidence`, `conflict`, or `permission-limited`. `null` when the run recorded none. */
			evidence_state?: string | null;
			/** Highest final relevance score across the run's retrieved chunks, from 0 to 1. `null` when nothing was scored. */
			final_score?: number | null;
			/** Query record ID. Equals the `x-query-run-id` response header of the [Run Query](https://docs.dify.ai/en/api-reference/queries/run-query) call that produced it. */
			id?: string | null;
			/** Retrieval depth of the run: `fast`, `deep`, or `research`. */
			mode?: string | null;
			/** ID of the unresolved bad case opened on this record under **Quality** in Dify. No operation in this API takes this ID. `null` when none is open. */
			open_bad_case_id?: string | null;
			/** Models and index versions in effect during the run. Each field is `null` when not recorded. */
			profile?: {
				/** Embedding model name. */
				embedding_model?: string | null;
				/** ID of the vector space the embeddings live in. */
				embedding_vector_space_id?: string | null;
				/** ID of the index publication the run searched. Compare it across records to see whether two runs searched the same index. */
				projection_publication_id?: string | null;
				/** Version of that publication. */
				projection_version?: number | null;
				/** Reasoning model name. */
				reasoning_model?: string | null;
				/** Rerank model name. */
				rerank_model?: string | null;
				/** Revision of the knowledge base's retrieval settings at run time. */
				retrieval_profile_revision?: number | null;
			} | null;
			/** The query text. */
			query?: string | null;
			/** Images used in the original query, when present. Omitted for text-only queries. */
			query_images?: Array<{
				/** File size in bytes, or `null` when unavailable. */
				byte_size?: number | null;
				/** Media type, or `null` when unavailable. */
				mime_type?: string | null;
				/** File name. May be `null` in Service API responses. */
				name?: string | null;
				/** Preview URL. May be `null` in Service API responses; do not depend on it to display the image. */
				preview_url?: string | null;
				/** ID of the image file used in the original query. */
				upload_file_id?: string | null;
			}> | null;
			/** Number of retrieved chunks the run returned. */
			result_count?: number | null;
			/** Highest score of each kind across the run's retrieved chunks, each from 0 to 1 or `null` when not computed. */
			scores?: {
				/** Final score. */
				final?: number | null;
				/** Rerank score. */
				rerank?: number | null;
				/** Retrieval score. */
				retrieval?: number | null;
			} | null;
			/** Who produced the record: `service_api` (API key callers, including this API), `workflow` (a workflow node), `agent`, `mcp`, or `retrieval_test` (a Dify retrieval test). */
			source?: string | null;
			/** Summaries of the run's recorded steps, in execution order: each step's name, status, and candidate count when available. Call [Get Query Record](https://docs.dify.ai/en/api-reference/query-records/get-query-record) with this record's ID for step metadata, including the depth decision and answer… */
			stages?: Array<{
				/** Number of candidates the step recorded. Only Dify retrieval tests record it, so it is `null` on every other record. */
				candidate_count?: number | null;
				/** Step name, such as `query.route`, `query.embed`, `query.retrieve`, `query.answer`, or `query.generate`. */
				name?: string | null;
				/** `ok`, `error`, or `skipped`. */
				status?: string | null;
			}> | null;
		}> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'queryRecords.listConflicts': DifyKnowledgeBaseQueryRecordEntries;
	'queryRecords.listEvidence': DifyKnowledgeBaseQueryRecordEntries;
	'queryRecords.listMissing': DifyKnowledgeBaseQueryRecordEntries;
	'researchTasks.cancel': DifyKnowledgeBaseResearchTask;
	'researchTasks.create': DifyKnowledgeBaseResearchTask;
	'researchTasks.get': DifyKnowledgeBaseResearchTask;
	'researchTasks.list': {
		/** Research tasks, newest first. Each item is the same object as [Get Research Task](https://docs.dify.ai/en/api-reference/research-tasks/get-research-task). The answer is not on it. */
		data?: Array<DifyKnowledgeBaseResearchTask> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'researchTasks.listPartials': {
		/** Results in ascending `sequence`. */
		data?: Array<{
			/** The task's answer. Set only on the final result, and `null` on the retrieval checkpoint. */
			answer?: string | null;
			/** Retrieved chunks the task had collected when this result was written. An item whose document file was deleted after retrieval comes back as a placeholder: - `text` is `Evidence deleted or unavailable`. - `citations[]` keep only `documentAssetId`, `documentVersion`, and an empty `sectionPath`. -… */
			evidence_bundle?: {
				/** ISO 8601 timestamp when the bundle was written. */
				createdAt?: string | null;
				/** ID of this bundle of retrieved chunks. */
				id?: string | null;
				/** Retrieved chunks with their scores and citations, best first. */
				items?: Array<{
					/** Where the chunk comes from. At least one per item. */
					citations?: Array<{
						/** SHA-256 of the document file the citation points to. Absent when not recorded. */
						artifactHash?: string | null;
						/** Document file ID. Read the file's name with [Get Document File](https://docs.dify.ai/en/api-reference/documents-and-chunks/get-document-file). To find its document, pass it with `documentVersion` to [Get Document by… */
						documentAssetId?: string | null;
						/** The document file's `version` at retrieval time. */
						documentVersion?: number | null;
						/** Zero-based UTF-8 byte offset in the parsed document text. Exclusive end. Omitted when unavailable. */
						endOffset?: number | null;
						/** Page number, starting at 1, when the source provides page information. Omitted otherwise. */
						pageNumber?: number | null;
						/** Section headings from the document root to the cited section. */
						sectionPath?: Array<string> | null;
						/** Zero-based UTF-8 byte offset in the parsed document text. Inclusive start. Omitted when unavailable. */
						startOffset?: number | null;
					}> | null;
					/** Disagreements between this chunk and other retrieved chunks. Empty when none. */
					conflicts?: Array<{
						/** What the conflict is about. */
						reason?: string | null;
						/** `info`, `warning`, or `blocking`. */
						severity?: string | null;
						/** `nodeId` of the chunk this one conflicts with. Absent when the conflict is not tied to one chunk. */
						withNodeId?: string | null;
					}> | null;
					/** How current the cited content is. */
					freshness?: {
						/** ISO 8601 timestamp when the content was last seen. Absent when unknown. */
						observedAt?: string | null;
						/** ISO 8601 timestamp of the source's last update. Absent when unknown. */
						sourceUpdatedAt?: string | null;
						/** `fresh`, `stale`, or `unknown`. */
						status?: string | null;
					} | null;
					/** Additional item details. Carries `traceEvidenceAvailability` on placeholder items. */
					metadata?: Record<string, DifyJsonValue> | null;
					/** ID of the retrieved chunk. */
					nodeId?: string | null;
					/** Overall relevance from `0` to `1`. The same value as `scores.final`. */
					score?: number | null;
					/** Score breakdown, each from `0` to `1`. */
					scores?: {
						/** Combined score used for ranking. */
						final?: number | null;
						/** Score for how recent the source is. Absent when not computed. */
						freshness?: number | null;
						/** Score from the rerank model. Absent when reranking did not run. */
						rerank?: number | null;
						/** Score from vector and keyword search. */
						retrieval?: number | null;
					} | null;
					/** Chunk text. */
					text?: string | null;
				}> | null;
				/** Chunks the run expected but could not use. Empty when none. */
				missingEvidence?: Array<{
					/** ID of the expected chunk, when known. */
					expectedEvidenceId?: string | null;
					/** Additional details. */
					metadata?: Record<string, DifyJsonValue> | null;
					/** `not-retrieved`, `permission-filtered`, `stale`, `conflict`, or `unknown`. */
					reason?: string | null;
					/** What was missing. */
					text?: string | null;
				}> | null;
				/** The research question. */
				query?: string | null;
				/** The query text actually sent to retrieval when it differs from `query`. Absent otherwise. */
				retrievalQuery?: string | null;
				/** How well the retrieved chunks support an answer: `partial` (the retrieval checkpoint, before analysis runs), `answerable`, `not-enough-evidence`, `conflict` (sources disagree), or `permission-limited` (permissions kept some chunks out). */
				state?: string | null;
				/** ID of the run that produced the bundle, when one was recorded. A research task is not recorded as a query record, so [Get Query Record](https://docs.dify.ai/en/api-reference/query-records/get-query-record) does not take this ID. */
				traceId?: string | null;
			} | null;
			/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
			knowledge_space_id?: string | null;
			/** The research task ID. */
			research_task_job_id?: string | null;
			/** Position of the result within the task, starting at `1`. */
			sequence?: number | null;
		}> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'researchTasks.plan': {
		/** Verdict of the cost estimate against the request's `budgetUsd`. */
		budget?: {
			/** The request's `budgetUsd`. `null` when none was sent. */
			budget_usd?: number | null;
			/** `true` when `estimates.costUsd.estimated` is above `budgetUsd`. Always `false` without a budget. Advisory only: [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task) still accepts the task and cancels it when its next model call could pass the budget. */
			exceeds_budget?: boolean | null;
			/** `budgetUsd` minus the estimated cost. Negative when over budget. `null` without a budget. */
			remaining_budget_usd?: number | null;
		} | null;
		/** Work, cost, and latency estimates for the task. Compare them with the `limits` you intend to send to [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task). */
		estimates?: {
			/** Estimated share of retrieval served from cache, from `0` to `1`. */
			cacheHitProbability?: number | null;
			/** Estimated cost of the task. */
			costUsd?: {
				/** Always `USD`. */
				currency?: string | null;
				/** Point estimate in USD. */
				estimated?: number | null;
				/** Upper bound in USD. */
				max?: number | null;
				/** Lower bound in USD. */
				min?: number | null;
			} | null;
			/** Estimated model input tokens across all steps. */
			inputTokens?: number | null;
			/** Estimated end-to-end duration in milliseconds. Time the first poll of [Get Research Task](https://docs.dify.ai/en/api-reference/research-tasks/get-research-task) from `p50`. */
			latencyMs?: {
				/** Median estimate. */
				p50?: number | null;
				/** 95th-percentile estimate. This is the value checked against `limits.timeoutMs`. */
				p95?: number | null;
			} | null;
			/** Estimated model output tokens across all steps. */
			outputTokens?: number | null;
			/** Estimated retrieval rounds. Checked against `limits.maxRetrievalSteps`. */
			retrievalSteps?: number | null;
			/** Estimated documents and sections read. Checked against `limits.maxScannedResources`. */
			scannedResources?: number | null;
			/** Estimated tool invocations. Checked against `limits.maxToolCalls`. */
			toolCalls?: number | null;
			/** `inputTokens` plus `outputTokens`. */
			totalTokens?: number | null;
			/** Ranges behind the point estimates. [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task) checks the point estimates, not these ranges. */
			workBounds?: {
				/** Estimated, minimum, and maximum number of model calls. */
				modelCalls?: {
					/** Point estimate. */
					estimated?: number | null;
					/** Upper bound. */
					max?: number | null;
					/** Lower bound. */
					min?: number | null;
				} | null;
				/** Estimated, minimum, and maximum number of documents and sections opened. */
				openedResources?: {
					/** Point estimate. */
					estimated?: number | null;
					/** Upper bound. */
					max?: number | null;
					/** Lower bound. */
					min?: number | null;
				} | null;
				/** Estimated, minimum, and maximum number of retrieval rounds. */
				retrievalSteps?: {
					/** Point estimate. */
					estimated?: number | null;
					/** Upper bound. */
					max?: number | null;
					/** Lower bound. */
					min?: number | null;
				} | null;
			} | null;
		} | null;
		/** Internal ID of the knowledge base. Not the knowledge base ID in the path. */
		knowledge_space_id?: string | null;
		/** The question with surrounding whitespace removed. */
		query?: string | null;
		/** How the search would be run. */
		retrieval_plan?: {
			/** Candidates taken from vector search. */
			dense_top_k?: number | null;
			/** Candidates taken from keyword search. */
			fts_top_k?: number | null;
			/** Candidates kept after merging vector and keyword results. */
			fusion_limit?: number | null;
			/** Detected language of the question: `cjk`, `latin`, `mixed-cjk-latin`, or `other`. */
			query_language?: string | null;
			/** The `mode` from the request, or the knowledge base's default depth when omitted: `fast`, `deep`, or `research`. */
			requested_mode?: string | null;
			/** Candidates passed to the rerank model. */
			rerank_candidate_limit?: number | null;
			/** The depth that would run: `fast`, `deep`, or `research`. Send the same `mode` to [Create Research Task](https://docs.dify.ai/en/api-reference/research-tasks/create-research-task). A different depth there checks your `limits` against different estimates. */
			resolved_mode?: string | null;
			/** Version of the retrieval strategy that built this plan. */
			strategy_version?: string | null;
			/** Maximum number of chunks kept after the search results are merged and reranked. */
			top_k?: number | null;
		} | null;
		/** Per-step estimates, in execution order. */
		steps?: Array<{
			/** Estimated cost of the step in USD. */
			estimatedCostUsd?: number | null;
			/** Estimated model input tokens. */
			estimatedInputTokens?: number | null;
			/** Estimated duration in milliseconds. */
			estimatedLatencyMs?: number | null;
			/** Estimated model output tokens. */
			estimatedOutputTokens?: number | null;
			/** Estimated tool invocations. */
			estimatedToolCalls?: number | null;
			/** Step name. `plan`, `retrieve`, `analyze`, and `generate` always appear, in that order. `inspect` follows `plan` when the retrieval strategy reads document outlines. */
			name?: string | null;
		}> | null;
		/** Version of the estimator. */
		strategy_version?: string | null;
	};
	'segments.create': {
		/** List of created chunks. */
		data?: Array<DifySegment> | null;
		/** Document chunking mode used by this document. */
		doc_form?: string | null;
	};
	'segments.delete': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'segments.get': {
		data?: DifySegment | null;
		/** Document chunking mode used by this document. */
		doc_form?: string | null;
	};
	'segments.list': {
		/** List of chunks. */
		data?: Array<DifySegment> | null;
		/** Document chunking mode used by this document. */
		doc_form?: string | null;
		/** Whether more items exist on the next page. */
		has_more?: boolean | null;
		/** Number of items per page. */
		limit?: number | null;
		/** Current page number. */
		page?: number | null;
		/** Total number of matching chunks. */
		total?: number | null;
	};
	'segments.update': {
		data?: DifySegment | null;
		/** Document chunking mode used by this document. */
		doc_form?: string | null;
	};
	'sourceRuns.cancel': DifyKnowledgeBaseSourceRun;
	'sourceRuns.get': DifyKnowledgeBaseSourceRun;
	'sourceRuns.importSelected': DifyKnowledgeBaseSourceRun;
	'sourceRuns.list': {
		/** Runs on this page. */
		data?: Array<DifyKnowledgeBaseSourceRun> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'sourceRuns.listPreviewPages': {
		/** Crawled pages, ordered by `page_id`. */
		data?: Array<{
			/** Page description. `null` when the page has none. */
			description?: string | null;
			/** Always `null` for crawl previews. */
			etag?: string | null;
			/** Page ID. Pass it in `pageIds` to [Import Selected Pages](https://docs.dify.ai/en/api-reference/source-syncs-and-imports/import-selected-pages). */
			page_id?: string | null;
			/** URL the page was crawled from. */
			source_url?: string | null;
			/** Page title. `null` when the page has none. */
			title?: string | null;
		}> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'sourceRuns.retry': DifyKnowledgeBaseSourceRun;
	'sources.create': DifyKnowledgeBaseSource;
	'sources.delete': {
		/** Always `null` for source deletions. */
		document_title?: string | null;
		/** The deletion job. `target_type` is `source`, and `mode` echoes `documents`. */
		job?: DifyKnowledgeBaseDeletionJob | null;
		/** URL of the deletion job in this API: absolute when the deployment sets `SERVICE_API_URL`, otherwise a path that starts with `/v1/`. The same value is sent in the `Location` response header. */
		status_url?: string | null;
	};
	'sources.get': DifyKnowledgeBaseSource;
	'sources.getSyncPolicy': DifyKnowledgeBaseSyncPolicy;
	'sources.importItems': DifyKnowledgeBaseSourceRun;
	'sources.importWebsite': DifyKnowledgeBaseSourceRun;
	'sources.list': {
		/** Sources on this page. */
		data?: Array<DifyKnowledgeBaseSource> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'sources.listConnections': {
		/** One page of connections, oldest first. */
		data?: Array<DifyKnowledgeBaseSourceConnection> | null;
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
	};
	'sources.listFiles': {
		/** Buckets in the response. */
		buckets?: Array<{
			/** Bucket name. `null` when the provider has no bucket concept. For another page, keep the request's bucket selection; if none was selected and this value is `null`, omit `bucket`. */
			bucket?: string | null;
			/** Pass as `continuationToken` for the next page of this bucket. `null` on the last page. */
			continuation_token?: string | null;
			/** Files and folders in this page. */
			files?: Array<{
				/** Provider file ID. */
				id?: string | null;
				/** File or folder name. */
				name?: string | null;
				/** Size in bytes. `null` for folders and when the provider does not report it. */
				size?: number | null;
				/** Provider-defined entry kind, for example `file` or `folder`. */
				type?: string | null;
			}> | null;
			/** `true` when more files follow. Page with `continuation_token`. */
			is_truncated?: boolean | null;
		}> | null;
	};
	'sources.listPages': {
		/** Cursor for the next page, or `null` on the last page. Send it back as `cursor`. */
		next_cursor?: string | null;
		/** Provider workspaces the credentials can see. */
		workspaces?: Array<{
			/** Pages on this response page. */
			pages?: Array<{
				/** Whether the page can be expanded in tree view: pass its `page_id` as `parentId`. A `true` page can still come back empty, such as the Issues of a repository with no issues. `null` when the provider doesn't report it. */
				has_children?: boolean | null;
				/** Last edit time in the provider's format. Treat it as an opaque string. */
				last_edited_time?: string | null;
				/** Provider page ID. */
				page_id?: string | null;
				/** Page title. */
				page_name?: string | null;
				/** Provider ID of the parent page. `null` at the top level. */
				parent_id?: string | null;
				/** Provider-defined page kind, for example `page` or `database`. */
				type?: string | null;
			}> | null;
			/** Pages in the workspace, or `null` when the provider doesn't report a count. In tree view, GitHub counts the requested level, except under Issues and Pull requests, where it counts only the pages in this response. To tell whether more pages remain, check `next_cursor`. */
			total?: number | null;
			/** Provider workspace ID. `null` when the provider has no workspace concept. */
			workspace_id?: string | null;
			/** Provider workspace name. */
			workspace_name?: string | null;
		}> | null;
	};
	'sources.previewCrawl': DifyKnowledgeBaseSourceRun;
	'sources.sync': DifyKnowledgeBaseSourceRun;
	'sources.testCredentials': {
		/** `failure.code` when `valid` is `false`. Otherwise `null`. `SOURCE_CREDENTIAL_TEST_FAILED` here means the provider rejected the credentials. */
		code?: string | null;
		/** `failure.message` when `valid` is `false`, and `null` otherwise. The text is fixed for the failure's `category` or `code`, never the provider's own reason. */
		error?: string | null;
		/** Error details when `valid` is `false`, or `null` when the provider gave no reason. `null` when `valid` is `true`. `stage` is `credential-test`. */
		failure?: DifyKnowledgeBaseErrorDetails | null;
		/** `true` when the provider accepted the credentials. */
		valid?: boolean | null;
	};
	'sources.update': DifyKnowledgeBaseSource;
	'sources.updateSyncPolicy': DifyKnowledgeBaseSyncPolicy;
	'spaceSettings.get': DifyKnowledgeBaseSettings;
	'spaceSettings.getMigration': DifyKnowledgeBaseSettingsMigration;
	'spaceSettings.update':
		| {
				/** Always `null` here: no migration started. */
				migration?: Record<string, DifyJsonValue> | null;
				settings?: DifyKnowledgeBaseSettings | null;
		  }
		| {
				/** The migration this change started. Follow it with [Get Settings Migration](https://docs.dify.ai/en/api-reference/settings/get-settings-migration). */
				migration?: DifyKnowledgeBaseSettingsMigration | null;
				settings?: DifyKnowledgeBaseSettings | null;
		  };
	'tags.bind': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'tags.create': {
		/** Number of knowledge bases bound to this tag. */
		binding_count?: string | null;
		/** Tag identifier. */
		id?: string | null;
		/** Tag display name. */
		name?: string | null;
		/** Tag type. Always `knowledge` for knowledge base tags. */
		type?: string | null;
	};
	'tags.delete': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'tags.list': Array<{
		/** Number of knowledge bases bound to this tag. */
		binding_count?: string | null;
		/** Tag identifier. */
		id?: string | null;
		/** Tag display name. */
		name?: string | null;
		/** Tag type. Always `knowledge` for knowledge base tags. */
		type?: string | null;
	}>;
	'tags.listForKnowledgeBase': {
		/** List of tags bound to this knowledge base. */
		data?: Array<{
			/** Tag identifier. */
			id?: string | null;
			/** Tag display name. */
			name?: string | null;
		}> | null;
		/** Total number of tags bound to this knowledge base. */
		total?: number | null;
	};
	'tags.unbind': {
		/** Dify accepted the call; it answered with no body. */
		success: true;
	};
	'tags.update': {
		/** Number of knowledge bases bound to this tag. */
		binding_count?: string | null;
		/** Tag identifier. */
		id?: string | null;
		/** Tag display name. */
		name?: string | null;
		/** Tag type. Always `knowledge` for knowledge base tags. */
		type?: string | null;
	};
	'workflows.getRun': DifyWorkflowRunDetailResponse;
	'workflows.listLogs': DifyWorkflowLogsResponse;
	'workflows.run': DifyWorkflowBlockingResponse;
	'workflows.runVersion': DifyWorkflowBlockingResponse;
	'workflows.stop': {
		/** Operation result. Always `success`. */
		result?: string | null;
	};
};
