// Generated from Perplexity's OpenAPI 1.0.0 (docs.perplexity.ai/openapi.json). Run the Perplexity generator (corsair-brain kits/plugin-gen/perplexity) to update.
// `unknown`, not OpenApiSchema: TypeScript gives the object literals of one list each other's properties as
// `undefined`, and the map of properties refuses those. The generator writes OpenApiSchema values, manifest.ts reads
// them as that, and generated.test.ts builds every one.
export const definitionData1: Record<string, () => unknown> = {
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
	SearchDomainFilter: () => ({
		type: 'object',
		properties: {
			search_domain_filter: {
				description:
					'Include or exclude up to 200 domains or URLs, each up to 253 characters. Prefix an entry with `-` to exclude it.',
				maxItems: 200,
				type: 'array',
				items: { maxLength: 253, type: 'string' },
			},
		},
	}),
	SearchRecencyFilter: () => ({
		description: 'Time-based recency filter for search results',
		enum: ['hour', 'day', 'week', 'month', 'year'],
		type: 'string',
	}),
	SearchResult: () => ({
		description: 'A single search result used in LLM responses',
		required: ['id', 'url', 'title', 'snippet'],
		type: 'object',
		properties: {
			date: { description: 'Publication date of the result', type: 'string' },
			id: {
				description: 'Unique numeric identifier for the result',
				type: 'integer',
			},
			last_updated: {
				description: 'Date the result was last updated',
				type: 'string',
			},
			snippet: {
				description: 'Text snippet from the search result',
				type: 'string',
			},
			source: {
				description: 'Source type of the result',
				$ref: 'SearchSource',
			},
			title: { description: 'Title of the search result page', type: 'string' },
			url: { description: 'URL of the search result page', type: 'string' },
		},
	}),
	SearchResultsOutputItem: () => ({
		required: ['type', 'results'],
		type: 'object',
		properties: {
			queries: {
				description:
					'Search queries for this `web_search` call. The value is `null` in `response.output_item.added`.',
				anyOf: [{ type: 'array', items: { type: 'string' } }, { type: 'null' }],
			},
			results: {
				description:
					'Search results for this `web_search` call. The value is `null` when the search returns no results or in `response.output_item.added`.',
				anyOf: [
					{ type: 'array', items: { $ref: 'SearchResult' } },
					{ type: 'null' },
				],
			},
			type: { enum: ['search_results'], type: 'string' },
		},
	}),
	SearchSource: () => ({
		description: 'Source of search results',
		enum: ['web'],
		type: 'string',
	}),
	ShareFileOutputItem: () => ({
		description:
			'Result of a `share_file` tool call. On success, `file_id` and `filename` identify a sandbox file you can download with the response files endpoints.',
		required: ['type', 'call_id'],
		type: 'object',
		properties: {
			type: { enum: ['share_file'], type: 'string' },
			call_id: {
				description: 'Identifier of the tool call that produced this item.',
				type: 'string',
			},
			file_id: {
				description: 'Identifier of the shared file.',
				type: 'string',
			},
			filename: { description: 'Name of the shared file.', type: 'string' },
			size_bytes: {
				description: 'Size of the shared file, in bytes.',
				type: 'integer',
			},
			url: {
				description: "Relative path for downloading the file's content.",
				type: 'string',
			},
			error: {
				description: 'Error message if the file could not be shared.',
				type: 'string',
			},
		},
	}),
	Skill: () => ({
		oneOf: [
			{ $ref: 'BuiltinSkill' },
			{ $ref: 'InlineSkill' },
			{ $ref: 'CustomSkill' },
		],
	}),
	SkillDownload: () => ({
		required: ['download_url'],
		type: 'object',
		properties: {
			revision: {
				description: 'Opaque token of the downloaded revision',
				type: 'string',
			},
			name: { description: 'Skill name at this revision', type: 'string' },
			download_url: {
				description: 'Short-lived URL to download the zip bundle',
				type: 'string',
			},
		},
	}),
	SkillList: () => ({
		required: ['skills'],
		type: 'object',
		properties: {
			skills: { type: 'array', items: { $ref: 'SkillSummary' } },
			next_page_token: {
				description: 'Opaque token for the next page; omitted on the last page',
				type: 'string',
			},
		},
	}),
	SkillLoadedOutputItem: () => ({
		description: 'Records that the model loaded a skill during the run.',
		required: ['type', 'name'],
		type: 'object',
		properties: {
			type: { enum: ['skill_loaded'], type: 'string' },
			name: { description: 'Name of the loaded skill.', type: 'string' },
		},
	}),
	SkillRevision: () => ({
		required: ['revision'],
		type: 'object',
		properties: {
			revision: { description: 'Opaque revision token', type: 'string' },
			name: { description: 'Skill name at this revision', type: 'string' },
			created_at: { type: 'string' },
		},
	}),
	SkillRevisionList: () => ({
		required: ['revisions'],
		type: 'object',
		properties: {
			revisions: { type: 'array', items: { $ref: 'SkillRevision' } },
			next_page_token: {
				description: 'Opaque token for the next page; omitted on the last page',
				type: 'string',
			},
		},
	}),
	SkillSummary: () => ({
		required: ['skill_id'],
		type: 'object',
		properties: {
			skill_id: { description: 'Skill identifier', type: 'string' },
			name: {
				description: "Skill name, read from the bundle's `SKILL.md`",
				type: 'string',
			},
			revision: {
				description:
					'Opaque revision token of the skill; pass as expected_revision to update or delete',
				type: 'string',
			},
			created_at: { type: 'string' },
			updated_at: { type: 'string' },
		},
	}),
	Status: () => ({
		description: 'Status of a response or output item',
		enum: [
			'completed',
			'failed',
			'incomplete',
			'in_progress',
			'queued',
			'cancelled',
		],
		type: 'string',
	}),
	Tool: () => ({
		oneOf: [
			{ $ref: 'WebSearchTool' },
			{ $ref: 'ImageSearchTool' },
			{ $ref: 'FinanceSearchTool' },
			{ $ref: 'PeopleSearchTool' },
			{ $ref: 'FetchUrlTool' },
			{ $ref: 'FunctionTool' },
			{ $ref: 'SandboxTool' },
			{ $ref: 'McpTool' },
			{ $ref: 'ConnectorTool' },
			{ $ref: 'ProgrammaticToolCallingTool' },
			{ $ref: 'BrowserTool' },
			{ $ref: 'FileSearchTool' },
		],
	}),
	ToolCallDetails: () => ({
		description: 'Details about a tool call invocation',
		type: 'object',
		properties: {
			invocation: {
				description: 'Number of times this tool was invoked',
				type: 'integer',
			},
			cost_usd: {
				description:
					'Accumulated customer charge in USD for this tool when the API can attribute one directly.',
				type: 'number',
			},
			token_usage: {
				description:
					'Model token usage for tools backed by internal LLM calls. Sandbox SDK usage is aggregated by model.',
				type: 'array',
				items: { $ref: 'ToolCallTokenUsage' },
			},
		},
	}),
	ToolCallTokenUsage: () => ({
		required: [
			'input_tokens',
			'output_tokens',
			'input_tokens_details',
			'output_tokens_details',
		],
		type: 'object',
		properties: {
			model: {
				description: 'Model identifier reported by the internal LLM call.',
				type: 'string',
			},
			input_tokens: {
				description:
					'Total input tokens, including uncached, cache write, and cache read tokens.',
				type: 'integer',
			},
			output_tokens: {
				description: 'Output tokens returned by the internal LLM call.',
				type: 'integer',
			},
			input_tokens_details: { $ref: 'InputTokensDetails' },
			output_tokens_details: { $ref: 'OutputTokensDetails' },
		},
	}),
	ToolChoice: () => ({
		oneOf: [
			{ enum: ['none', 'auto', 'required'], type: 'string' },
			{ additionalProperties: true, type: 'object' },
		],
	}),
	ToolSearchOutputItem: () => ({
		description:
			'Complete public definitions matched by one hosted external-tool search.',
		required: ['type', 'id', 'call_id', 'execution', 'tools', 'status'],
		type: 'object',
		properties: {
			type: { enum: ['tool_search_output'], type: 'string' },
			id: { type: 'string' },
			call_id: {
				description: 'Always null for hosted search.',
				nullable: true,
				type: 'string',
			},
			execution: {
				description:
					'Execution location. Currently `server`. Clients must tolerate unknown values.',
				type: 'string',
			},
			arguments: {
				description:
					'Exact argument text authored by the model for hosted search.',
				type: 'string',
			},
			tools: { type: 'array', items: { $ref: 'NamespaceTool' } },
			status: {
				description:
					'Current execution status. Known values are `in_progress`, `completed`, and `incomplete`. Clients must tolerate unknown values.',
				type: 'string',
			},
		},
	}),
	ToolUserLocation: () => ({
		description: "User's geographic location for search personalization",
		type: 'object',
		properties: {
			city: { description: 'City name', type: 'string' },
			country: {
				description: 'ISO 3166-1 alpha-2 country code',
				type: 'string',
			},
			latitude: { description: 'Latitude coordinate', type: 'number' },
			longitude: { description: 'Longitude coordinate', type: 'number' },
			region: { description: 'State or region name', type: 'string' },
		},
	}),
	UrlContent: () => ({
		description: 'Content fetched from a URL',
		required: ['url', 'title', 'snippet'],
		type: 'object',
		properties: {
			snippet: { description: 'The fetched content snippet', type: 'string' },
			title: { description: 'The title of the page', type: 'string' },
			url: {
				description: 'The URL from which content was fetched',
				type: 'string',
			},
		},
	}),
	Usage: () => ({
		description:
			'Token counts for the request and, with `mode: "web_grounding"`, billable grounding operations. Input tokens are billed per million at the rate of the selected model: $0.02 for `pplx-decider-v1.3`, `pplx-decider-v1.2`, and `guardian-1-decider`, and $0.01 for `pplx-decider-flash-v1.3` and `pplx-decider-flash-v1.2`. Output tokens are free.',
		required: ['input_tokens', 'output_tokens'],
		type: 'object',
		properties: {
			input_tokens: {
				description: 'Input tokens processed for the request.',
				type: 'integer',
			},
			output_tokens: {
				description: 'Output tokens generated for the answers.',
				type: 'integer',
			},
			tool_calls_details: {
				description:
					'Only with `mode: "web_grounding"`: billable grounding operations keyed by tool name. `search_web.invocation` counts the distinct searches that returned, including searches with no results. `fetch_url.invocation` counts the URL fetches that returned, including fetches with no page text. Failed, timed-out, and unstarted operations are not counted, and a tool with no billable operations is omitted. The object is omitted when no tool has a billable operation, and without `mode`.',
				additionalProperties: { $ref: 'DecisionToolCallDetails' },
				type: 'object',
			},
		},
	}),
	VideoSearchHit: () => ({
		required: ['title', 'url'],
		type: 'object',
		properties: {
			title: { description: 'The title of the result.', type: 'string' },
			url: { description: 'The URL of the video.', type: 'string' },
			source: {
				description:
					'The platform that has the video, such as `YouTube`, when known.',
				type: 'string',
			},
			snippet: {
				description:
					'Text that describes the video, when it exists. The text can be several thousand characters long.',
				type: 'string',
			},
			channel: {
				description: 'The channel that published the video, when known.',
				type: 'string',
			},
			duration: {
				description:
					'The length of the video as text, such as `9:53` or `1:28:44`, when known.',
				type: 'string',
			},
		},
	}),
	VideoSearchResponse: () => ({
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
					'The ranked video results. The array has no more than `size` items and no more than 10 items. It can be empty.',
				type: 'array',
				items: { $ref: 'VideoSearchHit' },
			},
		},
	}),
	WebSearchFilters: () => ({
		allOf: [
			{ $ref: 'SearchDomainFilter' },
			{ $ref: 'DateFilters' },
			{
				type: 'object',
				properties: {
					snapshot_as_of: {
						description:
							'Search the web as of this RFC 3339 time with a time zone, such as 2026-11-01T00:00:00Z. It must not be in the future or more than 365 days ago. Cannot be combined with search_recency_filter, the publication date filters, or the last updated filters. Not supported when Code Mode is on.',
						type: 'string',
					},
				},
			},
		],
	}),
	WebSearchTool: () => ({
		description: 'Web search tool configuration for the Responses API',
		required: ['type'],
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
};
