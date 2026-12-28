// Generated from Perplexity's OpenAPI 1.0.0 (docs.perplexity.ai/openapi.json). Run the Perplexity generator (corsair-brain kits/plugin-gen/perplexity) to update.
// `unknown`, not OpenApiSchema: TypeScript gives the object literals of one list each other's properties as
// `undefined`, and the map of properties refuses those. The generator writes OpenApiSchema values, manifest.ts reads
// them as that, and generated.test.ts builds every one.
export const definitionData0: Record<string, () => unknown> = {
	AllowedToolCallers: () => ({
		description:
			'How the model can call the tool. `direct` lets the model call the tool directly. `programmatic` lets a Code Mode program call the tool, and the request must also have the `programmatic_tool_calling` tool. When omitted, the model calls the tool directly.',
		minItems: 1,
		maxItems: 2,
		uniqueItems: true,
		type: 'array',
		items: { enum: ['direct', 'programmatic'], type: 'string' },
	}),
	Annotation: () => ({
		description: 'Text annotation (URL citation)',
		type: 'object',
		properties: {
			end_index: {
				description: 'End character index of the annotated text',
				type: 'integer',
			},
			start_index: {
				description: 'Start character index of the annotated text',
				type: 'integer',
			},
			title: { description: 'Title of the cited source', type: 'string' },
			type: { description: 'Annotation type (url_citation)', type: 'string' },
			url: { description: 'URL of the cited source', type: 'string' },
		},
	}),
	Answer: () => ({
		description: "One answer. Its `type` matches the question's `type`.",
		oneOf: [
			{ $ref: 'NoulAnswer' },
			{ $ref: 'ScoreAnswer' },
			{ $ref: 'ChoiceAnswer' },
			{ $ref: 'LocateAnswer' },
		],
	}),
	ApiSearchPage: () => ({
		description: 'A single page from search results',
		required: ['title', 'url', 'snippet'],
		type: 'object',
		properties: {
			title: { description: 'Title of the page', type: 'string' },
			url: { description: 'URL of the page', type: 'string' },
			snippet: {
				description:
					'Text extracted from the page that is relevant to the query. Not the full page.',
				type: 'string',
			},
			date: {
				description:
					'Publication date of the page (YYYY-MM-DD). Omitted when the publication date is unknown.',
				anyOf: [{ type: 'string' }, { type: 'null' }],
			},
			last_updated: {
				description:
					'Date the page was last updated (YYYY-MM-DD). Omitted on `snapshot_as_of` searches.',
				anyOf: [{ type: 'string' }, { type: 'null' }],
			},
		},
	}),
	ApiSearchResponse: () => ({
		required: ['results', 'id'],
		type: 'object',
		properties: {
			results: {
				description:
					'Ranked results. With several queries, results from all queries share one list.',
				type: 'array',
				items: { $ref: 'ApiSearchPage' },
			},
			id: { description: 'Request ID.', type: 'string' },
			server_time: {
				description:
					'Server processing time, such as `0.163s`. Not included in responses by default.',
				anyOf: [{ type: 'string' }, { type: 'null' }],
			},
		},
	}),
	ApprovalFilter: () => ({
		description:
			'Matches a tool when every present field matches. An empty filter matches every tool.',
		additionalProperties: false,
		type: 'object',
		properties: {
			tool_names: {
				description:
					'Exact, case-sensitive tool names. Omitted, null, or empty imposes no name constraint.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			read_only: {
				description:
					'Matches the untrusted catalog classification reported as `mcp_list_tools.tools[].annotations.read_only`. Omitted or null imposes no classification constraint.',
				nullable: true,
				type: 'boolean',
			},
		},
	}),
	ApprovalFilters: () => ({
		description:
			'Per-tool approval filters. An absent or null member matches no tool. Matching `always` takes precedence over matching `never`, and an unmatched call requires approval.',
		additionalProperties: false,
		type: 'object',
		properties: {
			always: {
				description: 'Calls matching this filter require approval.',
				oneOf: [{ $ref: 'ApprovalFilter' }, { type: 'null' }],
			},
			never: {
				description:
					'Calls matching this filter run automatically unless `always` also matches.',
				oneOf: [{ $ref: 'ApprovalFilter' }, { type: 'null' }],
			},
		},
	}),
	AskFetchUrlTool: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			max_urls: {
				description: 'Maximum number of URLs to fetch per tool call',
				minimum: 1,
				maximum: 10,
				type: 'integer',
			},
			type: { enum: ['fetch_url'], type: 'string' },
			filters: {
				type: 'object',
				properties: {
					snapshot_as_of: {
						description:
							'Fetch each page as of this RFC 3339 time with a time zone, such as 2026-11-01T00:00:00Z. It must not be in the future or more than 365 days ago.',
						type: 'string',
					},
				},
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	AskFileSearchTool: () => ({
		description:
			"Searches the Universal Platform namespaces of the org of the API key. The key needs namespaces scopes. Zero data retention orgs get a 400. Set exactly one of `namespaces` or its OpenAI-compatible alias `vector_store_ids`. Limits that differ from OpenAI's file_search: - Namespaces per tool: we allow 1 to 4. OpenAI documents no limit for `vector_store_ids`.",
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			allowed_callers: { $ref: 'AllowedToolCallers' },
			type: { enum: ['file_search'], type: 'string' },
			namespaces: {
				description:
					'1 to 4 namespaces to search, each an id or {namespace, permission: read}. agent.ask only reads them.',
				minItems: 1,
				maxItems: 4,
				type: 'array',
				items: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['namespace'],
							additionalProperties: false,
							type: 'object',
							properties: {
								namespace: { type: 'string' },
								permission: { enum: ['read'], type: 'string' },
							},
						},
					],
				},
			},
			vector_store_ids: {
				description:
					'OpenAI-compatible alias of `namespaces`, for OpenAI SDK clients. Prefer `namespaces`. 1 to 4 namespace ids, each read-only (`read`).',
				minItems: 1,
				maxItems: 4,
				type: 'array',
				items: { type: 'string' },
			},
			max_num_results: {
				description:
					'Most hits returned to the model per search, 1 to 50. The model may ask for fewer on a single search, never more. When not set, the default is 10 and the model can ask for 1 to 100.',
				minimum: 1,
				maximum: 50,
				type: 'integer',
			},
			filters: {
				description:
					'OpenAI file_search attribute filter. A comparison is `{"type": "eq|ne|gt|gte|lt|lte|in|nin", "key": "...", "value": ...}`. A comparison without `type` is `eq`. A compound is `{"type": "and|or", "filters": [...]}`. Limits OpenAI does not have: at most 4 levels and 32 nodes, keys of 1 to 128 characters, and `in`/`nin` lists of 1 to 100 items.',
				additionalProperties: true,
				type: 'object',
			},
			ranking_options: { $ref: 'FileSearchRankingOptions' },
		},
	}),
	AskFinanceSearchTool: () => ({
		description: 'Finance search tool configuration for the Agent API',
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Tool type identifier',
				enum: ['finance_search'],
				type: 'string',
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	AskFunctionCallInput: () => ({
		required: ['type', 'call_id', 'name', 'arguments'],
		additionalProperties: false,
		type: 'object',
		properties: {
			arguments: {
				description: 'Function arguments (JSON string)',
				type: 'string',
			},
			call_id: {
				description: 'The call_id that correlates with function_call_output',
				type: 'string',
			},
			name: { description: 'The function name', type: 'string' },
			thought_signature: {
				description: 'Base64-encoded signature for thinking models',
				type: 'string',
			},
			type: { enum: ['function_call'], type: 'string' },
			caller: { $ref: 'ProgramToolCaller' },
		},
	}),
	AskFunctionCallOutputInput: () => ({
		required: ['type', 'call_id', 'output'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: {
				nullable: true,
				description:
					'Replay metadata populated when this item was returned by the API.',
				type: 'string',
			},
			call_id: {
				description: 'The call_id from function_call output',
				type: 'string',
			},
			name: {
				description: 'Function name (required by some providers)',
				type: 'string',
			},
			output: {
				description:
					'Function result as a JSON string or an array of input_text and input_image content parts.',
				oneOf: [
					{ type: 'string' },
					{
						type: 'array',
						items: {
							oneOf: [
								{ $ref: 'FunctionCallOutputTextPart' },
								{ $ref: 'FunctionCallOutputImagePart' },
							],
						},
					},
				],
			},
			status: {
				nullable: true,
				description:
					'Replay metadata populated when this item was returned by the API.',
				enum: ['in_progress', 'completed', 'incomplete'],
				type: 'string',
			},
			thought_signature: {
				description: 'Base64-encoded signature from function_call',
				type: 'string',
			},
			type: { enum: ['function_call_output'], type: 'string' },
			caller: { $ref: 'ProgramToolCaller' },
		},
	}),
	AskFunctionTool: () => ({
		required: ['type', 'name', 'description'],
		additionalProperties: false,
		type: 'object',
		properties: {
			description: {
				description:
					'A description of what the function does. A request that omits it, or sends an empty string or only spaces, returns HTTP 400 with the message `validation failed: tools[N]: function tool description is required`. `N` is the zero-based position of the tool in `tools`.',
				minLength: 1,
				type: 'string',
			},
			name: { description: 'The name of the function', type: 'string' },
			parameters: {
				description: "JSON Schema defining the function's parameters",
				additionalProperties: true,
				type: 'object',
			},
			strict: {
				description: 'Whether to enable strict schema validation',
				type: 'boolean',
			},
			type: { enum: ['function'], type: 'string' },
			allowed_callers: { $ref: 'AllowedToolCallers' },
			output_schema: {
				description:
					'JSON Schema describing the function result available to JavaScript programs',
				additionalProperties: true,
				type: 'object',
			},
		},
	}),
	AskImageSearchTool: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['image_search'], type: 'string' },
			max_results: { minimum: 1, maximum: 30, type: 'integer' },
			filters: { $ref: 'ImageSearchFilters' },
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	AskInputMessage: () => ({
		required: ['type', 'role', 'content'],
		additionalProperties: false,
		type: 'object',
		properties: {
			content: { $ref: 'InputContent' },
			role: {
				enum: ['user', 'assistant', 'system', 'developer'],
				type: 'string',
			},
			type: { enum: ['message'], type: 'string' },
		},
	}),
	AskPeopleSearchTool: () => ({
		description: 'People search tool configuration for the Agent API',
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Tool type identifier',
				enum: ['people_search'],
				type: 'string',
			},
			max_tokens: {
				description: 'Maximum total tokens for search context',
				minimum: 1,
				maximum: 120000,
				type: 'integer',
			},
			max_tokens_per_page: {
				description: 'Maximum tokens to extract per search result page',
				minimum: 1,
				maximum: 20000,
				type: 'integer',
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	AskWebSearchTool: () => ({
		description: 'Web search tool configuration for the Responses API',
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			filters: {
				description: 'Domain and date filters for search results',
				$ref: 'WebSearchFilters',
			},
			search_type: {
				description:
					"Search type for this tool. `web` uses standard web search. `fast` uses the lower-latency Fast Search path, billed at $1.00 per 1,000 invocations plus model tokens. When omitted, inherits the effort's search type if configured; otherwise uses `web`.",
				enum: ['web', 'fast'],
				type: 'string',
			},
			max_results: {
				description:
					'Upper bound on the number of search results collected per call. Must be between 1 and 50; values outside that range are rejected with a 400 error.',
				minimum: 1,
				maximum: 50,
				type: 'integer',
			},
			max_tokens: {
				description: 'Maximum total tokens for search context',
				type: 'integer',
			},
			max_tokens_per_page: {
				description: 'Maximum tokens to extract per search result page',
				type: 'integer',
			},
			type: {
				description: 'Tool type identifier',
				enum: ['web_search'],
				type: 'string',
			},
			user_location: {
				description: "User's location for search personalization",
				$ref: 'ToolUserLocation',
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	Batch: () => ({
		required: [
			'id',
			'object',
			'endpoint',
			'input_file_id',
			'completion_window',
			'status',
			'created_at',
			'request_counts',
			'usage',
		],
		type: 'object',
		properties: {
			id: { type: 'string' },
			object: { enum: ['batch'], type: 'string' },
			endpoint: { type: 'string' },
			errors: { nullable: true, allOf: [{ $ref: 'BatchErrors' }] },
			input_file_id: { type: 'string' },
			completion_window: { type: 'string' },
			status: { $ref: 'BatchStatus' },
			output_file_id: { nullable: true, type: 'string' },
			error_file_id: { nullable: true, type: 'string' },
			created_at: { description: 'Unix seconds', type: 'integer' },
			in_progress_at: { nullable: true, type: 'integer' },
			expires_at: { nullable: true, type: 'integer' },
			finalizing_at: { nullable: true, type: 'integer' },
			completed_at: { nullable: true, type: 'integer' },
			failed_at: { nullable: true, type: 'integer' },
			expired_at: { nullable: true, type: 'integer' },
			cancelling_at: { nullable: true, type: 'integer' },
			cancelled_at: { nullable: true, type: 'integer' },
			request_counts: { $ref: 'BatchRequestCounts' },
			usage: { $ref: 'BatchUsage' },
			metadata: {
				nullable: true,
				additionalProperties: { type: 'string' },
				type: 'object',
			},
		},
	}),
	BatchError: () => ({
		required: ['code', 'message'],
		type: 'object',
		properties: {
			code: { type: 'string' },
			message: { type: 'string' },
			line: {
				nullable: true,
				description: '1-based input line the error refers to',
				type: 'integer',
			},
		},
	}),
	BatchErrors: () => ({
		required: ['object', 'data'],
		type: 'object',
		properties: {
			object: { enum: ['list'], type: 'string' },
			data: { type: 'array', items: { $ref: 'BatchError' } },
		},
	}),
	BatchFile: () => ({
		required: ['id', 'object', 'bytes', 'created_at', 'filename', 'purpose'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			object: { enum: ['file'], type: 'string' },
			bytes: { type: 'integer' },
			created_at: { description: 'Unix seconds', type: 'integer' },
			expires_at: {
				nullable: true,
				description: 'Unix seconds',
				type: 'integer',
			},
			filename: { type: 'string' },
			purpose: {
				description:
					'`batch` for uploads, `batch_output` for output and error files',
				enum: ['batch', 'batch_output'],
				type: 'string',
			},
		},
	}),
	BatchFileDeleted: () => ({
		required: ['id', 'object', 'deleted'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			object: { enum: ['file'], type: 'string' },
			deleted: { type: 'boolean' },
		},
	}),
	BatchFileList: () => ({
		required: ['object', 'data', 'has_more'],
		type: 'object',
		properties: {
			object: { enum: ['list'], type: 'string' },
			data: { type: 'array', items: { $ref: 'BatchFile' } },
			first_id: { nullable: true, type: 'string' },
			last_id: { nullable: true, type: 'string' },
			has_more: { type: 'boolean' },
		},
	}),
	BatchList: () => ({
		required: ['object', 'data', 'has_more'],
		type: 'object',
		properties: {
			object: { enum: ['list'], type: 'string' },
			data: { type: 'array', items: { $ref: 'Batch' } },
			first_id: { nullable: true, type: 'string' },
			last_id: { nullable: true, type: 'string' },
			has_more: { type: 'boolean' },
		},
	}),
	BatchRequestCounts: () => ({
		required: ['total', 'completed', 'failed'],
		type: 'object',
		properties: {
			total: { type: 'integer' },
			completed: { type: 'integer' },
			failed: { type: 'integer' },
		},
	}),
	BatchStatus: () => ({
		enum: [
			'validating',
			'in_progress',
			'finalizing',
			'completed',
			'expired',
			'cancelling',
			'cancelled',
			'failed',
		],
		type: 'string',
	}),
	BatchUsage: () => ({
		required: [
			'input_tokens',
			'input_tokens_details',
			'output_tokens',
			'output_tokens_details',
			'total_tokens',
		],
		type: 'object',
		properties: {
			input_tokens: { type: 'integer' },
			input_tokens_details: {
				required: ['cached_tokens'],
				type: 'object',
				properties: { cached_tokens: { type: 'integer' } },
			},
			output_tokens: { type: 'integer' },
			output_tokens_details: {
				required: ['reasoning_tokens'],
				type: 'object',
				properties: { reasoning_tokens: { type: 'integer' } },
			},
			total_tokens: { type: 'integer' },
		},
	}),
	BrowserTool: () => ({
		description:
			'Gives the model a web browser. The model can open pages, read them, click, type, take screenshots, and download files.',
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'Tool type identifier',
				enum: ['browser'],
				type: 'string',
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	BuiltinSkill: () => ({
		required: ['type', 'name'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['builtin'], type: 'string' },
			name: {
				description:
					'Built-in skill to make available to the model. office is the full Office bundle (enables all four leaves). office/docx, office/pdf, office/pptx, office/xlsx each create polished documents of that type from scratch, with structural validation and visual QA.',
				enum: [
					'office',
					'office/docx',
					'office/pdf',
					'office/pptx',
					'office/xlsx',
				],
				type: 'string',
			},
		},
	}),
	ChildAgentConfig: () => ({
		description: 'Model, tools, instructions, and budgets for child agents.',
		type: 'object',
		properties: {
			model: {
				description:
					'Default child model. With a direct parent model, omitting this field uses the parent model. The parent can override this default in spawn_agent; use predefined_agents to prevent spawn-time model overrides.',
				type: 'string',
			},
			instructions: {
				description: 'Instructions for children.',
				type: 'string',
			},
			tools: {
				description:
					'Hosted tools children may use. An empty array disables tools.',
				type: 'array',
				items: {
					enum: ['web_search', 'fetch_url', 'sandbox', 'finance_search'],
					type: 'string',
				},
			},
			reasoning_effort: {
				description: 'Reasoning effort for children.',
				enum: ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'],
				type: 'string',
			},
			max_steps: {
				description:
					"Step budget per child. With a direct parent model, omitting this field inherits the parent's max_steps.",
				minimum: 1,
				maximum: 1000,
				type: 'integer',
			},
			max_output_tokens: {
				description:
					"Output token budget per child. With a direct parent model, omitting this field inherits the parent's max_output_tokens.",
				minimum: 1,
				type: 'integer',
			},
		},
	}),
	ChoiceAnswer: () => ({
		description:
			'Answer to a `choice` question: the selected option, a confidence value, and the probability of each option.',
		required: ['choice', 'confidence', 'probabilities', 'type'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `choice`.',
				enum: ['choice'],
				type: 'string',
			},
			choice: {
				description: 'The option with the highest probability.',
				type: 'string',
			},
			confidence: {
				description:
					'Computed from `probabilities` as `(p_top - 1/n) / (1 - 1/n)`, where `p_top` is the highest probability and `n` is the number of options. 0 when every option is equally likely; 1 when one option has all the probability or there is only one option.',
				type: 'number',
			},
			probabilities: {
				description:
					'Probability of each option, keyed by option name. Values are between 0 and 1 and sum to approximately 1.',
				additionalProperties: { type: 'number' },
				type: 'object',
			},
		},
	}),
	ChoiceQuestion: () => ({
		description: 'A question that picks one of the options you define.',
		required: ['criteria', 'type'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `choice`.',
				enum: ['choice'],
				type: 'string',
			},
			instructions: {
				description: 'What to decide when choosing between the options.',
				anyOf: [
					{ type: 'string' },
					{ additionalProperties: true, type: 'object' },
					{ type: 'array', items: {} },
					{ type: 'null' },
				],
			},
			criteria: {
				description:
					'Option names mapped to a description of when each applies. Use `null` to let the name speak for itself. 1 to 255 options.',
				minProperties: 1,
				additionalProperties: {
					anyOf: [
						{ type: 'string' },
						{ additionalProperties: true, type: 'object' },
						{ type: 'array', items: {} },
						{ type: 'null' },
					],
				},
				type: 'object',
			},
		},
	}),
	ConnectorTool: () => ({
		description:
			'A saved managed or custom connector scoped to the authenticated Project.',
		required: ['type', 'id', 'server_label'],
		type: 'object',
		properties: {
			type: { enum: ['connector'], type: 'string' },
			id: { description: 'Opaque connector identifier.', type: 'string' },
			server_label: {
				description:
					"Unique per request, ^[a-zA-Z0-9_-]{1,64}$. Namespaces the connector's tools.",
				type: 'string',
			},
			server_description: {
				description: 'Optional model-facing namespace description.',
				type: 'string',
			},
			allowed_tools: {
				description:
					'Optional exact-name allowlist. Omitted or empty admits every live tool.',
				type: 'array',
				items: { type: 'string' },
			},
			require_approval: {
				description:
					'Approval policy for this connector\'s MCP tool calls. Omitted, null, or `"never"` runs every call automatically; `"always"` gates every call; the object form filters by exact tool name and reported read-only classification.',
				$ref: 'RequireApproval',
			},
		},
	}),
	ContentPart: () => ({
		required: ['type', 'text'],
		type: 'object',
		properties: {
			annotations: { type: 'array', items: { $ref: 'Annotation' } },
			text: { type: 'string' },
			type: { $ref: 'ContentPartType' },
		},
	}),
	ContentPartType: () => ({
		description: 'Type of a content part',
		enum: ['output_text'],
		type: 'string',
	}),
	ContextCost: () => ({
		description:
			'The cost of the request at list price: the per-URL rate for each billed URL, plus the Decisions API input token price of criteria.input_tokens when the request has criteria. It does not reflect account-specific discounts, credits, or adjustments. See [Context API pricing](https://docs.perplexity.ai/docs/getting-started/pricing#context-api-pricing).',
		required: ['total_cost', 'currency'],
		type: 'object',
		properties: {
			total_cost: {
				description:
					'fetched_urls at the list per-URL rate, plus the list price of criteria.input_tokens when the request has criteria, rounded to 5 decimals.',
				type: 'number',
			},
			currency: { $ref: 'ContextCurrency' },
		},
	}),
	ContextCriteriaOutcomes: () => ({
		description: 'What counts as true and what counts as false.',
		additionalProperties: false,
		type: 'object',
		properties: {
			true: {
				description:
					'What makes the answer true, 1 to 500 characters. It must contain a non-whitespace character.',
				minLength: 1,
				maxLength: 500,
				type: 'string',
			},
			false: {
				description:
					'What makes the answer false, 1 to 500 characters. It must contain a non-whitespace character.',
				minLength: 1,
				maxLength: 500,
				type: 'string',
			},
		},
	}),
	ContextCriteriaQuestion: () => ({
		description:
			'A yes or no question, or a statement to check, about each page.',
		required: ['type', 'instructions'],
		additionalProperties: false,
		type: 'object',
		properties: {
			instructions: {
				description:
					'The question to answer or the statement to check, 1 to 1000 characters. It must contain a non-whitespace character.',
				minLength: 1,
				maxLength: 1000,
				type: 'string',
			},
			type: {
				description: 'The question type. Always noul.',
				enum: ['noul'],
				type: 'string',
			},
			criteria: {
				description:
					'Optional descriptions of what makes the answer true and what makes it false.',
				$ref: 'ContextCriteriaOutcomes',
			},
		},
	}),
	ContextCriteriaUsage: () => ({
		description:
			'Token usage for criteria scoring. Present only when the request has criteria and scoring usage was reported.',
		required: ['input_tokens'],
		type: 'object',
		properties: {
			input_tokens: {
				description:
					'The tokens the decision model read to score the pages whose status.type is ok (page text plus the questions), billed as Decisions API input tokens.',
				type: 'integer',
			},
		},
	}),
	ContextCurrency: () => ({
		description: 'The currency of total_cost. Always USD.',
		enum: ['USD'],
		type: 'string',
	}),
	ContextDecisionNoulAnswer: () => ({
		description:
			'The answer to a noul question: the probability that the answer is yes or the statement is true.',
		required: ['noul', 'type'],
		type: 'object',
		properties: {
			type: { description: 'Always noul.', enum: ['noul'], type: 'string' },
			noul: {
				description:
					'The probability of yes or true, from 0 to 1. Values near 0.5 mean the model is unsure.',
				type: 'number',
			},
		},
	}),
	ContextDocument: () => ({
		description:
			'No field is ever null: a field without a value is omitted. markdown, html, links, and highlights appear only when requested and status.type is ok. metadata appears when status.type is ok or not_modified. A failed result has only url and status.',
		required: ['url', 'status'],
		type: 'object',
		properties: {
			url: { description: 'The URL exactly as you sent it.', type: 'string' },
			markdown: {
				description: 'The page content as Markdown.',
				type: 'string',
			},
			html: {
				description:
					"The page's HTML. Omitted for a page that is not HTML, such as a PDF.",
				type: 'string',
			},
			links: {
				description:
					"The page's links resolved to absolute URLs, without duplicates, in page order. [] for a page without links.",
				type: 'array',
				items: { type: 'string' },
			},
			highlights: {
				description:
					'The passages of the page most relevant to highlights.query, as one string of extracted page text. Omitted when no passage was returned within max_tokens_per_url.',
				type: 'string',
			},
			metadata: { $ref: 'ContextMetadata' },
			status: { $ref: 'ContextStatus' },
			criteria: {
				description:
					'The answer to each criteria question, keyed by question ID. Only when the request has criteria and status.type is ok; omitted when the page was not scored. A page whose scoring failed is not ok: it has status.type transient_error.',
				additionalProperties: { $ref: 'ContextDecisionNoulAnswer' },
				type: 'object',
			},
		},
	}),
	ContextHighlights: () => ({
		description:
			'Highlights settings. Required when formats includes highlights, and allowed only then.',
		required: ['query'],
		additionalProperties: false,
		type: 'object',
		properties: {
			query: {
				description:
					'What to look for in each page, 1 to 1024 characters. It must contain a non-whitespace character.',
				minLength: 1,
				maxLength: 1024,
				type: 'string',
			},
			max_tokens_per_url: {
				description: "Maximum length of each page's highlights, in tokens.",
				minimum: 1,
				maximum: 32768,
				type: 'integer',
			},
			subqueries: {
				description:
					'Up to 4 more things to find, each 1 to 1024 characters with a non-whitespace character. query still picks the parts of each page that highlights come from; subqueries only help choose the passages kept inside those parts. The query and all subqueries share max_tokens_per_url. [] is the same as omitting subqueries.',
				maxItems: 4,
				type: 'array',
				items: { minLength: 1, maxLength: 1024, type: 'string' },
			},
		},
	}),
	ContextMarkdownOptions: () => ({
		description:
			'Markdown settings. Allowed only when formats includes markdown or is omitted.',
		minProperties: 1,
		additionalProperties: false,
		type: 'object',
		properties: {
			inline_links: {
				description:
					'When true, links in markdown are written as [text](absolute URL) instead of only their text. The option does not change highlights, criteria, or the rest of markdown. Some links stay plain text, such as links inside code, links without text, links whose text spans more than one line, and links to a #fragment of the same page. A page that is not HTML gets no inline links. A URL that contains ( or ) is written in angle brackets.',
				type: 'boolean',
			},
		},
	}),
	ContextMetadata: () => ({
		description:
			"Returned when status.type is ok or not_modified, whatever formats asks for. A field without a value is omitted. Other meta tags in the page's head (name, property, or itemprop) with a non-empty name and value are returned under their lowercased name, such as og:title: a string, or an array of the distinct values in page order when the page repeats the tag. title, description, and author use the page's meta tag of the same name when no other value is found.",
		required: ['source_url'],
		additionalProperties: {
			oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }],
		},
		type: 'object',
		properties: {
			source_url: {
				description:
					'The URL the content came from, after normalization and redirects. It can differ from url.',
				type: 'string',
			},
			title: { description: 'Page title.', type: 'string' },
			description: { description: 'Page description.', type: 'string' },
			language: { description: 'Page language, such as en.', type: 'string' },
			author: { description: 'Page author.', type: 'string' },
			published_date: {
				description: 'Publication date (YYYY-MM-DD).',
				type: 'string',
			},
			content_type: {
				description: 'Content-Type reported for the page.',
				type: 'string',
			},
			origin: {
				description:
					'cached: a stored copy, chosen by max_age_seconds, cache_only, or snapshot_as_of. live: fetched for this request.',
				enum: ['cached', 'live'],
				type: 'string',
			},
			fetched_at: {
				description:
					'When the returned content was fetched. Omitted when snapshot_as_of is set.',
				type: 'string',
			},
			last_modified: {
				description:
					"The site's Last-Modified header, when it sent one. Send it as if_modified_since to check whether the page changed. It is not a publication date or fetch time.",
				type: 'string',
			},
		},
	}),
	ContextResponse: () => ({
		required: ['request_id', 'results', 'usage'],
		type: 'object',
		properties: {
			request_id: {
				description:
					'The request ID, the same value as the X-Request-Id response header. Include it when you contact support.',
				type: 'string',
			},
			results: {
				description: 'One result per input URL, in request order.',
				type: 'array',
				items: { $ref: 'ContextDocument' },
			},
			usage: { $ref: 'ContextUsage' },
		},
	}),
	ContextStatus: () => ({
		description: 'What happened to this URL.',
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description:
					'ok: the fetch succeeded; the result has metadata and the requested formats that are available. not_modified: unchanged since if_modified_since. invalid_url: not an absolute http or https URL. blocked: the URL is blocked and was not fetched. bot_challenge: the site answered with a bot challenge. crawl_failed: the fetch failed. crawl_timeout: fetching the page timed out. no_text: the page has no text, and the request asks for markdown, highlights, or criteria.',
				enum: [
					'ok',
					'not_modified',
					'invalid_url',
					'blocked',
					'bot_challenge',
					'crawl_failed',
					'crawl_timeout',
					'no_text',
					'no_content',
					'transient_error',
					'persistent_error',
					'internal_error',
				],
				type: 'string',
			},
			status_code: {
				description:
					"The site's own HTTP status, on ok, not_modified, bot_challenge, and crawl_failed, when the site answered.",
				type: 'integer',
			},
			message: {
				description:
					'A fixed sentence describing the failure. Only on failures.',
				type: 'string',
			},
		},
	}),
	ContextUsage: () => ({
		description:
			'The number of billed URLs in this request, the criteria scoring tokens when the request has criteria, and the cost at list price.',
		required: ['fetched_urls', 'cost'],
		type: 'object',
		properties: {
			fetched_urls: {
				description:
					'The number of billed URLs: the results whose status.type is ok or not_modified. Failed URLs are free, so this is 0 when every URL fails.',
				type: 'integer',
			},
			cost: { $ref: 'ContextCost' },
			criteria: { $ref: 'ContextCriteriaUsage' },
		},
	}),
	ContextualizedEmbeddingObject: () => ({
		description: 'A single contextualized embedding result',
		type: 'object',
		properties: {
			object: { description: 'The object type', type: 'string' },
			index: {
				description: 'The index of the document this chunk belongs to',
				type: 'integer',
			},
			data: {
				description: 'List of embedding objects for chunks in this document',
				type: 'array',
				items: { $ref: 'EmbeddingObject' },
			},
		},
	}),
	ContextualizedEmbeddingsResponse: () => ({
		description: 'Response body for contextualized embeddings request',
		type: 'object',
		properties: {
			object: { description: 'The object type', type: 'string' },
			data: {
				description: 'List of contextualized embedding objects',
				type: 'array',
				items: { $ref: 'ContextualizedEmbeddingObject' },
			},
			model: {
				description: 'The model used to generate embeddings',
				type: 'string',
			},
			usage: { $ref: 'EmbeddingsUsage' },
		},
	}),
	Currency: () => ({
		description: 'Currency code for cost values',
		enum: ['USD'],
		type: 'string',
	}),
	CustomSkill: () => ({
		required: ['type', 'id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['custom'], type: 'string' },
			id: {
				description:
					'Identifier of an organization-owned skill stored in Perplexity, in the form skill_<id>.',
				minLength: 1,
				maxLength: 128,
				type: 'string',
			},
			version: {
				description: 'Revision to load, or "latest". Omitted means "latest".',
				type: 'string',
			},
		},
	}),
	Date: () => ({
		description: 'Input: MM/DD/YYYY, Output: YYYY-MM-DD',
		type: 'string',
	}),
	DateFilters: () => ({
		type: 'object',
		properties: {
			last_updated_after_filter: {
				description: 'Return results updated after this date (MM/DD/YYYY)',
				$ref: 'Date',
			},
			last_updated_before_filter: {
				description: 'Return results updated before this date (MM/DD/YYYY)',
				$ref: 'Date',
			},
			search_after_date_filter: {
				description: 'Return results published after this date (MM/DD/YYYY)',
				$ref: 'Date',
			},
			search_before_date_filter: {
				description: 'Return results published before this date (MM/DD/YYYY)',
				$ref: 'Date',
			},
			search_recency_filter: {
				description: 'Filter by publication recency (hour/day/week/month/year)',
				$ref: 'SearchRecencyFilter',
			},
		},
	}),
	DecisionFetchedResult: () => ({
		description:
			'One fetched page used to replace URL-only state text before web search.',
		required: ['title', 'url', 'snippet'],
		type: 'object',
		properties: {
			title: {
				description: 'The fetched page title, up to 300 characters.',
				type: 'string',
			},
			url: { description: 'The fetched page URL, normalized.', type: 'string' },
			snippet: {
				description:
					'The page text that replaced the URL in state, up to 40,000 characters.',
				maxLength: 40000,
				type: 'string',
			},
		},
	}),
	DecisionSearchResult: () => ({
		description:
			'One web result added to `state` as evidence. Same fields as a Search API (`/search`) result.',
		required: ['title', 'url', 'snippet'],
		type: 'object',
		properties: {
			title: {
				description: 'The page title, up to 300 characters.',
				type: 'string',
			},
			url: {
				description:
					'The page URL, normalized. Each URL appears once in `search_results`.',
				type: 'string',
			},
			snippet: {
				description:
					'Page text, up to 2,000 characters per snippet. When several searches return the same URL, their snippets are joined by a `---` line.',
				type: 'string',
			},
			date: {
				description: 'Publication date, `YYYY-MM-DD`. Absent when unknown.',
				type: 'string',
			},
			last_updated: {
				description: 'Last update date, `YYYY-MM-DD`. Absent when unknown.',
				type: 'string',
			},
		},
	}),
	DecisionToolCallDetails: () => ({
		description: 'Billable operations for one grounding tool.',
		required: ['invocation'],
		type: 'object',
		properties: {
			invocation: {
				description: 'Billable operations for this tool, after deduplication.',
				minimum: 1,
				type: 'integer',
			},
		},
	}),
	DecisionsResponse: () => ({
		description:
			'Answers keyed by question name, plus the model that answered and token usage.',
		required: ['model', 'answers', 'usage'],
		type: 'object',
		properties: {
			model: {
				description: 'The model name you sent, echoed back.',
				type: 'string',
			},
			answers: {
				description: "One answer per question, under the question's name.",
				minProperties: 1,
				additionalProperties: { $ref: 'Answer' },
				type: 'object',
			},
			usage: {
				description: 'Token counts for this request.',
				allOf: [{ $ref: 'Usage' }],
			},
			search_results: {
				description:
					'Only with `mode` `web_grounding`: the web results added to `state` as evidence, one per URL, ordered by rank: the top result of each query, then the second of each, and so on. `[]` when no search evidence was added. Absent without `mode`. `usage.input_tokens` includes them.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'DecisionSearchResult' },
			},
			fetched_results: {
				description:
					'The page text that replaced a URL-only state before web search, returned with `mode: "web_grounding"`. Absent when no usable page text was fetched. `usage.input_tokens` includes the fetched text.',
				maxItems: 1,
				type: 'array',
				items: { $ref: 'DecisionFetchedResult' },
			},
		},
	}),
	DeleteMonitorResponse: () => ({
		required: ['id', 'object', 'deleted'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			object: { enum: ['monitor'], type: 'string' },
			deleted: { type: 'boolean' },
		},
	}),
	EmbeddingObject: () => ({
		description: 'A single embedding result',
		type: 'object',
		properties: {
			object: { description: 'The object type', type: 'string' },
			index: {
				description:
					'The index of the input text this embedding corresponds to',
				type: 'integer',
			},
			embedding: {
				description:
					'Base64-encoded embedding vector. For base64_int8: decode to signed int8 array (length = dimensions). For base64_binary: decode to packed bits (length = dimensions / 8 bytes).',
				type: 'string',
			},
		},
	}),
	EmbeddingsResponse: () => ({
		description: 'Response body for embeddings request',
		type: 'object',
		properties: {
			object: { description: 'The object type', type: 'string' },
			data: {
				description:
					'List of embedding objects. Pre-chunked documents and image inputs with num_chunks above 1 return one contextualized object per input, with chunk embeddings in data.',
				type: 'array',
				items: {
					anyOf: [
						{ $ref: 'EmbeddingObject' },
						{ $ref: 'ContextualizedEmbeddingObject' },
					],
				},
			},
			model: {
				description: 'The model used to generate embeddings',
				type: 'string',
			},
			usage: { $ref: 'EmbeddingsUsage' },
		},
	}),
	EmbeddingsUsage: () => ({
		description: 'Token usage for the embeddings request',
		type: 'object',
		properties: {
			prompt_tokens: {
				description: 'Number of tokens in the input texts',
				type: 'integer',
			},
			total_tokens: {
				description: 'Total number of tokens processed',
				type: 'integer',
			},
			cost: {
				description: 'Cost breakdown for the request',
				type: 'object',
				properties: {
					input_cost: {
						description: 'Cost for input tokens in USD',
						type: 'number',
					},
					total_cost: {
						description: 'Total cost for the request in USD',
						type: 'number',
					},
					currency: {
						description: 'Currency of the cost values',
						enum: ['USD'],
						type: 'string',
					},
				},
			},
		},
	}),
	ErrorInfo: () => ({
		description: 'Error information returned when a request fails',
		required: ['message'],
		type: 'object',
		properties: {
			code: { description: 'Error code', type: 'string' },
			message: { description: 'Human-readable error message', type: 'string' },
			type: { description: 'Error type category', type: 'string' },
		},
	}),
	FetchUrlResultsOutputItem: () => ({
		required: ['type', 'contents'],
		type: 'object',
		properties: {
			contents: { type: 'array', items: { $ref: 'UrlContent' } },
			type: { enum: ['fetch_url_results'], type: 'string' },
		},
	}),
	FetchUrlTool: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			max_urls: {
				description: 'Maximum number of URLs to fetch per tool call',
				minimum: 1,
				maximum: 10,
				type: 'integer',
			},
			type: { enum: ['fetch_url'], type: 'string' },
			filters: {
				type: 'object',
				properties: {
					snapshot_as_of: {
						description:
							'Fetch each page as of this RFC 3339 time with a time zone, such as 2026-11-01T00:00:00Z. It must not be in the future or more than 365 days ago.',
						type: 'string',
					},
				},
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	FileSearchCallAnswer: () => ({
		required: ['namespace', 'answer'],
		type: 'object',
		properties: {
			namespace: { type: 'string' },
			answer: {
				description:
					"Files API count or group-by response, or for get one file's chunks in order (`file_id`, `filename`, `title`, `chunks` with `chunk_position`, `text`, `page_numbers` and `row`, and `next_start`, null at the end of the file). For put and status, `files` with one item for each file in the call (`index`, `file_id`, `status` of `processing`, `ready` or `failed`, and for a failed file `reason`, `error` and `retryable`); status also returns the Files API's `filename` and `warnings`.",
				additionalProperties: true,
				type: 'object',
			},
		},
	}),
	FileSearchCallError: () => ({
		description:
			"Why the query or schema lookup of one namespace failed, or for put and status why one file failed (`type` is `file_failed`), with the Files API's error names.",
		required: ['namespace', 'type', 'message'],
		type: 'object',
		properties: {
			namespace: { type: 'string' },
			type: { type: 'string' },
			reason: { type: 'string' },
			message: { type: 'string' },
		},
	}),
	FileSearchCallOutputItem: () => ({
		description:
			"One file_search tool call, matching OpenAI's file_search_call item. `results` and metadata `answers` are set only when the request includes `file_search_call.results`. `filters`, `errors`, `action`, `arguments`, `answers` and `error` are fields OpenAI's item does not have.",
		required: ['type', 'id', 'status', 'queries'],
		type: 'object',
		properties: {
			type: { enum: ['file_search_call'], type: 'string' },
			id: { type: 'string' },
			status: {
				description:
					'`in_progress`, `searching`, `completed`, `incomplete` or `failed`.',
				type: 'string',
			},
			queries: { type: 'array', items: { type: 'string' } },
			results: {
				nullable: true,
				type: 'array',
				items: { $ref: 'FileSearchCallResult' },
			},
			filters: {
				description:
					'The attribute filter the model added to this search, in the same shape as `tools[].filters`. Omitted when the model added none.',
				additionalProperties: true,
				type: 'object',
			},
			errors: {
				description:
					'One entry for each namespace whose query or schema lookup failed, and for put and status one entry for each file that failed. Omitted when none failed.',
				type: 'array',
				items: { $ref: 'FileSearchCallError' },
			},
			action: {
				description:
					"`query` for a count or group-by call, `schema` for metadata discovery, `get` to read one file's chunks in order, `put` to add files to a private namespace, `status` to read their indexing status. Omitted for passage searches.",
				type: 'string',
			},
			arguments: {
				description:
					'Original model arguments as JSON for a query, schema, get or status call, before normalization. Omitted for put, whose per-file results are in `answers`. Caller namespace and filter restrictions still apply.',
				type: 'string',
			},
			answers: {
				description:
					'Successful query, schema, get, put or status answers by namespace. Included only with `file_search_call.results`; errors remain visible without it.',
				type: 'array',
				items: { $ref: 'FileSearchCallAnswer' },
			},
			error: {
				description:
					'Call-level failure of any action (search, query, schema, get, put or status), including invalid arguments, saying what went wrong. A get that starts past the end of the file completes with an error that says so. A put or status call where some files failed is `incomplete` and says how many failed.',
				type: 'string',
			},
		},
	}),
	FileSearchCallResult: () => ({
		description:
			"One hit, with OpenAI's result fields plus `title`, `page_numbers` and `namespace`. `text` is cut at 8 KB. `score` is the scaled rank score described at `ranking_options.score_threshold`. `attributes` is the file's Universal Platform metadata, so unlike OpenAI's it can hold lists and more than 16 keys.",
		required: ['file_id', 'filename', 'score', 'text'],
		type: 'object',
		properties: {
			file_id: { type: 'string' },
			filename: { type: 'string' },
			score: { type: 'number' },
			title: {
				description:
					"The file's title, or its filename when the file has no title.",
				type: 'string',
			},
			text: { type: 'string' },
			page_numbers: {
				description:
					'Pages the passage comes from, counted from 1; absent for Markdown, plain text or a DOCX without page-break markers, and [1] for files indexed before page numbers until they are uploaded again.',
				type: 'array',
				items: { type: 'integer' },
			},
			attributes: { additionalProperties: true, type: 'object' },
			namespace: {
				description:
					'The id of the namespace the hit came from, as the request named it.',
				type: 'string',
			},
		},
	}),
	FileSearchHybridSearch: () => ({
		description:
			"Turns on hybrid (dense + lexical) retrieval. The weights are Universal Platform weighted_rrf weights, sent as is. When this is absent the search uses Universal Platform's default retrieval. Both weights are required. Each weight takes its name or its OpenAI-compatible alias, not both. Unlike OpenAI, neither weight can be 0.",
		type: 'object',
		properties: {
			dense_weight: {
				description:
					'Weight of the dense (embedding) ranking. Above 0, at most 100.',
				type: 'number',
			},
			lexical_weight: {
				description:
					'Weight of the lexical (keyword) ranking. Above 0, at most 100.',
				type: 'number',
			},
			embedding_weight: {
				description:
					'OpenAI-compatible alias of `dense_weight`. Prefer `dense_weight`.',
				type: 'number',
			},
			text_weight: {
				description:
					'OpenAI-compatible alias of `lexical_weight`. Prefer `lexical_weight`.',
				type: 'number',
			},
		},
	}),
	FileSearchNamespace: () => ({
		description: 'A namespace id, or an object that also sets its permission.',
		oneOf: [{ type: 'string' }, { $ref: 'FileSearchNamespaceObject' }],
	}),
	FileSearchNamespaceObject: () => ({
		required: ['namespace'],
		additionalProperties: false,
		type: 'object',
		properties: {
			namespace: { description: 'A namespace id.', type: 'string' },
			permission: { $ref: 'FileSearchPermission' },
		},
	}),
	FileSearchPermission: () => ({
		description:
			'What the model may do in the namespace. `read` allows search, schema, query and get. `read_write` also allows put and status; put still needs a key with namespaces:add_content. The default is `read`, so set `read_write` to let the model add files.',
		enum: ['read', 'read_write'],
		type: 'string',
	}),
	FileSearchRankingOptions: () => ({
		type: 'object',
		properties: {
			ranker: {
				description:
					'`auto` (rerank on) or `none` (rerank off). The default is `auto`, also when `ranking_options` is absent. `default-2024-11-15` is an OpenAI-compatible alias of `auto`. Other values are rejected.',
				type: 'string',
			},
			score_threshold: {
				description:
					"Hits scoring below this, 0 to 1, are dropped. Unlike OpenAI's similarity score, the score is the Universal Platform fused rank (RRF) score scaled to 0 to 1, where a top hit for any one query scores 1.",
				minimum: 0,
				maximum: 1,
				type: 'number',
			},
			hybrid_search: { $ref: 'FileSearchHybridSearch' },
		},
	}),
	FileSearchTool: () => ({
		description:
			"Searches the Universal Platform namespaces of the org of the API key. The key needs namespaces scopes. Zero data retention orgs get a 400. Set exactly one of `namespaces` or its OpenAI-compatible alias `vector_store_ids`. Limits that differ from OpenAI's file_search: - Namespaces per tool: we allow 1 to 4. OpenAI documents no limit for `vector_store_ids`.",
		required: ['type'],
		type: 'object',
		properties: {
			allowed_callers: { $ref: 'AllowedToolCallers' },
			type: { enum: ['file_search'], type: 'string' },
			namespaces: {
				description:
					'1 to 4 entries, each listed once. An entry is a namespace id, or an object that also sets its permission. A plain id is read-only; set `permission` to `read_write` to let the model add files.',
				minItems: 1,
				maxItems: 4,
				type: 'array',
				items: { $ref: 'FileSearchNamespace' },
			},
			vector_store_ids: {
				description:
					'OpenAI-compatible alias of `namespaces`, for OpenAI SDK clients. Prefer `namespaces`. 1 to 4 namespace ids, each read-only (`read`).',
				minItems: 1,
				maxItems: 4,
				type: 'array',
				items: { type: 'string' },
			},
			max_num_results: {
				description:
					'Most hits returned to the model per search, 1 to 50. The model may ask for fewer on a single search, never more. When not set, the default is 10 and the model can ask for 1 to 100.',
				minimum: 1,
				maximum: 50,
				type: 'integer',
			},
			filters: {
				description:
					'OpenAI file_search attribute filter. A comparison is `{"type": "eq|ne|gt|gte|lt|lte|in|nin", "key": "...", "value": ...}`. A comparison without `type` is `eq`. A compound is `{"type": "and|or", "filters": [...]}`. Limits OpenAI does not have: at most 4 levels and 32 nodes, keys of 1 to 128 characters, and `in`/`nin` lists of 1 to 100 items.',
				additionalProperties: true,
				type: 'object',
			},
			ranking_options: { $ref: 'FileSearchRankingOptions' },
		},
	}),
	FinanceResult: () => ({
		description:
			'A single structured finance result returned by the finance_search tool.',
		required: ['category', 'content'],
		type: 'object',
		properties: {
			category: {
				description:
					'Finance category this result belongs to (for example, "quote").',
				type: 'string',
			},
			content: {
				description:
					'Structured content for the result, typically a markdown-formatted table or snippet.',
				type: 'string',
			},
			sources: {
				description: 'Source URLs backing the structured content.',
				type: 'array',
				items: { type: 'string' },
			},
			tickers: {
				description: 'Ticker symbols this result pertains to.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	FinanceResultsOutputItem: () => ({
		description:
			'Intermediate output item emitted when the finance_search tool runs. One item is emitted per tool invocation; the requested categories and tickers are echoed at the envelope level alongside the per-result entries.',
		required: ['type', 'results'],
		type: 'object',
		properties: {
			categories: {
				description:
					'Finance categories the tool was asked to retrieve for this invocation (for example, "quote").',
				type: 'array',
				items: { type: 'string' },
			},
			results: {
				description: 'Structured finance results returned for the invocation.',
				type: 'array',
				items: { $ref: 'FinanceResult' },
			},
			tickers: {
				description:
					'Ticker symbols the tool was asked to retrieve for this invocation.',
				type: 'array',
				items: { type: 'string' },
			},
			type: { enum: ['finance_results'], type: 'string' },
		},
	}),
	FinanceSearchTool: () => ({
		description: 'Finance search tool configuration for the Agent API',
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'Tool type identifier',
				enum: ['finance_search'],
				type: 'string',
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	FunctionCallInput: () => ({
		required: ['type', 'call_id', 'name', 'arguments'],
		type: 'object',
		properties: {
			arguments: {
				description: 'Function arguments (JSON string)',
				type: 'string',
			},
			call_id: {
				description: 'The call_id that correlates with function_call_output',
				type: 'string',
			},
			name: { description: 'The function name', type: 'string' },
			thought_signature: {
				description: 'Base64-encoded signature for thinking models',
				type: 'string',
			},
			type: { enum: ['function_call'], type: 'string' },
			caller: { $ref: 'ProgramToolCaller' },
		},
	}),
	FunctionCallOutputImagePart: () => ({
		required: ['type', 'image_url'],
		additionalProperties: false,
		type: 'object',
		properties: {
			detail: {
				nullable: true,
				description:
					'Accepted for OpenAI replay compatibility; native tool-result forwarding ignores this hint.',
				enum: ['low', 'high', 'auto'],
				type: 'string',
			},
			image_url: {
				description: 'A fully qualified HTTP(S) URL or base64 image data URI.',
				type: 'string',
			},
			type: { enum: ['input_image'], type: 'string' },
		},
	}),
	FunctionCallOutputInput: () => ({
		required: ['type', 'call_id', 'output'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: {
				nullable: true,
				description:
					'Replay metadata populated when this item was returned by the API.',
				type: 'string',
			},
			call_id: {
				description: 'The call_id from function_call output',
				type: 'string',
			},
			name: {
				description: 'Function name (required by some providers)',
				type: 'string',
			},
			output: {
				description:
					'Function result as a JSON string or an array of input_text and input_image content parts.',
				oneOf: [
					{ type: 'string' },
					{
						type: 'array',
						items: {
							oneOf: [
								{ $ref: 'FunctionCallOutputTextPart' },
								{ $ref: 'FunctionCallOutputImagePart' },
							],
						},
					},
				],
			},
			status: {
				nullable: true,
				description:
					'Replay metadata populated when this item was returned by the API.',
				enum: ['in_progress', 'completed', 'incomplete'],
				type: 'string',
			},
			thought_signature: {
				description: 'Base64-encoded signature from function_call',
				type: 'string',
			},
			type: { enum: ['function_call_output'], type: 'string' },
			caller: { $ref: 'ProgramToolCaller' },
		},
	}),
	FunctionCallOutputItem: () => ({
		required: ['type', 'id', 'status', 'name', 'call_id', 'arguments'],
		type: 'object',
		properties: {
			arguments: { description: 'JSON string of arguments', type: 'string' },
			call_id: {
				description: 'Correlates with function_call_output input',
				type: 'string',
			},
			id: { type: 'string' },
			name: { type: 'string' },
			status: { $ref: 'Status' },
			thought_signature: {
				description: 'Base64-encoded opaque signature for thinking models',
				type: 'string',
			},
			type: { enum: ['function_call'], type: 'string' },
			caller: { $ref: 'ProgramToolCaller' },
		},
	}),
	FunctionCallOutputTextPart: () => ({
		required: ['type', 'text'],
		additionalProperties: false,
		type: 'object',
		properties: {
			text: { type: 'string' },
			type: { enum: ['input_text'], type: 'string' },
		},
	}),
	FunctionTool: () => ({
		required: ['type', 'name', 'description'],
		type: 'object',
		properties: {
			description: {
				description:
					'A description of what the function does. A request that omits it, or sends an empty string or only spaces, returns HTTP 400 with the message `validation failed: tools[N]: function tool description is required`. `N` is the zero-based position of the tool in `tools`.',
				minLength: 1,
				type: 'string',
			},
			name: { description: 'The name of the function', type: 'string' },
			parameters: {
				description: "JSON Schema defining the function's parameters",
				additionalProperties: true,
				type: 'object',
			},
			strict: {
				description: 'Whether to enable strict schema validation',
				type: 'boolean',
			},
			type: { enum: ['function'], type: 'string' },
			allowed_callers: { $ref: 'AllowedToolCallers' },
			output_schema: {
				description:
					'JSON Schema describing the function result available to JavaScript programs',
				additionalProperties: true,
				type: 'object',
			},
		},
	}),
	ImageResult: () => ({
		description: 'A single image search result',
		required: ['image_url', 'origin_url', 'height', 'width'],
		type: 'object',
		properties: {
			image_url: { description: 'URL of the image', type: 'string' },
			origin_url: {
				description: 'Original URL where the image was found',
				type: 'string',
			},
			height: { description: 'Height of the image in pixels', type: 'integer' },
			width: { description: 'Width of the image in pixels', type: 'integer' },
			title: {
				description: 'Title or description of the image',
				type: 'string',
			},
		},
	}),
	ImageSearchFilters: () => ({
		type: 'object',
		properties: {
			domain_filter: { maxItems: 10, type: 'array', items: { type: 'string' } },
			format_filter: {
				maxItems: 10,
				type: 'array',
				items: {
					enum: ['bmp', 'gif', 'jpeg', 'png', 'webp', 'svg'],
					type: 'string',
				},
			},
			safe_search: { type: 'boolean' },
		},
	}),
	ImageSearchHit: () => ({
		required: ['title', 'url'],
		type: 'object',
		properties: {
			title: { description: 'The title of the result.', type: 'string' },
			url: {
				description: 'The URL of the page that contains the image.',
				type: 'string',
			},
			source: {
				description:
					'The name or the domain of the site that has the image, when known.',
				type: 'string',
			},
			thumbnail_url: {
				description: 'The URL of a preview image, when one exists.',
				type: 'string',
			},
			width: {
				description:
					'The width of the image in pixels, when known. The preview at `thumbnail_url` can have a different width.',
				type: 'integer',
			},
			height: {
				description:
					'The height of the image in pixels, when known. The preview at `thumbnail_url` can have a different height.',
				type: 'integer',
			},
		},
	}),
	ImageSearchResponse: () => ({
		required: ['total', 'hits'],
		type: 'object',
		properties: {
			total: {
				description:
					'The number of hits in `hits`. It is not the number of matches on the web.',
				type: 'integer',
			},
			hits: {
				description:
					'The ranked image results. The array has no more than `size` items and no more than 10 items. It can be empty.',
				type: 'array',
				items: { $ref: 'ImageSearchHit' },
			},
		},
	}),
	ImageSearchResultsOutputItem: () => ({
		required: ['type', 'results'],
		type: 'object',
		properties: {
			error: {
				description:
					'Present when image search failed. The value is image_search_failed.',
				type: 'string',
			},
			queries: { type: 'array', items: { type: 'string' } },
			results: { type: 'array', items: { $ref: 'ImageResult' } },
			type: { enum: ['image_search_results'], type: 'string' },
		},
	}),
	ImageSearchTool: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: { enum: ['image_search'], type: 'string' },
			max_results: { minimum: 1, maximum: 30, type: 'integer' },
			filters: { $ref: 'ImageSearchFilters' },
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	IncompleteDetails: () => ({
		description: 'Details about why a response stopped before it was complete.',
		required: ['reason'],
		type: 'object',
		properties: {
			reason: {
				description:
					'The reason, for example `max_output_tokens` or `cancelled`.',
				type: 'string',
			},
		},
	}),
	InlineSkill: () => ({
		required: ['type', 'name', 'description', 'instructions'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['inline'], type: 'string' },
			name: {
				description:
					'Request-scoped lowercase ASCII name separated by single hyphens.',
				minLength: 1,
				maxLength: 64,
				pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
				type: 'string',
			},
			description: {
				description:
					'Short discovery description, limited to 1,024 UTF-8 bytes.',
				minLength: 1,
				maxLength: 1024,
				type: 'string',
			},
			instructions: {
				description:
					'Instructions returned by load_skill, limited to 65,536 UTF-8 bytes per skill and 262,144 bytes across the request.',
				minLength: 1,
				maxLength: 65536,
				type: 'string',
			},
		},
	}),
	Input: () => ({
		description: 'Input content - either a string or array of input items',
		oneOf: [
			{ type: 'string' },
			{ type: 'array', items: { $ref: 'InputItem' } },
		],
	}),
	InputContent: () => ({
		description: 'Message content - either a string or array of content parts',
		oneOf: [
			{ type: 'string' },
			{ type: 'array', items: { $ref: 'InputContentPart' } },
		],
	}),
	InputContentPart: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			image_url: { maxLength: 2048, type: 'string' },
			text: { type: 'string' },
			prompt_cache_breakpoint: { $ref: 'PromptCacheBreakpoint' },
			type: {
				enum: ['input_text', 'input_image', 'input_file'],
				type: 'string',
			},
			filename: {
				description:
					'Optional input_file basename, at most 255 UTF-8 bytes. Its extension must match the document type.',
				type: 'string',
			},
			file_data: {
				description:
					'For input_file, standard base64 or a base64 data URI. Exactly one of file_data and file_url is required. Native Agent input allows at most 30 document parts and 50 MiB combined decoded inline bytes, including inherited documents. Provider limits also apply. Browser tools are unavailable with document inputs or document continuations.',
				type: 'string',
			},
			file_url: {
				description:
					'For input_file, public HTTPS URL fetched by the provider. Exactly one of file_data and file_url is required. Defaults to PDF unless filename supplies another supported extension; the remote content must match. No file_id support. Browser tools are unavailable with document inputs or document continuations.',
				type: 'string',
			},
		},
	}),
	InputItem: () => ({
		oneOf: [
			{ $ref: 'InputMessage' },
			{ $ref: 'FunctionCallOutputInput' },
			{ $ref: 'FunctionCallInput' },
			{ $ref: 'McpApprovalResponseInput' },
			{ $ref: 'McpApprovalRequestInput' },
			{ $ref: 'McpCallInput' },
			{ $ref: 'McpListToolsInput' },
			{ $ref: 'ProgramOutputItem' },
			{ $ref: 'ProgramResultOutputItem' },
		],
	}),
	InputMessage: () => ({
		required: ['type', 'role', 'content'],
		type: 'object',
		properties: {
			content: { $ref: 'InputContent' },
			role: {
				enum: ['user', 'assistant', 'system', 'developer'],
				type: 'string',
			},
			type: { enum: ['message'], type: 'string' },
		},
	}),
	InputTokensDetails: () => ({
		required: ['cached_tokens'],
		type: 'object',
		properties: {
			cached_tokens: { type: 'integer' },
			cache_creation_input_tokens: { type: 'integer' },
			cache_read_input_tokens: { type: 'integer' },
		},
	}),
	JSONSchemaFormat: () => ({
		description: 'Defines a JSON schema for structured output validation',
		required: ['schema'],
		type: 'object',
		properties: {
			description: {
				description: 'Optional description of the schema',
				type: 'string',
			},
			name: {
				description:
					'Optional schema name. You can omit it or send an empty string.',
				maxLength: 64,
				pattern: '^[a-zA-Z0-9_-]*$',
				type: 'string',
			},
			schema: {
				description: 'The JSON schema object',
				additionalProperties: true,
				type: 'object',
			},
			strict: {
				description: 'Whether to enforce strict schema validation',
				type: 'boolean',
			},
		},
	}),
	ListModelsResponse: () => ({
		description:
			'Response from the List Models endpoint. Contains a list of available models.',
		required: ['object', 'data'],
		type: 'object',
		properties: {
			object: {
				description: 'The object type, which is always `list`.',
				enum: ['list'],
				type: 'string',
			},
			data: {
				description: 'A list of model objects.',
				type: 'array',
				items: { $ref: 'Model' },
			},
		},
	}),
	LocateAnswer: () => ({
		description:
			'Answer to a `locate` question: the matching spans of `state`.',
		required: ['spans', 'type'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `locate`.',
				enum: ['locate'],
				type: 'string',
			},
			spans: {
				description:
					'The spans that match the question, as verbatim substrings of `state`. `[]` when nothing matches.',
				type: 'array',
				items: { $ref: 'LocateSpan' },
			},
		},
	}),
	LocateQuestion: () => ({
		description:
			'A question that returns the spans of `state` that match `instructions`. It ignores `criteria` and any other member besides `type` and `instructions`. It needs a v1.3 model: `pplx-decider-v1.3`, `pplx-decider-flash-v1.3`, or the `-latest` aliases that select them; any other model returns `400`. A request with a `locate` question needs a string `state`, no images, and at most 128 questions; with `web_grounding`, a page URL `state` returns `400` with `param` `state`.',
		required: ['instructions', 'type'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `locate`.',
				enum: ['locate'],
				type: 'string',
			},
			instructions: {
				description:
					'What to find in `state`: a short label such as `email address` or an instruction such as `Extract the city where the job is located.` Whitespace-only text returns `400`.',
				minLength: 1,
				type: 'string',
			},
		},
	}),
	LocateSpan: () => ({
		description: 'One span of `state`.',
		required: ['start', 'end', 'text', 'score'],
		type: 'object',
		properties: {
			start: {
				description:
					'Offset of the first character of the span in `state`, in Unicode characters.',
				minimum: 0,
				type: 'integer',
			},
			end: {
				description:
					'Offset after the last character of the span in `state`, in Unicode characters (exclusive).',
				minimum: 0,
				type: 'integer',
			},
			text: {
				description: 'The text of `state` from `start` to `end`.',
				type: 'string',
			},
			score: {
				description:
					"The model's score for the span. Higher means more certainty.",
				type: 'number',
			},
			search_result: {
				description:
					"With `web_grounding`, present when the span was found in search evidence: the index of that result in `search_results`. `start`, `end`, and `text` then refer to that result's `snippet`.",
				minimum: 0,
				type: 'integer',
			},
		},
	}),
	ManagedSkill: () => ({
		required: ['skill_id'],
		type: 'object',
		properties: {
			skill_id: { description: 'Skill identifier', type: 'string' },
			name: {
				description: "Skill name, read from the bundle's `SKILL.md`",
				type: 'string',
			},
			description: {
				description: "Skill description, read from the bundle's `SKILL.md`",
				type: 'string',
			},
			revision: {
				description:
					'Opaque token of the revision returned in this response; the latest revision, or the specific one requested via `revision`',
				type: 'string',
			},
			latest_revision: {
				description:
					"Opaque token of the skill's current latest revision; pass as expected_revision to update or delete",
				type: 'string',
			},
			created_at: { type: 'string' },
			updated_at: { type: 'string' },
		},
	}),
	McpApprovalRequestInput: () => ({
		description:
			'A prior `mcp_approval_request` output item resent as manual history. Resend `thought_signature` unchanged when it is present.',
		required: ['type', 'id', 'server_label', 'name', 'arguments'],
		type: 'object',
		properties: {
			type: { enum: ['mcp_approval_request'], type: 'string' },
			id: { type: 'string' },
			server_label: { type: 'string' },
			connector_id: {
				description: 'Present only when the request came from a connector.',
				type: 'string',
			},
			name: { type: 'string' },
			arguments: {
				description: 'JSON-encoded arguments the model proposed.',
				type: 'string',
			},
			thought_signature: {
				description: 'Base64-encoded signature for thinking models.',
				type: 'string',
			},
		},
	}),
	McpApprovalRequestOutputItem: () => ({
		description:
			'One MCP or connector tool call waiting for the application to approve or deny it. The call has not run. Answer with an `mcp_approval_response` input item in the next request.',
		required: ['type', 'id', 'server_label', 'name', 'arguments'],
		type: 'object',
		properties: {
			type: { enum: ['mcp_approval_request'], type: 'string' },
			id: {
				description:
					'Opaque approval request ID. Return it as `approval_request_id` when submitting a decision.',
				type: 'string',
			},
			server_label: { type: 'string' },
			connector_id: {
				description: 'Present only when the item originated from a connector.',
				type: 'string',
			},
			name: { type: 'string' },
			arguments: {
				description: 'JSON-encoded arguments the model proposed.',
				type: 'string',
			},
			thought_signature: {
				description:
					'Base64-encoded signature for thinking models. Resend it unchanged in manual history.',
				type: 'string',
			},
		},
	}),
	McpApprovalResponseInput: () => ({
		description:
			"The application's decision for one pending `mcp_approval_request`. Every pending request in the selected history needs exactly one decision before any approved call runs.",
		required: ['type', 'approval_request_id', 'approve'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['mcp_approval_response'], type: 'string' },
			approval_request_id: {
				description: 'The `id` of the `mcp_approval_request` being answered.',
				type: 'string',
			},
			approve: {
				description:
					'When true, run the recorded call. When false, skip it and tell the model the user denied the action.',
				type: 'boolean',
			},
			reason: {
				description:
					'Optional text returned to the model with a denial. A string is rejected when `approve` is true; null is accepted.',
				nullable: true,
				type: 'string',
			},
			id: {
				description:
					'Optional client item ID. It is ignored for correlation; use `approval_request_id` instead.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	McpCallInput: () => ({
		description:
			'A prior `mcp_call` output item resent as manual history. It records history and does not trigger execution.',
		required: ['type', 'id', 'server_label', 'name', 'arguments'],
		type: 'object',
		properties: {
			type: { enum: ['mcp_call'], type: 'string' },
			id: { type: 'string' },
			server_label: { type: 'string' },
			connector_id: { type: 'string' },
			name: { type: 'string' },
			arguments: { type: 'string' },
			output: { type: 'string' },
			error: { nullable: true, type: 'string' },
			approval_request_id: {
				description:
					'The approval request this call resolved, or null for an automatic call.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	McpCallOutputItem: () => ({
		description:
			"One tool call executed against an external MCP server, modeled on OpenAI's mcp_call item.",
		required: ['type', 'id', 'server_label', 'name', 'arguments'],
		type: 'object',
		properties: {
			type: { enum: ['mcp_call'], type: 'string' },
			id: { type: 'string' },
			server_label: { type: 'string' },
			connector_id: {
				description:
					'Present only when the item originated from a managed connector.',
				type: 'string',
			},
			name: { type: 'string' },
			arguments: {
				description: 'JSON-encoded arguments the model passed.',
				type: 'string',
			},
			output: {
				description: 'Tool output text; empty when the call failed.',
				type: 'string',
			},
			error: {
				description:
					"The failure string when the call failed (also returned to the model in-band); null on success, matching OpenAI's mcp_call.",
				nullable: true,
				type: 'string',
			},
			approval_request_id: {
				description:
					'The `mcp_approval_request` ID this call resolved; null when the call ran automatically.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	McpListToolsInput: () => ({
		description:
			'A prior `mcp_list_tools` output item resent as history. The API accepts and drops it because tool discovery runs again.',
		required: ['type'],
		type: 'object',
		properties: {
			type: { enum: ['mcp_list_tools'], type: 'string' },
			id: { type: 'string' },
			server_label: { type: 'string' },
			tools: { type: 'array', items: { $ref: 'McpToolDef' } },
			error: { nullable: true, type: 'string' },
		},
	}),
	McpListToolsOutputItem: () => ({
		description:
			"Tools discovered on one external MCP server when the request starts. Matches OpenAI's mcp_list_tools item.",
		required: ['type', 'id', 'server_label', 'tools'],
		type: 'object',
		properties: {
			type: { enum: ['mcp_list_tools'], type: 'string' },
			id: { type: 'string' },
			server_label: { type: 'string' },
			connector_id: {
				description:
					'Present only when the item originated from a managed connector.',
				type: 'string',
			},
			tools: { type: 'array', items: { $ref: 'McpToolDef' } },
			error: {
				description:
					"Present only when the server's tools could not be listed. Absent on success.",
				type: 'string',
			},
		},
	}),
	McpTool: () => ({
		description:
			"Connects a user-supplied remote MCP server. Agent API discovers the server's tools when the request starts and calls them like native tools. `defer_loading: true` keeps discovered definitions out of the initial model context and lets the model search, inspect, and call them as needed. The `require_approval` contract pauses gated calls for an application decision.",
		required: ['type', 'server_label', 'server_url'],
		type: 'object',
		properties: {
			type: { enum: ['mcp'], type: 'string' },
			server_label: {
				description:
					"Unique per request, ^[a-zA-Z0-9_-]{1,64}$. Namespaces the server's tools.",
				type: 'string',
			},
			server_url: {
				description:
					'HTTPS URL of the remote MCP server. Must be a Streamable HTTP MCP endpoint; the legacy SSE transport is not supported.',
				type: 'string',
			},
			authorization: {
				description:
					'An access token passed to the remote MCP server for authentication. Provide the raw token value. Never logged or echoed.',
				type: 'string',
			},
			headers: {
				description: 'Extra request headers.',
				additionalProperties: { type: 'string' },
				type: 'object',
			},
			allowed_tools: {
				description:
					'Optional allowlist of tool names. Empty exposes all discovered tools.',
				type: 'array',
				items: { type: 'string' },
			},
			defer_loading: {
				description:
					'When true, keeps discovered tool definitions out of the initial model context and lets the model load relevant schemas as needed. Defaults to false.',
				type: 'boolean',
			},
			require_approval: {
				description:
					'Approval policy for this server\'s tool calls. Omitted, null, or `"never"` runs every call automatically; `"always"` gates every call; the object form filters by exact tool name and reported read-only classification.',
				$ref: 'RequireApproval',
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	McpToolDef: () => ({
		description: 'One tool discovered on a remote MCP server.',
		required: ['name', 'input_schema'],
		type: 'object',
		properties: {
			name: { type: 'string' },
			description: { type: 'string' },
			input_schema: {
				description:
					"The server's JSON Schema for the tool, passed through unmodified.",
				additionalProperties: true,
				type: 'object',
			},
			annotations: {
				description:
					'Tool annotations. `read_only` is untrusted catalog metadata used by approval filters, not a side-effect guarantee.',
				additionalProperties: true,
				nullable: true,
				type: 'object',
				properties: { read_only: { type: 'boolean' } },
			},
		},
	}),
	MessageOutputItem: () => ({
		required: ['type', 'id', 'status', 'role', 'content'],
		type: 'object',
		properties: {
			content: { type: 'array', items: { $ref: 'ContentPart' } },
			id: { type: 'string' },
			role: { $ref: 'RoleType' },
			status: { $ref: 'Status' },
			type: { enum: ['message'], type: 'string' },
		},
	}),
	Model: () => ({
		description: 'Represents a model available through the Agent API.',
		required: ['id', 'object', 'created', 'owned_by', 'pricing'],
		type: 'object',
		properties: {
			id: {
				description:
					'The model identifier in `provider/model-name` format. Use this value as the `model` parameter in Agent API requests.',
				type: 'string',
			},
			object: {
				description: 'The object type, which is always `model`.',
				enum: ['model'],
				type: 'string',
			},
			created: {
				description:
					'The Unix timestamp (in seconds) when the model was created.',
				type: 'integer',
			},
			owned_by: {
				description:
					'The provider prefix of the model ID (e.g. `openai`, `anthropic`, `google`, `perplexity`, `xai`).',
				type: 'string',
			},
			pricing: { $ref: 'ModelPricing' },
		},
	}),
	ModelPricing: () => ({
		description:
			'Base token prices for the model, in USD per 1 million tokens.',
		required: ['input', 'output', 'unit'],
		type: 'object',
		properties: {
			input: { description: 'Price of input tokens.', type: 'number' },
			output: { description: 'Price of output tokens.', type: 'number' },
			cache_write: {
				description:
					'Price of tokens written to the cache. Returned only for models that have a cache write price.',
				type: 'number',
			},
			cache_read: {
				description: 'Price of input tokens read from the cache.',
				type: 'number',
			},
			unit: {
				description: 'The price unit, which is always `usd_per_1m_tokens`.',
				enum: ['usd_per_1m_tokens'],
				type: 'string',
			},
		},
	}),
	Monitor: () => ({
		description:
			'Fields that do not apply are omitted, never null: `webhook`, `pause_reason`, `current_run_id`, `next_run_at` and `last_run`.',
		required: [
			'id',
			'object',
			'name',
			'goal',
			'targets',
			'schedule',
			'metadata',
			'status',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			id: {
				description: 'Opaque ID with the prefix `mon_`',
				maxLength: 64,
				type: 'string',
			},
			object: { enum: ['monitor'], type: 'string' },
			name: { type: 'string' },
			goal: {
				description:
					'The changes you want the monitor to report. The service returns an empty string if you do not set a goal.',
				type: 'string',
			},
			targets: {
				description:
					'The targets for one monitor. An Agent monitor has exactly one target.',
				type: 'array',
				items: { $ref: 'MonitorTarget' },
			},
			schedule: { $ref: 'MonitorSchedule' },
			webhook: { $ref: 'MonitorWebhook' },
			metadata: { $ref: 'MonitorMetadata' },
			allow_backfill: {
				description:
					'Present and `true` when the monitor was created with `allow_backfill`.',
				type: 'boolean',
			},
			status: { $ref: 'MonitorStatus' },
			pause_reason: {
				description: 'Only while `paused`',
				allOf: [{ $ref: 'MonitorPauseReason' }],
			},
			current_run_id: {
				description: 'The queued or running run',
				type: 'string',
			},
			next_run_at: {
				description: 'Omitted while paused',
				allOf: [{ $ref: 'MonitorTimestamp' }],
			},
			last_run: { $ref: 'MonitorLastRun' },
			created_at: { $ref: 'MonitorTimestamp' },
			updated_at: { $ref: 'MonitorTimestamp' },
		},
	}),
	MonitorAgentFilters: () => ({
		required: ['freshness', 'include_domains', 'exclude_domains'],
		type: 'object',
		properties: {
			freshness: {
				description:
					"The freshness values for the target. When both values are present, the Agent monitor applies no date filter to the agent's web search.",
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorFreshness' },
			},
			include_domains: {
				description:
					'The allowed domains and their subdomains. If this list is empty, only `exclude_domains` can restrict which domains the Agent monitor uses.',
				maxItems: 20,
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorDomain' },
			},
			exclude_domains: {
				description:
					'The domains the Agent monitor excludes, including their subdomains.',
				maxItems: 20,
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorDomain' },
			},
		},
	}),
	MonitorAgentFiltersRequest: () => ({
		description:
			'If either domain list is not empty, the service removes sources that the lists do not allow. An update needs at least one allowed source.',
		additionalProperties: false,
		type: 'object',
		properties: {
			freshness: {
				description:
					"Use only `published` to filter the agent's web search by publication date. Use only `updated` to filter it by last-updated date. The service applies no date filter if the field is absent, empty, or contains both values.",
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorFreshness' },
			},
			include_domains: {
				description:
					'Allow up to 20 domains and their subdomains. Use bare host names such as `example.com`, without a scheme, path, or port.',
				maxItems: 20,
				type: 'array',
				items: { type: 'string' },
			},
			exclude_domains: {
				description:
					'Exclude up to 20 domains and their subdomains. Use bare host names such as `example.com`, without a scheme, path, or port. Do not put the same domain in both lists.',
				maxItems: 20,
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	MonitorAgentProfileReference: () => ({
		description: 'A saved Agent API profile.',
		required: ['type', 'id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['custom'], type: 'string' },
			id: {
				description: 'The profile ID, from 1 to 128 characters.',
				minLength: 1,
				maxLength: 128,
				type: 'string',
			},
			version: {
				description:
					'The profile version, up to 128 bytes. Omit it to use the latest version.',
				maxLength: 128,
				type: 'string',
			},
		},
	}),
	MonitorAgentSource: () => ({
		required: ['url'],
		type: 'object',
		properties: {
			url: { description: 'The URL of the source.', type: 'string' },
			title: { description: 'The source title, if available.', type: 'string' },
			published_at: {
				description: 'The publication date of the source, if available.',
				allOf: [{ $ref: 'MonitorTimestamp' }],
			},
		},
	}),
	MonitorAgentTarget: () => ({
		description:
			'An Agent monitor runs the task in `input` on each run. A run with no saved state is a first check. A first check can save at most one update about the current state. Later runs can save up to five updates.',
		required: ['type', 'input', 'filters'],
		type: 'object',
		properties: {
			type: { enum: ['agent'], type: 'string' },
			input: { description: 'The task for each run.', type: 'string' },
			effort: {
				description:
					'The Agent API effort. The service omits this field when the target uses a `profile`.',
				type: 'string',
			},
			profile: { $ref: 'MonitorAgentProfileReference' },
			filters: { $ref: 'MonitorAgentFilters' },
		},
	}),
	MonitorAgentTargetRequest: () => ({
		required: ['type', 'input'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['agent'], type: 'string' },
			input: {
				description: 'The task for each run, from 1 to 4,000 characters.',
				minLength: 1,
				maxLength: 4000,
				type: 'string',
			},
			effort: {
				description:
					'Set the effort to one of these values: - `low` - `medium` - `high` - `xhigh` - `ultra` You can add `@latest` or `@<version>` to any value. If you omit `effort` and `profile`, the service uses `low`. Do not send both `effort` and `profile`.',
				maxLength: 64,
				pattern: '^(low|medium|high|xhigh|ultra)(@[A-Za-z0-9._-]+)?$',
				type: 'string',
			},
			profile: { $ref: 'MonitorAgentProfileReference' },
			filters: { $ref: 'MonitorAgentFiltersRequest' },
		},
	}),
	MonitorAgentUpdateChange: () => ({
		description: 'An update that the Agent monitor saved.',
		required: ['id', 'type', 'title', 'confidence', 'text', 'sources'],
		type: 'object',
		properties: {
			id: { $ref: 'MonitorChangeId' },
			type: { enum: ['agent_update'], type: 'string' },
			url: {
				description:
					'The URL of the first source. The service omits this field if `sources` is empty.',
				type: 'string',
			},
			title: {
				description: 'The update title, up to 200 characters.',
				maxLength: 200,
				type: 'string',
			},
			confidence: {
				description:
					'The confidence score, from 0 to 1. Compare scores within one monitor.',
				minimum: 0,
				maximum: 1,
				type: 'number',
			},
			text: {
				description: 'The text of the update, up to 1,000 characters.',
				maxLength: 1000,
				type: 'string',
			},
			sources: {
				description:
					'Up to five sources for the update. The list can be empty.',
				maxItems: 5,
				type: 'array',
				items: { $ref: 'MonitorAgentSource' },
			},
		},
	}),
	MonitorChange: () => ({
		description:
			'A change that the monitor saved. Skip changes with a type you do not recognize.',
		oneOf: [
			{ $ref: 'MonitorSearchResultChange' },
			{ $ref: 'MonitorPageChange' },
			{ $ref: 'MonitorAgentUpdateChange' },
		],
	}),
	MonitorChangeId: () => ({
		description:
			'Stable opaque ID with the prefix `chg_`. Use it to deduplicate the same finding across runs and webhook deliveries.',
		maxLength: 64,
		type: 'string',
	}),
	MonitorCronSchedule: () => ({
		required: ['type', 'cron', 'timezone'],
		type: 'object',
		properties: {
			type: { enum: ['cron'], type: 'string' },
			cron: {
				description:
					'Five-field cron expression, for example `0 9 * * 1-5`, without a `TZ=` prefix. Runs may be as often as every minute and at most 31 days apart, checked in `timezone`: monthly passes; quarterly, yearly, the 31st and leap-day schedules are rejected. Runs get up to 10 minutes of jitter.',
				maxLength: 128,
				type: 'string',
			},
			timezone: {
				description:
					'IANA timezone, for example `Europe/Belgrade`. Optional in requests (default `UTC`); always returned.',
				type: 'string',
			},
		},
	}),
	MonitorCronScheduleRequest: () => ({
		required: ['type', 'cron'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['cron'], type: 'string' },
			cron: { maxLength: 128, type: 'string' },
			timezone: { type: 'string' },
		},
	}),
	MonitorCurrency: () => ({
		description: 'Currency code for cost values',
		enum: ['USD'],
		type: 'string',
	}),
	MonitorDiff: () => ({
		description: 'Text changes between two page checks.',
		required: ['unified', 'added_lines', 'removed_lines', 'truncated'],
		type: 'object',
		properties: {
			unified: {
				description:
					'Unified diff without file headers: `@@ -l,s +l,s @@` hunks with one context line, each line prefixed with ` `, `-` or `+` and ending in `\\n`. Any diff library or viewer reads it. Limited to 24 KiB (24,576 UTF-8 bytes).',
				maxLength: 24576,
				type: 'string',
			},
			added_lines: {
				description:
					'Added lines in the whole diff, also when `unified` was cut',
				minimum: 0,
				type: 'integer',
			},
			removed_lines: {
				description:
					'Removed lines in the whole diff, also when `unified` was cut',
				minimum: 0,
				type: 'integer',
			},
			truncated: {
				description:
					'Whether `unified` was cut to fit the 24 KiB byte limit. It keeps complete lines where possible; an oversized line can be shortened at a UTF-8 character boundary. Its last hunk header counts only the lines shown.',
				type: 'boolean',
			},
		},
	}),
	MonitorDomain: () => ({
		description: 'A bare host name, such as `example.com`.',
		maxLength: 253,
		pattern: '^[a-z0-9-]+(\\.[a-z0-9-]+)+$',
		type: 'string',
	}),
	MonitorEventType: () => ({
		description:
			'`monitor.changes.detected`: a run succeeded with at least one change. `monitor.run.completed`: a run ended `succeeded` (with or without changes) or `failed`. `monitor.paused`: the service paused the monitor; your own pause sends nothing. `monitor.created`: the first successful run. Subscribe explicitly; it replaces `monitor.changes.detected` and `monitor.run.completed` for that run. New types may be added and are sent only to webhooks that list them in `events`.',
		enum: [
			'monitor.changes.detected',
			'monitor.run.completed',
			'monitor.paused',
			'monitor.created',
		],
		type: 'string',
	}),
	MonitorFreshness: () => ({
		description: 'New values may be added; ignore unknown ones in responses.',
		enum: ['published', 'updated'],
		type: 'string',
	}),
	MonitorIntervalSchedule: () => ({
		required: ['type', 'interval'],
		type: 'object',
		properties: {
			type: { enum: ['interval'], type: 'string' },
			interval: {
				description:
					'A whole number of minutes, hours, days or weeks (`30m`, `6h`, `1d`, `2w`), from `1m` to `31d`. Responses use the largest exact unit, so `60m` reads back as `1h`. Runs get up to 10% jitter.',
				pattern: '^[1-9][0-9]*[mhdw]$',
				type: 'string',
			},
		},
	}),
	MonitorIntervalScheduleRequest: () => ({
		required: ['type', 'interval'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['interval'], type: 'string' },
			interval: {
				description:
					'A whole number of minutes, hours, days or weeks (`30m`, `6h`, `1d`, `2w`), from `1m` to `31d`. Runs get up to 10% jitter.',
				pattern: '^[1-9][0-9]*[mhdw]$',
				type: 'string',
			},
		},
	}),
	MonitorJudge: () => ({
		description:
			'Judging settings for this target. Present only when the monitor overrides the default threshold.',
		type: 'object',
		properties: {
			threshold: {
				description:
					'Minimum score, above 0 and up to 1, that every judging check must reach for a result or page change to be kept. A higher value keeps fewer changes.',
				maximum: 1,
				type: 'number',
			},
		},
	}),
	MonitorJudgeRequest: () => ({
		description: 'Judging settings for this target.',
		additionalProperties: false,
		type: 'object',
		properties: {
			threshold: {
				description:
					'Minimum score, above 0 and up to 1, that every judging check must reach for a result or page change to be kept. A higher value keeps fewer changes.',
				maximum: 1,
				type: 'number',
			},
		},
	}),
	MonitorLastRun: () => ({
		description: 'The last finished run',
		required: ['id', 'status', 'change_count', 'finished_at'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			status: { $ref: 'MonitorRunStatus' },
			change_count: { type: 'integer' },
			finished_at: { $ref: 'MonitorTimestamp' },
		},
	}),
	MonitorList: () => ({
		required: ['object', 'data', 'has_more'],
		type: 'object',
		properties: {
			object: { enum: ['list'], type: 'string' },
			data: { type: 'array', items: { $ref: 'Monitor' } },
			has_more: {
				description: 'Pass the last `data[].id` as `after` for the next page',
				type: 'boolean',
			},
		},
	}),
	MonitorMetadata: () => ({
		description:
			'Up to 16 key value pairs; keys 1 to 64 characters, values up to 512 characters (Unicode code points, valid UTF-8). Echoed on every webhook.',
		additionalProperties: { maxLength: 512, type: 'string' },
		type: 'object',
	}),
	MonitorPageChange: () => ({
		description: 'A meaningful change to a page target',
		required: [
			'id',
			'type',
			'url',
			'confidence',
			'diff',
			'previous_fetched_at',
			'fetched_at',
		],
		type: 'object',
		properties: {
			id: { $ref: 'MonitorChangeId' },
			type: { enum: ['page_change'], type: 'string' },
			url: { type: 'string' },
			title: { description: 'Omitted when unknown', type: 'string' },
			confidence: {
				description:
					'`confidence` is the meaningfulness score, from 0 to 1. The judge uses your goal if you set one.',
				minimum: 0,
				maximum: 1,
				type: 'number',
			},
			diff: { $ref: 'MonitorDiff' },
			previous_fetched_at: {
				description:
					'When the earlier of the two compared snapshots was fetched',
				allOf: [{ $ref: 'MonitorTimestamp' }],
			},
			fetched_at: {
				description: 'When the later snapshot was fetched',
				allOf: [{ $ref: 'MonitorTimestamp' }],
			},
		},
	}),
	MonitorPageTarget: () => ({
		description:
			'Reports meaningful changes to one URL. The first run of a page target saves a baseline and reports nothing.',
		required: ['type', 'url'],
		type: 'object',
		properties: {
			type: { enum: ['page'], type: 'string' },
			url: {
				description:
					'Absolute `http(s)` URL of a public host, without credentials',
				maxLength: 2048,
				type: 'string',
			},
			judge: { $ref: 'MonitorJudge' },
		},
	}),
	MonitorPageTargetError: () => ({
		description: 'A page target that could not be read this run',
		required: ['type', 'url', 'code', 'message'],
		type: 'object',
		properties: {
			type: { enum: ['page'], type: 'string' },
			url: { type: 'string' },
			code: { $ref: 'MonitorTargetErrorCode' },
			status_code: {
				description: "The page's HTTP status; only with `http_status`",
				type: 'integer',
			},
			message: {
				description: 'Human-readable; may change. Do not parse.',
				type: 'string',
			},
		},
	}),
	MonitorPageTargetRequest: () => ({
		required: ['type', 'url'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['page'], type: 'string' },
			url: {
				description:
					'Absolute `http(s)` URL of a public host, without credentials',
				minLength: 1,
				maxLength: 2048,
				type: 'string',
			},
			judge: { $ref: 'MonitorJudgeRequest' },
		},
	}),
	MonitorPauseReason: () => ({
		description:
			"Why a `paused` monitor stopped: you paused it (`user`), credits ran out, webhook deliveries repeatedly failed (`webhook_failing`), every source the monitor reads repeatedly failed (`source_failing`), or your API Group's policy no longer allows monitors. Resume it once the cause is fixed. New reasons may be added; treat an unknown value as a reason to check the monitor before resuming it.",
		enum: [
			'user',
			'insufficient_credits',
			'org_policy',
			'webhook_failing',
			'source_failing',
		],
		type: 'string',
	}),
	MonitorRun: () => ({
		required: [
			'id',
			'object',
			'monitor_id',
			'trigger',
			'status',
			'counts',
			'usage',
			'changes',
			'target_errors',
			'created_at',
		],
		type: 'object',
		properties: {
			id: {
				description: 'Opaque ID with the prefix `run_`',
				maxLength: 64,
				type: 'string',
			},
			object: { enum: ['monitor.run'], type: 'string' },
			monitor_id: { type: 'string' },
			trigger: { $ref: 'MonitorRunTrigger' },
			status: { $ref: 'MonitorRunStatus' },
			window: {
				description: 'Omitted while the run is `queued`',
				allOf: [{ $ref: 'MonitorRunWindow' }],
			},
			counts: { $ref: 'MonitorRunCounts' },
			usage: { $ref: 'MonitorRunUsage' },
			changes: { type: 'array', items: { $ref: 'MonitorChange' } },
			target_errors: { type: 'array', items: { $ref: 'MonitorTargetError' } },
			error: {
				description: 'Only on `failed` and `skipped` runs',
				allOf: [{ $ref: 'MonitorRunError' }],
			},
			created_at: { $ref: 'MonitorTimestamp' },
			finished_at: {
				description: 'Omitted until the run ends',
				allOf: [{ $ref: 'MonitorTimestamp' }],
			},
		},
	}),
	MonitorRunCost: () => ({
		description:
			'The service estimates the cost at list prices and rounds it to 5 decimal places. This estimate is not the amount charged. A successful Search run costs $0.001 at list prices. A successful Page run costs $0.001 per counted fetched URL at list prices. An Agent run reports only the [Agent API](https://docs.perplexity.ai/docs/getting-started/pricing#agent-api-pricing) cost at list prices, if available.',
		required: ['total_cost', 'currency'],
		type: 'object',
		properties: {
			total_cost: { type: 'number' },
			currency: { $ref: 'MonitorCurrency' },
		},
	}),
	MonitorRunCounts: () => ({
		required: ['candidates', 'changes', 'errors'],
		type: 'object',
		properties: {
			candidates: {
				description:
					'The number of results, page changes, or Agent updates the monitor considered for this run.',
				type: 'integer',
			},
			changes: { type: 'integer' },
			errors: {
				description:
					'Target fetch failures and candidates that could not be judged.',
				type: 'integer',
			},
		},
	}),
	MonitorRunError: () => ({
		description:
			'Why a run failed or was skipped: a `failed` run has `code`, a `skipped` run has `skip_reason`, the pause reason that refused it.',
		required: ['message'],
		type: 'object',
		properties: {
			code: { $ref: 'MonitorRunFailureCode' },
			skip_reason: { $ref: 'MonitorPauseReason' },
			message: {
				description: 'Human-readable; may change. Do not parse.',
				type: 'string',
			},
		},
	}),
	MonitorRunFailureCode: () => ({
		description:
			'Why a run failed: it could not start (`gate_unavailable`), retrieval failed (`detect_failed`), judging failed (`judge_failed`), every source failed (`source_failed`), the notification could not be scheduled (`notify_failed`), or the run timed out (`timed_out`). New codes may be added; treat an unknown one as a failure to retry on schedule.',
		enum: [
			'gate_unavailable',
			'detect_failed',
			'judge_failed',
			'source_failed',
			'notify_failed',
			'timed_out',
		],
		type: 'string',
	}),
	MonitorRunList: () => ({
		required: ['object', 'data', 'has_more'],
		type: 'object',
		properties: {
			object: { enum: ['list'], type: 'string' },
			data: { type: 'array', items: { $ref: 'MonitorRun' } },
			has_more: {
				description: 'Pass the last `data[].id` as `after` for the next page',
				type: 'boolean',
			},
		},
	}),
	MonitorRunStatus: () => ({
		description:
			'`queued` is a manual run that has not started. `skipped` is a run that did not start, including a queued run cancelled by pausing the monitor. New statuses may be added; treat an unknown one as not finished.',
		enum: ['queued', 'running', 'succeeded', 'failed', 'skipped'],
		type: 'string',
	}),
	MonitorRunTrigger: () => ({
		description:
			'What started the run. New triggers may be added; accept unknown values.',
		enum: ['schedule', 'manual'],
		type: 'string',
	}),
	MonitorRunUsage: () => ({
		description:
			'Search and Page runs report nonzero usage only when they succeed. A successful Search run counts as one run for billing. A successful Page run counts each fetched URL that qualifies. An Agent run can report an Agent API cost even if the run fails.',
		required: ['fetched_urls', 'cost'],
		type: 'object',
		properties: {
			fetched_urls: {
				description:
					'The number of counted URLs that a successful Page run fetched. This value is zero for all other runs.',
				type: 'integer',
			},
			cost: { $ref: 'MonitorRunCost' },
		},
	}),
	MonitorRunWindow: () => ({
		description:
			"The time range a run covers, `(from, to]`. Before the first successful run, the window starts one schedule period before creation, up to seven days earlier. Later windows normally start where the last successful window ended, subject to the service's lookback limit. The window ends when the run starts.",
		required: ['from', 'to'],
		type: 'object',
		properties: {
			from: { $ref: 'MonitorTimestamp' },
			to: { $ref: 'MonitorTimestamp' },
		},
	}),
	MonitorSchedule: () => ({
		description: 'When a monitor runs. New types may be added.',
		oneOf: [
			{ $ref: 'MonitorIntervalSchedule' },
			{ $ref: 'MonitorCronSchedule' },
		],
	}),
	MonitorScheduleRequest: () => ({
		oneOf: [
			{ $ref: 'MonitorIntervalScheduleRequest' },
			{ $ref: 'MonitorCronScheduleRequest' },
		],
	}),
	MonitorSearchFilters: () => ({
		required: ['freshness', 'include_domains', 'exclude_domains'],
		type: 'object',
		properties: {
			freshness: {
				description:
					"Which result date puts a result in the run window: `published`, `updated`, or both (either date counts). Responses always list the values in use. `updated` uses the source's last-updated date with calendar-day precision, not a content-version or page-diff guarantee. URLs this monitor has already reported stay suppressed.",
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorFreshness' },
			},
			include_domains: {
				description:
					'Only results from these domains or their subdomains; `[]` for no restriction',
				maxItems: 20,
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorDomain' },
			},
			exclude_domains: {
				description:
					'Results from these domains or their subdomains are dropped; may be `[]`',
				maxItems: 20,
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorDomain' },
			},
		},
	}),
	MonitorSearchFiltersRequest: () => ({
		additionalProperties: false,
		type: 'object',
		properties: {
			freshness: {
				description:
					'Omit or send an empty array for both `published` and `updated`.',
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorFreshness' },
			},
			include_domains: {
				description:
					'Up to 20 bare host names such as `example.com`, without a scheme, path, or port. Only results from these domains or their subdomains are included.',
				maxItems: 20,
				type: 'array',
				items: { type: 'string' },
			},
			exclude_domains: {
				description:
					"Up to 20 host names whose results, and their subdomains', are dropped. A domain may not also be in `include_domains`.",
				maxItems: 20,
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	MonitorSearchResultChange: () => ({
		description: 'A search result new to the query since the last run',
		required: ['id', 'type', 'url', 'confidence'],
		type: 'object',
		properties: {
			id: { $ref: 'MonitorChangeId' },
			type: { enum: ['search_result'], type: 'string' },
			url: { type: 'string' },
			title: { description: 'Omitted when unknown', type: 'string' },
			confidence: {
				description:
					'`confidence` is the product of the applicable judging scores, from 0 to 1. The threshold applies to each check, not to the product, so a kept result can have a lower confidence than the threshold. Compare scores within one monitor.',
				minimum: 0,
				maximum: 1,
				type: 'number',
			},
			snippet: {
				description: 'Text from the result, when the source has it',
				maxLength: 500,
				type: 'string',
			},
			published_at: {
				description: 'When the source reports one',
				allOf: [{ $ref: 'MonitorTimestamp' }],
			},
			last_updated_at: {
				description:
					"The source's last-updated date, at calendar-day precision, when it has one",
				allOf: [{ $ref: 'MonitorTimestamp' }],
			},
		},
	}),
	MonitorSearchTarget: () => ({
		description: 'Reports pages new to `query` since the last run.',
		required: ['type', 'query', 'max_results', 'filters'],
		type: 'object',
		properties: {
			type: { enum: ['search'], type: 'string' },
			query: { type: 'string' },
			max_results: {
				description: 'Most new results a run reports, from 1 to 100.',
				minimum: 1,
				maximum: 100,
				type: 'integer',
			},
			filters: { $ref: 'MonitorSearchFilters' },
			judge: { $ref: 'MonitorJudge' },
		},
	}),
	MonitorSearchTargetRequest: () => ({
		required: ['type', 'query'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { enum: ['search'], type: 'string' },
			query: {
				description: 'Search query to run on each run',
				minLength: 1,
				maxLength: 1000,
				type: 'string',
			},
			max_results: {
				description: 'Most new results a run reports, from 1 to 100.',
				minimum: 1,
				maximum: 100,
				type: 'integer',
			},
			filters: { $ref: 'MonitorSearchFiltersRequest' },
			judge: { $ref: 'MonitorJudgeRequest' },
		},
	}),
	MonitorStatus: () => ({
		description:
			"`active` monitors run on their schedule; `paused` ones don't run until resumed. Whether a run is in flight is `current_run_id`, not the status. New statuses may be added; treat an unknown one as not running on its schedule.",
		enum: ['active', 'paused'],
		type: 'string',
	}),
	MonitorTarget: () => ({
		description:
			'A target for the monitor. Skip targets with a type you do not recognize.',
		oneOf: [
			{ $ref: 'MonitorSearchTarget' },
			{ $ref: 'MonitorPageTarget' },
			{ $ref: 'MonitorAgentTarget' },
		],
	}),
	MonitorTargetError: () => ({
		description:
			'A target that could not be read this run; its baseline is kept. New types may be added; skip errors with an unknown type.',
		oneOf: [{ $ref: 'MonitorPageTargetError' }],
	}),
	MonitorTargetErrorCode: () => ({
		description:
			'Why the page could not be read: the URL is not valid (`invalid_url`), the site blocked the request (`blocked`), the page has no readable text (`no_content`), loading failed (`load_failed`) or timed out (`timeout`), page retrieval is temporarily unavailable (`fetch_unavailable`), or the page returned an error status (`http_status`, with `status_code`). New codes may be added.',
		enum: [
			'invalid_url',
			'blocked',
			'no_content',
			'load_failed',
			'timeout',
			'fetch_unavailable',
			'http_status',
		],
		type: 'string',
	}),
	MonitorTargetRequest: () => ({
		oneOf: [
			{ $ref: 'MonitorSearchTargetRequest' },
			{ $ref: 'MonitorPageTargetRequest' },
			{ $ref: 'MonitorAgentTargetRequest' },
		],
	}),
	MonitorTargets: () => ({
		description:
			'Use one of these target configurations: - One Search target. - One Agent target. - One to 10 Page targets with distinct URLs. Do not mix target types.',
		minItems: 1,
		maxItems: 10,
		type: 'array',
		items: { $ref: 'MonitorTargetRequest' },
	}),
	MonitorTimestamp: () => ({
		description:
			'RFC 3339 in UTC with whole seconds, for example `2026-11-12T09:00:41Z`.',
		pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$',
		type: 'string',
	}),
	MonitorWebhook: () => ({
		required: ['url', 'events'],
		type: 'object',
		properties: {
			url: { type: 'string' },
			events: {
				description: 'The subscribed event types, defaults filled in',
				minItems: 1,
				uniqueItems: true,
				type: 'array',
				items: { $ref: 'MonitorEventType' },
			},
			secret: {
				description:
					'Present only in the response that generated it: a create, or an update that adds a webhook, without a `secret` in the request.',
				allOf: [{ $ref: 'MonitorWebhookSecret' }],
			},
		},
	}),
	MonitorWebhookRequest: () => ({
		anyOf: [
			{
				required: ['url'],
				additionalProperties: false,
				type: 'object',
				properties: {
					url: {
						description: 'HTTPS endpoint with a public address',
						maxLength: 2048,
						type: 'string',
					},
					events: {
						description:
							'Event types to send. Omitted or empty means `[monitor.changes.detected, monitor.paused]`. An unknown type returns 400 with param `webhook.events[N]`, the index of the first unknown entry.',
						uniqueItems: true,
						type: 'array',
						items: { $ref: 'MonitorEventType' },
					},
					secret: {
						description:
							'Optional signing secret. Without it, create generates one and an update keeps the current one (or generates one when the monitor had no webhook). A different secret on update rotates: the old one also signs for 24 hours. A secret you send is never returned.',
						allOf: [{ $ref: 'MonitorWebhookSecret' }],
					},
				},
			},
			{ type: 'null' },
		],
	}),
	MonitorWebhookSecret: () => ({
		description:
			'Standard Webhooks signing secret: `whsec_` plus the standard (padded) base64 of 24 to 64 bytes; the HMAC key is the decoded bytes.',
		minLength: 38,
		maxLength: 94,
		pattern:
			'^whsec_(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
		type: 'string',
	}),
	MonitorWebhookTest: () => ({
		description: 'The outcome of one test send',
		required: ['object', 'event_id', 'delivered', 'duration_ms'],
		type: 'object',
		properties: {
			object: { enum: ['monitor.webhook_test'], type: 'string' },
			event_id: {
				description: "The test event's `id` and `webhook-id` header",
				type: 'string',
			},
			delivered: { description: 'The receiver answered 2xx', type: 'boolean' },
			status_code: {
				description:
					"The receiver's HTTP status; omitted when it never answered",
				type: 'integer',
			},
			duration_ms: {
				description: 'Time from sending to the answer or the failure',
				minimum: 0,
				type: 'integer',
			},
			error: { $ref: 'MonitorWebhookTestError' },
		},
	}),
	MonitorWebhookTestError: () => ({
		description:
			'Why the send failed; omitted when delivered. `http_status`: the receiver answered `status_code` (a 3xx too, since redirects are not followed). New values may be added.',
		enum: [
			'http_status',
			'timeout',
			'network_error',
			'tls_certificate',
			'blocked_address',
			'invalid_url',
			'send_failed',
		],
		type: 'string',
	}),
	MultiAgentConfig: () => ({
		allOf: [
			{ $ref: 'ChildAgentConfig' },
			{
				required: ['enabled'],
				type: 'object',
				properties: {
					enabled: {
						description:
							'Enable delegation. `false` also disables children inherited from the effort level.',
						type: 'boolean',
					},
					max_concurrent_agents: {
						description:
							'Maximum children running at once. Must not exceed max_agents.',
						minimum: 1,
						maximum: 64,
						type: 'integer',
					},
					max_agents: {
						description: 'Total child-agent limit.',
						minimum: 1,
						maximum: 64,
						type: 'integer',
					},
					predefined_agents: {
						description:
							"Named child configurations the parent selects with spawn_agent's agent_type. When this list is set, the parent cannot override a child's model or tools at spawn time. Names must be unique.",
						minItems: 1,
						maxItems: 64,
						type: 'array',
						items: { $ref: 'PredefinedAgent' },
					},
				},
			},
		],
	}),
	NamespaceTool: () => ({
		description:
			'A response-only namespace containing complete external tool definitions.',
		required: ['type', 'name', 'description', 'tools'],
		type: 'object',
		properties: {
			type: { enum: ['namespace'], type: 'string' },
			name: { type: 'string' },
			description: { type: 'string' },
			tools: { type: 'array', items: { $ref: 'NamespaceToolDef' } },
		},
	}),
	NamespaceToolDef: () => ({
		description:
			'One function definition discovered by hosted external-tool search.',
		required: ['type', 'name'],
		type: 'object',
		properties: {
			type: { enum: ['function'], type: 'string' },
			name: { type: 'string' },
			description: { type: 'string' },
			parameters: {
				description:
					"The server's JSON Schema for the tool, passed through unmodified.",
				additionalProperties: true,
				type: 'object',
			},
		},
	}),
	NoulAnswer: () => ({
		description:
			'Answer to a `noul` question: the probability that the answer is yes or the statement is true.',
		required: ['noul', 'type'],
		type: 'object',
		properties: {
			type: { description: 'Always `noul`.', enum: ['noul'], type: 'string' },
			noul: {
				description:
					'Probability of yes or true, from 0 to 1. Values near 0.5 mean the model is unsure.',
				type: 'number',
			},
		},
	}),
	NoulCriteria: () => ({
		description:
			'Optional definitions of what counts as yes and what counts as no.',
		nullable: true,
		type: 'object',
		properties: {
			true: {
				description: 'What a yes answer means for this question.',
				anyOf: [
					{ type: 'string' },
					{ additionalProperties: true, type: 'object' },
					{ type: 'array', items: {} },
					{ type: 'null' },
				],
			},
			false: {
				description: 'What a no answer means for this question.',
				anyOf: [
					{ type: 'string' },
					{ additionalProperties: true, type: 'object' },
					{ type: 'array', items: {} },
					{ type: 'null' },
				],
			},
		},
	}),
	NoulQuestion: () => ({
		description:
			'A yes/no question, or a statement to check, answered with the probability of yes or true.',
		required: ['type'],
		type: 'object',
		properties: {
			type: { description: 'Always `noul`.', enum: ['noul'], type: 'string' },
			instructions: {
				description:
					'The question to answer or the statement to check. Required unless `criteria` is set.',
				anyOf: [
					{ type: 'string' },
					{ additionalProperties: true, type: 'object' },
					{ type: 'array', items: {} },
					{ type: 'null' },
				],
			},
			criteria: {
				description:
					'Optional definitions of yes and no. Required unless `instructions` is set.',
				allOf: [{ $ref: 'NoulCriteria' }],
			},
		},
	}),
	OrchestratorChatChatCompletionAllowedTools: () => ({
		required: ['mode', 'tools'],
		type: 'object',
		properties: {
			mode: { enum: ['auto', 'required'], type: 'string' },
			tools: {
				type: 'array',
				items: { additionalProperties: true, type: 'object' },
			},
		},
	}),
	OrchestratorChatChatCompletionAllowedToolsChoice: () => ({
		required: ['type', 'allowed_tools'],
		type: 'object',
		properties: {
			type: { enum: ['allowed_tools'], type: 'string' },
			allowed_tools: { $ref: 'OrchestratorChatChatCompletionAllowedTools' },
		},
	}),
	OrchestratorChatChatCompletionMessageCustomToolCall: () => ({
		required: ['id', 'type', 'custom'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			type: { enum: ['custom'], type: 'string' },
			custom: {
				required: ['name', 'input'],
				type: 'object',
				properties: { name: { type: 'string' }, input: { type: 'string' } },
			},
		},
	}),
	OrchestratorChatChatCompletionMessageToolCall: () => ({
		required: ['id', 'type', 'function'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			type: { enum: ['function'], type: 'string' },
			function: {
				required: ['name', 'arguments'],
				type: 'object',
				properties: { name: { type: 'string' }, arguments: { type: 'string' } },
			},
		},
	}),
	OrchestratorChatChatCompletionMessageToolCalls: () => ({
		type: 'array',
		items: {
			oneOf: [
				{ $ref: 'OrchestratorChatChatCompletionMessageToolCall' },
				{ $ref: 'OrchestratorChatChatCompletionMessageCustomToolCall' },
			],
		},
	}),
	OrchestratorChatChatCompletionModeration: () => ({
		required: ['input', 'output'],
		type: 'object',
		properties: {
			input: {
				oneOf: [
					{ $ref: 'OrchestratorChatChatCompletionModerationResults' },
					{ $ref: 'OrchestratorChatChatCompletionModerationError' },
				],
			},
			output: {
				oneOf: [
					{ $ref: 'OrchestratorChatChatCompletionModerationResults' },
					{ $ref: 'OrchestratorChatChatCompletionModerationError' },
				],
			},
		},
	}),
	OrchestratorChatChatCompletionModerationError: () => ({
		required: ['type', 'code', 'message'],
		type: 'object',
		properties: {
			type: { enum: ['error'], type: 'string' },
			code: { type: 'string' },
			message: { type: 'string' },
		},
	}),
	OrchestratorChatChatCompletionModerationResults: () => ({
		required: ['type', 'model', 'results'],
		type: 'object',
		properties: {
			type: { enum: ['moderation_results'], type: 'string' },
			model: { type: 'string' },
			results: {
				type: 'array',
				items: { $ref: 'OrchestratorChatModerationResultBody' },
			},
		},
	}),
	OrchestratorChatChatCompletionNamedToolChoice: () => ({
		required: ['type', 'function'],
		type: 'object',
		properties: {
			type: { enum: ['function'], type: 'string' },
			function: {
				required: ['name'],
				type: 'object',
				properties: { name: { type: 'string' } },
			},
		},
	}),
	OrchestratorChatChatCompletionNamedToolChoiceCustom: () => ({
		required: ['type', 'custom'],
		type: 'object',
		properties: {
			type: { enum: ['custom'], type: 'string' },
			custom: {
				required: ['name'],
				type: 'object',
				properties: { name: { type: 'string' } },
			},
		},
	}),
	OrchestratorChatChatCompletionRequestAssistantMessage: () => ({
		required: ['role'],
		type: 'object',
		properties: {
			content: {
				anyOf: [
					{
						oneOf: [
							{ type: 'string' },
							{
								minItems: 1,
								type: 'array',
								items: {
									$ref: 'OrchestratorChatChatCompletionRequestAssistantMessageContentPart',
								},
							},
						],
					},
					{ type: 'null' },
				],
			},
			reasoning_content: { type: 'string' },
			refusal: { anyOf: [{ type: 'string' }, { type: 'null' }] },
			role: { enum: ['assistant'], type: 'string' },
			name: { type: 'string' },
			audio: {
				anyOf: [
					{
						required: ['id'],
						type: 'object',
						properties: { id: { type: 'string' } },
					},
					{ type: 'null' },
				],
			},
			tool_calls: { $ref: 'OrchestratorChatChatCompletionMessageToolCalls' },
		},
	}),
	OrchestratorChatChatCompletionRequestAssistantMessageContentPart: () => ({
		oneOf: [
			{ $ref: 'OrchestratorChatChatCompletionRequestMessageContentPartText' },
			{
				$ref: 'OrchestratorChatChatCompletionRequestMessageContentPartRefusal',
			},
		],
	}),
	OrchestratorChatChatCompletionRequestDeveloperMessage: () => ({
		required: ['content', 'role'],
		type: 'object',
		properties: {
			content: {
				oneOf: [
					{ type: 'string' },
					{
						minItems: 1,
						type: 'array',
						items: {
							$ref: 'OrchestratorChatChatCompletionRequestMessageContentPartText',
						},
					},
				],
			},
			role: { enum: ['developer'], type: 'string' },
			name: { type: 'string' },
		},
	}),
	OrchestratorChatChatCompletionRequestFunctionMessage: () => ({
		required: ['role', 'content', 'name'],
		type: 'object',
		properties: {
			role: { enum: ['function'], type: 'string' },
			content: { anyOf: [{ type: 'string' }, { type: 'null' }] },
			name: { type: 'string' },
		},
	}),
	OrchestratorChatChatCompletionRequestMessage: () => ({
		oneOf: [
			{ $ref: 'OrchestratorChatChatCompletionRequestDeveloperMessage' },
			{ $ref: 'OrchestratorChatChatCompletionRequestSystemMessage' },
			{ $ref: 'OrchestratorChatChatCompletionRequestUserMessage' },
			{ $ref: 'OrchestratorChatChatCompletionRequestAssistantMessage' },
			{ $ref: 'OrchestratorChatChatCompletionRequestToolMessage' },
			{ $ref: 'OrchestratorChatChatCompletionRequestFunctionMessage' },
		],
	}),
	OrchestratorChatChatCompletionRequestMessageContentPartAudio: () => ({
		required: ['type', 'input_audio'],
		type: 'object',
		properties: {
			type: { enum: ['input_audio'], type: 'string' },
			input_audio: {
				required: ['data', 'format'],
				type: 'object',
				properties: {
					data: { type: 'string' },
					format: { enum: ['wav', 'mp3'], type: 'string' },
				},
			},
			prompt_cache_breakpoint: {
				$ref: 'OrchestratorChatPromptCacheBreakpointParam',
			},
		},
	}),
	OrchestratorChatChatCompletionRequestMessageContentPartFile: () => ({
		required: ['type', 'file'],
		type: 'object',
		properties: {
			type: { enum: ['file'], type: 'string' },
			file: {
				type: 'object',
				properties: {
					filename: { type: 'string' },
					file_data: { type: 'string' },
					file_id: { type: 'string' },
				},
			},
			prompt_cache_breakpoint: {
				$ref: 'OrchestratorChatPromptCacheBreakpointParam',
			},
		},
	}),
	OrchestratorChatChatCompletionRequestMessageContentPartImage: () => ({
		required: ['type', 'image_url'],
		type: 'object',
		properties: {
			type: { enum: ['image_url'], type: 'string' },
			image_url: {
				required: ['url'],
				type: 'object',
				properties: {
					url: { type: 'string' },
					detail: { enum: ['auto', 'low', 'high'], type: 'string' },
				},
			},
			prompt_cache_breakpoint: {
				$ref: 'OrchestratorChatPromptCacheBreakpointParam',
			},
		},
	}),
	OrchestratorChatChatCompletionRequestMessageContentPartRefusal: () => ({
		required: ['type', 'refusal'],
		type: 'object',
		properties: {
			type: { enum: ['refusal'], type: 'string' },
			refusal: { type: 'string' },
		},
	}),
	OrchestratorChatChatCompletionRequestMessageContentPartText: () => ({
		required: ['type', 'text'],
		type: 'object',
		properties: {
			type: { enum: ['text'], type: 'string' },
			text: { type: 'string' },
			prompt_cache_breakpoint: {
				$ref: 'OrchestratorChatPromptCacheBreakpointParam',
			},
		},
	}),
	OrchestratorChatChatCompletionRequestSystemMessage: () => ({
		required: ['content', 'role'],
		type: 'object',
		properties: {
			content: {
				oneOf: [
					{ type: 'string' },
					{
						minItems: 1,
						type: 'array',
						items: {
							$ref: 'OrchestratorChatChatCompletionRequestSystemMessageContentPart',
						},
					},
				],
			},
			role: { enum: ['system'], type: 'string' },
			name: { type: 'string' },
		},
	}),
	OrchestratorChatChatCompletionRequestSystemMessageContentPart: () => ({
		oneOf: [
			{ $ref: 'OrchestratorChatChatCompletionRequestMessageContentPartText' },
		],
	}),
	OrchestratorChatChatCompletionRequestToolMessage: () => ({
		required: ['role', 'content', 'tool_call_id'],
		type: 'object',
		properties: {
			role: { enum: ['tool'], type: 'string' },
			content: {
				oneOf: [
					{ type: 'string' },
					{
						minItems: 1,
						type: 'array',
						items: {
							$ref: 'OrchestratorChatChatCompletionRequestToolMessageContentPart',
						},
					},
				],
			},
			tool_call_id: { type: 'string' },
		},
	}),
	OrchestratorChatChatCompletionRequestToolMessageContentPart: () => ({
		oneOf: [
			{ $ref: 'OrchestratorChatChatCompletionRequestMessageContentPartText' },
		],
	}),
	OrchestratorChatChatCompletionRequestUserMessage: () => ({
		required: ['content', 'role'],
		type: 'object',
		properties: {
			content: {
				oneOf: [
					{ type: 'string' },
					{
						minItems: 1,
						type: 'array',
						items: {
							$ref: 'OrchestratorChatChatCompletionRequestUserMessageContentPart',
						},
					},
				],
			},
			role: { enum: ['user'], type: 'string' },
			name: { type: 'string' },
		},
	}),
	OrchestratorChatChatCompletionRequestUserMessageContentPart: () => ({
		oneOf: [
			{ $ref: 'OrchestratorChatChatCompletionRequestMessageContentPartText' },
			{ $ref: 'OrchestratorChatChatCompletionRequestMessageContentPartImage' },
			{ $ref: 'OrchestratorChatChatCompletionRequestMessageContentPartAudio' },
			{ $ref: 'OrchestratorChatChatCompletionRequestMessageContentPartFile' },
		],
	}),
	OrchestratorChatChatCompletionResponseMessage: () => ({
		required: ['role', 'content', 'refusal'],
		type: 'object',
		properties: {
			content: { anyOf: [{ type: 'string' }, { type: 'null' }] },
			reasoning_content: { type: 'string' },
			refusal: { anyOf: [{ type: 'string' }, { type: 'null' }] },
			tool_calls: { $ref: 'OrchestratorChatChatCompletionMessageToolCalls' },
			annotations: {
				type: 'array',
				items: {
					required: ['type', 'url_citation'],
					type: 'object',
					properties: {
						type: { enum: ['url_citation'], type: 'string' },
						url_citation: {
							required: ['end_index', 'start_index', 'url', 'title'],
							type: 'object',
							properties: {
								end_index: { type: 'integer' },
								start_index: { type: 'integer' },
								url: { type: 'string' },
								title: { type: 'string' },
							},
						},
					},
				},
			},
			role: { enum: ['assistant'], type: 'string' },
			audio: {
				anyOf: [
					{
						required: ['id', 'expires_at', 'data', 'transcript'],
						type: 'object',
						properties: {
							id: { type: 'string' },
							expires_at: { type: 'integer' },
							data: { type: 'string' },
							transcript: { type: 'string' },
						},
					},
					{ type: 'null' },
				],
			},
		},
	}),
	OrchestratorChatChatCompletionTokenLogprob: () => ({
		required: ['token', 'logprob', 'bytes', 'top_logprobs'],
		type: 'object',
		properties: {
			token: { type: 'string' },
			logprob: { type: 'number' },
			bytes: {
				anyOf: [
					{ type: 'array', items: { type: 'integer' } },
					{ type: 'null' },
				],
			},
			top_logprobs: {
				type: 'array',
				items: {
					required: ['token', 'logprob', 'bytes'],
					type: 'object',
					properties: {
						token: { type: 'string' },
						logprob: { type: 'number' },
						bytes: {
							anyOf: [
								{ type: 'array', items: { type: 'integer' } },
								{ type: 'null' },
							],
						},
					},
				},
			},
		},
	}),
	OrchestratorChatChatCompletionTool: () => ({
		required: ['type', 'function'],
		type: 'object',
		properties: {
			type: { enum: ['function'], type: 'string' },
			function: { $ref: 'OrchestratorChatFunctionObject' },
		},
	}),
	OrchestratorChatChatCompletionToolChoiceOption: () => ({
		oneOf: [
			{ enum: ['none', 'auto', 'required'], type: 'string' },
			{ $ref: 'OrchestratorChatChatCompletionAllowedToolsChoice' },
			{ $ref: 'OrchestratorChatChatCompletionNamedToolChoice' },
			{ $ref: 'OrchestratorChatChatCompletionNamedToolChoiceCustom' },
		],
	}),
	OrchestratorChatCompletionUsage: () => ({
		required: ['prompt_tokens', 'completion_tokens', 'total_tokens'],
		type: 'object',
		properties: {
			completion_tokens: {
				description: 'Generated tokens, including reasoning tokens.',
				type: 'integer',
			},
			prompt_tokens: {
				description:
					'Input tokens for the request, including cache reads and writes.',
				type: 'integer',
			},
			total_tokens: {
				description: 'Sum of `prompt_tokens` and `completion_tokens`.',
				type: 'integer',
			},
			completion_tokens_details: {
				type: 'object',
				properties: {
					accepted_prediction_tokens: { type: 'integer' },
					audio_tokens: { type: 'integer' },
					reasoning_tokens: { type: 'integer' },
					rejected_prediction_tokens: { type: 'integer' },
				},
			},
			prompt_tokens_details: {
				type: 'object',
				properties: {
					audio_tokens: { type: 'integer' },
					cached_tokens: { type: 'integer' },
					cache_write_tokens: { type: 'integer' },
				},
			},
		},
	}),
	OrchestratorChatCreateChatCompletionResponse: () => ({
		required: ['choices', 'created', 'id', 'model', 'object'],
		type: 'object',
		properties: {
			id: { description: 'Identifier of this completion.', type: 'string' },
			choices: {
				description: 'The completion. Contains exactly one choice.',
				type: 'array',
				items: {
					required: ['finish_reason', 'index', 'message', 'logprobs'],
					type: 'object',
					properties: {
						finish_reason: {
							enum: [
								'stop',
								'length',
								'tool_calls',
								'content_filter',
								'function_call',
							],
							type: 'string',
						},
						index: { type: 'integer' },
						message: { $ref: 'OrchestratorChatChatCompletionResponseMessage' },
						logprobs: {
							anyOf: [
								{
									required: ['content', 'refusal'],
									type: 'object',
									properties: {
										content: {
											anyOf: [
												{
													type: 'array',
													items: {
														$ref: 'OrchestratorChatChatCompletionTokenLogprob',
													},
												},
												{ type: 'null' },
											],
										},
										refusal: {
											anyOf: [
												{
													type: 'array',
													items: {
														$ref: 'OrchestratorChatChatCompletionTokenLogprob',
													},
												},
												{ type: 'null' },
											],
										},
									},
								},
								{ type: 'null' },
							],
						},
					},
				},
			},
			created: {
				description: 'Creation time as a Unix timestamp in seconds.',
				type: 'integer',
			},
			model: {
				description:
					"The model that served the request. With `perplexity/auto`, this is the selected model, not `perplexity/auto`. Billing uses the served model's rates.",
				type: 'string',
			},
			service_tier: {
				description:
					'The processing tier that served the request, or `null` when none is reported. For `fast` or `priority`, the `openai/gpt-6*` models report `fast` and `openai/gpt-5.4-nano` reports `default`. All other OpenAI models report `priority`.',
				allOf: [{ $ref: 'OrchestratorChatServiceTier' }],
			},
			object: {
				description: 'Always `"chat.completion"`.',
				enum: ['chat.completion'],
				type: 'string',
			},
			usage: {
				description: 'Token accounting for the request.',
				allOf: [{ $ref: 'OrchestratorChatCompletionUsage' }],
			},
			moderation: {
				anyOf: [{ $ref: 'OrchestratorChatChatCompletionModeration' }],
			},
		},
	}),
	OrchestratorChatCustomToolChatCompletions: () => ({
		required: ['type', 'custom'],
		type: 'object',
		properties: {
			type: { enum: ['custom'], type: 'string' },
			custom: {
				required: ['name'],
				type: 'object',
				properties: {
					name: { type: 'string' },
					format: {
						oneOf: [
							{
								required: ['type'],
								additionalProperties: false,
								type: 'object',
								properties: { type: { enum: ['text'], type: 'string' } },
							},
							{
								required: ['type', 'grammar'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: { enum: ['grammar'], type: 'string' },
									grammar: {
										required: ['definition', 'syntax'],
										type: 'object',
										properties: {
											definition: { type: 'string' },
											syntax: { enum: ['lark', 'regex'], type: 'string' },
										},
									},
								},
							},
						],
					},
				},
			},
		},
	}),
	OrchestratorChatFunctionObject: () => ({
		required: ['name'],
		type: 'object',
		properties: {
			name: { type: 'string' },
			parameters: { $ref: 'OrchestratorChatFunctionParameters' },
			strict: { anyOf: [{ type: 'boolean' }, { type: 'null' }] },
		},
	}),
	OrchestratorChatFunctionParameters: () => ({
		additionalProperties: true,
		type: 'object',
	}),
	OrchestratorChatMetadata: () => ({
		anyOf: [
			{ additionalProperties: { type: 'string' }, type: 'object' },
			{ type: 'null' },
		],
	}),
	OrchestratorChatModel: () => ({
		required: ['id', 'object', 'created', 'owned_by', 'pricing'],
		type: 'object',
		properties: {
			id: {
				description: 'Public model slug, e.g. `perplexity/kimi-k3`.',
				type: 'string',
			},
			object: { description: 'Always `model`.', type: 'string' },
			created: { type: 'integer' },
			owned_by: {
				description: 'Provider prefix of the slug, e.g. `perplexity`.',
				type: 'string',
			},
			pricing: { $ref: 'OrchestratorChatModelPricing' },
		},
	}),
	OrchestratorChatModelIdsShared: () => ({
		description: 'A `creator/model-name` id from the Orchestrator API catalog.',
		type: 'string',
	}),
	OrchestratorChatModelList: () => ({
		required: ['object', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Always `list`.', type: 'string' },
			data: { type: 'array', items: { $ref: 'OrchestratorChatModel' } },
		},
	}),
	OrchestratorChatModelPricing: () => ({
		description:
			'Base token prices in USD per 1M tokens. Every field is a price; cache_read is the effective cached-input price.',
		required: ['input', 'output', 'unit'],
		type: 'object',
		properties: {
			input: { type: 'number' },
			output: { type: 'number' },
			cache_write: { type: 'number' },
			cache_read: { type: 'number' },
			unit: { enum: ['usd_per_1m_tokens'], type: 'string' },
		},
	}),
	OrchestratorChatModerationInputType: () => ({
		enum: ['text', 'image'],
		type: 'string',
	}),
	OrchestratorChatModerationResultBody: () => ({
		required: [
			'type',
			'model',
			'flagged',
			'categories',
			'category_scores',
			'category_applied_input_types',
		],
		type: 'object',
		properties: {
			type: { enum: ['moderation_result'], type: 'string' },
			model: { type: 'string' },
			flagged: { type: 'boolean' },
			categories: { additionalProperties: { type: 'boolean' }, type: 'object' },
			category_scores: {
				additionalProperties: { type: 'number' },
				type: 'object',
			},
			category_applied_input_types: {
				additionalProperties: {
					type: 'array',
					items: { $ref: 'OrchestratorChatModerationInputType' },
				},
				type: 'object',
			},
		},
	}),
	OrchestratorChatParallelToolCalls: () => ({ type: 'boolean' }),
	OrchestratorChatPromptCacheBreakpointParam: () => ({
		required: ['mode'],
		type: 'object',
		properties: { mode: { enum: ['explicit'], type: 'string' } },
	}),
	OrchestratorChatPromptCacheModeEnum: () => ({
		enum: ['implicit', 'explicit'],
		type: 'string',
	}),
	OrchestratorChatPromptCacheOptionsParam: () => ({
		type: 'object',
		properties: {
			ttl: { $ref: 'OrchestratorChatPromptCacheTTLEnum' },
			mode: { $ref: 'OrchestratorChatPromptCacheModeEnum' },
		},
	}),
	OrchestratorChatPromptCacheTTLEnum: () => ({
		enum: ['30m', '1h'],
		type: 'string',
	}),
	OrchestratorChatReasoningEffort: () => ({
		anyOf: [
			{
				enum: ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'],
				type: 'string',
			},
			{ type: 'null' },
		],
	}),
	OrchestratorChatResponseFormatJsonObject: () => ({
		required: ['type'],
		type: 'object',
		properties: { type: { enum: ['json_object'], type: 'string' } },
	}),
	OrchestratorChatResponseFormatJsonSchema: () => ({
		required: ['type', 'json_schema'],
		type: 'object',
		properties: {
			type: { enum: ['json_schema'], type: 'string' },
			json_schema: {
				required: ['name'],
				type: 'object',
				properties: {
					name: { type: 'string' },
					schema: { $ref: 'OrchestratorChatResponseFormatJsonSchemaSchema' },
					strict: { anyOf: [{ type: 'boolean' }, { type: 'null' }] },
				},
			},
		},
	}),
	OrchestratorChatResponseFormatJsonSchemaSchema: () => ({
		additionalProperties: true,
		type: 'object',
	}),
	OrchestratorChatResponseFormatText: () => ({
		required: ['type'],
		type: 'object',
		properties: { type: { enum: ['text'], type: 'string' } },
	}),
	OrchestratorChatServiceTier: () => ({
		anyOf: [
			{ enum: ['auto', 'default', 'flex', 'fast', 'priority'], type: 'string' },
			{ type: 'null' },
		],
	}),
	OrchestratorChatStopConfiguration: () => ({
		anyOf: [
			{
				oneOf: [
					{ anyOf: [{ type: 'string' }, { type: 'null' }] },
					{
						minItems: 1,
						maxItems: 4,
						type: 'array',
						items: { type: 'string' },
					},
				],
			},
			{ type: 'null' },
		],
	}),
	OrchestratorChatVerbosity: () => ({
		anyOf: [
			{ enum: ['low', 'medium', 'high'], type: 'string' },
			{ type: 'null' },
		],
	}),
	OrchestratorRoute: () => ({
		required: ['name', 'description', 'model'],
		additionalProperties: false,
		type: 'object',
		properties: {
			name: {
				description:
					'A unique route name within this request. `none` is reserved.',
				minLength: 1,
				maxLength: 64,
				pattern: '^[A-Za-z0-9_.-]+(?![\\s\\S])',
				type: 'string',
			},
			description: {
				description:
					'Describe the requests this route should handle. Must contain non-whitespace text and be at most 1000 UTF-8 bytes, not characters.',
				minLength: 1,
				pattern: '\\S',
				type: 'string',
			},
			model: {
				description:
					'An available Orchestrator model id. Cannot be `perplexity/auto`.',
				minLength: 1,
				pattern: '\\S',
				type: 'string',
			},
		},
	}),
	OrchestratorRouting: () => ({
		description:
			'Inline routing for `model: "perplexity/auto"` only. Omit this field or set it to null to use the default policy. The serialized routing object must be at most 16384 bytes. Models must be available in the Orchestrator catalog. Routes incompatible with the request are excluded; if the default model is incompatible, the first compatible route model becomes the default. The request fails if no model is compatible.',
		required: ['default_model', 'routes'],
		additionalProperties: false,
		type: 'object',
		properties: {
			default_model: {
				description:
					'The available model to use when no route fits. Cannot be `perplexity/auto`.',
				minLength: 1,
				pattern: '\\S',
				type: 'string',
			},
			routes: {
				description:
					'One to five routes. Names must be unique within the array; multiple routes may use the same model. The server enforces name uniqueness and UTF-8 byte limits.',
				minItems: 1,
				maxItems: 5,
				type: 'array',
				items: { $ref: 'OrchestratorRoute' },
			},
			reasoning_effort: {
				description:
					"Let the router select reasoning effort as well as the model. Cannot be combined with caller-set reasoning effort or thinking. When omitted, the request's effort or the served model's default applies.",
				enum: ['auto'],
				type: 'string',
			},
		},
	}),
	OutputItem: () => ({
		oneOf: [
			{ $ref: 'MessageOutputItem' },
			{ $ref: 'SearchResultsOutputItem' },
			{ $ref: 'ImageSearchResultsOutputItem' },
			{ $ref: 'FetchUrlResultsOutputItem' },
			{ $ref: 'FinanceResultsOutputItem' },
			{ $ref: 'PeopleSearchResultsOutputItem' },
			{ $ref: 'FunctionCallOutputItem' },
			{ $ref: 'SandboxResultsOutputItem' },
			{ $ref: 'SandboxWriteFileOutputItem' },
			{ $ref: 'SandboxReadFileOutputItem' },
			{ $ref: 'ShareFileOutputItem' },
			{ $ref: 'SkillLoadedOutputItem' },
			{ $ref: 'McpListToolsOutputItem' },
			{ $ref: 'McpCallOutputItem' },
			{ $ref: 'McpApprovalRequestOutputItem' },
			{ $ref: 'ToolSearchOutputItem' },
			{ $ref: 'ProgramOutputItem' },
			{ $ref: 'ProgramResultOutputItem' },
			{ $ref: 'FileSearchCallOutputItem' },
		],
	}),
	OutputTokensDetails: () => ({
		required: ['reasoning_tokens'],
		type: 'object',
		properties: { reasoning_tokens: { type: 'integer' } },
	}),
	PeopleSearchResultsOutputItem: () => ({
		description:
			"Intermediate output item emitted when the people_search tool runs. Mirrors the shape of search_results: the agent's generated queries plus a list of per-person result entries.",
		required: ['type', 'results'],
		type: 'object',
		properties: {
			queries: {
				description:
					'Search queries for this `people_search` call. The value is `null` in `response.output_item.added`.',
				anyOf: [{ type: 'array', items: { type: 'string' } }, { type: 'null' }],
			},
			results: {
				description:
					'Result entries for each person, using the `SearchResult` fields. The value is `null` when the search returns no results or in `response.output_item.added`.',
				anyOf: [
					{ type: 'array', items: { $ref: 'SearchResult' } },
					{ type: 'null' },
				],
			},
			type: { enum: ['people_search_results'], type: 'string' },
		},
	}),
	PeopleSearchTool: () => ({
		description: 'People search tool configuration for the Agent API',
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'Tool type identifier',
				enum: ['people_search'],
				type: 'string',
			},
			max_tokens: {
				description: 'Maximum total tokens for search context',
				minimum: 1,
				maximum: 120000,
				type: 'integer',
			},
			max_tokens_per_page: {
				description: 'Maximum tokens to extract per search result page',
				minimum: 1,
				maximum: 20000,
				type: 'integer',
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	PredefinedAgent: () => ({
		allOf: [
			{ $ref: 'ChildAgentConfig' },
			{
				required: ['name', 'description'],
				type: 'object',
				properties: {
					name: {
						description:
							"Name the parent selects with spawn_agent's agent_type.",
						pattern: '^[a-zA-Z0-9_-]{1,64}$',
						type: 'string',
					},
					description: {
						description: 'Tells the parent when to select this agent.',
						minLength: 1,
						maxLength: 4096,
						type: 'string',
					},
				},
			},
		],
	}),
	ProfileReference: () => ({
		required: ['type', 'id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { minLength: 1, maxLength: 128, type: 'string' },
			type: { enum: ['custom'], type: 'string' },
			version: {
				description: 'Version to bind to, or "latest". Omitted means "latest".',
				type: 'string',
			},
		},
	}),
	ProgramOutputItem: () => ({
		description: 'A JavaScript program that the model wrote in Code Mode.',
		required: ['type', 'id', 'call_id', 'code', 'fingerprint'],
		type: 'object',
		properties: {
			call_id: {
				description: 'Connects the program to its `program_output` item',
				type: 'string',
			},
			code: { description: 'JavaScript source of the program', type: 'string' },
			fingerprint: {
				description:
					'Opaque value. Send it back unchanged when you send the item in `input`.',
				type: 'string',
			},
			id: { type: 'string' },
			type: { enum: ['program'], type: 'string' },
		},
	}),
	ProgramResultOutputItem: () => ({
		description: 'The output of a Code Mode program.',
		required: ['type', 'id', 'call_id', 'result', 'status'],
		type: 'object',
		properties: {
			call_id: {
				description: 'The `call_id` of the `program` item',
				type: 'string',
			},
			id: { type: 'string' },
			result: {
				description:
					'JSON string. The parsed object has `format`. It can also have `output`, an array of the text objects that the program sent, and `error`, the error that stopped the program. When the program is still running after 10 seconds, the parsed object has `cell_id` and `status` with the value `running`.',
				type: 'string',
			},
			status: {
				description: '`incomplete` when the program stops because of an error',
				enum: ['completed', 'incomplete'],
				type: 'string',
			},
			type: { enum: ['program_output'], type: 'string' },
		},
	}),
	ProgramToolCaller: () => ({
		description:
			'Identifies the Code Mode program that issued a function call.',
		required: ['type', 'caller_id'],
		type: 'object',
		properties: {
			caller_id: {
				description:
					'The `call_id` of the `program` item that issued this call',
				type: 'string',
			},
			type: { enum: ['program'], type: 'string' },
		},
	}),
	ProgrammaticToolCallingTool: () => ({
		description:
			'Turns on Code Mode. The model can write JavaScript programs that call the tools that have `programmatic` in `allowed_callers`.',
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Tool type identifier',
				enum: ['programmatic_tool_calling'],
				type: 'string',
			},
		},
	}),
	PromptCacheBreakpoint: () => ({
		description:
			'Marks the end of a reusable prompt prefix on an `input_text` part. Marks replace the default cache breakpoints. A request allows up to 4 marks in `explicit` mode and up to 3 in `implicit` mode; more marks, or a mark on another part type, return HTTP 400.',
		required: ['mode'],
		type: 'object',
		properties: { mode: { enum: ['explicit'], type: 'string' } },
	}),
	PromptCacheOptions: () => ({
		description:
			'Prompt cache options. `implicit` (default) keeps the default cache breakpoints and provider automatic caching. `explicit` turns both off, so only `input_text` parts marked with `prompt_cache_breakpoint` are cached; with no marks, the request makes no cache writes. See [Prompt Caching](https://docs.perplexity.ai/docs/agent-api/prompt-caching).',
		type: 'object',
		properties: {
			mode: {
				description: 'Prompt cache mode. Defaults to `implicit`.',
				enum: ['implicit', 'explicit'],
				type: 'string',
			},
			ttl: {
				description:
					'Accepted for OpenAI compatibility and ignored. Providers apply their default cache lifetime.',
				type: 'string',
			},
		},
	}),
	Question: () => ({
		description: 'A named question about `state`. Discriminated by `type`.',
		oneOf: [
			{ $ref: 'NoulQuestion' },
			{ $ref: 'ChoiceQuestion' },
			{ $ref: 'ScoreQuestion' },
			{ $ref: 'LocateQuestion' },
		],
	}),
	ReasoningConfig: () => ({
		type: 'object',
		properties: {
			effort: {
				description: 'How much effort the model should spend on reasoning',
				enum: ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'],
				type: 'string',
			},
		},
	}),
	RequireApproval: () => ({
		description:
			'Approval policy for an MCP server or connector. A call matching `always` requires approval; otherwise a call matching `never` runs automatically; otherwise approval is required. Omitted or null behaves like `"never"`.',
		oneOf: [
			{ enum: ['always', 'never'], type: 'string' },
			{ $ref: 'ApprovalFilters' },
			{ type: 'null' },
		],
	}),
	ResponseFile: () => ({
		description: "One file shared from a response's sandbox via `share_file`.",
		required: ['id', 'object', 'filename', 'bytes', 'created_at'],
		type: 'object',
		properties: {
			id: {
				description:
					'File identifier, used to download the file; distinct from the response id.',
				type: 'string',
			},
			object: { description: 'Always `file`.', type: 'string' },
			filename: {
				description: 'Name the sandbox gave the file.',
				type: 'string',
			},
			bytes: { description: 'File size in bytes.', type: 'integer' },
			created_at: {
				description: 'Unix timestamp when the file was created.',
				type: 'integer',
			},
		},
	}),
	ResponseFileList: () => ({
		required: ['object', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Always `list`.', type: 'string' },
			data: { type: 'array', items: { $ref: 'ResponseFile' } },
		},
	}),
	ResponseFormat: () => ({
		description: 'Specifies the desired output format for the model response',
		required: ['type'],
		type: 'object',
		properties: {
			json_schema: { $ref: 'JSONSchemaFormat' },
			type: {
				description: 'The type of response format',
				enum: ['json_schema'],
				type: 'string',
			},
		},
	}),
	ResponseIncludable: () => ({
		description:
			'Extra output data to include in the response. `file_search_call.results` adds `results`, and metadata `answers`, to each `file_search_call` output item; without it those fields are left out.',
		enum: ['file_search_call.results'],
		type: 'string',
	}),
	ResponsesCost: () => ({
		description: 'Cost breakdown for a Responses API request',
		required: ['currency', 'input_cost', 'output_cost', 'total_cost'],
		type: 'object',
		properties: {
			cache_creation_cost: {
				description: 'Cost for cache creation in USD',
				type: 'number',
			},
			cache_read_cost: {
				description: 'Cost for cache reads in USD',
				type: 'number',
			},
			currency: {
				description: 'Currency of the cost values',
				$ref: 'Currency',
			},
			input_cost: {
				description: 'Cost for input tokens in USD',
				type: 'number',
			},
			output_cost: {
				description: 'Cost for output tokens in USD',
				type: 'number',
			},
			tool_calls_cost: {
				description: 'Cost for tool call invocations in USD',
				type: 'number',
			},
			tool_calls_cost_details: {
				description:
					'USD cost attributed to each reported tool by tool name. Unpriced reported tools are included with a value of 0.',
				additionalProperties: { type: 'number' },
				type: 'object',
			},
			total_cost: {
				description: 'Total cost for the request in USD',
				type: 'number',
			},
		},
	}),
	ResponsesObjectType: () => ({
		description: 'Object type in API responses',
		enum: ['response'],
		type: 'string',
	}),
	ResponsesResponse: () => ({
		description: 'Non-streaming response returned when stream is false',
		required: ['id', 'object', 'created_at', 'status', 'model', 'output'],
		type: 'object',
		properties: {
			created_at: {
				description: 'Unix timestamp when the response was created',
				type: 'integer',
			},
			error: {
				description: 'Error details if the response failed',
				anyOf: [{ $ref: 'ErrorInfo' }, { type: 'null' }],
			},
			id: { description: 'Unique identifier for the response', type: 'string' },
			incomplete_details: {
				description:
					'Details about why the response stopped before it was complete. Set when `status` is `incomplete` or `cancelled`. `null` when `status` is `in_progress` or `completed`.',
				anyOf: [{ $ref: 'IncompleteDetails' }, { type: 'null' }],
			},
			model: { description: 'Model used for generation', type: 'string' },
			effort: {
				description:
					'Effort and version that ran this response, as `name@<version>` (e.g., "fast@2026-09-29.0"). Present only when the request used an effort level. Streams resumed with `starting_after` omit it. For an alias, this is the effort and version that the alias selects. Send a value with a version as the request `effort` to run that configuration again. A released version can receive bug-fix patches, so sending it back runs that version as currently patched.',
				type: 'string',
			},
			object: {
				description: 'Object type identifier',
				$ref: 'ResponsesObjectType',
			},
			output: {
				description:
					'Array of output items (messages, search results, tool calls)',
				type: 'array',
				items: { $ref: 'OutputItem' },
			},
			status: { description: 'Status of the response', $ref: 'Status' },
			usage: {
				description: 'Token usage and cost information',
				anyOf: [{ $ref: 'ResponsesUsage' }, { type: 'null' }],
			},
			background: {
				description:
					'The `background` value from the request. `false` when the request does not set it.',
				type: 'boolean',
			},
			completed_at: {
				description:
					'Unix timestamp. For a completed response, the value is equal to `created_at`. The value is `null` when the `status` is `queued`, `in_progress`, `incomplete`, or `cancelled`.',
				anyOf: [{ type: 'integer' }, { type: 'null' }],
			},
			frequency_penalty: {
				description: 'The API returns `0`.',
				type: 'number',
			},
			instructions: {
				description: 'The `instructions` value from the request, or `null`.',
				anyOf: [{ type: 'string' }, { type: 'null' }],
			},
			max_output_tokens: {
				description:
					'The `max_output_tokens` value from the request, or `null`.',
				anyOf: [{ type: 'integer' }, { type: 'null' }],
			},
			metadata: {
				description:
					'The `metadata` object from the request. An empty object when the request does not set it.',
				additionalProperties: true,
				type: 'object',
			},
			presence_penalty: { description: 'The API returns `0`.', type: 'number' },
			prompt_cache_options: {
				description:
					'An object with the `mode` value from `prompt_cache_options` in the request. The response does not return `ttl`. Present only when the request sets `prompt_cache_options.mode`.',
				required: ['mode'],
				type: 'object',
				properties: {
					mode: {
						description: 'The prompt cache mode from the request.',
						enum: ['implicit', 'explicit'],
						type: 'string',
					},
				},
			},
			reasoning: {
				description:
					'Has the `effort` value from `reasoning` in the request. The value is `null` when the request does not have `reasoning`.',
				anyOf: [
					{
						type: 'object',
						properties: {
							effort: {
								description:
									'The `reasoning.effort` value from the request, or `null`.',
								anyOf: [{ type: 'string' }, { type: 'null' }],
							},
						},
					},
					{ type: 'null' },
				],
			},
			safety_identifier: {
				description:
					'The `safety_identifier` value from the request, or `null`.',
				anyOf: [{ type: 'string' }, { type: 'null' }],
			},
			service_tier: {
				description:
					'The service tier of the response. See [Service tiers](https://docs.perplexity.ai/docs/agent-api/models#service-tiers).',
				type: 'string',
			},
			store: {
				description: 'The `store` setting applied to this response.',
				type: 'boolean',
			},
			temperature: {
				description:
					'The `temperature` value from the request. `1` when the request does not set it.',
				type: 'number',
			},
			tools: {
				description: 'The tools that the model can use for this response.',
				type: 'array',
				items: {
					required: ['type'],
					additionalProperties: true,
					type: 'object',
					properties: {
						type: {
							description: 'The tool type, for example `web_search`.',
							type: 'string',
						},
					},
				},
			},
			top_p: {
				description:
					'The `top_p` value from the request. `1` when the request does not set it.',
				type: 'number',
			},
			truncation: {
				description:
					'The `truncation` value from the request, or an empty string if you omitted it or sent `null`.',
				type: 'string',
			},
			user: {
				description: 'The `user` value from the request, or `null`.',
				anyOf: [{ type: 'string' }, { type: 'null' }],
			},
		},
	}),
	ResponsesUsage: () => ({
		description: 'Token usage and cost information for a Responses API request',
		required: ['input_tokens', 'output_tokens', 'total_tokens'],
		type: 'object',
		properties: {
			cost: {
				description: 'Cost breakdown for the request',
				$ref: 'ResponsesCost',
			},
			input_tokens: {
				description: 'Number of input tokens used',
				type: 'integer',
			},
			input_tokens_details: {
				type: 'object',
				properties: {
					cache_creation_input_tokens: {
						description: 'Tokens used for cache creation',
						type: 'integer',
					},
					cache_read_input_tokens: {
						description: 'Tokens read from cache',
						type: 'integer',
					},
				},
			},
			output_tokens: {
				description: 'Number of output tokens generated',
				type: 'integer',
			},
			tool_calls_details: {
				description: 'Details about tool call invocations',
				additionalProperties: { $ref: 'ToolCallDetails' },
				type: 'object',
			},
			total_tokens: {
				description: 'Total tokens used (input + output)',
				type: 'integer',
			},
		},
	}),
	RoleType: () => ({
		description: 'Role in a message',
		enum: ['assistant'],
		type: 'string',
	}),
	SandboxReadFileOutputItem: () => ({
		description: 'Result of a file read inside the sandbox.',
		required: ['type', 'call_id', 'file_path'],
		type: 'object',
		properties: {
			type: { enum: ['sandbox_read_file'], type: 'string' },
			call_id: {
				description: 'Identifier of the tool call that produced this item.',
				type: 'string',
			},
			file_path: {
				description: 'Path of the file the sandbox read.',
				type: 'string',
			},
			content: { description: 'Text read from the file.', type: 'string' },
			start_line: {
				description:
					'Line number where `content` starts. Present only when the read covered part of the file.',
				type: 'integer',
			},
			total_lines: {
				description:
					'Number of lines in the file. Present only when the read covered part of the file.',
				type: 'integer',
			},
			error: {
				description: 'Error message if the read failed.',
				type: 'string',
			},
		},
	}),
	SandboxResultsOutputItem: () => ({
		description:
			'Result of a sandbox tool invocation. Contains the executed code and its output.',
		required: ['type', 'status'],
		type: 'object',
		properties: {
			type: { enum: ['sandbox_results'], type: 'string' },
			code: {
				description: 'The code that was executed inside the sandbox.',
				type: 'string',
			},
			stdout: {
				description: 'Standard output captured from the sandbox execution.',
				type: 'string',
			},
			stderr: {
				description: 'Standard error captured from the sandbox execution.',
				type: 'string',
			},
			exit_code: {
				description: 'Process exit code. Non-zero indicates a runtime error.',
				type: 'integer',
			},
			duration_ms: {
				description:
					'Wall-clock duration of the sandbox execution, in milliseconds.',
				type: 'integer',
			},
			status: {
				description:
					'Execution status. One of `completed`, `timed_out`, `failed`.',
				enum: ['completed', 'timed_out', 'failed'],
				type: 'string',
			},
		},
	}),
	SandboxTool: () => ({
		description:
			'Sandbox tool configuration for the Responses API. Executes code in an isolated container during an Agent API request.',
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'Tool type identifier',
				enum: ['sandbox'],
				type: 'string',
			},
			allowed_callers: { $ref: 'AllowedToolCallers' },
		},
	}),
	SandboxWriteFileOutputItem: () => ({
		description: 'Result of a file write inside the sandbox.',
		required: ['type', 'call_id', 'file_path'],
		type: 'object',
		properties: {
			type: { enum: ['sandbox_write_file'], type: 'string' },
			call_id: {
				description: 'Identifier of the tool call that produced this item.',
				type: 'string',
			},
			file_path: {
				description: 'Path of the file the sandbox wrote.',
				type: 'string',
			},
			size_bytes: {
				description: 'Size of the written file, in bytes.',
				type: 'integer',
			},
			error: {
				description: 'Error message if the write failed.',
				type: 'string',
			},
		},
	}),
	ScoreAnswer: () => ({
		description:
			'Answer to a `score` question: the expected score, the rubric, a confidence value, and the probability of each level.',
		required: ['score', 'confidence', 'legend', 'probabilities', 'type'],
		type: 'object',
		properties: {
			type: { description: 'Always `score`.', enum: ['score'], type: 'string' },
			score: {
				description:
					'Probability-weighted average of the level indices. Can fall between two levels.',
				type: 'number',
			},
			confidence: {
				description:
					'Computed from `probabilities` as `1 - spread / baseline`, with a floor of 0. `spread` is the sum of `p_i × |i - top|`, where `top` is the most likely level; `baseline` is the unweighted average of `|i - top|` over all levels. 1 for a single level.',
				type: 'number',
			},
			legend: {
				description:
					'Level index, as a string, mapped back to the `criteria` entry it stands for.',
				additionalProperties: {
					anyOf: [
						{ type: 'string' },
						{ additionalProperties: true, type: 'object' },
						{ type: 'array', items: {} },
					],
				},
				type: 'object',
			},
			probabilities: {
				description:
					'Probability of each level, keyed like `legend`. Values sum to approximately 1.',
				additionalProperties: { type: 'number' },
				type: 'object',
			},
		},
	}),
	ScoreQuestion: () => ({
		description: 'A question that rates the content on an ordered rubric.',
		required: ['criteria', 'type'],
		type: 'object',
		properties: {
			type: { description: 'Always `score`.', enum: ['score'], type: 'string' },
			instructions: {
				description: 'What to rate.',
				anyOf: [
					{ type: 'string' },
					{ additionalProperties: true, type: 'object' },
					{ type: 'array', items: {} },
					{ type: 'null' },
				],
			},
			criteria: {
				description:
					"Ordered level descriptions. The index in this array is the level's score, starting at 0. 1 to 10 levels; use at least two.",
				minItems: 1,
				maxItems: 10,
				type: 'array',
				items: {
					anyOf: [
						{ type: 'string' },
						{ additionalProperties: true, type: 'object' },
						{ type: 'array', items: {} },
					],
				},
			},
		},
	}),
};
