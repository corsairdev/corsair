// Generated from Perplexity's OpenAPI 1.0.0 (docs.perplexity.ai/openapi.json). Run the Perplexity generator (corsair-brain kits/plugin-gen/perplexity) to update.
import type { FileInput, FileOutput } from 'corsair/http';

// `unknown` marks values Perplexity's spec leaves open (free-form maps such as metadata and tool parameters, and fields with no declared type): the spec gives no narrower type, so none is invented here.
type In_AllowedToolCallers = Array<'direct' | 'programmatic'>;
type In_ApprovalFilter = {
	tool_names?: Array<string> | null;
	read_only?: boolean | null;
};
type In_ApprovalFilters = {
	always?: In_ApprovalFilter | null;
	never?: In_ApprovalFilter | null;
};
type In_AskFetchUrlTool = {
	max_urls?: number;
	type: 'fetch_url';
	filters?: {
		snapshot_as_of?: string;
	};
	allowed_callers?: In_AllowedToolCallers;
};
type In_AskFileSearchTool = {
	allowed_callers?: In_AllowedToolCallers;
	type: 'file_search';
	namespaces?: Array<
		| string
		| {
				namespace: string;
				permission?: 'read';
		  }
	>;
	vector_store_ids?: Array<string>;
	max_num_results?: number;
	filters?: { [key: string]: unknown };
	ranking_options?: In_FileSearchRankingOptions;
};
type In_AskFinanceSearchTool = {
	type: 'finance_search';
	allowed_callers?: In_AllowedToolCallers;
};
type In_AskFunctionCallInput = {
	arguments: string;
	call_id: string;
	name: string;
	thought_signature?: string;
	type: 'function_call';
	caller?: In_ProgramToolCaller;
};
type In_AskFunctionCallOutputInput = {
	id?: string | null;
	call_id: string;
	name?: string;
	output:
		| string
		| Array<In_FunctionCallOutputTextPart | In_FunctionCallOutputImagePart>;
	status?: ('in_progress' | 'completed' | 'incomplete') | null;
	thought_signature?: string;
	type: 'function_call_output';
	caller?: In_ProgramToolCaller;
};
type In_AskFunctionTool = {
	description: string;
	name: string;
	parameters?: { [key: string]: unknown };
	strict?: boolean;
	type: 'function';
	allowed_callers?: In_AllowedToolCallers;
	output_schema?: { [key: string]: unknown };
};
type In_AskImageSearchTool = {
	type: 'image_search';
	max_results?: number;
	filters?: In_ImageSearchFilters;
	allowed_callers?: In_AllowedToolCallers;
};
type In_AskInputMessage = {
	content: In_InputContent;
	role: 'user' | 'assistant' | 'system' | 'developer';
	type: 'message';
};
type In_AskPeopleSearchTool = {
	type: 'people_search';
	max_tokens?: number;
	max_tokens_per_page?: number;
	allowed_callers?: In_AllowedToolCallers;
};
type In_AskWebSearchTool = {
	filters?: In_WebSearchFilters;
	search_type?: 'web' | 'fast';
	max_results?: number;
	max_tokens?: number;
	max_tokens_per_page?: number;
	type: 'web_search';
	user_location?: In_ToolUserLocation;
	allowed_callers?: In_AllowedToolCallers;
};
type In_BrowserTool = {
	type: 'browser';
	allowed_callers?: In_AllowedToolCallers;
};
type In_BuiltinSkill = {
	type: 'builtin';
	name: 'office' | 'office/docx' | 'office/pdf' | 'office/pptx' | 'office/xlsx';
};
type In_ChildAgentConfig = {
	model?: string;
	instructions?: string;
	tools?: Array<'web_search' | 'fetch_url' | 'sandbox' | 'finance_search'>;
	reasoning_effort?:
		| 'none'
		| 'minimal'
		| 'low'
		| 'medium'
		| 'high'
		| 'xhigh'
		| 'max';
	max_steps?: number;
	max_output_tokens?: number;
};
type In_ChoiceQuestion = {
	type: 'choice';
	instructions?: string | { [key: string]: unknown } | Array<unknown> | null;
	criteria: {
		[key: string]: string | { [key: string]: unknown } | Array<unknown> | null;
	};
};
type In_ConnectorTool = {
	type: 'connector';
	id: string;
	server_label: string;
	server_description?: string;
	allowed_tools?: Array<string>;
	require_approval?: In_RequireApproval;
};
type In_ContextCriteriaOutcomes = {
	true?: string;
	false?: string;
};
type In_ContextCriteriaQuestion = {
	instructions: string;
	type: 'noul';
	criteria?: In_ContextCriteriaOutcomes;
};
type In_ContextHighlights = {
	query: string;
	max_tokens_per_url?: number;
	subqueries?: Array<string>;
};
type In_ContextMarkdownOptions = {
	inline_links?: boolean;
};
type In_CustomSkill = {
	type: 'custom';
	id: string;
	version?: string;
};
type In_Date = string;
type In_DateFilters = {
	last_updated_after_filter?: In_Date;
	last_updated_before_filter?: In_Date;
	search_after_date_filter?: In_Date;
	search_before_date_filter?: In_Date;
	search_recency_filter?: In_SearchRecencyFilter;
};
type In_FetchUrlTool = {
	max_urls?: number;
	type: 'fetch_url';
	filters?: {
		snapshot_as_of?: string;
	};
	allowed_callers?: In_AllowedToolCallers;
};
type In_FileSearchHybridSearch = {
	dense_weight?: number;
	lexical_weight?: number;
	embedding_weight?: number;
	text_weight?: number;
};
type In_FileSearchNamespace = string | In_FileSearchNamespaceObject;
type In_FileSearchNamespaceObject = {
	namespace: string;
	permission?: In_FileSearchPermission;
};
type In_FileSearchPermission = 'read' | 'read_write';
type In_FileSearchRankingOptions = {
	ranker?: string;
	score_threshold?: number;
	hybrid_search?: In_FileSearchHybridSearch;
};
type In_FileSearchTool = {
	allowed_callers?: In_AllowedToolCallers;
	type: 'file_search';
	namespaces?: Array<In_FileSearchNamespace>;
	vector_store_ids?: Array<string>;
	max_num_results?: number;
	filters?: { [key: string]: unknown };
	ranking_options?: In_FileSearchRankingOptions;
};
type In_FinanceSearchTool = {
	type: 'finance_search';
	allowed_callers?: In_AllowedToolCallers;
};
type In_FunctionCallInput = {
	arguments: string;
	call_id: string;
	name: string;
	thought_signature?: string;
	type: 'function_call';
	caller?: In_ProgramToolCaller;
};
type In_FunctionCallOutputImagePart = {
	detail?: ('low' | 'high' | 'auto') | null;
	image_url: string;
	type: 'input_image';
};
type In_FunctionCallOutputInput = {
	id?: string | null;
	call_id: string;
	name?: string;
	output:
		| string
		| Array<In_FunctionCallOutputTextPart | In_FunctionCallOutputImagePart>;
	status?: ('in_progress' | 'completed' | 'incomplete') | null;
	thought_signature?: string;
	type: 'function_call_output';
	caller?: In_ProgramToolCaller;
};
type In_FunctionCallOutputTextPart = {
	text: string;
	type: 'input_text';
};
type In_FunctionTool = {
	description: string;
	name: string;
	parameters?: { [key: string]: unknown };
	strict?: boolean;
	type: 'function';
	allowed_callers?: In_AllowedToolCallers;
	output_schema?: { [key: string]: unknown };
};
type In_ImageSearchFilters = {
	domain_filter?: Array<string>;
	format_filter?: Array<'bmp' | 'gif' | 'jpeg' | 'png' | 'webp' | 'svg'>;
	safe_search?: boolean;
};
type In_ImageSearchTool = {
	type: 'image_search';
	max_results?: number;
	filters?: In_ImageSearchFilters;
	allowed_callers?: In_AllowedToolCallers;
};
type In_InlineSkill = {
	type: 'inline';
	name: string;
	description: string;
	instructions: string;
};
type In_Input = string | Array<In_InputItem>;
type In_InputContent = string | Array<In_InputContentPart>;
type In_InputContentPart = {
	image_url?: string;
	text?: string;
	prompt_cache_breakpoint?: In_PromptCacheBreakpoint;
	type: 'input_text' | 'input_image' | 'input_file';
	filename?: string;
	file_data?: string;
	file_url?: string;
};
type In_InputItem =
	| In_InputMessage
	| In_FunctionCallOutputInput
	| In_FunctionCallInput
	| In_McpApprovalResponseInput
	| In_McpApprovalRequestInput
	| In_McpCallInput
	| In_McpListToolsInput
	| In_ProgramOutputItem
	| In_ProgramResultOutputItem;
