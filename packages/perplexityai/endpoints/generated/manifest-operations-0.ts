// Generated from Perplexity's OpenAPI 1.0.0 (docs.perplexity.ai/openapi.json). Run the Perplexity generator (corsair-brain kits/plugin-gen/perplexity) to update.
import type { PerplexityAiOperation } from '../manifest';
export const operationData0: Record<string, () => PerplexityAiOperation> = {
	'agent.ask': () => ({
		id: 'agent.ask',
		method: 'POST',
		path: '/v1/agent',
		request: 'json',
		response: 'answer',
		fields: [
			['input', 'body', 'input'],
			['instructions', 'body', 'instructions'],
			['include', 'body', 'include'],
			['language_preference', 'body', 'language_preference'],
			['max_output_tokens', 'body', 'max_output_tokens'],
			['max_steps', 'body', 'max_steps'],
			['model', 'body', 'model'],
			['models', 'body', 'models'],
			['effort', 'body', 'effort'],
			['previous_response_id', 'body', 'previous_response_id'],
			['reasoning', 'body', 'reasoning'],
			['response_format', 'body', 'response_format'],
			['store', 'body', 'store'],
			['tools', 'body', 'tools'],
			['tool_choice', 'body', 'tool_choice'],
			['temperature', 'body', 'temperature'],
			['top_p', 'body', 'top_p'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				input: {
					description:
						'The question: a text, or a list of messages (and results of your own functions).',
					anyOf: [
						{ type: 'string' },
						{
							type: 'array',
							items: {
								oneOf: [
									{ $ref: 'AskInputMessage' },
									{ $ref: 'AskFunctionCallInput' },
									{ $ref: 'AskFunctionCallOutputInput' },
								],
							},
						},
					],
				},
				instructions: {
					description: 'System instructions for the model',
					type: 'string',
				},
				effort: {
					type: 'string',
					pattern: '^(fast|low)(@[A-Za-z0-9._-]+)?$',
					description:
						'How much research to do: fast (one fact, about a second) or low (everyday questions, a few seconds). Needed when model is not given. For more use agent.research.',
				},
				model: {
					description:
						'Model ID in provider/model format (e.g., "openai/gpt-5.6-terra", "anthropic/claude-sonnet-5-5"). If models is also provided, models takes precedence. Required if neither models nor effort is provided.',
					type: 'string',
				},
				models: {
					description:
						'Model fallback chain. Each model is in provider/model format. Models are tried in order until one succeeds. Max 5 models allowed. If set, takes precedence over single model field. The response.model will reflect the model that actually succeeded.',
					minItems: 1,
					maxItems: 5,
					type: 'array',
					items: { type: 'string' },
				},
				tools: {
					type: 'array',
					items: {
						oneOf: [
							{ $ref: 'AskWebSearchTool' },
							{ $ref: 'AskImageSearchTool' },
							{ $ref: 'AskFinanceSearchTool' },
							{ $ref: 'AskPeopleSearchTool' },
							{ $ref: 'AskFetchUrlTool' },
							{ $ref: 'AskFunctionTool' },
							{ $ref: 'AskFileSearchTool' },
						],
					},
					description:
						'Tools the model may use: web_search, image_search, finance_search, people_search, fetch_url, file_search, or your own function. An effort brings its own; a list here replaces them.',
				},
				tool_choice: {
					description:
						'Tool choice strategy. Use `{"type":"image_search"}` to force image search.',
					allOf: [{ $ref: 'ToolChoice' }],
				},
				response_format: { $ref: 'ResponseFormat' },
				previous_response_id: {
					description:
						"OpenAI-compatible previous response id for multi-turn response chains. When set, the new response continues from the completed prior response's saved state. The prior response must belong to the same account and have completed.",
					type: 'string',
				},
				store: {
					description:
						'OpenAI-compatible storage toggle. When false, the response is hidden from later retrieve calls, and the echoed response reports `store: false`. It can still be used as a `previous_response_id` continuation source.',
					type: 'boolean',
				},
				max_steps: {
					description:
						"Maximum number of research loop steps. If provided, overrides the effort level's max_steps value. For requests that specify model or models without an effort level, the default is 1. Set max_steps to at least 3 when using finance_search with a direct model so the agent has enough steps to initialize and run the tool. Must be >= 1 if specified. Maximum allowed is 500.",
					minimum: 1,
					maximum: 500,
					type: 'integer',
				},
				max_output_tokens: {
					description:
						"Optional total output-token budget across the run, including for Anthropic models. When neither the request nor its effort level or saved profile supplies a budget, each generation can produce up to 128,000 output tokens, capped by the model's supported limit.",
					minimum: 1,
					type: 'integer',
				},
				reasoning: { $ref: 'ReasoningConfig' },
				include: {
					description: 'Extra output data to include in the response.',
					type: 'array',
					items: { $ref: 'ResponseIncludable' },
				},
				language_preference: {
					description: 'ISO 639-1 language code for response language',
					type: 'string',
				},
				temperature: {
					description:
						'OpenAI-compatible sampling temperature forwarded to generation.',
					minimum: 0,
					maximum: 2,
					type: 'number',
				},
				top_p: {
					description:
						'OpenAI-compatible nucleus sampling parameter forwarded to generation.',
					minimum: 0,
					maximum: 1,
					type: 'number',
				},
				metadata: {
					description:
						'Key-value pairs to attach to the request. You can send a maximum of 16 pairs. A key has a maximum of 64 characters. A value is a string with a maximum of 512 characters. The response returns the same pairs in `metadata`.',
					additionalProperties: { maxLength: 512, type: 'string' },
					type: 'object',
				},
			},
			required: ['input'],
		},
		output: { $ref: 'AgentAnswer' },
	}),
	'agent.cancel': () => ({
		id: 'agent.cancel',
		method: 'POST',
		path: '/v1/agent/{id}/cancel',
		request: 'none',
		response: 'json',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Response id (`resp_<...>`)' },
			},
			required: ['id'],
		},
		output: {
			required: ['response_id', 'status'],
			type: 'object',
			properties: {
				response_id: {
					description: 'The response id (`resp_<...>`).',
					type: 'string',
				},
				status: {
					description:
						'Always `cancelling` - the cancel was accepted and the run stops asynchronously. An already-terminal run returns `400` instead, so no terminal status appears here.',
					enum: ['cancelling'],
					type: 'string',
				},
			},
		},
	}),
	'agent.cancelChild': () => ({
		id: 'agent.cancelChild',
		method: 'POST',
		path: '/v1/agent/{id}/agents/{agent}/cancel',
		request: 'none',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['agent', 'path', 'agent'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'Parent response id (`resp_<...>`)',
				},
				agent: {
					type: 'string',
					description:
						'Child agent id (`sub_<...>`) from the `response.agent.spawned` event, or the `response_id` of one follow-up assignment',
				},
			},
			required: ['agent', 'id'],
		},
		output: {
			required: ['agent_id', 'status'],
			type: 'object',
			properties: {
				agent_id: {
					description: 'The child agent id (`sub_<...>`).',
					type: 'string',
				},
				status: {
					description:
						'Always `cancelling` - the cancel was accepted and the child stops asynchronously. An already-terminal child returns `400` instead, so no terminal status appears here.',
					enum: ['cancelling'],
					type: 'string',
				},
			},
		},
	}),
	'agent.create': () => ({
		id: 'agent.create',
		method: 'POST',
		path: '/v1/agent',
		request: 'json',
		response: 'json',
		fields: [
			['input', 'body', 'input'],
			['background', 'body', 'background'],
			['instructions', 'body', 'instructions'],
			['include', 'body', 'include'],
			['language_preference', 'body', 'language_preference'],
			['max_output_tokens', 'body', 'max_output_tokens'],
			['max_steps', 'body', 'max_steps'],
			['model', 'body', 'model'],
			['models', 'body', 'models'],
			['effort', 'body', 'effort'],
			['profile', 'body', 'profile'],
			['previous_response_id', 'body', 'previous_response_id'],
			['prompt_cache_key', 'body', 'prompt_cache_key'],
			['prompt_cache_options', 'body', 'prompt_cache_options'],
			['reasoning', 'body', 'reasoning'],
			['response_format', 'body', 'response_format'],
			['store', 'body', 'store'],
			['tools', 'body', 'tools'],
			['tool_choice', 'body', 'tool_choice'],
			['skills', 'body', 'skills'],
			['temperature', 'body', 'temperature'],
			['top_p', 'body', 'top_p'],
			['metadata', 'body', 'metadata'],
			['safety_identifier', 'body', 'safety_identifier'],
			['user', 'body', 'user'],
			['truncation', 'body', 'truncation'],
			['multi_agent', 'body', 'multi_agent'],
		],
		input: {
			type: 'object',
			properties: {
				input: { $ref: 'Input' },
				background: {
					description:
						'Run the response asynchronously. With `stream: false`, the request returns immediately with `status: "queued"`; poll `GET /v1/responses/{id}` until the response reaches a terminal status. Background runs are durable, so you can also stream them and reconnect after a drop.',
					type: 'boolean',
				},
				instructions: {
					description: 'System instructions for the model',
					type: 'string',
				},
				include: {
					description: 'Extra output data to include in the response.',
					type: 'array',
					items: { $ref: 'ResponseIncludable' },
				},
				language_preference: {
					description: 'ISO 639-1 language code for response language',
					type: 'string',
				},
				max_output_tokens: {
					description:
						"Optional total output-token budget across the run, including for Anthropic models. When neither the request nor its effort level or saved profile supplies a budget, each generation can produce up to 128,000 output tokens, capped by the model's supported limit.",
					minimum: 1,
					type: 'integer',
				},
				max_steps: {
					description:
						"Maximum number of research loop steps. If provided, overrides the effort level's max_steps value. For requests that specify model or models without an effort level, the default is 1. Set max_steps to at least 3 when using finance_search with a direct model so the agent has enough steps to initialize and run the tool. Must be >= 1 if specified. Maximum allowed is 500.",
					minimum: 1,
					maximum: 500,
					type: 'integer',
				},
				model: {
					description:
						'Model ID in provider/model format (e.g., "openai/gpt-5.6-terra", "anthropic/claude-sonnet-5-5"). If models is also provided, models takes precedence. Required if neither models nor effort is provided.',
					type: 'string',
				},
				models: {
					description:
						'Model fallback chain. Each model is in provider/model format. Models are tried in order until one succeeds. Max 5 models allowed. If set, takes precedence over single model field. The response.model will reflect the model that actually succeeded.',
					minItems: 1,
					maxItems: 5,
					type: 'array',
					items: { type: 'string' },
				},
				effort: {
					description:
						'Effort to run, as `name`, `name@latest`, or `name@<version>` (e.g., "fast", "low", "fast@2026-09-29.0"). An effort level is a pre-configured model with system prompt and search parameters. `name` and `name@latest` run the active version. `name@<version>` runs that exact version. An `effort` value returned on a response pins that configuration only when it carries a version. A returned value without a version runs the active version. Versions are opaque: do not parse, order, or calculate them.',
					type: 'string',
				},
				profile: {
					description:
						'Saved, versioned configuration to run with. The version is resolved when the request is admitted. Cannot be combined with effort.',
					allOf: [{ $ref: 'ProfileReference' }],
				},
				previous_response_id: {
					description:
						"OpenAI-compatible previous response id for multi-turn response chains. When set, the new response continues from the completed prior response's saved state. The prior response must belong to the same account and have completed.",
					type: 'string',
				},
				prompt_cache_key: {
					description:
						'Stable key for prompt cache affinity. Send the same key on requests that share a prompt prefix, including retries and multi-turn conversations, so later requests can read the cached prefix. The key is scoped to your account and does not affect model routing. See [Prompt Caching](https://docs.perplexity.ai/docs/agent-api/prompt-caching).',
					type: 'string',
				},
				prompt_cache_options: { $ref: 'PromptCacheOptions' },
				reasoning: { $ref: 'ReasoningConfig' },
				response_format: { $ref: 'ResponseFormat' },
				store: {
					description:
						'OpenAI-compatible storage toggle. When false, the response is hidden from later retrieve calls, and the echoed response reports `store: false`. It can still be used as a `previous_response_id` continuation source.',
					type: 'boolean',
				},
				tools: {
					description: 'Tools available to the model',
					type: 'array',
					items: { $ref: 'Tool' },
				},
				tool_choice: {
					description:
						'Tool choice strategy. Use `{"type":"image_search"}` to force image search.',
					allOf: [{ $ref: 'ToolChoice' }],
				},
				skills: {
					description:
						'Built-in, request-scoped inline, and organization-owned custom skills available to the model. Skill metadata is disclosed to the model up front; full instructions are loaded on demand through the load_skill tool. Selecting any skill enables the sandbox tool for the request. Requests with skills run on the durable backend and skills are not echoed back on Response objects.',
					maxItems: 16,
					type: 'array',
					items: { $ref: 'Skill' },
				},
				temperature: {
					description:
						'OpenAI-compatible sampling temperature forwarded to generation.',
					minimum: 0,
					maximum: 2,
					type: 'number',
				},
				top_p: {
					description:
						'OpenAI-compatible nucleus sampling parameter forwarded to generation.',
					minimum: 0,
					maximum: 1,
					type: 'number',
				},
				metadata: {
					description:
						'Key-value pairs to attach to the request. You can send a maximum of 16 pairs. A key has a maximum of 64 characters. A value is a string with a maximum of 512 characters. The response returns the same pairs in `metadata`.',
					additionalProperties: { maxLength: 512, type: 'string' },
					type: 'object',
				},
				safety_identifier: {
					description:
						'A stable identifier for your end user. It has a maximum of 64 characters. The response returns the same value in `safety_identifier`.',
					maxLength: 64,
					type: 'string',
				},
				user: {
					description:
						'An identifier for your end user. The response returns the same value in `user`.',
					type: 'string',
				},
				truncation: {
					description:
						'Set the truncation mode to `auto` or `disabled`. If you omit this field or send `null`, the response returns an empty string. An empty string is not a valid request value.',
					anyOf: [
						{ enum: ['auto', 'disabled'], type: 'string' },
						{ type: 'null' },
					],
				},
				multi_agent: {
					description:
						"Server-hosted delegation. Set `enabled` to `true` and the agent gets a `spawn_agent` tool that starts child agents with their own model, tools, and budgets. Children cannot delegate. Omit to keep the effort level's behavior; `enabled: false` also turns off children that an effort level adds. Cannot be combined with `tool_choice.allowed_tools`.",
					allOf: [{ $ref: 'MultiAgentConfig' }],
				},
			},
			required: ['input'],
		},
		output: { $ref: 'ResponsesResponse' },
	}),
	'agent.createLiveView': () => ({
		id: 'agent.createLiveView',
		method: 'POST',
		path: '/v1/agent/{id}/browser/live_view',
		request: 'none',
		response: 'json',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Response id (`resp_<...>`)' },
			},
			required: ['id'],
		},
		output: {
			required: ['url', 'expires_at'],
			type: 'object',
			properties: {
				url: {
					description:
						'The link to the viewer page. The text after `#` is a token for this response.',
					type: 'string',
				},
				expires_at: {
					description:
						'The time when the link expires, in Unix seconds. This time is one hour after the request for the link.',
					type: 'integer',
				},
			},
		},
	}),
	'agent.downloadFile': () => ({
		id: 'agent.downloadFile',
		method: 'GET',
		path: '/v1/agent/{id}/files/{file_id}/content',
		request: 'none',
		response: 'file',
		fields: [
			['id', 'path', 'id'],
			['file_id', 'path', 'file_id'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Response id (`resp_<...>`)' },
				file_id: {
					type: 'string',
					description: 'File id from the file list endpoint',
				},
			},
			required: ['file_id', 'id'],
		},
		output: { format: 'file-output' },
	}),
	'agent.get': () => ({
		id: 'agent.get',
		method: 'GET',
		path: '/v1/agent/{id}',
		request: 'none',
		response: 'json',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Response id (`resp_<...>`)' },
			},
			required: ['id'],
		},
		output: { $ref: 'ResponsesResponse' },
	}),
	'agent.getAnswer': () => ({
		id: 'agent.getAnswer',
		method: 'GET',
		path: '/v1/agent/{id}',
		request: 'none',
		response: 'answer',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Response id (`resp_<...>`)' },
			},
			required: ['id'],
		},
		output: { $ref: 'AgentAnswer' },
	}),
	'agent.getChild': () => ({
		id: 'agent.getChild',
		method: 'GET',
		path: '/v1/agent/{id}/agents/{agent}',
		request: 'none',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['agent', 'path', 'agent'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'Parent response id (`resp_<...>`)',
				},
				agent: {
					type: 'string',
					description:
						'Child agent id (`sub_<...>`) from the `response.agent.spawned` event, or the `response_id` of one follow-up assignment',
				},
			},
			required: ['agent', 'id'],
		},
		output: { $ref: 'ResponsesResponse' },
	}),
	'agent.listFiles': () => ({
		id: 'agent.listFiles',
		method: 'GET',
		path: '/v1/agent/{id}/files',
		request: 'none',
		response: 'json',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'Response id (`resp_<...>`)' },
			},
			required: ['id'],
		},
		output: { $ref: 'ResponseFileList' },
	}),
	'agent.research': () => ({
		id: 'agent.research',
		method: 'POST',
		path: '/v1/agent',
		request: 'json',
		response: 'answer',
		fields: [
			['input', 'body', 'input'],
			['background', 'body', 'background'],
			['instructions', 'body', 'instructions'],
			['include', 'body', 'include'],
			['language_preference', 'body', 'language_preference'],
			['max_output_tokens', 'body', 'max_output_tokens'],
			['max_steps', 'body', 'max_steps'],
			['model', 'body', 'model'],
			['effort', 'body', 'effort'],
			['previous_response_id', 'body', 'previous_response_id'],
			['reasoning', 'body', 'reasoning'],
			['response_format', 'body', 'response_format'],
			['store', 'body', 'store'],
			['tools', 'body', 'tools'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				input: {
					description:
						'The question: a text, or a list of messages (and results of your own functions).',
					anyOf: [
						{ type: 'string' },
						{
							type: 'array',
							items: {
								oneOf: [
									{ $ref: 'AskInputMessage' },
									{ $ref: 'AskFunctionCallInput' },
									{ $ref: 'AskFunctionCallOutputInput' },
								],
							},
						},
					],
				},
				instructions: {
					description: 'System instructions for the model',
					type: 'string',
				},
				effort: {
					type: 'string',
					pattern: '^(low|medium)(@[A-Za-z0-9._-]+)?$',
					description:
						'medium (the default when model is not given) or low. high, xhigh and ultra can act on websites, so they are in agent.create.',
				},
				model: {
					description:
						'Model ID in provider/model format (e.g., "openai/gpt-5.6-terra", "anthropic/claude-sonnet-5-5"). If models is also provided, models takes precedence. Required if neither models nor effort is provided.',
					type: 'string',
				},
				tools: {
					type: 'array',
					items: {
						oneOf: [
							{ $ref: 'AskWebSearchTool' },
							{ $ref: 'AskFinanceSearchTool' },
							{ $ref: 'AskPeopleSearchTool' },
							{ $ref: 'AskFetchUrlTool' },
							{ $ref: 'AskFileSearchTool' },
						],
					},
					description:
						'Where to look: web_search (with filters for domains and dates), fetch_url, finance_search, people_search or file_search. The web and its pages when left out.',
				},
				max_steps: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'How many rounds of searching and reading it may do: 30 when left out. More is deeper, slower and costs more.',
				},
				response_format: { $ref: 'ResponseFormat' },
				previous_response_id: {
					description:
						"OpenAI-compatible previous response id for multi-turn response chains. When set, the new response continues from the completed prior response's saved state. The prior response must belong to the same account and have completed.",
					type: 'string',
				},
				max_output_tokens: {
					description:
						"Optional total output-token budget across the run, including for Anthropic models. When neither the request nor its effort level or saved profile supplies a budget, each generation can produce up to 128,000 output tokens, capped by the model's supported limit.",
					minimum: 1,
					type: 'integer',
				},
				reasoning: { $ref: 'ReasoningConfig' },
				include: {
					description: 'Extra output data to include in the response.',
					type: 'array',
					items: { $ref: 'ResponseIncludable' },
				},
				language_preference: {
					description: 'ISO 639-1 language code for response language',
					type: 'string',
				},
				metadata: {
					description:
						'Key-value pairs to attach to the request. You can send a maximum of 16 pairs. A key has a maximum of 64 characters. A value is a string with a maximum of 512 characters. The response returns the same pairs in `metadata`.',
					additionalProperties: { maxLength: 512, type: 'string' },
					type: 'object',
				},
			},
			required: ['input'],
		},
		output: { $ref: 'AgentAnswer' },
	}),
	'batches.cancel': () => ({
		id: 'batches.cancel',
		method: 'POST',
		path: '/v1/batches/{batch_id}/cancel',
		request: 'none',
		response: 'json',
		fields: [['batch_id', 'path', 'batch_id']],
		input: {
			type: 'object',
			properties: {
				batch_id: {
					type: 'string',
					description: 'Batch identifier (batch_...)',
				},
			},
			required: ['batch_id'],
		},
		output: { $ref: 'Batch' },
	}),
	'batches.create': () => ({
		id: 'batches.create',
		method: 'POST',
		path: '/v1/batches',
		request: 'json',
		response: 'json',
		fields: [
			['idempotency_key', 'header', 'Idempotency-Key'],
			['input_file_id', 'body', 'input_file_id'],
			['endpoint', 'body', 'endpoint'],
			['completion_window', 'body', 'completion_window'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				idempotency_key: {
					maxLength: 200,
					type: 'string',
					description:
						'Unique key for this create; a repeat returns the original batch',
				},
				input_file_id: {
					description: 'Id of a file uploaded with `purpose=batch`',
					type: 'string',
				},
				endpoint: {
					description: 'Endpoint every line in the input file targets',
					enum: ['/v1/responses', '/v1/decisions'],
					type: 'string',
				},
				completion_window: {
					description:
						'Target completion time; `24h` is the only value and the default',
					enum: ['24h'],
					type: 'string',
				},
				metadata: {
					nullable: true,
					description:
						'Up to 16 key value pairs; keys up to 64 characters, values up to 512',
					additionalProperties: { type: 'string' },
					type: 'object',
				},
			},
			required: ['endpoint', 'input_file_id'],
		},
		output: { $ref: 'Batch' },
	}),
	'batches.get': () => ({
		id: 'batches.get',
		method: 'GET',
		path: '/v1/batches/{batch_id}',
		request: 'none',
		response: 'json',
		fields: [['batch_id', 'path', 'batch_id']],
		input: {
			type: 'object',
			properties: {
				batch_id: {
					type: 'string',
					description: 'Batch identifier (batch_...)',
				},
			},
			required: ['batch_id'],
		},
		output: { $ref: 'Batch' },
	}),
	'batches.list': () => ({
		id: 'batches.list',
		method: 'GET',
		path: '/v1/batches',
		request: 'none',
		response: 'json',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Maximum number of batches to return',
				},
				after: {
					type: 'string',
					description:
						'Batch id to start after, the `last_id` of the previous page',
				},
			},
			required: [],
		},
		output: { $ref: 'BatchList' },
	}),
	'context.fetch': () => ({
		id: 'context.fetch',
		method: 'POST',
		path: '/v1/context',
		request: 'json',
		response: 'json',
		fields: [
			['urls', 'body', 'urls'],
			['formats', 'body', 'formats'],
			['highlights', 'body', 'highlights'],
			['markdown', 'body', 'markdown'],
			['if_modified_since', 'body', 'if_modified_since'],
			['max_age_seconds', 'body', 'max_age_seconds'],
			['cache_only', 'body', 'cache_only'],
			['snapshot_as_of', 'body', 'snapshot_as_of'],
			['timeout_ms', 'body', 'timeout_ms'],
			['criteria', 'body', 'criteria'],
		],
		input: {
			type: 'object',
			properties: {
				urls: {
					description:
						'1 to 50 http or https URLs. Your usage tier can lower the maximum. A string that is not an absolute http or https URL does not fail the request: its result has status.type invalid_url.',
					minItems: 1,
					maxItems: 50,
					type: 'array',
					items: { type: 'string' },
				},
				formats: {
					description:
						'What to return besides metadata, which is always returned for a page with content. highlights requires the highlights object. [] returns metadata only.',
					type: 'array',
					items: {
						enum: ['markdown', 'html', 'links', 'highlights'],
						type: 'string',
					},
				},
				highlights: { $ref: 'ContextHighlights' },
				markdown: { $ref: 'ContextMarkdownOptions' },
				if_modified_since: {
					description:
						'A metadata.last_modified value from an earlier response, in IMF-fixdate form such as Thu, 03 Dec 1992 08:37:20 GMT. Requires exactly one URL and max_age_seconds 0. If the page has not changed since then, its result has status.type not_modified and no content, so keep the content you already have.',
					type: 'string',
				},
				max_age_seconds: {
					description:
						'Maximum age of a stored copy to accept, up to 63072000 (two years). 0 always fetches the page live. Cannot be combined with snapshot_as_of.',
					minimum: 0,
					maximum: 63072000,
					type: 'integer',
				},
				cache_only: {
					description:
						'When true, answer only from stored copies at most max_age_seconds old and never fetch live. A URL without one has status.type no_content. Requires max_age_seconds above 0. Cannot be combined with snapshot_as_of.',
					type: 'boolean',
				},
				snapshot_as_of: {
					description:
						'Return each URL as stored at or before this RFC 3339 time with a time zone, such as 2026-11-01T00:00:00Z. It must not be in the future or more than 365 days ago. Never fetches live. A URL with no copy stored by that time has status.type no_content, with one exception: when the page is known to be published at or before that time, its earliest stored copy is checked for content later than that time and returned when none is found.',
					type: 'string',
				},
				timeout_ms: {
					description:
						'Time budget for the whole request, including highlights and criteria. URLs are fetched in parallel, and a URL that is not fetched in time has status.type crawl_timeout while the rest keep their content. A value too short for the requested highlights, criteria, or snapshot_as_of is rejected with a 400. The response can take slightly longer than this budget.',
					minimum: 1000,
					maximum: 120000,
					type: 'integer',
				},
				criteria: {
					description:
						'Decision questions to score each page with, keyed by question ID. 1 to 5 questions. IDs must match [A-Za-z0-9_-]{1,64}, and query is reserved. Scoring never filters, reorders, or drops results.',
					minProperties: 1,
					additionalProperties: { $ref: 'ContextCriteriaQuestion' },
					type: 'object',
				},
			},
			required: ['urls'],
		},
		output: { $ref: 'ContextResponse' },
	}),
	'decisions.create': () => ({
		id: 'decisions.create',
		method: 'POST',
		path: '/v1/decisions',
		request: 'json',
		response: 'json',
		fields: [
			['model', 'body', 'model'],
			['state', 'body', 'state'],
			['questions', 'body', 'questions'],
			['mode', 'body', 'mode'],
			['max_staleness', 'body', 'max_staleness'],
		],
		input: {
			type: 'object',
			properties: {
				model: {
					description:
						'The decision model: `pplx-decider-v1.3` (27B, $0.02 per million input tokens), `pplx-decider-flash-v1.3` (4B, $0.01 per million input tokens), `pplx-decider-v1.2` (27B, $0.02 per million input tokens) or `pplx-decider-flash-v1.2` (4B, $0.01 per million input tokens).',
					type: 'string',
				},
				state: {
					description:
						'The content every question in the request refers to: a string, an object, or an array. Images can appear anywhere in `state` as OpenAI-style `image_url` parts with base64 PNG, JPEG, or WebP data URLs and are read in place. `pplx-decider-v1.3`, `pplx-decider-v1.2`, and `guardian-1-decider` accept up to 8 images per request, and a request with more images returns HTTP 400. The Flash models accept more than 8 images.',
					anyOf: [
						{ type: 'string' },
						{ additionalProperties: true, type: 'object' },
						{ type: 'array', items: {} },
					],
				},
				questions: {
					description:
						'Questions keyed by a non-empty name you choose. The response uses the same names. At least one question. With `mode` `web_grounding`, at most 100; more returns `400` with `param` `questions`.',
					minProperties: 1,
					additionalProperties: { $ref: 'Question' },
					type: 'object',
				},
				mode: {
					description:
						'Set to `web_grounding` to search the web before the model answers. For a URL-only state, the API first fetches the page and replaces the URL with its text. It then runs one Fast Search per question, up to 100 questions, and adds the top results to `state`. The response lists search evidence in `search_results` and fetched page text in `fetched_results`. If no search returns a result, the model answers from `state`, including any fetched text.',
					enum: ['web_grounding'],
					type: 'string',
				},
				max_staleness: {
					description:
						'Accepted but currently ignored: it does not check the age of a fetched page or trigger a crawl. A non-negative integer is accepted, so existing requests that send it keep working.',
					minimum: 0,
					type: 'integer',
				},
			},
			required: ['model', 'questions', 'state'],
		},
		output: { $ref: 'DecisionsResponse' },
	}),
	'embeddings.create': () => ({
		id: 'embeddings.create',
		method: 'POST',
		path: '/v1/embeddings',
		request: 'json',
		response: 'json',
		fields: [
			['input', 'body', 'input'],
			['model', 'body', 'model'],
			['input_type', 'body', 'input_type'],
			['num_chunks', 'body', 'num_chunks'],
			['dimensions', 'body', 'dimensions'],
			['encoding_format', 'body', 'encoding_format'],
		],
		input: {
			type: 'object',
			properties: {
				input: {
					description:
						'Input to embed. pplx-embed-v2 models accept a string, an array of strings, pre-chunked documents (an array of string arrays), or image objects. pplx-embed-v1 models accept only a string or array of strings; a request contains only text or only images. Maximum 512 texts or documents per request. Each text or document must not exceed 32K tokens. All text in a single request must not exceed 120,000 tokens combined. Empty strings are not allowed.',
					oneOf: [
						{ minLength: 1, type: 'string' },
						{
							minItems: 1,
							maxItems: 512,
							type: 'array',
							items: { minLength: 1, type: 'string' },
						},
						{
							description:
								"Pre-chunked documents for pplx-embed-v2 models with input_type document. Each inner array holds one document's chunks in order. Maximum 16,000 chunks per request.",
							minItems: 1,
							maxItems: 512,
							type: 'array',
							items: {
								minItems: 1,
								type: 'array',
								items: { minLength: 1, type: 'string' },
							},
						},
						{
							description:
								'Images for pplx-embed-v2 models with input_type document. Maximum 96 images and 20 MB of base64 image data per request.',
							minItems: 1,
							maxItems: 96,
							type: 'array',
							items: {
								required: ['type', 'image'],
								type: 'object',
								properties: {
									type: { enum: ['image'], type: 'string' },
									image: {
										description:
											'Base64 data URI, for example data:image/png;base64,<BASE64_IMAGE>. JPEG, PNG, and WebP are supported; animated images are not.',
										type: 'string',
									},
								},
							},
						},
					],
				},
				model: {
					description:
						'The embedding model to use. Start with pplx-embed-v2-context-0.6b. v1 models will be phased out during 2027.',
					enum: [
						'pplx-embed-v2-context-0.6b',
						'pplx-embed-v2-context-9b',
						'pplx-embed-v1-0.6b',
						'pplx-embed-v1-4b',
					],
					type: 'string',
				},
				input_type: {
					description:
						'Required for pplx-embed-v2 models. Use query for search queries and document for content you index. Pre-chunked documents and images require document.',
					enum: ['query', 'document'],
					type: 'string',
				},
				num_chunks: {
					description:
						'pplx-embed-v2 image inputs only. Splits each image into this many horizontal regions and returns one embedding per region. Small images can return fewer regions.',
					enum: [1, 2, 4, 8, 16, 32],
					type: 'integer',
				},
				dimensions: {
					description:
						"Output dimensions. v2: 1024 for pplx-embed-v2-context-0.6b (not MRL-trained); 1024 or 2048 for pplx-embed-v2-context-9b (MRL). v1: multiples of 8 from 128 to 1024 for pplx-embed-v1-0.6b or 2560 for pplx-embed-v1-4b. Defaults to the model's full dimensions.",
					minimum: 128,
					maximum: 2560,
					type: 'integer',
				},
				encoding_format: {
					description:
						'Output encoding format for embeddings. base64_int8 returns base64-encoded signed int8 values. base64_binary returns base64-encoded packed binary (1 bit per dimension).',
					enum: ['base64_int8', 'base64_binary'],
					type: 'string',
				},
			},
			required: ['input', 'model'],
		},
		output: { $ref: 'EmbeddingsResponse' },
	}),
	'embeddings.createContextualized': () => ({
		id: 'embeddings.createContextualized',
		method: 'POST',
		path: '/v1/contextualizedembeddings',
		request: 'json',
		response: 'json',
		fields: [
			['input', 'body', 'input'],
			['model', 'body', 'model'],
			['dimensions', 'body', 'dimensions'],
			['encoding_format', 'body', 'encoding_format'],
		],
		input: {
			type: 'object',
			properties: {
				input: {
					description:
						'Nested array structure where each inner array contains chunks from a single document. Chunks within the same document are encoded with document-level context awareness. Maximum 512 documents. Total chunks across all documents must not exceed 16,000. Total tokens per document must not exceed 32K. All chunks in a single request must not exceed 120,000 tokens combined. Empty strings are not allowed.',
					minItems: 1,
					maxItems: 512,
					type: 'array',
					items: {
						minItems: 1,
						type: 'array',
						items: { minLength: 1, type: 'string' },
					},
				},
				model: {
					description: 'The contextualized embedding model to use',
					enum: ['pplx-embed-context-v1-0.6b', 'pplx-embed-context-v1-4b'],
					type: 'string',
				},
				dimensions: {
					description:
						'Number of dimensions for output embeddings (Matryoshka). Range: 128-1024 for pplx-embed-context-v1-0.6b, 128-2560 for pplx-embed-context-v1-4b. Defaults to full dimensions (1024 or 2560).',
					minimum: 128,
					maximum: 2560,
					type: 'integer',
				},
				encoding_format: {
					description:
						'Output encoding format for embeddings. base64_int8 returns base64-encoded signed int8 values. base64_binary returns base64-encoded packed binary (1 bit per dimension).',
					enum: ['base64_int8', 'base64_binary'],
					type: 'string',
				},
			},
			required: ['input', 'model'],
		},
		output: { $ref: 'ContextualizedEmbeddingsResponse' },
	}),
	'files.delete': () => ({
		id: 'files.delete',
		method: 'DELETE',
		path: '/v1/files/{file_id}',
		request: 'none',
		response: 'json',
		fields: [['file_id', 'path', 'file_id']],
		input: {
			type: 'object',
			properties: {
				file_id: { type: 'string', description: 'File identifier (file_...)' },
			},
			required: ['file_id'],
		},
		output: { $ref: 'BatchFileDeleted' },
	}),
	'files.download': () => ({
		id: 'files.download',
		method: 'GET',
		path: '/v1/files/{file_id}/content',
		request: 'none',
		response: 'file',
		fields: [['file_id', 'path', 'file_id']],
		input: {
			type: 'object',
			properties: {
				file_id: { type: 'string', description: 'File identifier (file_...)' },
			},
			required: ['file_id'],
		},
		output: { format: 'file-output' },
	}),
	'files.get': () => ({
		id: 'files.get',
		method: 'GET',
		path: '/v1/files/{file_id}',
		request: 'none',
		response: 'json',
		fields: [['file_id', 'path', 'file_id']],
		input: {
			type: 'object',
			properties: {
				file_id: { type: 'string', description: 'File identifier (file_...)' },
			},
			required: ['file_id'],
		},
		output: { $ref: 'BatchFile' },
	}),
	'files.list': () => ({
		id: 'files.list',
		method: 'GET',
		path: '/v1/files',
		request: 'none',
		response: 'json',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['order', 'query', 'order'],
			['purpose', 'query', 'purpose'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Maximum number of files to return',
				},
				after: {
					type: 'string',
					description:
						'File id to start after, the `last_id` of the previous page',
				},
				order: {
					enum: ['asc', 'desc'],
					type: 'string',
					description: 'Sort order, `desc` for newest first',
				},
				purpose: {
					enum: ['batch', 'batch_output'],
					type: 'string',
					description:
						'Only list files with this purpose, `batch` for uploads or `batch_output` for output and error files',
				},
			},
			required: [],
		},
		output: { $ref: 'BatchFileList' },
	}),
	'files.upload': () => ({
		id: 'files.upload',
		method: 'POST',
		path: '/v1/files',
		request: 'multipart',
		response: 'json',
		fields: [
			['file', 'form', 'file'],
			['purpose', 'form', 'purpose'],
		],
		input: {
			type: 'object',
			properties: {
				file: {
					format: 'binary',
					description:
						'The JSONL file The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}.',
				},
				purpose: {
					description: 'Only `batch` is accepted',
					enum: ['batch'],
					type: 'string',
				},
			},
			required: ['file', 'purpose'],
		},
		output: { $ref: 'BatchFile' },
	}),
	'models.list': () => ({
		id: 'models.list',
		method: 'GET',
		path: '/v1/models',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'ListModelsResponse' },
	}),
	'monitors.create': () => ({
		id: 'monitors.create',
		method: 'POST',
		path: '/v1/monitors',
		request: 'json',
		response: 'json',
		fields: [
			['idempotency_key', 'header', 'Idempotency-Key'],
			['name', 'body', 'name'],
			['goal', 'body', 'goal'],
			['targets', 'body', 'targets'],
			['schedule', 'body', 'schedule'],
			['webhook', 'body', 'webhook'],
			['metadata', 'body', 'metadata'],
			['allow_backfill', 'body', 'allow_backfill'],
		],
		input: {
			type: 'object',
			properties: {
				idempotency_key: {
					maxLength: 200,
					type: 'string',
					description:
						'Unique key for this create. A repeat with the same key and the same body returns the monitor that the first request created, in its current state and without the secret; the same key with a different body is a 400.',
				},
				name: { minLength: 1, maxLength: 256, type: 'string' },
				goal: {
					description:
						'Describe the changes you want the monitor to report. The goal is separate from the Search query or Agent task.',
					maxLength: 2000,
					type: 'string',
				},
				targets: { $ref: 'MonitorTargets' },
				schedule: { $ref: 'MonitorScheduleRequest' },
				webhook: {
					anyOf: [
						{
							description:
								'Optional delivery endpoint; omitted or null sends no events',
							type: 'object',
							allOf: [{ $ref: 'MonitorWebhookRequest' }],
						},
						{ type: 'null' },
					],
				},
				metadata: { $ref: 'MonitorMetadata' },
				allow_backfill: {
					description:
						'Search targets only. When `true`, the first run searches without a time window and reports the best matches of any age. Later runs use the normal window.',
					type: 'boolean',
				},
			},
			required: ['name', 'schedule', 'targets'],
		},
		output: { $ref: 'Monitor' },
	}),
	'monitors.delete': () => ({
		id: 'monitors.delete',
		method: 'DELETE',
		path: '/v1/monitors/{monitor_id}',
		request: 'none',
		response: 'json',
		fields: [['monitor_id', 'path', 'monitor_id']],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
			},
			required: ['monitor_id'],
		},
		output: { $ref: 'DeleteMonitorResponse' },
	}),
	'monitors.get': () => ({
		id: 'monitors.get',
		method: 'GET',
		path: '/v1/monitors/{monitor_id}',
		request: 'none',
		response: 'json',
		fields: [['monitor_id', 'path', 'monitor_id']],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
			},
			required: ['monitor_id'],
		},
		output: { $ref: 'Monitor' },
	}),
	'monitors.getRun': () => ({
		id: 'monitors.getRun',
		method: 'GET',
		path: '/v1/monitors/{monitor_id}/runs/{run_id}',
		request: 'none',
		response: 'json',
		fields: [
			['monitor_id', 'path', 'monitor_id'],
			['run_id', 'path', 'run_id'],
		],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
				run_id: { type: 'string', description: 'Run identifier (run_...)' },
			},
			required: ['monitor_id', 'run_id'],
		},
		output: { $ref: 'MonitorRun' },
	}),
	'monitors.list': () => ({
		id: 'monitors.list',
		method: 'GET',
		path: '/v1/monitors',
		request: 'none',
		response: 'json',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					type: 'integer',
					description:
						'Maximum number of objects to return. Values above 100 are treated as 100.',
				},
				after: {
					type: 'string',
					description:
						'Id to start after, the last `data[].id` of the previous page',
				},
			},
			required: [],
		},
		output: { $ref: 'MonitorList' },
	}),
	'monitors.listRuns': () => ({
		id: 'monitors.listRuns',
		method: 'GET',
		path: '/v1/monitors/{monitor_id}/runs',
		request: 'none',
		response: 'json',
		fields: [
			['monitor_id', 'path', 'monitor_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
				limit: {
					minimum: 1,
					type: 'integer',
					description:
						'Maximum number of objects to return. Values above 100 are treated as 100.',
				},
				after: {
					type: 'string',
					description:
						'Id to start after, the last `data[].id` of the previous page',
				},
			},
			required: ['monitor_id'],
		},
		output: { $ref: 'MonitorRunList' },
	}),
	'monitors.pause': () => ({
		id: 'monitors.pause',
		method: 'POST',
		path: '/v1/monitors/{monitor_id}/pause',
		request: 'none',
		response: 'json',
		fields: [['monitor_id', 'path', 'monitor_id']],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
			},
			required: ['monitor_id'],
		},
		output: { $ref: 'Monitor' },
	}),
	'monitors.resume': () => ({
		id: 'monitors.resume',
		method: 'POST',
		path: '/v1/monitors/{monitor_id}/resume',
		request: 'none',
		response: 'json',
		fields: [['monitor_id', 'path', 'monitor_id']],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
			},
			required: ['monitor_id'],
		},
		output: { $ref: 'Monitor' },
	}),
	'monitors.run': () => ({
		id: 'monitors.run',
		method: 'POST',
		path: '/v1/monitors/{monitor_id}/run',
		request: 'none',
		response: 'json',
		fields: [['monitor_id', 'path', 'monitor_id']],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
			},
			required: ['monitor_id'],
		},
		output: { $ref: 'MonitorRun' },
	}),
	'monitors.testWebhook': () => ({
		id: 'monitors.testWebhook',
		method: 'POST',
		path: '/v1/monitors/{monitor_id}/webhook/test',
		request: 'none',
		response: 'json',
		fields: [['monitor_id', 'path', 'monitor_id']],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
			},
			required: ['monitor_id'],
		},
		output: { $ref: 'MonitorWebhookTest' },
	}),
	'monitors.update': () => ({
		id: 'monitors.update',
		method: 'PATCH',
		path: '/v1/monitors/{monitor_id}',
		request: 'json',
		response: 'json',
		fields: [
			['monitor_id', 'path', 'monitor_id'],
			['name', 'body', 'name'],
			['goal', 'body', 'goal'],
			['targets', 'body', 'targets'],
			['schedule', 'body', 'schedule'],
			['webhook', 'body', 'webhook'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				monitor_id: {
					type: 'string',
					description: 'Monitor identifier (mon_...)',
				},
				name: { minLength: 1, maxLength: 256, type: 'string' },
				goal: {
					description:
						'Replace the goal without changing the Search query or Agent task. The service returns an empty string after you clear the goal.',
					anyOf: [{ maxLength: 2000, type: 'string' }, { type: 'null' }],
				},
				targets: { $ref: 'MonitorTargets' },
				schedule: { $ref: 'MonitorScheduleRequest' },
				webhook: {
					anyOf: [
						{
							description:
								'Replaces the webhook. Without a `secret`, keeps the current one, or on a monitor without a webhook generates one and returns it in `webhook.secret` of this response. A new `secret` rotates. `null` removes the webhook; runs continue and nothing is sent.',
							type: 'object',
							allOf: [{ $ref: 'MonitorWebhookRequest' }],
						},
						{ type: 'null' },
					],
				},
				metadata: {
					anyOf: [
						{
							additionalProperties: { maxLength: 512, type: 'string' },
							type: 'object',
						},
						{ type: 'null' },
					],
				},
			},
			required: ['monitor_id'],
		},
		output: { $ref: 'Monitor' },
	}),
	'orchestrator.createChatCompletion': () => ({
		id: 'orchestrator.createChatCompletion',
		method: 'POST',
		path: '/orchestrator/v1/chat/completions',
		request: 'json',
		response: 'json',
		fields: [
			['routing', 'body', 'routing'],
			['metadata', 'body', 'metadata'],
			['temperature', 'body', 'temperature'],
			['top_p', 'body', 'top_p'],
			['safety_identifier', 'body', 'safety_identifier'],
			['prompt_cache_key', 'body', 'prompt_cache_key'],
			['service_tier', 'body', 'service_tier'],
			['prompt_cache_options', 'body', 'prompt_cache_options'],
			['messages', 'body', 'messages'],
			['model', 'body', 'model'],
			['verbosity', 'body', 'verbosity'],
			['reasoning_effort', 'body', 'reasoning_effort'],
			['reasoning_mode', 'body', 'reasoning_mode'],
			['max_completion_tokens', 'body', 'max_completion_tokens'],
			['response_format', 'body', 'response_format'],
			['stop', 'body', 'stop'],
			['tools', 'body', 'tools'],
			['tool_choice', 'body', 'tool_choice'],
			['parallel_tool_calls', 'body', 'parallel_tool_calls'],
		],
		input: {
			type: 'object',
			properties: {
				routing: {
					description:
						'Inline routing for `model: "perplexity/auto"` only. Omit this field or set it to null to use the default policy. The serialized routing object must be at most 16384 bytes. Models must be available in the Orchestrator catalog. Routes incompatible with the request are excluded; if the default model is incompatible, the first compatible route model becomes the default. The request fails if no model is compatible.',
					anyOf: [
						{ $ref: 'OrchestratorRouting' },
						{ anyOf: [{ enum: [null], type: 'object' }, { type: 'null' }] },
					],
				},
				metadata: {
					description:
						'Accepted for SDK compatibility; not forwarded to the model.',
					allOf: [{ $ref: 'OrchestratorChatMetadata' }],
				},
				temperature: {
					description:
						'Controls randomness in token selection. Anthropic models accept 0 to 1; other models accept 0 to 2. Higher values produce more varied output. Some models reject requests that set both `temperature` and `top_p`.',
					anyOf: [{ minimum: 0, maximum: 2, type: 'number' }, { type: 'null' }],
				},
				top_p: {
					description:
						'Cumulative probability cutoff for nucleus sampling, 0 to 1. Some models reject requests that set both `top_p` and `temperature`.',
					anyOf: [{ minimum: 0, maximum: 1, type: 'number' }, { type: 'null' }],
				},
				safety_identifier: {
					description:
						'Accepted for SDK compatibility; not forwarded to the model.',
					anyOf: [{ maxLength: 64, type: 'string' }, { type: 'null' }],
				},
				prompt_cache_key: {
					description:
						'Stable key grouping related requests to improve prompt-cache hit rates.',
					anyOf: [{ type: 'string' }, { type: 'null' }],
				},
				service_tier: {
					description:
						'Processing tier for the request. OpenAI models accept `fast` as an alias for `priority`. Other models return HTTP 400 for either value. `flex` halves token rates on supported OpenAI models and on Google Gemini models. A `flex` request on a Google Gemini model can take longer than a default request. `auto` and `default` are equivalent.',
					allOf: [{ $ref: 'OrchestratorChatServiceTier' }],
				},
				prompt_cache_options: {
					description:
						'Prompt-cache settings. `ttl` accepts `30m` or `1h`; `1h` works on Anthropic models only.',
					allOf: [{ $ref: 'OrchestratorChatPromptCacheOptionsParam' }],
				},
				messages: {
					description:
						'The conversation so far, as an array of message objects with `role` and `content`. The leading `system` or `developer` message is applied as the system prompt.',
					minItems: 1,
					type: 'array',
					items: { $ref: 'OrchestratorChatChatCompletionRequestMessage' },
				},
				model: {
					description:
						'A model id from the Orchestrator catalog, or `perplexity/auto` to select a model for each request. With Auto, omit `routing` to use the default policy or provide an inline routing object.',
					allOf: [{ $ref: 'OrchestratorChatModelIdsShared' }],
				},
				verbosity: {
					description: 'Response length guidance: `low`, `medium`, or `high`.',
					allOf: [{ $ref: 'OrchestratorChatVerbosity' }],
				},
				reasoning_effort: {
					description:
						'How much reasoning the model performs before answering, on models that support it. Supported values and the default vary by model, and an unsupported value returns a 400.',
					allOf: [{ $ref: 'OrchestratorChatReasoningEffort' }],
				},
				reasoning_mode: {
					description: 'Reasoning execution mode: `standard` or `pro`.',
					type: 'string',
				},
				max_completion_tokens: {
					description:
						'Upper bound on generated tokens for this request, including reasoning tokens. Some Anthropic models with reasoning can report more completion tokens than this value. When you omit this field and `max_tokens`, `perplexity/` models default to 32,000 and `anthropic/` models default to 64,000.',
					anyOf: [{ type: 'integer' }, { type: 'null' }],
				},
				response_format: {
					description:
						'Output format. Use type `json_schema` for strict structured output or `json_object` for JSON mode.',
					oneOf: [
						{ $ref: 'OrchestratorChatResponseFormatText' },
						{ $ref: 'OrchestratorChatResponseFormatJsonSchema' },
						{ $ref: 'OrchestratorChatResponseFormatJsonObject' },
					],
				},
				stop: {
					description:
						'One stop string, or an array of at most 4. On models that honor stop sequences, output ends at the first match. Some models accept the field without applying it.',
					allOf: [{ $ref: 'OrchestratorChatStopConfiguration' }],
				},
				tools: {
					description:
						"Function definitions the model can invoke. A tool's `description` is optional.",
					type: 'array',
					items: {
						oneOf: [
							{ $ref: 'OrchestratorChatChatCompletionTool' },
							{ $ref: 'OrchestratorChatCustomToolChatCompletions' },
						],
					},
				},
				tool_choice: {
					description:
						'Controls whether the model may call tools, requires a specific tool, or limits selection with `allowed_tools`.',
					allOf: [{ $ref: 'OrchestratorChatChatCompletionToolChoiceOption' }],
				},
				parallel_tool_calls: {
					description:
						'Set to `false` to allow at most one tool call per turn. Defaults to `true`, which allows, but does not require, several calls.',
					allOf: [{ $ref: 'OrchestratorChatParallelToolCalls' }],
				},
			},
			required: ['messages', 'model'],
		},
		output: { $ref: 'OrchestratorChatCreateChatCompletionResponse' },
	}),
	'orchestrator.getModel': () => ({
		id: 'orchestrator.getModel',
		method: 'GET',
		path: '/orchestrator/v1/models/{model}',
		request: 'none',
		response: 'json',
		fields: [['model', 'path', 'model']],
		input: {
			type: 'object',
			properties: {
				model: {
					type: 'string',
					description: 'The model id, e.g. `perplexity/kimi-k3`.',
				},
			},
			required: ['model'],
		},
		output: { $ref: 'OrchestratorChatModel' },
	}),
	'orchestrator.listModels': () => ({
		id: 'orchestrator.listModels',
		method: 'GET',
		path: '/orchestrator/v1/models',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'OrchestratorChatModelList' },
	}),
	'search.images': () => ({
		id: 'search.images',
		method: 'POST',
		path: '/v1/search/images',
		request: 'json',
		response: 'json',
		fields: [
			['query', 'body', 'query'],
			['size', 'body', 'size'],
			['country', 'body', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					description:
						'The search query. It must have at least one character that is not whitespace.',
					pattern: '\\S',
					type: 'string',
				},
				size: {
					description:
						'The maximum number of hits to return. The API accepts values from 1 to 100. A response has no more than 10 hits, also when `size` is more than 10.',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
				country: {
					description:
						'The country code for the search, such as `US`. The API accepts any string and does not return an error for a value that is not a country code.',
					type: 'string',
				},
			},
			required: ['query'],
		},
		output: { $ref: 'ImageSearchResponse' },
	}),
	'search.videos': () => ({
		id: 'search.videos',
		method: 'POST',
		path: '/v1/search/videos',
		request: 'json',
		response: 'json',
		fields: [
			['query', 'body', 'query'],
			['size', 'body', 'size'],
			['country', 'body', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					description:
						'The search query. It must have at least one character that is not whitespace.',
					pattern: '\\S',
					type: 'string',
				},
				size: {
					description:
						'The maximum number of hits to return. The API accepts values from 1 to 100. A response has no more than 10 hits, also when `size` is more than 10.',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
				country: {
					description:
						'The country code for the search, such as `US`. The API accepts any string and does not return an error for a value that is not a country code.',
					type: 'string',
				},
			},
			required: ['query'],
		},
		output: { $ref: 'VideoSearchResponse' },
	}),
	'search.web': () => ({
		id: 'search.web',
		method: 'POST',
		path: '/search',
		request: 'json',
		response: 'json',
		fields: [
			['query', 'body', 'query'],
			['max_results', 'body', 'max_results'],
			['max_tokens_per_page', 'body', 'max_tokens_per_page'],
			['search_type', 'body', 'search_type'],
			['country', 'body', 'country'],
			['latitude', 'body', 'latitude'],
			['longitude', 'body', 'longitude'],
			['search_language_filter', 'body', 'search_language_filter'],
			['display_server_time', 'body', 'display_server_time'],
			['snapshot_as_of', 'body', 'snapshot_as_of'],
			['search_domain_filter', 'body', 'search_domain_filter'],
			['last_updated_after_filter', 'body', 'last_updated_after_filter'],
			['last_updated_before_filter', 'body', 'last_updated_before_filter'],
			['search_after_date_filter', 'body', 'search_after_date_filter'],
			['search_before_date_filter', 'body', 'search_before_date_filter'],
			['search_recency_filter', 'body', 'search_recency_filter'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					description:
						'One search query, or an array of 1 to 5 queries. Each query is 1 to 8192 bytes of UTF-8; the limit counts bytes, not characters. `max_results` applies to the combined results of all queries.',
					anyOf: [
						{ minLength: 1, maxLength: 8192, type: 'string' },
						{
							minItems: 1,
							maxItems: 5,
							type: 'array',
							items: { minLength: 1, maxLength: 8192, type: 'string' },
						},
					],
				},
				max_results: {
					description:
						'Maximum number of results in the response, across all queries in the request. 1 to 20 for `web` and `fast`, 1 to 50 for `people`.',
					minimum: 1,
					maximum: 50,
					type: 'integer',
				},
				max_tokens_per_page: {
					description:
						"Maximum tokens of page text in each result's `snippet`, 1 to 1,000,000. Lower values return shorter snippets. When omitted, a default applies. Does not change the price.",
					minimum: 1,
					maximum: 1000000,
					type: 'integer',
				},
				search_type: {
					description:
						'Search type: `web` for general web search, `fast` for lower-latency web search, or `people` for people search. `max_results` above 20 is only supported for `people`.',
					enum: ['web', 'fast', 'people'],
					type: 'string',
				},
				country: {
					description:
						'ISO 3166-1 alpha-2 country code, such as `US`. Returns results more relevant to that country.',
					minLength: 2,
					maxLength: 2,
					type: 'string',
				},
				latitude: {
					description:
						"Latitude of the user's location, -90 to 90, such as `37.7749`. Returns results near that point, for example for a query such as `coffee shops near me`. Send it together with `longitude`.",
					minimum: -90,
					maximum: 90,
					type: 'number',
				},
				longitude: {
					description:
						"Longitude of the user's location, -180 to 180, such as `-122.4194`. Send it together with `latitude`.",
					minimum: -180,
					maximum: 180,
					type: 'number',
				},
				search_language_filter: {
					description:
						'ISO 639-1 language codes, such as `en` or `fr`. Returns results in those languages. Up to 20 codes.',
					maxItems: 20,
					type: 'array',
					items: { minLength: 2, maxLength: 2, type: 'string' },
				},
				display_server_time: {
					description: 'When `true`, the response includes `server_time`.',
					type: 'boolean',
				},
				snapshot_as_of: {
					description:
						"Search the web as of this RFC 3339 time with a time zone, such as `2026-11-01T00:00:00Z`. Each result comes from the copy of the page saved at or before this time. It must not be in the future or more than 365 days ago. Cannot be combined with `search_recency_filter`, the publication date filters, the last-updated filters, or `search_type` `people`. A page that can't be shown as of this time is omitted, so the response can have fewer than `max_results` results, or none.",
					type: 'string',
				},
				search_domain_filter: {
					description:
						'Include or exclude up to 200 domains or URLs, each up to 253 characters. Prefix an entry with `-` to exclude it.',
					maxItems: 200,
					type: 'array',
					items: { maxLength: 253, type: 'string' },
				},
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
					description:
						'Filter by publication recency (hour/day/week/month/year)',
					$ref: 'SearchRecencyFilter',
				},
			},
			required: ['query'],
		},
		output: { $ref: 'ApiSearchResponse' },
	}),
	'skills.create': () => ({
		id: 'skills.create',
		method: 'POST',
		path: '/v1/skills',
		request: 'multipart',
		response: 'json',
		fields: [['file', 'form', 'file']],
		input: {
			type: 'object',
			properties: {
				file: {
					format: 'binary',
					description:
						'The skill bundle, a zip archive containing `SKILL.md` The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}.',
				},
			},
			required: ['file'],
		},
		output: { $ref: 'ManagedSkill' },
	}),
	'skills.delete': () => ({
		id: 'skills.delete',
		method: 'DELETE',
		path: '/v1/skills/{skill_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['skill_id', 'path', 'skill_id'],
			['expected_revision', 'query', 'expected_revision'],
		],
		input: {
			type: 'object',
			properties: {
				skill_id: {
					type: 'string',
					description:
						'Skill identifier returned by create or `GET /v1/skills`',
				},
				expected_revision: {
					type: 'string',
					description:
						'Opaque revision token the skill must currently be at. The write applies only if it matches, so it cannot race a concurrent update.',
				},
			},
			required: ['expected_revision', 'skill_id'],
		},
		output: { type: 'object', properties: { deleted: { type: 'boolean' } } },
	}),
	'skills.get': () => ({
		id: 'skills.get',
		method: 'GET',
		path: '/v1/skills/{skill_id}',
		request: 'none',
		response: 'json',
		fields: [
			['skill_id', 'path', 'skill_id'],
			['revision', 'query', 'revision'],
		],
		input: {
			type: 'object',
			properties: {
				skill_id: {
					type: 'string',
					description:
						'Skill identifier returned by create or `GET /v1/skills`',
				},
				revision: {
					type: 'string',
					description:
						'Opaque revision token; when omitted, the active revision is used',
				},
			},
			required: ['skill_id'],
		},
		output: { $ref: 'ManagedSkill' },
	}),
	'skills.getDownloadUrl': () => ({
		id: 'skills.getDownloadUrl',
		method: 'GET',
		path: '/v1/skills/{skill_id}/download',
		request: 'none',
		response: 'json',
		fields: [
			['skill_id', 'path', 'skill_id'],
			['revision', 'query', 'revision'],
		],
		input: {
			type: 'object',
			properties: {
				skill_id: {
					type: 'string',
					description:
						'Skill identifier returned by create or `GET /v1/skills`',
				},
				revision: {
					type: 'string',
					description:
						'Opaque revision token; when omitted, the active revision is used',
				},
			},
			required: ['skill_id'],
		},
		output: { $ref: 'SkillDownload' },
	}),
	'skills.list': () => ({
		id: 'skills.list',
		method: 'GET',
		path: '/v1/skills',
		request: 'none',
		response: 'json',
		fields: [
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 200,
					type: 'integer',
					description: 'Maximum items to return, 1 to 200; defaults to 50',
				},
				page_token: {
					type: 'string',
					description:
						"Opaque token from a previous response's `next_page_token`",
				},
			},
			required: [],
		},
		output: { $ref: 'SkillList' },
	}),
	'skills.listRevisions': () => ({
		id: 'skills.listRevisions',
		method: 'GET',
		path: '/v1/skills/{skill_id}/revisions',
		request: 'none',
		response: 'json',
		fields: [
			['skill_id', 'path', 'skill_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				skill_id: {
					type: 'string',
					description:
						'Skill identifier returned by create or `GET /v1/skills`',
				},
				limit: {
					minimum: 1,
					maximum: 200,
					type: 'integer',
					description: 'Maximum items to return, 1 to 200; defaults to 50',
				},
				page_token: {
					type: 'string',
					description:
						"Opaque token from a previous response's `next_page_token`",
				},
			},
			required: ['skill_id'],
		},
		output: { $ref: 'SkillRevisionList' },
	}),
	'skills.update': () => ({
		id: 'skills.update',
		method: 'PUT',
		path: '/v1/skills/{skill_id}',
		request: 'multipart',
		response: 'json',
		fields: [
			['skill_id', 'path', 'skill_id'],
			['expected_revision', 'query', 'expected_revision'],
			['file', 'form', 'file'],
		],
		input: {
			type: 'object',
			properties: {
				skill_id: {
					type: 'string',
					description:
						'Skill identifier returned by create or `GET /v1/skills`',
				},
				expected_revision: {
					type: 'string',
					description:
						'Opaque revision token the skill must currently be at. The write applies only if it matches, so it cannot race a concurrent update.',
				},
				file: {
					format: 'binary',
					description:
						'The skill bundle, a zip archive containing `SKILL.md` The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}.',
				},
			},
			required: ['expected_revision', 'file', 'skill_id'],
		},
		output: { $ref: 'ManagedSkill' },
	}),
};
