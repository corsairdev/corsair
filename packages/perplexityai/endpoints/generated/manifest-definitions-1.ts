// Generated from Perplexity's OpenAPI 1.0.0 (docs.perplexity.ai/openapi.json). Run the Perplexity generator (corsair-brain kits/plugin-gen/perplexity) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData1: Record<string, () => unknown> = {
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