type In_InputMessage = {
	content: In_InputContent;
	role: 'user' | 'assistant' | 'system' | 'developer';
	type: 'message';
};
type In_JSONSchemaFormat = {
	description?: string;
	name?: string;
	schema: { [key: string]: unknown };
	strict?: boolean;
};
type In_LocateQuestion = {
	type: 'locate';
	instructions: string;
};
type In_McpApprovalRequestInput = {
	type: 'mcp_approval_request';
	id: string;
	server_label: string;
	connector_id?: string;
	name: string;
	arguments: string;
	thought_signature?: string;
};
type In_McpApprovalResponseInput = {
	type: 'mcp_approval_response';
	approval_request_id: string;
	approve: boolean;
	reason?: string | null;
	id?: string | null;
};
type In_McpCallInput = {
	type: 'mcp_call';
	id: string;
	server_label: string;
	connector_id?: string;
	name: string;
	arguments: string;
	output?: string;
	error?: string | null;
	approval_request_id?: string | null;
};
type In_McpListToolsInput = {
	type: 'mcp_list_tools';
	id?: string;
	server_label?: string;
	tools?: Array<In_McpToolDef>;
	error?: string | null;
};
type In_McpTool = {
	type: 'mcp';
	server_label: string;
	server_url: string;
	authorization?: string;
	headers?: { [key: string]: string };
	allowed_tools?: Array<string>;
	defer_loading?: boolean;
	require_approval?: In_RequireApproval;
	allowed_callers?: In_AllowedToolCallers;
};
type In_McpToolDef = {
	name: string;
	description?: string;
	input_schema: { [key: string]: unknown };
	annotations?:
		| ({
				read_only?: boolean;
		  } & { [key: string]: unknown })
		| null;
};
type In_MonitorAgentFiltersRequest = {
	freshness?: Array<In_MonitorFreshness>;
	include_domains?: Array<string>;
	exclude_domains?: Array<string>;
};
type In_MonitorAgentProfileReference = {
	type: 'custom';
	id: string;
	version?: string;
};
type In_MonitorAgentTargetRequest = {
	type: 'agent';
	input: string;
	effort?: string;
	profile?: In_MonitorAgentProfileReference;
	filters?: In_MonitorAgentFiltersRequest;
};
type In_MonitorCronScheduleRequest = {
	type: 'cron';
	cron: string;
	timezone?: string;
};
type In_MonitorEventType =
	| 'monitor.changes.detected'
	| 'monitor.run.completed'
	| 'monitor.paused'
	| 'monitor.created';
type In_MonitorFreshness = 'published' | 'updated';
type In_MonitorIntervalScheduleRequest = {
	type: 'interval';
	interval: string;
};
type In_MonitorJudgeRequest = {
	threshold?: number;
};
type In_MonitorMetadata = { [key: string]: string };
type In_MonitorPageTargetRequest = {
	type: 'page';
	url: string;
	judge?: In_MonitorJudgeRequest;
};
type In_MonitorScheduleRequest =
	| In_MonitorIntervalScheduleRequest
	| In_MonitorCronScheduleRequest;
type In_MonitorSearchFiltersRequest = {
	freshness?: Array<In_MonitorFreshness>;
	include_domains?: Array<string>;
	exclude_domains?: Array<string>;
};
type In_MonitorSearchTargetRequest = {
	type: 'search';
	query: string;
	max_results?: number;
	filters?: In_MonitorSearchFiltersRequest;
	judge?: In_MonitorJudgeRequest;
};
type In_MonitorTargetRequest =
	| In_MonitorSearchTargetRequest
	| In_MonitorPageTargetRequest
	| In_MonitorAgentTargetRequest;
type In_MonitorTargets = Array<In_MonitorTargetRequest>;
type In_MonitorWebhookRequest = {
	url: string;
	events?: Array<In_MonitorEventType>;
	secret?: In_MonitorWebhookSecret;
} | null;
type In_MonitorWebhookSecret = string;
type In_MultiAgentConfig = In_ChildAgentConfig & {
	enabled: boolean;
	max_concurrent_agents?: number;
	max_agents?: number;
	predefined_agents?: Array<In_PredefinedAgent>;
};
type In_NoulCriteria = {
	true?: string | { [key: string]: unknown } | Array<unknown> | null;
	false?: string | { [key: string]: unknown } | Array<unknown> | null;
} | null;
type In_NoulQuestion = {
	type: 'noul';
	instructions?: string | { [key: string]: unknown } | Array<unknown> | null;
	criteria?: In_NoulCriteria;
};
type In_OrchestratorChatChatCompletionAllowedTools = {
	mode: 'auto' | 'required';
	tools: Array<{ [key: string]: unknown }>;
};
type In_OrchestratorChatChatCompletionAllowedToolsChoice = {
	type: 'allowed_tools';
	allowed_tools: In_OrchestratorChatChatCompletionAllowedTools;
};
type In_OrchestratorChatChatCompletionMessageCustomToolCall = {
	id: string;
	type: 'custom';
	custom: {
		name: string;
		input: string;
	};
};
type In_OrchestratorChatChatCompletionMessageToolCall = {
	id: string;
	type: 'function';
	function: {
		name: string;
		arguments: string;
	};
};
type In_OrchestratorChatChatCompletionMessageToolCalls = Array<
	| In_OrchestratorChatChatCompletionMessageToolCall
	| In_OrchestratorChatChatCompletionMessageCustomToolCall
>;
type In_OrchestratorChatChatCompletionNamedToolChoice = {
	type: 'function';
	function: {
		name: string;
	};
};
type In_OrchestratorChatChatCompletionNamedToolChoiceCustom = {
	type: 'custom';
	custom: {
		name: string;
	};
};
type In_OrchestratorChatChatCompletionRequestAssistantMessage = {
	content?:
		| (
				| string
				| Array<In_OrchestratorChatChatCompletionRequestAssistantMessageContentPart>
		  )
		| null;
	reasoning_content?: string;
	refusal?: string | null;
	role: 'assistant';
	name?: string;
	audio?: {
		id: string;
	} | null;
	tool_calls?: In_OrchestratorChatChatCompletionMessageToolCalls;
};
type In_OrchestratorChatChatCompletionRequestAssistantMessageContentPart =
	| In_OrchestratorChatChatCompletionRequestMessageContentPartText
	| In_OrchestratorChatChatCompletionRequestMessageContentPartRefusal;
type In_OrchestratorChatChatCompletionRequestDeveloperMessage = {
	content:
		| string
		| Array<In_OrchestratorChatChatCompletionRequestMessageContentPartText>;
	role: 'developer';
	name?: string;
};
type In_OrchestratorChatChatCompletionRequestFunctionMessage = {
	role: 'function';
	content: string | null;
	name: string;
};
type In_OrchestratorChatChatCompletionRequestMessage =
	| In_OrchestratorChatChatCompletionRequestDeveloperMessage
	| In_OrchestratorChatChatCompletionRequestSystemMessage
	| In_OrchestratorChatChatCompletionRequestUserMessage
	| In_OrchestratorChatChatCompletionRequestAssistantMessage
	| In_OrchestratorChatChatCompletionRequestToolMessage
	| In_OrchestratorChatChatCompletionRequestFunctionMessage;
type In_OrchestratorChatChatCompletionRequestMessageContentPartAudio = {
	type: 'input_audio';
	input_audio: {
		data: string;
		format: 'wav' | 'mp3';
	};
	prompt_cache_breakpoint?: In_OrchestratorChatPromptCacheBreakpointParam;
};
type In_OrchestratorChatChatCompletionRequestMessageContentPartFile = {
	type: 'file';
	file: {
		filename?: string;
		file_data?: string;
		file_id?: string;
	};
	prompt_cache_breakpoint?: In_OrchestratorChatPromptCacheBreakpointParam;
};
type In_OrchestratorChatChatCompletionRequestMessageContentPartImage = {
	type: 'image_url';
	image_url: {
		url: string;
		detail?: 'auto' | 'low' | 'high';
	};
	prompt_cache_breakpoint?: In_OrchestratorChatPromptCacheBreakpointParam;
};
type In_OrchestratorChatChatCompletionRequestMessageContentPartRefusal = {
	type: 'refusal';
	refusal: string;
};
type In_OrchestratorChatChatCompletionRequestMessageContentPartText = {
	type: 'text';
	text: string;
	prompt_cache_breakpoint?: In_OrchestratorChatPromptCacheBreakpointParam;
};
type In_OrchestratorChatChatCompletionRequestSystemMessage = {
	content:
		| string
		| Array<In_OrchestratorChatChatCompletionRequestSystemMessageContentPart>;
	role: 'system';
	name?: string;
};
type In_OrchestratorChatChatCompletionRequestSystemMessageContentPart =
	In_OrchestratorChatChatCompletionRequestMessageContentPartText;
type In_OrchestratorChatChatCompletionRequestToolMessage = {
	role: 'tool';
	content:
		| string
		| Array<In_OrchestratorChatChatCompletionRequestToolMessageContentPart>;
	tool_call_id: string;
};
type In_OrchestratorChatChatCompletionRequestToolMessageContentPart =
	In_OrchestratorChatChatCompletionRequestMessageContentPartText;
type In_OrchestratorChatChatCompletionRequestUserMessage = {
	content:
		| string
		| Array<In_OrchestratorChatChatCompletionRequestUserMessageContentPart>;
	role: 'user';
	name?: string;
};
type In_OrchestratorChatChatCompletionRequestUserMessageContentPart =
	| In_OrchestratorChatChatCompletionRequestMessageContentPartText
	| In_OrchestratorChatChatCompletionRequestMessageContentPartImage
	| In_OrchestratorChatChatCompletionRequestMessageContentPartAudio
	| In_OrchestratorChatChatCompletionRequestMessageContentPartFile;
type In_OrchestratorChatChatCompletionTool = {
	type: 'function';
	function: In_OrchestratorChatFunctionObject;
};
type In_OrchestratorChatChatCompletionToolChoiceOption =
	| ('none' | 'auto' | 'required')
	| In_OrchestratorChatChatCompletionAllowedToolsChoice
	| In_OrchestratorChatChatCompletionNamedToolChoice
	| In_OrchestratorChatChatCompletionNamedToolChoiceCustom;
type In_OrchestratorChatCustomToolChatCompletions = {
	type: 'custom';
	custom: {
		name: string;
		format?:
			| {
					type: 'text';
			  }
			| {
					type: 'grammar';
					grammar: {
						definition: string;
						syntax: 'lark' | 'regex';
					};
			  };
	};
};
type In_OrchestratorChatFunctionObject = {
	name: string;
	parameters?: In_OrchestratorChatFunctionParameters;
	strict?: boolean | null;
};
type In_OrchestratorChatFunctionParameters = { [key: string]: unknown };
type In_OrchestratorChatMetadata = { [key: string]: string } | null;
type In_OrchestratorChatModelIdsShared = string;
type In_OrchestratorChatParallelToolCalls = boolean;
type In_OrchestratorChatPromptCacheBreakpointParam = {
	mode: 'explicit';
};
type In_OrchestratorChatPromptCacheModeEnum = 'implicit' | 'explicit';
type In_OrchestratorChatPromptCacheOptionsParam = {
	ttl?: In_OrchestratorChatPromptCacheTTLEnum;
	mode?: In_OrchestratorChatPromptCacheModeEnum;
};
type In_OrchestratorChatPromptCacheTTLEnum = '30m' | '1h';
type In_OrchestratorChatReasoningEffort =
	| ('none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max')
	| null;
type In_OrchestratorChatResponseFormatJsonObject = {
	type: 'json_object';
};
type In_OrchestratorChatResponseFormatJsonSchema = {
	type: 'json_schema';
	json_schema: {
		name: string;
		schema?: In_OrchestratorChatResponseFormatJsonSchemaSchema;
		strict?: boolean | null;
	};
};
type In_OrchestratorChatResponseFormatJsonSchemaSchema = {
	[key: string]: unknown;
};
type In_OrchestratorChatResponseFormatText = {
	type: 'text';
};
type In_OrchestratorChatServiceTier =
	| ('auto' | 'default' | 'flex' | 'fast' | 'priority')
	| null;
type In_OrchestratorChatStopConfiguration =
	| ((string | null) | Array<string>)
	| null;
type In_OrchestratorChatVerbosity = ('low' | 'medium' | 'high') | null;
type In_OrchestratorRoute = {
	name: string;
	description: string;
	model: string;
};
type In_OrchestratorRouting = {
	default_model: string;
	routes: Array<In_OrchestratorRoute>;
	reasoning_effort?: 'auto';
};
type In_PeopleSearchTool = {
	type: 'people_search';
	max_tokens?: number;
	max_tokens_per_page?: number;
	allowed_callers?: In_AllowedToolCallers;
};
type In_PredefinedAgent = In_ChildAgentConfig & {
	name: string;
	description: string;
};
type In_ProfileReference = {
	id: string;
	type: 'custom';
	version?: string;
};
type In_ProgramOutputItem = {
	call_id: string;
	code: string;
	fingerprint: string;
	id: string;
	type: 'program';
};
type In_ProgramResultOutputItem = {
	call_id: string;
	id: string;
	result: string;
	status: 'completed' | 'incomplete';
	type: 'program_output';
};
type In_ProgramToolCaller = {
	caller_id: string;
	type: 'program';
};
type In_ProgrammaticToolCallingTool = {
	type: 'programmatic_tool_calling';
};
type In_PromptCacheBreakpoint = {
	mode: 'explicit';
};
type In_PromptCacheOptions = {
	mode?: 'implicit' | 'explicit';
	ttl?: string;
};
type In_Question =
	| In_NoulQuestion
	| In_ChoiceQuestion
	| In_ScoreQuestion
	| In_LocateQuestion;
type In_ReasoningConfig = {
	effort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
};
type In_RequireApproval = ('always' | 'never') | In_ApprovalFilters | null;
type In_ResponseFormat = {
	json_schema?: In_JSONSchemaFormat;
	type: 'json_schema';
};
type In_ResponseIncludable = 'file_search_call.results';
type In_SandboxTool = {
	type: 'sandbox';
	allowed_callers?: In_AllowedToolCallers;
};
type In_ScoreQuestion = {
	type: 'score';
	instructions?: string | { [key: string]: unknown } | Array<unknown> | null;
	criteria: Array<string | { [key: string]: unknown } | Array<unknown>>;
};
type In_SearchDomainFilter = {
	search_domain_filter?: Array<string>;
};
type In_SearchRecencyFilter = 'hour' | 'day' | 'week' | 'month' | 'year';
type In_Skill = In_BuiltinSkill | In_InlineSkill | In_CustomSkill;
type In_Tool =
	| In_WebSearchTool
	| In_ImageSearchTool
	| In_FinanceSearchTool
	| In_PeopleSearchTool
	| In_FetchUrlTool
	| In_FunctionTool
	| In_SandboxTool
	| In_McpTool
	| In_ConnectorTool
	| In_ProgrammaticToolCallingTool
	| In_BrowserTool
	| In_FileSearchTool;
type In_ToolChoice =
	| ('none' | 'auto' | 'required')
	| { [key: string]: unknown };
type In_ToolUserLocation = {
	city?: string;
	country?: string;
	latitude?: number;
	longitude?: number;
	region?: string;
};
type In_WebSearchFilters = In_SearchDomainFilter &
	In_DateFilters & {
		snapshot_as_of?: string;
	};
type In_WebSearchTool = {
	filters?: In_WebSearchFilters;
	search_type?: 'web' | 'fast';
	max_results?: number;
	max_tokens?: number;
	max_tokens_per_page?: number;
	type: 'web_search';
	user_location?: In_ToolUserLocation;
	allowed_callers?: In_AllowedToolCallers;
};
type Out_AgentAnswer = {
	id?: string | null;
	status?: Out_Status | null;
	answer?: string | null | null;
	sources?: Array<
		{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			date?: string | null;
		} & { [key: string]: unknown }
	> | null;
	sources_found?: number | null;
	calls?: Array<Out_OutputItem> | null;
	model?: string | null;
	usage?: Out_ResponsesUsage | null;
	error?: Out_ErrorInfo | null;
	incomplete_details?: Out_IncompleteDetails | null;
} & { [key: string]: unknown };
type Out_Annotation = {
	end_index?: number | null;
	start_index?: number | null;
	title?: string | null;
	type?: string | null;
	url?: string | null;
} & { [key: string]: unknown };
type Out_Answer =
	| Out_NoulAnswer
	| Out_ScoreAnswer
	| Out_ChoiceAnswer
	| Out_LocateAnswer;
type Out_ApiSearchPage = {
	title?: string | null;
	url?: string | null;
	snippet?: string | null;
	date?: string | null | null;
	last_updated?: string | null | null;
} & { [key: string]: unknown };
type Out_ApiSearchResponse = {
	results?: Array<Out_ApiSearchPage> | null;
	id?: string | null;
	server_time?: string | null | null;
} & { [key: string]: unknown };
type Out_Batch = {
	id?: string | null;
	object?: 'batch' | (string & {}) | null;
	endpoint?: string | null;
	errors?: Out_BatchErrors | null | null;
	input_file_id?: string | null;
	completion_window?: string | null;
	status?: Out_BatchStatus | null;
	output_file_id?: string | null | null;
	error_file_id?: string | null | null;
	created_at?: number | null;
	in_progress_at?: number | null | null;
	expires_at?: number | null | null;
	finalizing_at?: number | null | null;
	completed_at?: number | null | null;
	failed_at?: number | null | null;
	expired_at?: number | null | null;
	cancelling_at?: number | null | null;
	cancelled_at?: number | null | null;
	request_counts?: Out_BatchRequestCounts | null;
	usage?: Out_BatchUsage | null;
	metadata?: { [key: string]: string } | null | null;
} & { [key: string]: unknown };
type Out_BatchError = {
	code?: string | null;
	message?: string | null;
	line?: number | null | null;
} & { [key: string]: unknown };
type Out_BatchErrors = {
	object?: 'list' | (string & {}) | null;
	data?: Array<Out_BatchError> | null;
} & { [key: string]: unknown };
type Out_BatchFile = {
	id?: string | null;
	object?: 'file' | (string & {}) | null;
	bytes?: number | null;
	created_at?: number | null;
	expires_at?: number | null | null;
	filename?: string | null;
	purpose?: 'batch' | 'batch_output' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_BatchFileDeleted = {
	id?: string | null;
	object?: 'file' | (string & {}) | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_BatchFileList = {
	object?: 'list' | (string & {}) | null;
	data?: Array<Out_BatchFile> | null;
	first_id?: string | null | null;
	last_id?: string | null | null;
	has_more?: boolean | null;
} & { [key: string]: unknown };
type Out_BatchList = {
	object?: 'list' | (string & {}) | null;
	data?: Array<Out_Batch> | null;
	first_id?: string | null | null;
	last_id?: string | null | null;
	has_more?: boolean | null;
} & { [key: string]: unknown };
type Out_BatchRequestCounts = {
	total?: number | null;
	completed?: number | null;
	failed?: number | null;
} & { [key: string]: unknown };
type Out_BatchStatus =
	| 'validating'
	| 'in_progress'
	| 'finalizing'
	| 'completed'
	| 'expired'
	| 'cancelling'
	| 'cancelled'
	| 'failed'
	| (string & {});
type Out_BatchUsage = {
	input_tokens?: number | null;
	input_tokens_details?:
		| ({
				cached_tokens?: number | null;
		  } & { [key: string]: unknown })
		| null;
	output_tokens?: number | null;
	output_tokens_details?:
		| ({
				reasoning_tokens?: number | null;
		  } & { [key: string]: unknown })
		| null;
	total_tokens?: number | null;
} & { [key: string]: unknown };
type Out_ChoiceAnswer = {
	type?: 'choice' | (string & {}) | null;
	choice?: string | null;
	confidence?: number | null;
	probabilities?: { [key: string]: number } | null;
} & { [key: string]: unknown };
type Out_ContentPart = {
	annotations?: Array<Out_Annotation> | null;
	text?: string | null;
	type?: Out_ContentPartType | null;
} & { [key: string]: unknown };
type Out_ContentPartType = 'output_text' | (string & {});
type Out_ContextCost = {
	total_cost?: number | null;
	currency?: Out_ContextCurrency | null;
} & { [key: string]: unknown };
type Out_ContextCriteriaUsage = {
	input_tokens?: number | null;
} & { [key: string]: unknown };
type Out_ContextCurrency = 'USD' | (string & {});
type Out_ContextDecisionNoulAnswer = {
	type?: 'noul' | (string & {}) | null;
	noul?: number | null;
} & { [key: string]: unknown };
type Out_ContextDocument = {
	url?: string | null;
	markdown?: string | null;
	html?: string | null;
	links?: Array<string> | null;
	highlights?: string | null;
	metadata?: Out_ContextMetadata | null;
	status?: Out_ContextStatus | null;
	criteria?: { [key: string]: Out_ContextDecisionNoulAnswer } | null;
} & { [key: string]: unknown };
type Out_ContextMetadata = {
	source_url?: string | null;
	title?: string | null;
	description?: string | null;
	language?: string | null;
	author?: string | null;
	published_date?: string | null;
	content_type?: string | null;
	origin?: 'cached' | 'live' | (string & {}) | null;
	fetched_at?: string | null;
	last_modified?: string | null;
} & { [key: string]: string | Array<string> };
type Out_ContextResponse = {
	request_id?: string | null;
	results?: Array<Out_ContextDocument> | null;
	usage?: Out_ContextUsage | null;
} & { [key: string]: unknown };
type Out_ContextStatus = {
	type?:
		| 'ok'
		| 'not_modified'
		| 'invalid_url'
		| 'blocked'
		| 'bot_challenge'
		| 'crawl_failed'
		| 'crawl_timeout'
		| 'no_text'
		| 'no_content'
		| 'transient_error'
		| 'persistent_error'
		| 'internal_error'
		| (string & {})
		| null;
	status_code?: number | null;
	message?: string | null;
} & { [key: string]: unknown };
type Out_ContextUsage = {
	fetched_urls?: number | null;
	cost?: Out_ContextCost | null;
	criteria?: Out_ContextCriteriaUsage | null;
} & { [key: string]: unknown };
type Out_ContextualizedEmbeddingObject = {
	object?: string | null;
	index?: number | null;
	data?: Array<Out_EmbeddingObject> | null;
} & { [key: string]: unknown };
type Out_ContextualizedEmbeddingsResponse = {
	object?: string | null;
	data?: Array<Out_ContextualizedEmbeddingObject> | null;
	model?: string | null;
	usage?: Out_EmbeddingsUsage | null;
} & { [key: string]: unknown };
type Out_Currency = 'USD' | (string & {});
type Out_DecisionFetchedResult = {
	title?: string | null;
	url?: string | null;
	snippet?: string | null;
} & { [key: string]: unknown };
type Out_DecisionSearchResult = {
	title?: string | null;
	url?: string | null;
	snippet?: string | null;
	date?: string | null;
	last_updated?: string | null;
} & { [key: string]: unknown };
type Out_DecisionToolCallDetails = {
	invocation?: number | null;
} & { [key: string]: unknown };
type Out_DecisionsResponse = {
	model?: string | null;
	answers?: { [key: string]: Out_Answer } | null;
	usage?: Out_Usage | null;
	search_results?: Array<Out_DecisionSearchResult> | null;
	fetched_results?: Array<Out_DecisionFetchedResult> | null;
} & { [key: string]: unknown };
type Out_DeleteMonitorResponse = {
	id?: string | null;
	object?: 'monitor' | (string & {}) | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_EmbeddingObject = {
	object?: string | null;
	index?: number | null;
	embedding?: string | null;
} & { [key: string]: unknown };
type Out_EmbeddingsResponse = {
	object?: string | null;
	data?: Array<Out_EmbeddingObject | Out_ContextualizedEmbeddingObject> | null;
	model?: string | null;
	usage?: Out_EmbeddingsUsage | null;
} & { [key: string]: unknown };
type Out_EmbeddingsUsage = {
	prompt_tokens?: number | null;
	total_tokens?: number | null;
	cost?:
		| ({
				input_cost?: number | null;
				total_cost?: number | null;
				currency?: 'USD' | (string & {}) | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ErrorInfo = {
	code?: string | null;
	message?: string | null;
	type?: string | null;
} & { [key: string]: unknown };
type Out_FetchUrlResultsOutputItem = {
	contents?: Array<Out_UrlContent> | null;
	type?: 'fetch_url_results' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_FileSearchCallAnswer = {
	namespace?: string | null;
	answer?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_FileSearchCallError = {
	namespace?: string | null;
	type?: string | null;
	reason?: string | null;
	message?: string | null;
} & { [key: string]: unknown };
type Out_FileSearchCallOutputItem = {
	type?: 'file_search_call' | (string & {}) | null;
	id?: string | null;
	status?: string | null;
	queries?: Array<string> | null;
	results?: Array<Out_FileSearchCallResult> | null | null;
	filters?: { [key: string]: unknown } | null;
	errors?: Array<Out_FileSearchCallError> | null;
	action?: string | null;
	arguments?: string | null;
	answers?: Array<Out_FileSearchCallAnswer> | null;
	error?: string | null;
} & { [key: string]: unknown };
type Out_FileSearchCallResult = {
	file_id?: string | null;
	filename?: string | null;
	score?: number | null;
	title?: string | null;
	text?: string | null;
	page_numbers?: Array<number> | null;
	attributes?: { [key: string]: unknown } | null;
	namespace?: string | null;
} & { [key: string]: unknown };
type Out_FinanceResult = {
	category?: string | null;
	content?: string | null;
	sources?: Array<string> | null;
	tickers?: Array<string> | null;
} & { [key: string]: unknown };
type Out_FinanceResultsOutputItem = {
	categories?: Array<string> | null;
	results?: Array<Out_FinanceResult> | null;
	tickers?: Array<string> | null;
	type?: 'finance_results' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_FunctionCallOutputItem = {
	arguments?: string | null;
	call_id?: string | null;
	id?: string | null;
	name?: string | null;
	status?: Out_Status | null;
	thought_signature?: string | null;
	type?: 'function_call' | (string & {}) | null;
	caller?: Out_ProgramToolCaller | null;
} & { [key: string]: unknown };
type Out_ImageResult = {
	image_url?: string | null;
	origin_url?: string | null;
	height?: number | null;
	width?: number | null;
	title?: string | null;
} & { [key: string]: unknown };
type Out_ImageSearchHit = {
	title?: string | null;
	url?: string | null;
	source?: string | null;
	thumbnail_url?: string | null;
	width?: number | null;
	height?: number | null;
} & { [key: string]: unknown };
type Out_ImageSearchResponse = {
	total?: number | null;
	hits?: Array<Out_ImageSearchHit> | null;
} & { [key: string]: unknown };
type Out_ImageSearchResultsOutputItem = {
	error?: string | null;
	queries?: Array<string> | null;
	results?: Array<Out_ImageResult> | null;
	type?: 'image_search_results' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_IncompleteDetails = {
	reason?: string | null;
} & { [key: string]: unknown };
type Out_InputTokensDetails = {
	cached_tokens?: number | null;
	cache_creation_input_tokens?: number | null;
	cache_read_input_tokens?: number | null;
} & { [key: string]: unknown };
type Out_ListModelsResponse = {
	object?: 'list' | (string & {}) | null;
	data?: Array<Out_Model> | null;
} & { [key: string]: unknown };
type Out_LocateAnswer = {
	type?: 'locate' | (string & {}) | null;
	spans?: Array<Out_LocateSpan> | null;
} & { [key: string]: unknown };
type Out_LocateSpan = {
	start?: number | null;
	end?: number | null;
	text?: string | null;
	score?: number | null;
	search_result?: number | null;
} & { [key: string]: unknown };
type Out_ManagedSkill = {
	skill_id?: string | null;
	name?: string | null;
	description?: string | null;
	revision?: string | null;
	latest_revision?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & { [key: string]: unknown };
type Out_McpApprovalRequestOutputItem = {
	type?: 'mcp_approval_request' | (string & {}) | null;
	id?: string | null;
	server_label?: string | null;
	connector_id?: string | null;
	name?: string | null;
	arguments?: string | null;
	thought_signature?: string | null;
} & { [key: string]: unknown };
type Out_McpCallOutputItem = {
	type?: 'mcp_call' | (string & {}) | null;
	id?: string | null;
	server_label?: string | null;
	connector_id?: string | null;
	name?: string | null;
	arguments?: string | null;
	output?: string | null;
	error?: string | null | null;
	approval_request_id?: string | null | null;
} & { [key: string]: unknown };
type Out_McpListToolsOutputItem = {
	type?: 'mcp_list_tools' | (string & {}) | null;
	id?: string | null;
	server_label?: string | null;
	connector_id?: string | null;
	tools?: Array<Out_McpToolDef> | null;
	error?: string | null;
} & { [key: string]: unknown };
type Out_McpToolDef = {
	name?: string | null;
	description?: string | null;
	input_schema?: { [key: string]: unknown } | null;
	annotations?:
		| ({
				read_only?: boolean | null;
		  } & { [key: string]: unknown })
		| null
		| null;
} & { [key: string]: unknown };
type Out_MessageOutputItem = {
	content?: Array<Out_ContentPart> | null;
	id?: string | null;
	role?: Out_RoleType | null;
	status?: Out_Status | null;
	type?: 'message' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_Model = {
	id?: string | null;
	object?: 'model' | (string & {}) | null;
	created?: number | null;
	owned_by?: string | null;
	pricing?: Out_ModelPricing | null;
} & { [key: string]: unknown };
type Out_ModelPricing = {
	input?: number | null;
	output?: number | null;
	cache_write?: number | null;
	cache_read?: number | null;
	unit?: 'usd_per_1m_tokens' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_Monitor = {
	id?: string | null;
	object?: 'monitor' | (string & {}) | null;
	name?: string | null;
	goal?: string | null;
	targets?: Array<Out_MonitorTarget> | null;
	schedule?: Out_MonitorSchedule | null;
	webhook?: Out_MonitorWebhook | null;
	metadata?: Out_MonitorMetadata | null;
	allow_backfill?: boolean | null;
	status?: Out_MonitorStatus | null;
	pause_reason?: Out_MonitorPauseReason | null;
	current_run_id?: string | null;
	next_run_at?: Out_MonitorTimestamp | null;
	last_run?: Out_MonitorLastRun | null;
	created_at?: Out_MonitorTimestamp | null;
	updated_at?: Out_MonitorTimestamp | null;
} & { [key: string]: unknown };
type Out_MonitorAgentFilters = {
	freshness?: Array<Out_MonitorFreshness> | null;
	include_domains?: Array<Out_MonitorDomain> | null;
	exclude_domains?: Array<Out_MonitorDomain> | null;
} & { [key: string]: unknown };
type Out_MonitorAgentProfileReference = {
	type?: 'custom' | (string & {}) | null;
	id?: string | null;
	version?: string | null;
} & { [key: string]: unknown };
type Out_MonitorAgentSource = {
	url?: string | null;
	title?: string | null;
	published_at?: Out_MonitorTimestamp | null;
} & { [key: string]: unknown };
type Out_MonitorAgentTarget = {
	type?: 'agent' | (string & {}) | null;
	input?: string | null;
	effort?: string | null;
	profile?: Out_MonitorAgentProfileReference | null;
	filters?: Out_MonitorAgentFilters | null;
} & { [key: string]: unknown };
type Out_MonitorAgentUpdateChange = {
	id?: Out_MonitorChangeId | null;
	type?: 'agent_update' | (string & {}) | null;
	url?: string | null;
	title?: string | null;
	confidence?: number | null;
	text?: string | null;
	sources?: Array<Out_MonitorAgentSource> | null;
} & { [key: string]: unknown };
type Out_MonitorChange =
	| Out_MonitorSearchResultChange
	| Out_MonitorPageChange
	| Out_MonitorAgentUpdateChange;
type Out_MonitorChangeId = string;
type Out_MonitorCronSchedule = {
	type?: 'cron' | (string & {}) | null;
	cron?: string | null;
	timezone?: string | null;
} & { [key: string]: unknown };
type Out_MonitorCurrency = 'USD' | (string & {});
type Out_MonitorDiff = {
	unified?: string | null;
	added_lines?: number | null;
	removed_lines?: number | null;
	truncated?: boolean | null;
} & { [key: string]: unknown };
type Out_MonitorDomain = string;
type Out_MonitorEventType =
	| 'monitor.changes.detected'
	| 'monitor.run.completed'
	| 'monitor.paused'
	| 'monitor.created'
	| (string & {});
type Out_MonitorFreshness = 'published' | 'updated' | (string & {});
type Out_MonitorIntervalSchedule = {
	type?: 'interval' | (string & {}) | null;
	interval?: string | null;
} & { [key: string]: unknown };
type Out_MonitorJudge = {
	threshold?: number | null;
} & { [key: string]: unknown };
type Out_MonitorLastRun = {
	id?: string | null;
	status?: Out_MonitorRunStatus | null;
	change_count?: number | null;
	finished_at?: Out_MonitorTimestamp | null;
} & { [key: string]: unknown };
type Out_MonitorList = {
	object?: 'list' | (string & {}) | null;
	data?: Array<Out_Monitor> | null;
	has_more?: boolean | null;
} & { [key: string]: unknown };
type Out_MonitorMetadata = { [key: string]: string };
type Out_MonitorPageChange = {
	id?: Out_MonitorChangeId | null;
	type?: 'page_change' | (string & {}) | null;
	url?: string | null;
	title?: string | null;
	confidence?: number | null;
	diff?: Out_MonitorDiff | null;
	previous_fetched_at?: Out_MonitorTimestamp | null;
	fetched_at?: Out_MonitorTimestamp | null;
} & { [key: string]: unknown };
type Out_MonitorPageTarget = {
	type?: 'page' | (string & {}) | null;
	url?: string | null;
	judge?: Out_MonitorJudge | null;
} & { [key: string]: unknown };
type Out_MonitorPageTargetError = {
	type?: 'page' | (string & {}) | null;
	url?: string | null;
	code?: Out_MonitorTargetErrorCode | null;
	status_code?: number | null;
	message?: string | null;
} & { [key: string]: unknown };
type Out_MonitorPauseReason =
	| 'user'
	| 'insufficient_credits'
	| 'org_policy'
	| 'webhook_failing'
	| 'source_failing'
	| (string & {});
type Out_MonitorRun = {
	id?: string | null;
	object?: 'monitor.run' | (string & {}) | null;
	monitor_id?: string | null;
	trigger?: Out_MonitorRunTrigger | null;
	status?: Out_MonitorRunStatus | null;
	window?: Out_MonitorRunWindow | null;
	counts?: Out_MonitorRunCounts | null;
	usage?: Out_MonitorRunUsage | null;
	changes?: Array<Out_MonitorChange> | null;
	target_errors?: Array<Out_MonitorTargetError> | null;
	error?: Out_MonitorRunError | null;
	created_at?: Out_MonitorTimestamp | null;
	finished_at?: Out_MonitorTimestamp | null;
} & { [key: string]: unknown };
type Out_MonitorRunCost = {
	total_cost?: number | null;
	currency?: Out_MonitorCurrency | null;
} & { [key: string]: unknown };
type Out_MonitorRunCounts = {
	candidates?: number | null;
	changes?: number | null;
	errors?: number | null;
} & { [key: string]: unknown };
type Out_MonitorRunError = {
	code?: Out_MonitorRunFailureCode | null;
	skip_reason?: Out_MonitorPauseReason | null;
	message?: string | null;
} & { [key: string]: unknown };
type Out_MonitorRunFailureCode =
	| 'gate_unavailable'
	| 'detect_failed'
	| 'judge_failed'
	| 'source_failed'
	| 'notify_failed'
	| 'timed_out'
	| (string & {});
type Out_MonitorRunList = {
	object?: 'list' | (string & {}) | null;
	data?: Array<Out_MonitorRun> | null;
	has_more?: boolean | null;
} & { [key: string]: unknown };
type Out_MonitorRunStatus =
	| 'queued'
	| 'running'
	| 'succeeded'
	| 'failed'
	| 'skipped'
	| (string & {});
type Out_MonitorRunTrigger = 'schedule' | 'manual' | (string & {});
type Out_MonitorRunUsage = {
	fetched_urls?: number | null;
	cost?: Out_MonitorRunCost | null;
} & { [key: string]: unknown };
type Out_MonitorRunWindow = {
	from?: Out_MonitorTimestamp | null;
	to?: Out_MonitorTimestamp | null;
} & { [key: string]: unknown };
type Out_MonitorSchedule =
	| Out_MonitorIntervalSchedule
	| Out_MonitorCronSchedule;
type Out_MonitorSearchFilters = {
	freshness?: Array<Out_MonitorFreshness> | null;
	include_domains?: Array<Out_MonitorDomain> | null;
	exclude_domains?: Array<Out_MonitorDomain> | null;
} & { [key: string]: unknown };
type Out_MonitorSearchResultChange = {
	id?: Out_MonitorChangeId | null;
	type?: 'search_result' | (string & {}) | null;
	url?: string | null;
	title?: string | null;
	confidence?: number | null;
	snippet?: string | null;
	published_at?: Out_MonitorTimestamp | null;
	last_updated_at?: Out_MonitorTimestamp | null;
} & { [key: string]: unknown };
type Out_MonitorSearchTarget = {
	type?: 'search' | (string & {}) | null;
	query?: string | null;
	max_results?: number | null;
	filters?: Out_MonitorSearchFilters | null;
	judge?: Out_MonitorJudge | null;
} & { [key: string]: unknown };
type Out_MonitorStatus = 'active' | 'paused' | (string & {});
type Out_MonitorTarget =
	| Out_MonitorSearchTarget
	| Out_MonitorPageTarget
	| Out_MonitorAgentTarget;
type Out_MonitorTargetError = Out_MonitorPageTargetError;
type Out_MonitorTargetErrorCode =
	| 'invalid_url'
	| 'blocked'
	| 'no_content'
	| 'load_failed'
	| 'timeout'
	| 'fetch_unavailable'
	| 'http_status'
	| (string & {});
type Out_MonitorTimestamp = string;
type Out_MonitorWebhook = {
	url?: string | null;
	events?: Array<Out_MonitorEventType> | null;
	secret?: Out_MonitorWebhookSecret | null;
} & { [key: string]: unknown };
type Out_MonitorWebhookSecret = string;
type Out_MonitorWebhookTest = {
	object?: 'monitor.webhook_test' | (string & {}) | null;
	event_id?: string | null;
	delivered?: boolean | null;
	status_code?: number | null;
	duration_ms?: number | null;
	error?: Out_MonitorWebhookTestError | null;
} & { [key: string]: unknown };
type Out_MonitorWebhookTestError =
	| 'http_status'
	| 'timeout'
	| 'network_error'
	| 'tls_certificate'
	| 'blocked_address'
	| 'invalid_url'
	| 'send_failed'
	| (string & {});
type Out_NamespaceTool = {
	type?: 'namespace' | (string & {}) | null;
	name?: string | null;
	description?: string | null;
	tools?: Array<Out_NamespaceToolDef> | null;
} & { [key: string]: unknown };
type Out_NamespaceToolDef = {
	type?: 'function' | (string & {}) | null;
	name?: string | null;
	description?: string | null;
	parameters?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_NoulAnswer = {
	type?: 'noul' | (string & {}) | null;
	noul?: number | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatChatCompletionMessageCustomToolCall = {
	id?: string | null;
	type?: 'custom' | (string & {}) | null;
	custom?:
		| ({
				name?: string | null;
				input?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_OrchestratorChatChatCompletionMessageToolCall = {
	id?: string | null;
	type?: 'function' | (string & {}) | null;
	function?:
		| ({
				name?: string | null;
				arguments?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_OrchestratorChatChatCompletionMessageToolCalls = Array<
	| Out_OrchestratorChatChatCompletionMessageToolCall
	| Out_OrchestratorChatChatCompletionMessageCustomToolCall
>;
type Out_OrchestratorChatChatCompletionModeration = {
	input?:
		| Out_OrchestratorChatChatCompletionModerationResults
		| Out_OrchestratorChatChatCompletionModerationError
		| null;
	output?:
		| Out_OrchestratorChatChatCompletionModerationResults
		| Out_OrchestratorChatChatCompletionModerationError
		| null;
} & { [key: string]: unknown };
type Out_OrchestratorChatChatCompletionModerationError = {
	type?: 'error' | (string & {}) | null;
	code?: string | null;
	message?: string | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatChatCompletionModerationResults = {
	type?: 'moderation_results' | (string & {}) | null;
	model?: string | null;
	results?: Array<Out_OrchestratorChatModerationResultBody> | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatChatCompletionResponseMessage = {
	content?: string | null | null;
	reasoning_content?: string | null;
	refusal?: string | null | null;
	tool_calls?: Out_OrchestratorChatChatCompletionMessageToolCalls | null;
	annotations?: Array<
		{
			type?: 'url_citation' | (string & {}) | null;
			url_citation?:
				| ({
						end_index?: number | null;
						start_index?: number | null;
						url?: string | null;
						title?: string | null;
				  } & { [key: string]: unknown })
				| null;
		} & { [key: string]: unknown }
	> | null;
	role?: 'assistant' | (string & {}) | null;
	audio?:
		| ({
				id?: string | null;
				expires_at?: number | null;
				data?: string | null;
				transcript?: string | null;
		  } & { [key: string]: unknown })
		| null
		| null;
} & { [key: string]: unknown };
type Out_OrchestratorChatChatCompletionTokenLogprob = {
	token?: string | null;
	logprob?: number | null;
	bytes?: Array<number> | null | null;
	top_logprobs?: Array<
		{
			token?: string | null;
			logprob?: number | null;
			bytes?: Array<number> | null | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatCompletionUsage = {
	completion_tokens?: number | null;
	prompt_tokens?: number | null;
	total_tokens?: number | null;
	completion_tokens_details?:
		| ({
				accepted_prediction_tokens?: number | null;
				audio_tokens?: number | null;
				reasoning_tokens?: number | null;
				rejected_prediction_tokens?: number | null;
		  } & { [key: string]: unknown })
		| null;
	prompt_tokens_details?:
		| ({
				audio_tokens?: number | null;
				cached_tokens?: number | null;
				cache_write_tokens?: number | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_OrchestratorChatCreateChatCompletionResponse = {
	id?: string | null;
	choices?: Array<
		{
			finish_reason?:
				| 'stop'
				| 'length'
				| 'tool_calls'
				| 'content_filter'
				| 'function_call'
				| (string & {})
				| null;
			index?: number | null;
			message?: Out_OrchestratorChatChatCompletionResponseMessage | null;
			logprobs?:
				| ({
						content?: Array<Out_OrchestratorChatChatCompletionTokenLogprob> | null | null;
						refusal?: Array<Out_OrchestratorChatChatCompletionTokenLogprob> | null | null;
				  } & { [key: string]: unknown })
				| null
				| null;
		} & { [key: string]: unknown }
	> | null;
	created?: number | null;
	model?: string | null;
	service_tier?: Out_OrchestratorChatServiceTier | null;
	object?: 'chat.completion' | (string & {}) | null;
	usage?: Out_OrchestratorChatCompletionUsage | null;
	moderation?: Out_OrchestratorChatChatCompletionModeration | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatModel = {
	id?: string | null;
	object?: string | null;
	created?: number | null;
	owned_by?: string | null;
	pricing?: Out_OrchestratorChatModelPricing | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatModelList = {
	object?: string | null;
	data?: Array<Out_OrchestratorChatModel> | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatModelPricing = {
	input?: number | null;
	output?: number | null;
	cache_write?: number | null;
	cache_read?: number | null;
	unit?: 'usd_per_1m_tokens' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatModerationInputType = 'text' | 'image' | (string & {});
type Out_OrchestratorChatModerationResultBody = {
	type?: 'moderation_result' | (string & {}) | null;
	model?: string | null;
	flagged?: boolean | null;
	categories?: { [key: string]: boolean } | null;
	category_scores?: { [key: string]: number } | null;
	category_applied_input_types?: {
		[key: string]: Array<Out_OrchestratorChatModerationInputType>;
	} | null;
} & { [key: string]: unknown };
type Out_OrchestratorChatServiceTier =
	| ('auto' | 'default' | 'flex' | 'fast' | 'priority' | (string & {}))
	| null;
type Out_OutputItem =
	| Out_MessageOutputItem
	| Out_SearchResultsOutputItem
	| Out_ImageSearchResultsOutputItem
	| Out_FetchUrlResultsOutputItem
	| Out_FinanceResultsOutputItem
	| Out_PeopleSearchResultsOutputItem
	| Out_FunctionCallOutputItem
	| Out_SandboxResultsOutputItem
	| Out_SandboxWriteFileOutputItem
	| Out_SandboxReadFileOutputItem
	| Out_ShareFileOutputItem
	| Out_SkillLoadedOutputItem
	| Out_McpListToolsOutputItem
	| Out_McpCallOutputItem
	| Out_McpApprovalRequestOutputItem
	| Out_ToolSearchOutputItem
	| Out_ProgramOutputItem
	| Out_ProgramResultOutputItem
	| Out_FileSearchCallOutputItem;
type Out_OutputTokensDetails = {
	reasoning_tokens?: number | null;
} & { [key: string]: unknown };
type Out_PeopleSearchResultsOutputItem = {
	queries?: Array<string> | null | null;
	results?: Array<Out_SearchResult> | null | null;
	type?: 'people_search_results' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_ProgramOutputItem = {
	call_id?: string | null;
	code?: string | null;
	fingerprint?: string | null;
	id?: string | null;
	type?: 'program' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_ProgramResultOutputItem = {
	call_id?: string | null;
	id?: string | null;
	result?: string | null;
	status?: 'completed' | 'incomplete' | (string & {}) | null;
	type?: 'program_output' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_ProgramToolCaller = {
	caller_id?: string | null;
	type?: 'program' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_ResponseFile = {
	id?: string | null;
	object?: string | null;
	filename?: string | null;
	bytes?: number | null;
	created_at?: number | null;
} & { [key: string]: unknown };
type Out_ResponseFileList = {
	object?: string | null;
	data?: Array<Out_ResponseFile> | null;
} & { [key: string]: unknown };
type Out_ResponsesCost = {
	cache_creation_cost?: number | null;
	cache_read_cost?: number | null;
	currency?: Out_Currency | null;
	input_cost?: number | null;
	output_cost?: number | null;
	tool_calls_cost?: number | null;
	tool_calls_cost_details?: { [key: string]: number } | null;
	total_cost?: number | null;
} & { [key: string]: unknown };
type Out_ResponsesObjectType = 'response' | (string & {});
type Out_ResponsesResponse = {
	created_at?: number | null;
	error?: Out_ErrorInfo | null | null;
	id?: string | null;
	incomplete_details?: Out_IncompleteDetails | null | null;
	model?: string | null;
	effort?: string | null;
	object?: Out_ResponsesObjectType | null;
	output?: Array<Out_OutputItem> | null;
	status?: Out_Status | null;
	usage?: Out_ResponsesUsage | null | null;
	background?: boolean | null;
	completed_at?: number | null | null;
	frequency_penalty?: number | null;
	instructions?: string | null | null;
	max_output_tokens?: number | null | null;
	metadata?: { [key: string]: unknown } | null;
	presence_penalty?: number | null;
	prompt_cache_options?:
		| ({
				mode?: 'implicit' | 'explicit' | (string & {}) | null;
		  } & { [key: string]: unknown })
		| null;
	reasoning?:
		| ({
				effort?: string | null | null;
		  } & { [key: string]: unknown })
		| null
		| null;
	safety_identifier?: string | null | null;
	service_tier?: string | null;
	store?: boolean | null;
	temperature?: number | null;
	tools?: Array<
		{
			type?: string | null;
		} & { [key: string]: unknown }
	> | null;
	top_p?: number | null;
	truncation?: string | null;
	user?: string | null | null;
} & { [key: string]: unknown };
type Out_ResponsesUsage = {
	cost?: Out_ResponsesCost | null;
	input_tokens?: number | null;
	input_tokens_details?:
		| ({
				cache_creation_input_tokens?: number | null;
				cache_read_input_tokens?: number | null;
		  } & { [key: string]: unknown })
		| null;
	output_tokens?: number | null;
	tool_calls_details?: { [key: string]: Out_ToolCallDetails } | null;
	total_tokens?: number | null;
} & { [key: string]: unknown };
type Out_RoleType = 'assistant' | (string & {});
type Out_SandboxReadFileOutputItem = {
	type?: 'sandbox_read_file' | (string & {}) | null;
	call_id?: string | null;
	file_path?: string | null;
	content?: string | null;
	start_line?: number | null;
	total_lines?: number | null;
	error?: string | null;
} & { [key: string]: unknown };
type Out_SandboxResultsOutputItem = {
	type?: 'sandbox_results' | (string & {}) | null;
	code?: string | null;
	stdout?: string | null;
	stderr?: string | null;
	exit_code?: number | null;
	duration_ms?: number | null;
	status?: 'completed' | 'timed_out' | 'failed' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_SandboxWriteFileOutputItem = {
	type?: 'sandbox_write_file' | (string & {}) | null;
	call_id?: string | null;
	file_path?: string | null;
	size_bytes?: number | null;
	error?: string | null;
} & { [key: string]: unknown };
type Out_ScoreAnswer = {
	type?: 'score' | (string & {}) | null;
	score?: number | null;
	confidence?: number | null;
	legend?: {
		[key: string]: string | { [key: string]: unknown } | Array<unknown>;
	} | null;
	probabilities?: { [key: string]: number } | null;
} & { [key: string]: unknown };
type Out_SearchResult = {
	date?: string | null;
	id?: number | null;
	last_updated?: string | null;
	snippet?: string | null;
	source?: Out_SearchSource | null;
	title?: string | null;
	url?: string | null;
} & { [key: string]: unknown };
type Out_SearchResultsOutputItem = {
	queries?: Array<string> | null | null;
	results?: Array<Out_SearchResult> | null | null;
	type?: 'search_results' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_SearchSource = 'web' | (string & {});
type Out_ShareFileOutputItem = {
	type?: 'share_file' | (string & {}) | null;
	call_id?: string | null;
	file_id?: string | null;
	filename?: string | null;
	size_bytes?: number | null;
	url?: string | null;
	error?: string | null;
} & { [key: string]: unknown };
type Out_SkillDownload = {
	revision?: string | null;
	name?: string | null;
	download_url?: string | null;
} & { [key: string]: unknown };
type Out_SkillList = {
	skills?: Array<Out_SkillSummary> | null;
	next_page_token?: string | null;
} & { [key: string]: unknown };
type Out_SkillLoadedOutputItem = {
	type?: 'skill_loaded' | (string & {}) | null;
	name?: string | null;
} & { [key: string]: unknown };
type Out_SkillRevision = {
	revision?: string | null;
	name?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_SkillRevisionList = {
	revisions?: Array<Out_SkillRevision> | null;
	next_page_token?: string | null;
} & { [key: string]: unknown };
type Out_SkillSummary = {
	skill_id?: string | null;
	name?: string | null;
	revision?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & { [key: string]: unknown };
type Out_Status =
	| 'completed'
	| 'failed'
	| 'incomplete'
	| 'in_progress'
	| 'queued'
	| 'cancelled'
	| (string & {});
type Out_ToolCallDetails = {
	invocation?: number | null;
	cost_usd?: number | null;
	token_usage?: Array<Out_ToolCallTokenUsage> | null;
} & { [key: string]: unknown };
type Out_ToolCallTokenUsage = {
	model?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
	input_tokens_details?: Out_InputTokensDetails | null;
	output_tokens_details?: Out_OutputTokensDetails | null;
} & { [key: string]: unknown };
type Out_ToolSearchOutputItem = {
	type?: 'tool_search_output' | (string & {}) | null;
	id?: string | null;
	call_id?: string | null | null;
	execution?: string | null;
	arguments?: string | null;
	tools?: Array<Out_NamespaceTool> | null;
	status?: string | null;
} & { [key: string]: unknown };
type Out_UrlContent = {
	snippet?: string | null;
	title?: string | null;
	url?: string | null;
} & { [key: string]: unknown };
type Out_Usage = {
	input_tokens?: number | null;
	output_tokens?: number | null;
	tool_calls_details?: { [key: string]: Out_DecisionToolCallDetails } | null;
} & { [key: string]: unknown };
type Out_VideoSearchHit = {
	title?: string | null;
	url?: string | null;
	source?: string | null;
	snippet?: string | null;
	channel?: string | null;
	duration?: string | null;
} & { [key: string]: unknown };
type Out_VideoSearchResponse = {
	total?: number | null;
	hits?: Array<Out_VideoSearchHit> | null;
} & { [key: string]: unknown };
export type PerplexityAiOperationInputs = {
	'agent.ask': {
		input:
			| string
			| Array<
					| In_AskInputMessage
					| In_AskFunctionCallInput
					| In_AskFunctionCallOutputInput
			  >;
		instructions?: string;
		effort?: string;
		model?: string;
		models?: Array<string>;
		tools?: Array<
			| In_AskWebSearchTool
			| In_AskImageSearchTool
			| In_AskFinanceSearchTool
			| In_AskPeopleSearchTool
			| In_AskFetchUrlTool
			| In_AskFunctionTool
			| In_AskFileSearchTool
		>;
		tool_choice?: In_ToolChoice;
		response_format?: In_ResponseFormat;
		previous_response_id?: string;
		store?: boolean;
		max_steps?: number;
		max_output_tokens?: number;
		reasoning?: In_ReasoningConfig;
		include?: Array<In_ResponseIncludable>;
		language_preference?: string;
		temperature?: number;
		top_p?: number;
		metadata?: { [key: string]: string };
	};
	'agent.cancel': {
		id: string;
	};
	'agent.cancelChild': {
		id: string;
		agent: string;
	};
	'agent.create': {
		input: In_Input;
		background?: boolean;
		instructions?: string;
		include?: Array<In_ResponseIncludable>;
		language_preference?: string;
		max_output_tokens?: number;
		max_steps?: number;
		model?: string;
		models?: Array<string>;
		effort?: string;
		profile?: In_ProfileReference;
		previous_response_id?: string;
		prompt_cache_key?: string;
		prompt_cache_options?: In_PromptCacheOptions;
		reasoning?: In_ReasoningConfig;
		response_format?: In_ResponseFormat;
		store?: boolean;
		tools?: Array<In_Tool>;
		tool_choice?: In_ToolChoice;
		skills?: Array<In_Skill>;
		temperature?: number;
		top_p?: number;
		metadata?: { [key: string]: string };
		safety_identifier?: string;
		user?: string;
		truncation?: ('auto' | 'disabled') | null;
		multi_agent?: In_MultiAgentConfig;
	};
	'agent.createLiveView': {
		id: string;
	};
	'agent.downloadFile': {
		id: string;
		file_id: string;
	};
	'agent.get': {
		id: string;
	};
	'agent.getAnswer': {
		id: string;
	};
	'agent.getChild': {
		id: string;
		agent: string;
	};
	'agent.listFiles': {
		id: string;
	};
	'agent.research': {
		input:
			| string
			| Array<
					| In_AskInputMessage
					| In_AskFunctionCallInput
					| In_AskFunctionCallOutputInput
			  >;
		instructions?: string;
		effort?: string;
		model?: string;
		tools?: Array<
			| In_AskWebSearchTool
			| In_AskFinanceSearchTool
			| In_AskPeopleSearchTool
			| In_AskFetchUrlTool
			| In_AskFileSearchTool
		>;
		max_steps?: number;
		response_format?: In_ResponseFormat;
		previous_response_id?: string;
		max_output_tokens?: number;
		reasoning?: In_ReasoningConfig;
		include?: Array<In_ResponseIncludable>;
		language_preference?: string;
		metadata?: { [key: string]: string };
	};
	'batches.cancel': {
		batch_id: string;
	};
	'batches.create': {
		idempotency_key?: string;
		input_file_id: string;
		endpoint: '/v1/responses' | '/v1/decisions';
		completion_window?: '24h';
		metadata?: { [key: string]: string } | null;
	};
	'batches.get': {
		batch_id: string;
	};
	'batches.list': {
		limit?: number;
		after?: string;
	};
	'context.fetch': {
		urls: Array<string>;
		formats?: Array<'markdown' | 'html' | 'links' | 'highlights'>;
		highlights?: In_ContextHighlights;
		markdown?: In_ContextMarkdownOptions;
		if_modified_since?: string;
		max_age_seconds?: number;
		cache_only?: boolean;
		snapshot_as_of?: string;
		timeout_ms?: number;
		criteria?: { [key: string]: In_ContextCriteriaQuestion };
	};
	'decisions.create': {
		model: string;
		state: string | { [key: string]: unknown } | Array<unknown>;
		questions: { [key: string]: In_Question };
		mode?: 'web_grounding';
		max_staleness?: number;
	};
	'embeddings.create': {
		input:
			| string
			| Array<string>
			| Array<Array<string>>
			| Array<{
					type: 'image';
					image: string;
			  }>;
		model:
			| 'pplx-embed-v2-context-0.6b'
			| 'pplx-embed-v2-context-9b'
			| 'pplx-embed-v1-0.6b'
			| 'pplx-embed-v1-4b';
		input_type?: 'query' | 'document';
		num_chunks?: 1 | 2 | 4 | 8 | 16 | 32;
		dimensions?: number;
		encoding_format?: 'base64_int8' | 'base64_binary';
	};
	'embeddings.createContextualized': {
		input: Array<Array<string>>;
		model: 'pplx-embed-context-v1-0.6b' | 'pplx-embed-context-v1-4b';
		dimensions?: number;
		encoding_format?: 'base64_int8' | 'base64_binary';
	};
	'files.delete': {
		file_id: string;
	};
	'files.download': {
		file_id: string;
	};
	'files.get': {
		file_id: string;
	};
	'files.list': {
		limit?: number;
		after?: string;
		order?: 'asc' | 'desc';
		purpose?: 'batch' | 'batch_output';
	};
	'files.upload': {
		file: FileInput;
		purpose: 'batch';
	};
	'models.list': { [key: string]: unknown };
	'monitors.create': {
		idempotency_key?: string;
		name: string;
		goal?: string;
		targets: In_MonitorTargets;
		schedule: In_MonitorScheduleRequest;
		webhook?: In_MonitorWebhookRequest | null;
		metadata?: In_MonitorMetadata;
		allow_backfill?: boolean;
	};
	'monitors.delete': {
		monitor_id: string;
	};
	'monitors.get': {
		monitor_id: string;
	};
	'monitors.getRun': {
		monitor_id: string;
		run_id: string;
	};
	'monitors.list': {
		limit?: number;
		after?: string;
	};
	'monitors.listRuns': {
		monitor_id: string;
		limit?: number;
		after?: string;
	};
	'monitors.pause': {
		monitor_id: string;
	};
	'monitors.resume': {
		monitor_id: string;
	};
	'monitors.run': {
		monitor_id: string;
	};
	'monitors.testWebhook': {
		monitor_id: string;
	};
	'monitors.update': {
		monitor_id: string;
		name?: string;
		goal?: string | null;
		targets?: In_MonitorTargets;
		schedule?: In_MonitorScheduleRequest;
		webhook?: In_MonitorWebhookRequest | null;
		metadata?: { [key: string]: string } | null;
	};
	'orchestrator.createChatCompletion': {
		routing?: In_OrchestratorRouting | (null | null);
		metadata?: In_OrchestratorChatMetadata;
		temperature?: number | null;
		top_p?: number | null;
		safety_identifier?: string | null;
		prompt_cache_key?: string | null;
		service_tier?: In_OrchestratorChatServiceTier;
		prompt_cache_options?: In_OrchestratorChatPromptCacheOptionsParam;
		messages: Array<In_OrchestratorChatChatCompletionRequestMessage>;
		model: In_OrchestratorChatModelIdsShared;
		verbosity?: In_OrchestratorChatVerbosity;
		reasoning_effort?: In_OrchestratorChatReasoningEffort;
		reasoning_mode?: string;
		max_completion_tokens?: number | null;
		response_format?:
			| In_OrchestratorChatResponseFormatText
			| In_OrchestratorChatResponseFormatJsonSchema
			| In_OrchestratorChatResponseFormatJsonObject;
		stop?: In_OrchestratorChatStopConfiguration;
		tools?: Array<
			| In_OrchestratorChatChatCompletionTool
			| In_OrchestratorChatCustomToolChatCompletions
		>;
		tool_choice?: In_OrchestratorChatChatCompletionToolChoiceOption;
		parallel_tool_calls?: In_OrchestratorChatParallelToolCalls;
	};
	'orchestrator.getModel': {
		model: string;
	};
	'orchestrator.listModels': { [key: string]: unknown };
	'search.images': {
		query: string;
		size?: number;
		country?: string;
	};
	'search.videos': {
		query: string;
		size?: number;
		country?: string;
	};
	'search.web': {
		query: string | Array<string>;
		max_results?: number;
		max_tokens_per_page?: number;
		search_type?: 'web' | 'fast' | 'people';
		country?: string;
		latitude?: number;
		longitude?: number;
		search_language_filter?: Array<string>;
		display_server_time?: boolean;
		snapshot_as_of?: string;
		search_domain_filter?: Array<string>;
		last_updated_after_filter?: In_Date;
		last_updated_before_filter?: In_Date;
		search_after_date_filter?: In_Date;
		search_before_date_filter?: In_Date;
		search_recency_filter?: In_SearchRecencyFilter;
	};
	'skills.create': {
		file: FileInput;
	};
	'skills.delete': {
		skill_id: string;
		expected_revision: string;
	};
	'skills.get': {
		skill_id: string;
		revision?: string;
	};
	'skills.getDownloadUrl': {
		skill_id: string;
		revision?: string;
	};
	'skills.list': {
		limit?: number;
		page_token?: string;
	};
	'skills.listRevisions': {
		skill_id: string;
		limit?: number;
		page_token?: string;
	};
	'skills.update': {
		skill_id: string;
		expected_revision: string;
		file: FileInput;
	};
};
export type PerplexityAiOperationOutputs = {
	'agent.ask': Out_AgentAnswer;
	'agent.cancel': {
		response_id?: string | null;
		status?: 'cancelling' | (string & {}) | null;
	} & { [key: string]: unknown };
	'agent.cancelChild': {
		agent_id?: string | null;
		status?: 'cancelling' | (string & {}) | null;
	} & { [key: string]: unknown };
	'agent.create': Out_ResponsesResponse;
	'agent.createLiveView': {
		url?: string | null;
		expires_at?: number | null;
	} & { [key: string]: unknown };
	'agent.downloadFile': FileOutput;
	'agent.get': Out_ResponsesResponse;
	'agent.getAnswer': Out_AgentAnswer;
	'agent.getChild': Out_ResponsesResponse;
	'agent.listFiles': Out_ResponseFileList;
	'agent.research': Out_AgentAnswer;
	'batches.cancel': Out_Batch;
	'batches.create': Out_Batch;
	'batches.get': Out_Batch;
	'batches.list': Out_BatchList;
	'context.fetch': Out_ContextResponse;
	'decisions.create': Out_DecisionsResponse;
	'embeddings.create': Out_EmbeddingsResponse;
	'embeddings.createContextualized': Out_ContextualizedEmbeddingsResponse;
	'files.delete': Out_BatchFileDeleted;
	'files.download': FileOutput;
	'files.get': Out_BatchFile;
	'files.list': Out_BatchFileList;
	'files.upload': Out_BatchFile;
	'models.list': Out_ListModelsResponse;
	'monitors.create': Out_Monitor;
	'monitors.delete': Out_DeleteMonitorResponse;
	'monitors.get': Out_Monitor;
	'monitors.getRun': Out_MonitorRun;
	'monitors.list': Out_MonitorList;
	'monitors.listRuns': Out_MonitorRunList;
	'monitors.pause': Out_Monitor;
	'monitors.resume': Out_Monitor;
	'monitors.run': Out_MonitorRun;
	'monitors.testWebhook': Out_MonitorWebhookTest;
	'monitors.update': Out_Monitor;
	'orchestrator.createChatCompletion': Out_OrchestratorChatCreateChatCompletionResponse;
	'orchestrator.getModel': Out_OrchestratorChatModel;
	'orchestrator.listModels': Out_OrchestratorChatModelList;
	'search.images': Out_ImageSearchResponse;
	'search.videos': Out_VideoSearchResponse;
	'search.web': Out_ApiSearchResponse;
	'skills.create': Out_ManagedSkill;
	'skills.delete': {
		deleted?: boolean | null;
	} & { [key: string]: unknown };
	'skills.get': Out_ManagedSkill;
	'skills.getDownloadUrl': Out_SkillDownload;
	'skills.list': Out_SkillList;
	'skills.listRevisions': Out_SkillRevisionList;
	'skills.update': Out_ManagedSkill;
};
export type PerplexityAiOperationId = keyof PerplexityAiOperationInputs;
