// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
// Entries are SentryOperation values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'aiConversations.get': () => ({
		id: 'aiConversations.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/agents/conversations/{conversation_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['conversation_id', 'path', 'conversation_id'],
			['project', 'query', 'project'],
			['environment', 'query', 'environment'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['cursor', 'query', 'cursor'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				conversation_id: {
					type: 'string',
					description: 'Conversation ID recorded in `gen_ai.conversation.id`.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Number of spans to return per page. Defaults to 100; maximum is 1,000.',
				},
			},
			required: ['conversation_id', 'organization_id_or_slug'],
		},
		output: {
			allOf: [
				{ $ref: 'RetrieveOrganizationAIConversationResponse' },
				{ $ref: 'shared_3111ede174' },
			],
		},
		empty: false,
	}),
	'aiConversations.list': () => ({
		id: 'aiConversations.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/agents/conversations/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['environment', 'query', 'environment'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['cursor', 'query', 'cursor'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				query: {
					type: 'string',
					description:
						'Sentry search syntax matched against spans. A conversation is returned when any span in it matches. Summary fields include all spans in selected projects and time range, not only matching spans.',
				},
				sort: {
					type: 'string',
					enum: [
						'-conversation.age',
						'-conversation.conversationId',
						'-conversation.errors',
						'-conversation.generationDuration',
						'-conversation.inputTokens',
						'-conversation.llmCalls',
						'-conversation.outputTokens',
						'-conversation.timeSpan',
						'-conversation.toolCalls',
						'-conversation.toolErrors',
						'-conversation.totalCost',
						'-conversation.totalTokens',
						'conversation.age',
						'conversation.conversationId',
						'conversation.errors',
						'conversation.generationDuration',
						'conversation.inputTokens',
						'conversation.llmCalls',
						'conversation.outputTokens',
						'conversation.timeSpan',
						'conversation.toolCalls',
						'conversation.toolErrors',
						'conversation.totalCost',
						'conversation.totalTokens',
					],
					description:
						'The field to sort conversations by. Prefix it with `-` to sort in descending order. Defaults to `-conversation.age`, most recent first.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Number of conversations to return per page. Defaults to 10; maximum is 100.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListOrganizationAIConversationsResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'alertWorkflows.bulkDelete': () => ({
		id: 'alertWorkflows.bulkDelete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/workflows/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['query', 'query', 'query'],
			['id', 'query', 'id'],
			['project', 'query', 'project'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				query: {
					type: 'string',
					description: 'An optional search query for filtering alerts.',
				},
				id: {
					anyOf: [
						{
							type: 'array',
							items: {
								anyOf: [
									{ type: 'integer' },
									{ type: 'string', pattern: '^-?[0-9]+$' },
								],
							},
						},
						{
							anyOf: [
								{ type: 'integer' },
								{ type: 'string', pattern: '^-?[0-9]+$' },
							],
						},
					],
					description: "The ID of the alert you'd like to query.",
				},
				project: { $ref: 'shared_40df67cc8a' },
			},
			required: ['organization_id_or_slug'],
		},
		empty: true,
	}),
	'alertWorkflows.bulkUpdate': () => ({
		id: 'alertWorkflows.bulkUpdate',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/workflows/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['query', 'query', 'query'],
			['id', 'query', 'id'],
			['project', 'query', 'project'],
			['enabled', 'body', 'enabled'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				query: {
					type: 'string',
					description: 'An optional search query for filtering alerts.',
				},
				id: {
					anyOf: [
						{
							type: 'array',
							items: {
								anyOf: [
									{ type: 'integer' },
									{ type: 'string', pattern: '^-?[0-9]+$' },
								],
							},
						},
						{
							anyOf: [
								{ type: 'integer' },
								{ type: 'string', pattern: '^-?[0-9]+$' },
							],
						},
					],
					description: "The ID of the alert you'd like to query.",
				},
				project: { $ref: 'shared_40df67cc8a' },
				enabled: {
					type: 'boolean',
					description: 'Whether to enable or disable the alerts',
				},
			},
			required: ['enabled', 'organization_id_or_slug'],
		},
		output: { $ref: 'ListWorkflow' },
		empty: false,
	}),
	'alertWorkflows.create': () => ({
		id: 'alertWorkflows.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/workflows/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['name', 'body', 'name'],
			['id', 'body', 'id'],
			['enabled', 'body', 'enabled'],
			['detectorIds', 'body', 'detectorIds'],
			['config', 'body', 'config'],
			['environment', 'body', 'environment'],
			['triggers', 'body', 'triggers'],
			['actionFilters', 'body', 'actionFilters'],
			['owner', 'body', 'owner'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				name: {
					type: 'string',
					description: 'The name of the alert',
					maxLength: 256,
				},
				id: { type: 'string', description: 'The ID of the existing alert' },
				enabled: {
					type: 'boolean',
					description: 'Whether the alert is enabled or disabled',
				},
				detectorIds: {
					type: 'array',
					description:
						"The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
					items: { type: 'integer' },
				},
				config: {
					type: 'object',
					description:
						'Typically the frequency at which the alert will fire, in minutes. - `0`: 0 minutes - `5`: 5 minutes - `10`: 10 minutes - `30`: 30 minutes - `60`: 1 hour - `180`: 3 hours - `720`: 12 hours - `1440`: 24 hours ``json { "frequency": 60 } ``',
					additionalProperties: {},
				},
				environment: {
					type: 'string',
					nullable: true,
					description:
						'The name of the environment for the alert to evaluate in',
				},
				triggers: { $ref: 'shared_c2a579d791' },
				actionFilters: { $ref: 'shared_2aa7d8a854' },
				owner: {
					type: 'string',
					nullable: true,
					description:
						'The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'. **User** ``json "user:123456" `` **Team** ``json "team:456789" ``',
				},
			},
			required: ['name', 'organization_id_or_slug'],
		},
		output: { $ref: 'Workflow' },
		empty: false,
	}),
	'alertWorkflows.delete': () => ({
		id: 'alertWorkflows.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/workflows/{workflow_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['workflow_id', 'path', 'workflow_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				workflow_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the alert you'd like to query.",
				},
			},
			required: ['organization_id_or_slug', 'workflow_id'],
		},
		empty: true,
	}),
	'alertWorkflows.listAvailableActions': () => ({
		id: 'alertWorkflows.listAvailableActions',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/available-actions/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				type: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'discord',
									'email',
									'github',
									'github_enterprise',
									'jira',
									'jira_server',
									'msteams',
									'opsgenie',
									'pagerduty',
									'seer_workflow',
									'sentry_app',
									'slack',
									'slack_staging',
									'vsts',
									'webhook',
								],
							},
						},
						{
							type: 'string',
							enum: [
								'discord',
								'email',
								'github',
								'github_enterprise',
								'jira',
								'jira_server',
								'msteams',
								'opsgenie',
								'pagerduty',
								'seer_workflow',
								'sentry_app',
								'slack',
								'slack_staging',
								'vsts',
								'webhook',
							],
						},
					],
					description:
						'Filter by action type. Can be specified multiple times.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'ListAvailableActionResponse' },
		empty: false,
	}),
	'alertWorkflows.update': () => ({
		id: 'alertWorkflows.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/workflows/{workflow_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['workflow_id', 'path', 'workflow_id'],
			['name', 'body', 'name'],
			['id', 'body', 'id'],
			['enabled', 'body', 'enabled'],
			['detectorIds', 'body', 'detectorIds'],
			['config', 'body', 'config'],
			['environment', 'body', 'environment'],
			['triggers', 'body', 'triggers'],
			['actionFilters', 'body', 'actionFilters'],
			['owner', 'body', 'owner'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				workflow_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the alert you'd like to query.",
				},
				name: {
					type: 'string',
					description: 'The name of the alert',
					maxLength: 256,
				},
				id: { type: 'string', description: 'The ID of the existing alert' },
				enabled: {
					type: 'boolean',
					description: 'Whether the alert is enabled or disabled',
				},
				detectorIds: {
					type: 'array',
					description:
						"The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
					items: { type: 'integer' },
				},
				config: {
					type: 'object',
					description:
						'Typically the frequency at which the alert will fire, in minutes. - `0`: 0 minutes - `5`: 5 minutes - `10`: 10 minutes - `30`: 30 minutes - `60`: 1 hour - `180`: 3 hours - `720`: 12 hours - `1440`: 24 hours ``json { "frequency": 60 } ``',
					additionalProperties: {},
				},
				environment: {
					type: 'string',
					nullable: true,
					description:
						'The name of the environment for the alert to evaluate in',
				},
				triggers: { $ref: 'shared_c2a579d791' },
				actionFilters: { $ref: 'shared_2aa7d8a854' },
				owner: {
					type: 'string',
					nullable: true,
					description:
						'The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'. **User** ``json "user:123456" `` **Team** ``json "team:456789" ``',
				},
			},
			required: ['name', 'organization_id_or_slug', 'workflow_id'],
		},
		output: { $ref: 'Workflow' },
		empty: false,
	}),
	'apiIndex.get': () => ({
		id: 'apiIndex.get',
		method: 'GET',
		path: '/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [],
		input: { type: 'object', properties: {} },
		output: { $ref: 'ApiIndexResponse' },
		empty: false,
	}),
	'authTokens.create': () => ({
		id: 'authTokens.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/org-auth-tokens/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['name', 'body', 'name'],
			['scopes', 'body', 'scopes'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				name: {
					type: 'string',
					nullable: true,
					description:
						"Required. A name for the token, up to 255 characters, to tell it apart from the organization's other tokens.",
				},
				scopes: {
					type: 'array',
					description:
						'Scopes to grant the token. Org auth tokens can only be granted `org:ci`, which is also the default: `["org:ci"]`.',
					items: { type: 'string' },
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'OrgAuthToken' },
		empty: false,
	}),
	'authTokens.delete': () => ({
		id: 'authTokens.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/org-auth-tokens/{token_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['token_id', 'path', 'token_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				token_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the org auth token to revoke.',
				},
			},
			required: ['organization_id_or_slug', 'token_id'],
		},
		empty: true,
	}),
	'authTokens.list': () => ({
		id: 'authTokens.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/org-auth-tokens/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['organization_id_or_slug', 'path', 'organization_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'OrgAuthTokenListResponse' },
		empty: false,
	}),
	'chunkUpload.getOptions': () => ({
		id: 'chunkUpload.getOptions',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/chunk-upload/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['organization_id_or_slug', 'path', 'organization_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'ChunkUploadOptionsResponse' },
		empty: false,
	}),
	'chunkUpload.upload': () => ({
		id: 'chunkUpload.upload',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/chunk-upload/',
		auth: 'token',
		request: 'multipart',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['file', 'form', 'file'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				file: {
					type: 'array',
					items: {
						format: 'binary',
						description:
							'A file: a URL, {url, filename?, contentType?} or {base64, filename?, contentType?}.',
					},
					description:
						'The chunks to upload. Name each part after the SHA-1 checksum of its uncompressed content. Repeat the field for each chunk, up to `chunksPerRequest` per request.',
				},
			},
			required: ['file', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'clientKeys.create': () => ({
		id: 'clientKeys.create',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['name', 'body', 'name'],
			['rateLimit', 'body', 'rateLimit'],
			['useCase', 'body', 'useCase'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				name: {
					type: 'string',
					nullable: true,
					description:
						'The optional name of the key. If not provided it will be automatically generated.',
					maxLength: 64,
				},
				rateLimit: { $ref: 'RateLimit' },
				useCase: {
					type: 'string',
					description: '* `user` * `profiling` * `tempest` * `demo`',
					enum: ['user', 'profiling', 'tempest', 'demo'],
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'ProjectKey' },
		empty: false,
	}),
	'clientKeys.delete': () => ({
		id: 'clientKeys.delete',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['key_id', 'path', 'key_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				key_id: { type: 'string', description: 'The ID of the key to delete.' },
			},
			required: ['key_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		empty: true,
	}),
	'clientKeys.get': () => ({
		id: 'clientKeys.get',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['key_id', 'path', 'key_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				key_id: { type: 'string', description: 'The ID of the client key' },
			},
			required: ['key_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'ProjectKey' },
		empty: false,
	}),
	'clientKeys.list': () => ({
		id: 'clientKeys.list',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['cursor', 'query', 'cursor'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				status: {
					type: 'string',
					description:
						'Filter client keys by `active` or `inactive`. Defaults to returning all keys if not specified.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'shared_1376ee8f0d' },
		empty: false,
	}),
	'clientKeys.listForOrganization': () => ({
		id: 'clientKeys.listForOrganization',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/project-keys/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['cursor', 'query', 'cursor'],
			['team', 'query', 'team'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				team: {
					type: 'string',
					minLength: 1,
					description:
						'Filter keys by team slug or ID. If provided, only keys for projects belonging to this team will be returned.',
				},
				status: {
					type: 'string',
					enum: ['active', 'inactive'],
					minLength: 1,
					description:
						"Filter keys by status. Options are 'active' or 'inactive'. * `active` * `inactive`",
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'shared_1376ee8f0d' },
		empty: false,
	}),
	'clientKeys.lookupDsn': () => ({
		id: 'clientKeys.lookupDsn',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/dsn-lookup/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['dsn', 'query', 'dsn'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				dsn: {
					type: 'string',
					description:
						'The DSN to look up, such as `https://@o1.ingest.sentry.io/2`.',
				},
			},
			required: ['dsn', 'organization_id_or_slug'],
		},
		output: { $ref: 'DsnLookupResponse' },
		empty: false,
	}),
	'clientKeys.update': () => ({
		id: 'clientKeys.update',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['key_id', 'path', 'key_id'],
			['name', 'body', 'name'],
			['isActive', 'body', 'isActive'],
			['rateLimit', 'body', 'rateLimit'],
			['browserSdkVersion', 'body', 'browserSdkVersion'],
			['dynamicSdkLoaderOptions', 'body', 'dynamicSdkLoaderOptions'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				key_id: { type: 'string', description: 'The ID of the key to update.' },
				name: { type: 'string', description: 'The name for the client key' },
				isActive: {
					type: 'boolean',
					description: 'Activate or deactivate the client key.',
				},
				rateLimit: { $ref: 'RateLimit' },
				browserSdkVersion: {
					type: 'string',
					description:
						'The Sentry Javascript SDK version to use. The currently supported options are: * `latest` - Most recent version * `7.x` - Version 7 releases',
					enum: ['latest', '7.x'],
				},
				dynamicSdkLoaderOptions: { $ref: 'DynamicSdkLoaderOption' },
			},
			required: ['key_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'ProjectKey' },
		empty: false,
	}),
	'codeMappings.bulkUpsert': () => ({
		id: 'codeMappings.bulkUpsert',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/code-mappings/bulk/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'body', 'project'],
			['repository', 'body', 'repository'],
			['mappings', 'body', 'mappings'],
			['provider', 'body', 'provider'],
			['default_branch', 'body', 'default_branch'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project: {
					description: 'The ID or slug of the project to configure.',
					anyOf: [{ type: 'integer' }, { type: 'string' }],
				},
				repository: {
					type: 'string',
					description: 'The repository name as it appears in Sentry.',
				},
				mappings: {
					type: 'array',
					description:
						'One or more stack-root and source-root mappings (maximum 300).',
					items: { $ref: 'MappingItem' },
				},
				provider: {
					type: 'string',
					nullable: true,
					description:
						'Optional repository provider used to disambiguate or find the repository. If no matching Sentry repository exists, the repository is created after the provider confirms it exists.',
				},
				default_branch: {
					type: 'string',
					description:
						'The repository branch to use; inferred from the integration when omitted.',
					pattern: '^(^(?![\\/]))([\\w\\.\\/-]+)(?<![\\/])$',
				},
			},
			required: [
				'mappings',
				'organization_id_or_slug',
				'project',
				'repository',
			],
		},
		output: { $ref: 'BulkCodeMappingsPartialResponse' },
		empty: false,
	}),
	'codeMappings.create': () => ({
		id: 'codeMappings.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/code-mappings/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['repository_id', 'body', 'repository_id'],
			['project_id', 'body', 'project_id'],
			['stack_root', 'body', 'stack_root'],
			['source_root', 'body', 'source_root'],
			['integration_id', 'body', 'integration_id'],
			['default_branch', 'body', 'default_branch'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				repository_id: {
					type: 'integer',
					description:
						'The ID of a repository belonging to the installed integration.',
				},
				project_id: {
					type: 'integer',
					description:
						'The ID of the project to associate with the code mapping.',
				},
				stack_root: {
					type: 'string',
					description: 'The path prefix to replace in stack trace filenames.',
					pattern: '^[^\\s\'\\"]+$',
				},
				source_root: {
					type: 'string',
					description:
						'The repository path prefix to substitute for the stack trace prefix.',
					pattern: '^[^\\s\'\\"]+$',
				},
				integration_id: {
					type: 'integer',
					description:
						'The ID of the installed integration that provides the repository.',
				},
				default_branch: {
					type: 'string',
					description:
						'The default branch to use when resolving source files. May be empty for Perforce.',
					pattern: '^(^(?![\\/]))([\\w\\.\\/-]+)(?<![\\/])$',
				},
			},
			required: [
				'integration_id',
				'organization_id_or_slug',
				'project_id',
				'repository_id',
				'source_root',
				'stack_root',
			],
		},
		output: { $ref: 'OrganizationCodeMappingResponse' },
		empty: false,
	}),
	'codeMappings.delete': () => ({
		id: 'codeMappings.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/code-mappings/{config_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['config_id', 'path', 'config_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				config_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the code mapping to delete.',
				},
			},
			required: ['config_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'codeMappings.getStacktraceLink': () => ({
		id: 'codeMappings.getStacktraceLink',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/stacktrace-link/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['file', 'query', 'file'],
			['platform', 'query', 'platform'],
			['absPath', 'query', 'absPath'],
			['commitId', 'query', 'commitId'],
			['sdkName', 'query', 'sdkName'],
			['module', 'query', 'module'],
			['package', 'query', 'package'],
			['lineNo', 'query', 'lineNo'],
			['groupId', 'query', 'groupId'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				file: {
					type: 'string',
					description: 'The file path from the stack trace frame.',
				},
				platform: {
					type: 'string',
					description: 'The platform associated with the frame.',
				},
				absPath: {
					type: 'string',
					description: 'The absolute path of the stack frame, if known.',
				},
				commitId: {
					type: 'string',
					description: 'The commit ID associated with the event.',
				},
				sdkName: {
					type: 'string',
					description: 'The SDK name associated with the event.',
				},
				module: { type: 'string', description: 'The module name, if known.' },
				package: { type: 'string', description: 'The package name, if known.' },
				lineNo: {
					type: 'string',
					description: 'The source line number, if known.',
				},
				groupId: { type: 'string', description: 'The issue ID, if known.' },
			},
			required: ['file', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'StacktraceLinkResponse' },
		empty: false,
	}),
	'codeMappings.list': () => ({
		id: 'codeMappings.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/code-mappings/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['integrationId', 'query', 'integrationId'],
			['project', 'query', 'project'],
			['cursor', 'query', 'cursor'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				integrationId: {
					type: 'string',
					description: 'Filter mappings to a specific installed integration.',
				},
				project: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Filter by project ID or slug. Pass `-1` to include all projects the user can access. When omitted, mappings include all projects the user can access.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'The maximum number of mappings to return per page.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListOrganizationCodeMappingsResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'codeMappings.listStackPrefixes': () => ({
		id: 'codeMappings.listStackPrefixes',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/code-mapping-prefixes/stack/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'StackPrefixesResponse' },
		empty: false,
	}),
	'codeMappings.update': () => ({
		id: 'codeMappings.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/code-mappings/{config_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['config_id', 'path', 'config_id'],
			['repository_id', 'body', 'repository_id'],
			['project_id', 'body', 'project_id'],
			['stack_root', 'body', 'stack_root'],
			['source_root', 'body', 'source_root'],
			['default_branch', 'body', 'default_branch'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				config_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the code mapping to update.',
				},
				repository_id: {
					type: 'integer',
					description:
						'The ID of a repository belonging to the installed integration.',
				},
				project_id: {
					type: 'integer',
					description:
						'The ID of the project to associate with the code mapping.',
				},
				stack_root: {
					type: 'string',
					description: 'The path prefix to replace in stack trace filenames.',
					pattern: '^[^\\s\'\\"]+$',
				},
				source_root: {
					type: 'string',
					description:
						'The repository path prefix to substitute for the stack trace prefix.',
					pattern: '^[^\\s\'\\"]+$',
				},
				default_branch: {
					type: 'string',
					description:
						'The default branch to use when resolving source files. May be empty for Perforce.',
					pattern: '^(^(?![\\/]))([\\w\\.\\/-]+)(?<![\\/])$',
				},
			},
			required: [
				'config_id',
				'organization_id_or_slug',
				'project_id',
				'repository_id',
				'source_root',
				'stack_root',
			],
		},
		output: { $ref: 'OrganizationCodeMappingResponse' },
		empty: false,
	}),
	'codeowners.create': () => ({
		id: 'codeowners.create',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['raw', 'body', 'raw'],
			['codeMappingId', 'body', 'codeMappingId'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				raw: {
					type: 'string',
					description: 'The raw contents of the CODEOWNERS file.',
				},
				codeMappingId: {
					type: 'string',
					description:
						'The ID of the code mapping used to translate repository paths to stack trace paths.',
				},
			},
			required: [
				'codeMappingId',
				'organization_id_or_slug',
				'project_id_or_slug',
				'raw',
			],
		},
		output: { $ref: 'ProjectCodeOwners' },
		empty: false,
	}),
	'codeowners.delete': () => ({
		id: 'codeowners.delete',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['codeowners_id', 'path', 'codeowners_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				codeowners_id: {
					type: 'string',
					description: 'The ID of the CODEOWNERS configuration.',
				},
			},
			required: [
				'codeowners_id',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		empty: true,
	}),
	'codeowners.get': () => ({
		id: 'codeowners.get',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['codeowners_id', 'path', 'codeowners_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				codeowners_id: {
					type: 'string',
					description: 'The ID of the CODEOWNERS configuration.',
				},
			},
			required: [
				'codeowners_id',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'ProjectCodeOwners' },
		empty: false,
	}),
	'codeowners.list': () => ({
		id: 'codeowners.list',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				expand: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: ['codeMapping', 'ownershipSyntax'],
							},
						},
						{ type: 'string', enum: ['codeMapping', 'ownershipSyntax'] },
					],
					description: 'Optional fields to expand.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'ProjectCodeOwnersList' },
		empty: false,
	}),
	'codeowners.listAssociations': () => ({
		id: 'codeowners.listAssociations',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/codeowners-associations/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['provider', 'query', 'provider'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Filter by project ID or slug. Specify multiple values to include multiple projects. Use `-1` to include all accessible projects.',
				},
				provider: {
					type: 'string',
					description: 'Filter associations by integration provider.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationCodeOwnersAssociationsResponse' },
		empty: false,
	}),
	'codeowners.update': () => ({
		id: 'codeowners.update',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['codeowners_id', 'path', 'codeowners_id'],
			['raw', 'body', 'raw'],
			['codeMappingId', 'body', 'codeMappingId'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				codeowners_id: {
					type: 'string',
					description: 'The ID of the CODEOWNERS configuration.',
				},
				raw: {
					type: 'string',
					description: 'The raw contents of the CODEOWNERS file.',
				},
				codeMappingId: {
					type: 'string',
					description:
						'The ID of the code mapping used to translate repository paths to stack trace paths.',
				},
			},
			required: [
				'codeowners_id',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'ProjectCodeOwners' },
		empty: false,
	}),
	'customInboundFilters.create': () => ({
		id: 'customInboundFilters.create',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['dataType', 'body', 'dataType'],
			['conditions', 'body', 'conditions'],
			['name', 'body', 'name'],
			['active', 'body', 'active'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				dataType: { $ref: 'shared_6aeab0e587' },
				conditions: { $ref: 'shared_88c5ae7821' },
				name: {
					type: 'string',
					nullable: true,
					description: 'A human-readable label for the filter.',
					maxLength: 256,
				},
				active: {
					type: 'boolean',
					description:
						'Whether the filter drops matching data. An inactive filter is kept but ignored.',
				},
			},
			required: [
				'conditions',
				'dataType',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'CustomInboundFilter' },
		empty: false,
	}),
	'customInboundFilters.delete': () => ({
		id: 'customInboundFilters.delete',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['filter_id', 'path', 'filter_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				filter_id: {
					type: 'string',
					description: 'The ID of the custom inbound filter.',
				},
			},
			required: ['filter_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		empty: true,
	}),
	'customInboundFilters.get': () => ({
		id: 'customInboundFilters.get',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['filter_id', 'path', 'filter_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				filter_id: {
					type: 'string',
					description: 'The ID of the custom inbound filter.',
				},
			},
			required: ['filter_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'CustomInboundFilter' },
		empty: false,
	}),
	'customInboundFilters.list': () => ({
		id: 'customInboundFilters.list',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { type: 'array', items: { $ref: 'CustomInboundFilter' } },
		empty: false,
	}),
	'customInboundFilters.update': () => ({
		id: 'customInboundFilters.update',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['filter_id', 'path', 'filter_id'],
			['dataType', 'body', 'dataType'],
			['conditions', 'body', 'conditions'],
			['name', 'body', 'name'],
			['active', 'body', 'active'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				filter_id: {
					type: 'string',
					description: 'The ID of the custom inbound filter.',
				},
				dataType: { $ref: 'shared_6aeab0e587' },
				conditions: { $ref: 'shared_88c5ae7821' },
				name: {
					type: 'string',
					nullable: true,
					description: 'A human-readable label for the filter.',
					maxLength: 256,
				},
				active: {
					type: 'boolean',
					description:
						'Whether the filter drops matching data. An inactive filter is kept but ignored.',
				},
			},
			required: [
				'conditions',
				'dataType',
				'filter_id',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'CustomInboundFilter' },
		empty: false,
	}),
	'dashboards.create': () => ({
		id: 'dashboards.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/dashboards/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['title', 'body', 'title'],
			['id', 'body', 'id'],
			['widgets', 'body', 'widgets'],
			['projects', 'body', 'projects'],
			['environment', 'body', 'environment'],
			['period', 'body', 'period'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['filters', 'body', 'filters'],
			['utc', 'body', 'utc'],
			['permissions', 'body', 'permissions'],
			['query_priority', 'body', 'query_priority'],
			['is_favorited', 'body', 'is_favorited'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				title: {
					type: 'string',
					description: 'The user defined title for this dashboard.',
					maxLength: 255,
				},
				id: { type: 'string', description: "A dashboard's unique id." },
				widgets: {
					type: 'array',
					description: 'A json list of widgets saved in this dashboard.',
					items: { $ref: 'DashboardCreateWidget' },
				},
				projects: {
					type: 'array',
					description: 'The saved projects filter for this dashboard.',
					items: { type: 'integer' },
				},
				environment: {
					type: 'array',
					nullable: true,
					description: 'The saved environment filter for this dashboard.',
					items: { type: 'string' },
				},
				period: {
					type: 'string',
					nullable: true,
					description: 'The saved time range period for this dashboard.',
				},
				start: {
					type: 'string',
					nullable: true,
					description: 'The saved start time for this dashboard.',
				},
				end: {
					type: 'string',
					nullable: true,
					description: 'The saved end time for this dashboard.',
				},
				filters: {
					type: 'object',
					description: 'The saved filters for this dashboard.',
					additionalProperties: {},
				},
				utc: {
					type: 'boolean',
					description:
						'Setting that lets you display saved time range for this dashboard in UTC.',
				},
				permissions: {
					nullable: true,
					description:
						'Permissions that restrict users from editing dashboards',
					allOf: [{ $ref: 'DashboardPermissions' }],
				},
				query_priority: {
					type: 'string',
					nullable: true,
					description: 'The query priority * `normal` * `faster`',
					enum: ['normal', 'faster', null],
				},
				is_favorited: {
					type: 'boolean',
					description:
						'Favorite the dashboard automatically for the request user',
				},
			},
			required: ['organization_id_or_slug', 'title'],
		},
		output: { $ref: 'DashboardDetailsModel' },
		empty: false,
	}),
	'dashboards.delete': () => ({
		id: 'dashboards.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['dashboard_id', 'path', 'dashboard_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				dashboard_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the dashboard you'd like to retrieve.",
				},
			},
			required: ['dashboard_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'dashboards.get': () => ({
		id: 'dashboards.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['dashboard_id', 'path', 'dashboard_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				dashboard_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the dashboard you'd like to retrieve.",
				},
			},
			required: ['dashboard_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'DashboardDetailsModel' },
		empty: false,
	}),
	'dashboards.list': () => ({
		id: 'dashboards.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/dashboards/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['filter', 'query', 'filter'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['pin', 'query', 'pin'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				filter: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'excludeFavorites',
									'excludePrebuilt',
									'onlyFavorites',
									'onlyPrebuilt',
									'owned',
									'shared',
									'showHidden',
								],
							},
						},
						{
							type: 'string',
							enum: [
								'excludeFavorites',
								'excludePrebuilt',
								'onlyFavorites',
								'onlyPrebuilt',
								'owned',
								'shared',
								'showHidden',
							],
						},
					],
					description:
						'Filter the dashboards returned. Repeat this parameter to apply multiple filters.',
				},
				query: { type: 'string', description: 'Filter dashboards by title.' },
				sort: {
					type: 'string',
					description:
						'The property to sort results by. Prefix the value with `-` to sort in descending order. Available fields are: - `title` - `dateCreated` - `mostPopular` - `recentlyViewed` - `mydashboards` - `myDashboardsAndRecentlyViewed`',
				},
				pin: {
					type: 'string',
					enum: ['favorites'],
					description: 'Pin favorited dashboards to the top of the results.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'DashboardListResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'dashboards.listRevisions': () => ({
		id: 'dashboards.listRevisions',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/revisions/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['dashboard_id', 'path', 'dashboard_id'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				dashboard_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the dashboard you'd like to retrieve.",
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['dashboard_id', 'organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'DashboardRevisionListResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'dashboards.restoreRevision': () => ({
		id: 'dashboards.restoreRevision',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/revisions/{revision_id}/restore/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['dashboard_id', 'path', 'dashboard_id'],
			['revision_id', 'path', 'revision_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				dashboard_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the dashboard you'd like to retrieve.",
				},
				revision_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						"The ID of the dashboard revision, from the dashboard's revision list.",
				},
			},
			required: ['dashboard_id', 'organization_id_or_slug', 'revision_id'],
		},
		output: { $ref: 'DashboardDetailsModel' },
		empty: false,
	}),
	'dashboards.update': () => ({
		id: 'dashboards.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/dashboards/{dashboard_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['dashboard_id', 'path', 'dashboard_id'],
			['id', 'body', 'id'],
			['title', 'body', 'title'],
			['widgets', 'body', 'widgets'],
			['projects', 'body', 'projects'],
			['environment', 'body', 'environment'],
			['period', 'body', 'period'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['filters', 'body', 'filters'],
			['utc', 'body', 'utc'],
			['permissions', 'body', 'permissions'],
			['query_priority', 'body', 'query_priority'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				dashboard_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the dashboard you'd like to retrieve.",
				},
				id: { type: 'string', description: "A dashboard's unique id." },
				title: {
					type: 'string',
					description: 'The user-defined dashboard title.',
					maxLength: 255,
				},
				widgets: {
					type: 'array',
					description: 'A json list of widgets saved in this dashboard.',
					items: { $ref: 'DashboardWidget' },
				},
				projects: {
					type: 'array',
					description: 'The saved projects filter for this dashboard.',
					items: { type: 'integer' },
				},
				environment: {
					type: 'array',
					nullable: true,
					description: 'The saved environment filter for this dashboard.',
					items: { type: 'string' },
				},
				period: {
					type: 'string',
					nullable: true,
					description: 'The saved time range period for this dashboard.',
				},
				start: {
					type: 'string',
					nullable: true,
					description: 'The saved start time for this dashboard.',
				},
				end: {
					type: 'string',
					nullable: true,
					description: 'The saved end time for this dashboard.',
				},
				filters: {
					type: 'object',
					description: 'The saved filters for this dashboard.',
					additionalProperties: {},
				},
				utc: {
					type: 'boolean',
					description:
						'Setting that lets you display saved time range for this dashboard in UTC.',
				},
				permissions: {
					nullable: true,
					description:
						'Permissions that restrict users from editing dashboards',
					allOf: [{ $ref: 'DashboardPermissions' }],
				},
				query_priority: {
					type: 'string',
					nullable: true,
					description: 'The query priority * `normal` * `faster`',
					enum: ['normal', 'faster', null],
				},
			},
			required: ['dashboard_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'DashboardDetailsModel' },
		empty: false,
	}),
	'dataForwarders.create': () => ({
		id: 'dataForwarders.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/forwarding/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['organization_id', 'body', 'organization_id'],
			['provider', 'body', 'provider'],
			['is_enabled', 'body', 'is_enabled'],
			['enroll_new_projects', 'body', 'enroll_new_projects'],
			['config', 'body', 'config'],
			['project_ids', 'body', 'project_ids'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				organization_id: {
					type: 'integer',
					description:
						'The ID of the organization related to the data forwarder.',
				},
				provider: {
					type: 'string',
					description:
						'The provider of the data forwarder. One of "segment", "sqs", or "splunk". * `segment` - Segment * `sqs` - Amazon SQS * `splunk` - Splunk',
					enum: ['segment', 'sqs', 'splunk'],
				},
				is_enabled: {
					type: 'boolean',
					description: 'Whether the data forwarder is enabled.',
				},
				enroll_new_projects: {
					type: 'boolean',
					description:
						"Whether to enroll new projects automatically, after they're created.",
				},
				config: { $ref: 'shared_17b0c9949e' },
				project_ids: {
					type: 'array',
					description:
						'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
					items: { type: 'integer' },
				},
			},
			required: ['organization_id', 'organization_id_or_slug', 'provider'],
		},
		output: { $ref: 'DataForwarderResponse' },
		empty: false,
	}),
	'dataForwarders.delete': () => ({
		id: 'dataForwarders.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/forwarding/{data_forwarder_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['data_forwarder_id', 'path', 'data_forwarder_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				data_forwarder_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the data forwarder you'd like to query.",
				},
			},
			required: ['data_forwarder_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'dataForwarders.list': () => ({
		id: 'dataForwarders.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/forwarding/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['organization_id_or_slug', 'path', 'organization_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'ListDataForwarderResponse' },
		empty: false,
	}),
	'dataForwarders.update': () => ({
		id: 'dataForwarders.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/forwarding/{data_forwarder_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['data_forwarder_id', 'path', 'data_forwarder_id'],
			['organization_id', 'body', 'organization_id'],
			['provider', 'body', 'provider'],
			['is_enabled', 'body', 'is_enabled'],
			['enroll_new_projects', 'body', 'enroll_new_projects'],
			['config', 'body', 'config'],
			['project_ids', 'body', 'project_ids'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				data_forwarder_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the data forwarder you'd like to query.",
				},
				organization_id: {
					type: 'integer',
					description:
						'The ID of the organization related to the data forwarder.',
				},
				provider: {
					type: 'string',
					description:
						'The provider of the data forwarder. One of "segment", "sqs", or "splunk". * `segment` - Segment * `sqs` - Amazon SQS * `splunk` - Splunk',
					enum: ['segment', 'sqs', 'splunk'],
				},
				is_enabled: {
					type: 'boolean',
					description: 'Whether the data forwarder is enabled.',
				},
				enroll_new_projects: {
					type: 'boolean',
					description:
						"Whether to enroll new projects automatically, after they're created.",
				},
				config: { $ref: 'shared_17b0c9949e' },
				project_ids: {
					type: 'array',
					description:
						'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
					items: { type: 'integer' },
				},
			},
			required: [
				'data_forwarder_id',
				'organization_id',
				'organization_id_or_slug',
				'provider',
			],
		},
		output: { $ref: 'DataForwarderResponse' },
		empty: false,
	}),
	'debugFiles.assemble': () => ({
		id: 'debugFiles.assemble',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/difs/assemble/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'AssembleProjectDebugFilesResponse' },
		empty: false,
	}),
	'debugFiles.list': () => ({
		id: 'debugFiles.list',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/dsyms/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['query', 'query', 'query'],
			['debug_id', 'query', 'debug_id'],
			['code_id', 'query', 'code_id'],
			['file_formats', 'query', 'file_formats'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				query: {
					type: 'string',
					description:
						'Substring filter matched against object name, debug ID, code ID, CPU name, and file headers.',
				},
				debug_id: {
					type: 'string',
					description:
						'Filter results to debug information files matching the given debug ID.',
				},
				code_id: {
					type: 'string',
					description:
						'Filter results to debug information files matching the given code ID.',
				},
				file_formats: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'Restrict results to one or more file formats.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListProjectDebugFilesResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'deploys.create': () => ({
		id: 'deploys.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/deploys/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
			['environment', 'body', 'environment'],
			['name', 'body', 'name'],
			['url', 'body', 'url'],
			['dateStarted', 'body', 'dateStarted'],
			['dateFinished', 'body', 'dateFinished'],
			['projects', 'body', 'projects'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				environment: {
					type: 'string',
					description: "The environment you're deploying to",
					maxLength: 64,
				},
				name: {
					type: 'string',
					nullable: true,
					description: 'The optional name of the deploy',
					maxLength: 64,
				},
				url: {
					type: 'string',
					nullable: true,
					description: 'The optional URL that points to the deploy',
				},
				dateStarted: {
					type: 'string',
					nullable: true,
					description:
						'An optional date that indicates when the deploy started',
				},
				dateFinished: {
					type: 'string',
					nullable: true,
					description:
						'An optional date that indicates when the deploy ended. If not provided, the current time is used.',
				},
				projects: {
					type: 'array',
					description:
						"The optional list of project slugs to create a deploy within. If not provided, deploys are created for all of the release's projects.",
					items: { type: 'string' },
				},
			},
			required: ['environment', 'organization_id_or_slug', 'version'],
		},
		output: { $ref: 'DeployResponse' },
		empty: false,
	}),
	'detectors.bulkDelete': () => ({
		id: 'detectors.bulkDelete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/detectors/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['query', 'query', 'query'],
			['sortBy', 'query', 'sortBy'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				query: {
					type: 'string',
					description:
						'An optional search query for filtering monitors. Available fields are: - `name` - `type`: e.g. `error`, `metric_issue`, `issue_stream` - `assignee`: email, username, #team, me, none',
				},
				sortBy: {
					type: 'string',
					description:
						'The property to sort results by. If not specified, the results are sorted by id. Available fields are: - `name` - `id` - `type` - `connectedWorkflows` - `latestGroup` - `openIssues` Prefix with `-` to sort in descending order.',
				},
				id: {
					anyOf: [
						{
							type: 'array',
							items: {
								anyOf: [
									{ type: 'integer' },
									{ type: 'string', pattern: '^-?[0-9]+$' },
								],
							},
						},
						{
							anyOf: [
								{ type: 'integer' },
								{ type: 'string', pattern: '^-?[0-9]+$' },
							],
						},
					],
					description: "The ID of the monitor you'd like to query.",
				},
			},
			required: ['organization_id_or_slug'],
		},
		empty: true,
	}),
	'detectors.bulkUpdate': () => ({
		id: 'detectors.bulkUpdate',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/detectors/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['query', 'query', 'query'],
			['id', 'query', 'id'],
			['enabled', 'body', 'enabled'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				query: {
					type: 'string',
					description:
						'An optional search query for filtering monitors. Available fields are: - `name` - `type`: e.g. `error`, `metric_issue`, `issue_stream` - `assignee`: email, username, #team, me, none',
				},
				id: {
					anyOf: [
						{
							type: 'array',
							items: {
								anyOf: [
									{ type: 'integer' },
									{ type: 'string', pattern: '^-?[0-9]+$' },
								],
							},
						},
						{
							anyOf: [
								{ type: 'integer' },
								{ type: 'string', pattern: '^-?[0-9]+$' },
							],
						},
					],
					description: "The ID of the monitor you'd like to query.",
				},
				enabled: {
					type: 'boolean',
					description: 'Whether to enable or disable the monitors',
				},
			},
			required: ['enabled', 'organization_id_or_slug'],
		},
		output: { $ref: 'ListDetectorSerializerResponse' },
		empty: false,
	}),
	'detectors.create': () => ({
		id: 'detectors.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/projects/{project_id_or_slug}/detectors/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['name', 'body', 'name'],
			['type', 'body', 'type'],
			['workflowIds', 'body', 'workflowIds'],
			['dataSources', 'body', 'dataSources'],
			['config', 'body', 'config'],
			['conditionGroup', 'body', 'conditionGroup'],
			['owner', 'body', 'owner'],
			['description', 'body', 'description'],
			['enabled', 'body', 'enabled'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				name: {
					type: 'string',
					description: 'Name of the monitor.',
					maxLength: 200,
				},
				type: {
					anyOf: [
						{
							type: 'string',
							description: 'The type of monitor - `metric_issue`.',
						},
						{ type: 'string', enum: ['metric_issue'] },
						{ type: 'string', enum: ['monitor_check_in_failure'] },
						{ type: 'string', enum: ['preprod_size_analysis'] },
						{ type: 'string', enum: ['uptime_domain_failure'] },
					],
				},
				workflowIds: {
					type: 'array',
					description:
						"The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
					items: { type: 'integer' },
				},
				dataSources: { $ref: 'shared_d90085094b' },
				config: {
					anyOf: [
						{ $ref: 'shared_b50ecc6b35' },
						{ $ref: 'shared_fa3adab816' },
						{ type: 'object' },
						{ $ref: 'shared_027268a2c3' },
						{ $ref: 'shared_c37790dab7' },
					],
				},
				conditionGroup: {
					anyOf: [{ $ref: 'shared_f18ac7809e' }, { $ref: 'shared_6e1611b6f7' }],
				},
				owner: {
					type: 'string',
					nullable: true,
					description:
						'The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'. **User** ``json "user:123456" `` **Team** ``json "team:456789" ``',
				},
				description: {
					type: 'string',
					nullable: true,
					description:
						'A description of the monitor. Will be used in the resulting issue.',
				},
				enabled: {
					type: 'boolean',
					description: 'Set to False if you want to disable the monitor.',
				},
			},
			required: [
				'name',
				'organization_id_or_slug',
				'project_id_or_slug',
				'type',
			],
		},
		output: { $ref: 'Detector' },
		empty: false,
	}),
	'detectors.delete': () => ({
		id: 'detectors.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/detectors/{detector_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['detector_id', 'path', 'detector_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				detector_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the monitor you'd like to query.",
				},
			},
			required: ['detector_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'detectors.get': () => ({
		id: 'detectors.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/detectors/{detector_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['detector_id', 'path', 'detector_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				detector_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the monitor you'd like to query.",
				},
			},
			required: ['detector_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'Detector' },
		empty: false,
	}),
	'detectors.list': () => ({
		id: 'detectors.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/detectors/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['query', 'query', 'query'],
			['sortBy', 'query', 'sortBy'],
			['id', 'query', 'id'],
			['type', 'query', 'type'],
			['enabled', 'query', 'enabled'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				query: {
					type: 'string',
					description:
						'An optional search query for filtering monitors. Available fields are: - `name` - `type`: e.g. `error`, `metric_issue`, `issue_stream` - `assignee`: email, username, #team, me, none',
				},
				sortBy: {
					type: 'string',
					description:
						'The property to sort results by. If not specified, the results are sorted by id. Available fields are: - `name` - `id` - `type` - `connectedWorkflows` - `latestGroup` - `openIssues` Prefix with `-` to sort in descending order.',
				},
				id: {
					anyOf: [
						{
							type: 'array',
							items: {
								anyOf: [
									{ type: 'integer' },
									{ type: 'string', pattern: '^-?[0-9]+$' },
								],
							},
						},
						{
							anyOf: [
								{ type: 'integer' },
								{ type: 'string', pattern: '^-?[0-9]+$' },
							],
						},
					],
					description: "The ID of the monitor you'd like to query.",
				},
				type: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Filter by monitor type(s). Can be specified multiple times.',
				},
				enabled: {
					type: 'boolean',
					description: 'Filter by whether monitors are enabled.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListDetectorSerializerResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'detectors.update': () => ({
		id: 'detectors.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/detectors/{detector_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['detector_id', 'path', 'detector_id'],
			['name', 'body', 'name'],
			['type', 'body', 'type'],
			['workflowIds', 'body', 'workflowIds'],
			['dataSources', 'body', 'dataSources'],
			['config', 'body', 'config'],
			['conditionGroup', 'body', 'conditionGroup'],
			['owner', 'body', 'owner'],
			['description', 'body', 'description'],
			['enabled', 'body', 'enabled'],
			['fingerprintingRules', 'body', 'fingerprintingRules'],
			['resolveAge', 'body', 'resolveAge'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				detector_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the monitor you'd like to query.",
				},
				name: {
					type: 'string',
					description: 'Name of the monitor.',
					maxLength: 200,
				},
				type: {
					anyOf: [
						{
							type: 'string',
							description: 'The type of monitor - `metric_issue`.',
						},
						{ type: 'string', enum: ['error'] },
						{ type: 'string', enum: ['metric_issue'] },
						{ type: 'string', enum: ['monitor_check_in_failure'] },
						{ type: 'string', enum: ['preprod_size_analysis'] },
						{ type: 'string', enum: ['uptime_domain_failure'] },
					],
				},
				workflowIds: {
					type: 'array',
					description:
						"The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
					items: { type: 'integer' },
				},
				dataSources: { $ref: 'shared_d90085094b' },
				config: {
					anyOf: [
						{ $ref: 'shared_b50ecc6b35' },
						{ type: 'object', additionalProperties: false },
						{ $ref: 'shared_fa3adab816' },
						{ type: 'object' },
						{ $ref: 'shared_027268a2c3' },
						{ $ref: 'shared_c37790dab7' },
					],
				},
				conditionGroup: {
					anyOf: [
						{ $ref: 'shared_f18ac7809e' },
						{ type: 'object', nullable: true, additionalProperties: {} },
						{ $ref: 'shared_6e1611b6f7' },
					],
				},
				owner: {
					type: 'string',
					nullable: true,
					description:
						'The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'. **User** ``json "user:123456" `` **Team** ``json "team:456789" ``',
				},
				description: {
					type: 'string',
					nullable: true,
					description:
						'A description of the monitor. Will be used in the resulting issue.',
				},
				enabled: {
					type: 'boolean',
					description: 'Set to False if you want to disable the monitor.',
				},
				fingerprintingRules: { type: 'string', nullable: true },
				resolveAge: {
					type: 'integer',
					nullable: true,
					description:
						"Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
				},
			},
			required: ['detector_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'Detector' },
		empty: false,
	}),
	'discoverQueries.create': () => ({
		id: 'discoverQueries.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/discover/saved/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['name', 'body', 'name'],
			['projects', 'body', 'projects'],
			['queryDataset', 'body', 'queryDataset'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['range', 'body', 'range'],
			['fields', 'body', 'fields'],
			['orderby', 'body', 'orderby'],
			['rollup', 'body', 'rollup'],
			['aggregations', 'body', 'aggregations'],
			['groupby', 'body', 'groupby'],
			['conditions', 'body', 'conditions'],
			['limit', 'body', 'limit'],
			['version', 'body', 'version'],
			['environment', 'body', 'environment'],
			['query', 'body', 'query'],
			['widths', 'body', 'widths'],
			['yAxis', 'body', 'yAxis'],
			['display', 'body', 'display'],
			['topEvents', 'body', 'topEvents'],
			['interval', 'body', 'interval'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				name: {
					type: 'string',
					description: 'The user-defined saved query name.',
					maxLength: 255,
				},
				projects: {
					type: 'array',
					description: 'The saved projects filter for this query.',
					items: { type: 'integer' },
				},
				queryDataset: {
					type: 'string',
					description:
						'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like` * `discover` * `error-events` * `transaction-like`',
					enum: ['discover', 'error-events', 'transaction-like'],
				},
				start: {
					type: 'string',
					nullable: true,
					description: 'The saved start time for this saved query.',
				},
				end: {
					type: 'string',
					nullable: true,
					description: 'The saved end time for this saved query.',
				},
				range: {
					type: 'string',
					nullable: true,
					description: 'The saved time range period for this saved query.',
				},
				fields: { $ref: 'shared_87877a00f4' },
				orderby: {
					type: 'string',
					nullable: true,
					description:
						'How to order the query results. Must be something in the `field` list, excluding equations.',
				},
				rollup: {
					type: 'integer',
					nullable: true,
					description:
						'Time-bucket granularity in seconds for the saved query.',
				},
				aggregations: {
					type: 'array',
					nullable: true,
					description:
						'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
					items: { type: 'array', items: {} },
				},
				groupby: {
					type: 'array',
					nullable: true,
					description: 'Columns to group results by.',
					items: { type: 'string' },
				},
				conditions: {
					type: 'array',
					nullable: true,
					description:
						'Filter conditions, each as a `[column, operator, value]` triple.',
					items: { type: 'array', items: {} },
				},
				limit: {
					type: 'integer',
					nullable: true,
					description: 'Maximum number of rows to return, from `0` to `1000`.',
					minimum: 0,
					maximum: 1000,
				},
				version: {
					type: 'integer',
					nullable: true,
					description:
						'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
					minimum: 1,
					maximum: 2,
				},
				environment: {
					type: 'array',
					nullable: true,
					description: 'The name of environments to filter by.',
					items: { type: 'string' },
				},
				query: {
					type: 'string',
					nullable: true,
					description:
						'Filters results by using [query syntax](/product/sentry-basics/search/).',
				},
				widths: {
					type: 'array',
					nullable: true,
					description:
						"Rendered column widths, in the same order as the query's fields.",
					items: { type: 'string' },
				},
				yAxis: {
					type: 'array',
					nullable: true,
					description: 'Aggregate functions to be plotted on the chart.',
					items: { type: 'string' },
				},
				display: {
					type: 'string',
					nullable: true,
					description:
						'Visualization type for saved query chart. Allowed values are: - default - previous - top5 - daily - dailytop5 - bar',
				},
				topEvents: {
					type: 'integer',
					nullable: true,
					description: "Number of top events' timeseries to be visualized.",
					minimum: 1,
					maximum: 10,
				},
				interval: {
					type: 'string',
					nullable: true,
					description: 'Resolution of the time series.',
				},
			},
			required: ['name', 'organization_id_or_slug'],
		},
		output: { $ref: 'DiscoverSavedQueryModel' },
		empty: false,
	}),
	'discoverQueries.delete': () => ({
		id: 'discoverQueries.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/discover/saved/{query_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['query_id', 'path', 'query_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				query_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the Discover query you'd like to retrieve.",
				},
			},
			required: ['organization_id_or_slug', 'query_id'],
		},
		empty: true,
	}),
	'discoverQueries.get': () => ({
		id: 'discoverQueries.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/discover/saved/{query_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['query_id', 'path', 'query_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				query_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the Discover query you'd like to retrieve.",
				},
			},
			required: ['organization_id_or_slug', 'query_id'],
		},
		output: { $ref: 'DiscoverSavedQueryModel' },
		empty: false,
	}),
	'discoverQueries.list': () => ({
		id: 'discoverQueries.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/discover/saved/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
			['query', 'query', 'query'],
			['sortBy', 'query', 'sortBy'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				query: {
					type: 'string',
					description:
						"The name of the Discover query you'd like to filter by.",
				},
				sortBy: {
					type: 'string',
					description:
						'The property to sort results by. If not specified, the results are sorted by query name. Available fields are: - `name` - `dateCreated` - `dateUpdated` - `mostPopular` - `recentlyViewed` - `myqueries`',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'DiscoverSavedQueryListResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'discoverQueries.update': () => ({
		id: 'discoverQueries.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/discover/saved/{query_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['query_id', 'path', 'query_id'],
			['name', 'body', 'name'],
			['projects', 'body', 'projects'],
			['queryDataset', 'body', 'queryDataset'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['range', 'body', 'range'],
			['fields', 'body', 'fields'],
			['orderby', 'body', 'orderby'],
			['rollup', 'body', 'rollup'],
			['aggregations', 'body', 'aggregations'],
			['groupby', 'body', 'groupby'],
			['conditions', 'body', 'conditions'],
			['limit', 'body', 'limit'],
			['version', 'body', 'version'],
			['environment', 'body', 'environment'],
			['query', 'body', 'query'],
			['widths', 'body', 'widths'],
			['yAxis', 'body', 'yAxis'],
			['display', 'body', 'display'],
			['topEvents', 'body', 'topEvents'],
			['interval', 'body', 'interval'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				query_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the Discover query you'd like to retrieve.",
				},
				name: {
					type: 'string',
					description: 'The user-defined saved query name.',
					maxLength: 255,
				},
				projects: {
					type: 'array',
					description: 'The saved projects filter for this query.',
					items: { type: 'integer' },
				},
				queryDataset: {
					type: 'string',
					description:
						'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like` * `discover` * `error-events` * `transaction-like`',
					enum: ['discover', 'error-events', 'transaction-like'],
				},
				start: {
					type: 'string',
					nullable: true,
					description: 'The saved start time for this saved query.',
				},
				end: {
					type: 'string',
					nullable: true,
					description: 'The saved end time for this saved query.',
				},
				range: {
					type: 'string',
					nullable: true,
					description: 'The saved time range period for this saved query.',
				},
				fields: { $ref: 'shared_87877a00f4' },
				orderby: {
					type: 'string',
					nullable: true,
					description:
						'How to order the query results. Must be something in the `field` list, excluding equations.',
				},
				rollup: {
					type: 'integer',
					nullable: true,
					description:
						'Time-bucket granularity in seconds for the saved query.',
				},
				aggregations: {
					type: 'array',
					nullable: true,
					description:
						'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
					items: { type: 'array', items: {} },
				},
				groupby: {
					type: 'array',
					nullable: true,
					description: 'Columns to group results by.',
					items: { type: 'string' },
				},
				conditions: {
					type: 'array',
					nullable: true,
					description:
						'Filter conditions, each as a `[column, operator, value]` triple.',
					items: { type: 'array', items: {} },
				},
				limit: {
					type: 'integer',
					nullable: true,
					description: 'Maximum number of rows to return, from `0` to `1000`.',
					minimum: 0,
					maximum: 1000,
				},
				version: {
					type: 'integer',
					nullable: true,
					description:
						'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
					minimum: 1,
					maximum: 2,
				},
				environment: {
					type: 'array',
					nullable: true,
					description: 'The name of environments to filter by.',
					items: { type: 'string' },
				},
				query: {
					type: 'string',
					nullable: true,
					description:
						'Filters results by using [query syntax](/product/sentry-basics/search/).',
				},
				widths: {
					type: 'array',
					nullable: true,
					description:
						"Rendered column widths, in the same order as the query's fields.",
					items: { type: 'string' },
				},
				yAxis: {
					type: 'array',
					nullable: true,
					description: 'Aggregate functions to be plotted on the chart.',
					items: { type: 'string' },
				},
				display: {
					type: 'string',
					nullable: true,
					description:
						'Visualization type for saved query chart. Allowed values are: - default - previous - top5 - daily - dailytop5 - bar',
				},
				topEvents: {
					type: 'integer',
					nullable: true,
					description: "Number of top events' timeseries to be visualized.",
					minimum: 1,
					maximum: 10,
				},
				interval: {
					type: 'string',
					nullable: true,
					description: 'Resolution of the time series.',
				},
			},
			required: ['name', 'organization_id_or_slug', 'query_id'],
		},
		output: { $ref: 'DiscoverSavedQueryModel' },
		empty: false,
	}),
	'environments.bulkUpdate': () => ({
		id: 'environments.bulkUpdate',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['environmentNames', 'body', 'environmentNames'],
			['isHidden', 'body', 'isHidden'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				environmentNames: {
					type: 'array',
					description: 'List of environment names to update. Maximum 1000.',
					maxItems: 1000,
					items: { type: 'string' },
				},
				isHidden: {
					type: 'boolean',
					description:
						'Specify `true` to hide or `false` to show the specified environments.',
				},
			},
			required: [
				'environmentNames',
				'isHidden',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'BulkUpdateProjectEnvironments' },
		empty: false,
	}),
	'environments.get': () => ({
		id: 'environments.get',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/{environment}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['environment', 'path', 'environment'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				environment: {
					type: 'string',
					description: 'The name of the environment.',
				},
			},
			required: [
				'environment',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'EnvironmentProject' },
		empty: false,
	}),
	'environments.list': () => ({
		id: 'environments.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/environments/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['visibility', 'query', 'visibility'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				visibility: {
					type: 'string',
					enum: ['all', 'hidden', 'visible'],
					minLength: 1,
					description:
						'The visibility of the environments to filter by. Defaults to `visible`. * `all` * `hidden` * `visible`',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationEnvironmentResponse' },
		empty: false,
	}),
	'environments.listForProject': () => ({
		id: 'environments.listForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['visibility', 'query', 'visibility'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				visibility: {
					type: 'string',
					enum: ['all', 'hidden', 'visible'],
					minLength: 1,
					description:
						'The visibility of the environments to filter by. Defaults to `visible`. * `all` * `hidden` * `visible`',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'BulkUpdateProjectEnvironments' },
		empty: false,
	}),
	'environments.update': () => ({
		id: 'environments.update',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/{environment}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['environment', 'path', 'environment'],
			['isHidden', 'body', 'isHidden'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				environment: {
					type: 'string',
					description: 'The name of the environment.',
				},
				isHidden: {
					type: 'boolean',
					description:
						'Specify `true` to make the environment visible or `false` to make the environment hidden.',
				},
			},
			required: [
				'environment',
				'isHidden',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'EnvironmentProject' },
		empty: false,
	}),
	'events.getAttachment': () => ({
		id: 'events.getAttachment',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/attachments/{attachment_id}/',
		auth: 'token',
		request: 'none',
		response: 'jsonOrFile',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['event_id', 'path', 'event_id'],
			['attachment_id', 'path', 'attachment_id'],
			['download', 'query', 'download'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				event_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						'The ID of the event. It is a 32-character hexadecimal string as reported by the client.',
				},
				attachment_id: {
					type: 'string',
					description:
						'The numeric ID of the attachment, as returned from the attachments list endpoint.',
				},
				download: {
					type: 'string',
					description:
						'If this parameter is present, the response will be a binary file download instead of JSON metadata. The value does not matter — any value (including empty) triggers the download. Depending on where the attachment is stored, the response may be a redirect to the storage service, so clients must follow redirects.',
				},
			},
			required: [
				'attachment_id',
				'event_id',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'EventAttachmentDetailsResponse' },
		empty: false,
	}),
	'events.getSourceMapDebug': () => ({
		id: 'events.getSourceMapDebug',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/source-map-debug/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['event_id', 'path', 'event_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				event_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						'The ID of the event. It is a 32-character hexadecimal string as reported by the client.',
				},
			},
			required: ['event_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'SourceMapDebug' },
		empty: false,
	}),
	'events.listAttachments': () => ({
		id: 'events.listAttachments',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/attachments/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['event_id', 'path', 'event_id'],
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				event_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						'The ID of the event. It is a 32-character hexadecimal string as reported by the client.',
				},
				query: {
					type: 'string',
					description:
						'Filter the attachments by name (substring match) or by attachment kind. Use `is:screenshot` to restrict the results to screenshot attachments.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['event_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListEventAttachmentsResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'events.query': () => ({
		id: 'events.query',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/events/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['field', 'query', 'field'],
			['dataset', 'query', 'dataset'],
			['end', 'query', 'end'],
			['environment', 'query', 'environment'],
			['referrer', 'query', 'referrer'],
			['project', 'query', 'project'],
			['start', 'query', 'start'],
			['statsPeriod', 'query', 'statsPeriod'],
			['per_page', 'query', 'per_page'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['allowAggregateConditions', 'query', 'allowAggregateConditions'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				field: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'The fields, functions, or equations to request for the query. At most 20 fields can be selected per request. Each field can be one of the following types: - A built-in key field. See possible fields in the [properties table](/concepts/search/searchable-properties/), under any field that matches the dataset passed to the dataset parameter - example: `field=transaction` - A tag. Tags should use...',
				},
				dataset: { $ref: 'shared_002dbc6099' },
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				referrer: {
					type: 'string',
					description:
						'Internal referrer identifier used for query tracing. Most clients can omit this.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
				query: { $ref: 'shared_901b327098' },
				sort: {
					type: 'string',
					description:
						'What to order the results of the query by. Must be something in the `field` list, excluding equations.',
				},
				allowAggregateConditions: {
					type: 'boolean',
					description:
						'If false, aggregate conditions in the query string are disallowed. Defaults to true.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['dataset', 'field', 'organization_id_or_slug'],
		},
		output: {
			allOf: [
				{ $ref: 'OrganizationEventsResponseDict' },
				{ $ref: 'shared_3111ede174' },
			],
		},
		empty: false,
	}),
	'events.queryTimeseries': () => ({
		id: 'events.queryTimeseries',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/events-timeseries/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['dataset', 'query', 'dataset'],
			['end', 'query', 'end'],
			['environment', 'query', 'environment'],
			['project', 'query', 'project'],
			['start', 'query', 'start'],
			['statsPeriod', 'query', 'statsPeriod'],
			['topEvents', 'query', 'topEvents'],
			['comparisonDelta', 'query', 'comparisonDelta'],
			['interval', 'query', 'interval'],
			['sort', 'query', 'sort'],
			['groupBy', 'query', 'groupBy'],
			['yAxis', 'query', 'yAxis'],
			['transformations_0', 'query', 'transformations[0]'],
			['query', 'query', 'query'],
			[
				'disableAggregateExtrapolation',
				'query',
				'disableAggregateExtrapolation',
			],
			['preventMetricAggregates', 'query', 'preventMetricAggregates'],
			['excludeOther', 'query', 'excludeOther'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				dataset: { $ref: 'shared_002dbc6099' },
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				topEvents: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'The number of top event results to return, must be between 1 and 10. When TopEvents is passed, both sort and groupBy are required parameters',
				},
				comparisonDelta: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'The delta in seconds to return additional offset timeseries by',
				},
				interval: { $ref: 'shared_dc57ce2a79' },
				sort: {
					type: 'string',
					description:
						'What to order the results of the query by. Must be something in the `field` list, excluding equations.',
				},
				groupBy: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'List of fields to group by, *Required* for topEvents queries as this and sort determine what the top events are',
				},
				yAxis: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'The aggregate fields to create timeseries for, defaults to `count()` when not included. Pass the parameter more than once to get a timeseries for each aggregate, for example `?yAxis=count()&yAxis=p95(span.duration)`. - `count()` - Total count of events over the period. - `avg(field)` - Average value of the field over the period. - `pXX(field)` - Percentile value of the field over the period....',
				},
				transformations_0: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Ordered transformations for a zero-based `yAxis` position. Replace `0` with the target axis index. Repeat the indexed key for each operation, for example `transformations[0]=fill(locf)&transformations[0]=smooth(sma,3)`. Each axis accepts at most one fill and one smooth operation, in execution order. Fill modes are `locf`, `zero`, and `linear`. Smoothing modes are `sma`, `ema`, and `asap`. Omit...',
				},
				query: { $ref: 'shared_901b327098' },
				disableAggregateExtrapolation: {
					type: 'string',
					enum: ['0', '1'],
					description:
						'Whether to disable the use of extrapolation and return the sampled values, due to sampling the number returned may be less than the actual values sent to Sentry',
				},
				preventMetricAggregates: {
					type: 'string',
					enum: ['0', '1'],
					description:
						'Whether to throw an error when aggregates are passed in the query or groupBy',
				},
				excludeOther: {
					type: 'string',
					enum: ['0', '1'],
					description:
						"Only applicable with TopEvents, whether to include the 'other' timeseries which represents all the events that aren't in the top groups.",
				},
			},
			required: ['dataset', 'organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationEventsTimeseriesResponse' },
		empty: false,
	}),
	'events.resolveId': () => ({
		id: 'events.resolveId',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/eventids/{event_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['event_id', 'path', 'event_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				event_id: { type: 'string', description: 'The event ID to look up.' },
			},
			required: ['event_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'EventIdLookupResponse' },
		empty: false,
	}),
	'explore.starServiceSpan': () => ({
		id: 'explore.starServiceSpan',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/starred-service-spans/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['service_span', 'body', 'service_span'],
			['project_id', 'body', 'project_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				service_span: {
					type: 'string',
					description: 'The name of the service span to star or unstar.',
				},
				project_id: {
					type: 'integer',
					description: 'The ID of the project the service span belongs to.',
					minimum: 1,
				},
			},
			required: ['organization_id_or_slug', 'project_id', 'service_span'],
		},
		empty: true,
	}),
	'explore.unstarServiceSpan': () => ({
		id: 'explore.unstarServiceSpan',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/starred-service-spans/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['service_span', 'query', 'service_span'],
			['project_id', 'query', 'project_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				service_span: {
					type: 'string',
					description: 'The name of the service span to unstar.',
				},
				project_id: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'The ID of the project the service span belongs to.',
				},
			},
			required: ['organization_id_or_slug', 'project_id', 'service_span'],
		},
		empty: true,
	}),
	'externalTeams.create': () => ({
		id: 'externalTeams.create',
		method: 'POST',
		path: '/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
			['team_id', 'body', 'team_id'],
			['external_name', 'body', 'external_name'],
			['provider', 'body', 'provider'],
			['integration_id', 'body', 'integration_id'],
			['external_id', 'body', 'external_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
				team_id: {
					type: 'integer',
					description: 'ID of the Sentry team to link to the external team.',
				},
				external_name: {
					type: 'string',
					description: 'The associated name for the provider.',
				},
				provider: { $ref: 'shared_2595f2cfea' },
				integration_id: { type: 'integer', description: 'The Integration ID.' },
				external_id: {
					type: 'string',
					nullable: true,
					description: 'The associated user ID for provider.',
				},
			},
			required: [
				'external_name',
				'integration_id',
				'organization_id_or_slug',
				'provider',
				'team_id',
				'team_id_or_slug',
			],
		},
		output: { $ref: 'ExternalActor' },
		empty: false,
	}),
	'externalTeams.delete': () => ({
		id: 'externalTeams.delete',
		method: 'DELETE',
		path: '/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/{external_team_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
			['external_team_id', 'path', 'external_team_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
				external_team_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The ID of the external team object. This is returned when creating an external team.',
				},
			},
			required: [
				'external_team_id',
				'organization_id_or_slug',
				'team_id_or_slug',
			],
		},
		empty: true,
	}),
	'externalTeams.update': () => ({
		id: 'externalTeams.update',
		method: 'PUT',
		path: '/teams/{organization_id_or_slug}/{team_id_or_slug}/external-teams/{external_team_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
			['external_team_id', 'path', 'external_team_id'],
			['team_id', 'body', 'team_id'],
			['external_name', 'body', 'external_name'],
			['provider', 'body', 'provider'],
			['integration_id', 'body', 'integration_id'],
			['external_id', 'body', 'external_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
				external_team_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The ID of the external team object. This is returned when creating an external team.',
				},
				team_id: {
					type: 'integer',
					description: 'ID of the Sentry team to link to the external team.',
				},
				external_name: {
					type: 'string',
					description: 'The associated name for the provider.',
				},
				provider: { $ref: 'shared_2595f2cfea' },
				integration_id: { type: 'integer', description: 'The Integration ID.' },
				external_id: {
					type: 'string',
					nullable: true,
					description: 'The associated user ID for provider.',
				},
			},
			required: [
				'external_name',
				'external_team_id',
				'integration_id',
				'organization_id_or_slug',
				'provider',
				'team_id',
				'team_id_or_slug',
			],
		},
		output: { $ref: 'ExternalActor' },
		empty: false,
	}),
	'externalUsers.create': () => ({
		id: 'externalUsers.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/external-users/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['user_id', 'body', 'user_id'],
			['external_name', 'body', 'external_name'],
			['provider', 'body', 'provider'],
			['integration_id', 'body', 'integration_id'],
			['external_id', 'body', 'external_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				user_id: { type: 'integer', description: 'The user ID in Sentry.' },
				external_name: {
					type: 'string',
					description: 'The associated name for the provider.',
				},
				provider: { $ref: 'shared_2595f2cfea' },
				integration_id: { type: 'integer', description: 'The Integration ID.' },
				external_id: {
					type: 'string',
					nullable: true,
					description: 'The associated user ID for provider.',
				},
			},
			required: [
				'external_name',
				'integration_id',
				'organization_id_or_slug',
				'provider',
				'user_id',
			],
		},
		output: { $ref: 'ExternalActor' },
		empty: false,
	}),
	'externalUsers.delete': () => ({
		id: 'externalUsers.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/external-users/{external_user_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['external_user_id', 'path', 'external_user_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				external_user_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The ID of the external user object. This is returned when creating an external user.',
				},
			},
			required: ['external_user_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'externalUsers.update': () => ({
		id: 'externalUsers.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/external-users/{external_user_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['external_user_id', 'path', 'external_user_id'],
			['user_id', 'body', 'user_id'],
			['external_name', 'body', 'external_name'],
			['provider', 'body', 'provider'],
			['integration_id', 'body', 'integration_id'],
			['external_id', 'body', 'external_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				external_user_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The ID of the external user object. This is returned when creating an external user.',
				},
				user_id: { type: 'integer', description: 'The user ID in Sentry.' },
				external_name: {
					type: 'string',
					description: 'The associated name for the provider.',
				},
				provider: { $ref: 'shared_2595f2cfea' },
				integration_id: { type: 'integer', description: 'The Integration ID.' },
				external_id: {
					type: 'string',
					nullable: true,
					description: 'The associated user ID for provider.',
				},
			},
			required: [
				'external_name',
				'external_user_id',
				'integration_id',
				'organization_id_or_slug',
				'provider',
				'user_id',
			],
		},
		output: { $ref: 'ExternalActor' },
		empty: false,
	}),
	'flags.getLog': () => ({
		id: 'flags.getLog',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/flags/logs/{flag_log_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['flag_log_id', 'path', 'flag_log_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				flag_log_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the flag log entry you'd like to retrieve.",
				},
			},
			required: ['flag_log_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'GetFlagLogResponse' },
		empty: false,
	}),
	'flags.listLogs': () => ({
		id: 'flags.listLogs',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/flags/logs/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['statsPeriod', 'query', 'statsPeriod'],
			['statsPeriodStart', 'query', 'statsPeriodStart'],
			['statsPeriodEnd', 'query', 'statsPeriodEnd'],
			['flag', 'query', 'flag'],
			['provider', 'query', 'provider'],
			['sort', 'query', 'sort'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				statsPeriodStart: {
					type: 'string',
					description:
						'How long ago the query period starts, in the same format as `statsPeriod`. Must be sent with `statsPeriodEnd`, and is ignored when `statsPeriod` is sent.',
				},
				statsPeriodEnd: {
					type: 'string',
					description:
						'How long ago the query period ends, in the same format as `statsPeriod`. Must be sent with `statsPeriodStart`, and is ignored when `statsPeriod` is sent.',
				},
				flag: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'The name of a feature flag to filter by. Repeat the parameter to match multiple flags.',
				},
				provider: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'flagpole',
									'generic',
									'launchdarkly',
									'statsig',
									'unknown',
									'unleash',
								],
							},
						},
						{
							type: 'string',
							enum: [
								'flagpole',
								'generic',
								'launchdarkly',
								'statsig',
								'unknown',
								'unleash',
							],
						},
					],
					description:
						'The flag provider to filter by. Use `unknown` to match logs without a provider. Repeat the parameter to match multiple providers.',
				},
				sort: {
					type: 'string',
					description:
						'The field to sort results by. Available fields are: - `action` - `createdAt` - `createdBy` - `createdByType` - `flag` - `provider` Prefix with `-` to sort in descending order.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			allOf: [{ $ref: 'ListFlagLogsResponse' }, { $ref: 'shared_3111ede174' }],
		},
		empty: false,
	}),
	'inboundFilters.list': () => ({
		id: 'inboundFilters.list',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/filters/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'ProjectFilterResponse' },
		empty: false,
	}),
	'inboundFilters.update': () => ({
		id: 'inboundFilters.update',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/filters/{filter_id}/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['filter_id', 'path', 'filter_id'],
			['active', 'body', 'active'],
			['subfilters', 'body', 'subfilters'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				filter_id: {
					type: 'string',
					description:
						'The type of filter toggle to update. The options are: - `browser-extensions` - Filter out errors known to be caused by browser extensions. - `localhost` - Filter out events coming from localhost. This applies to both IPv4 (`127.0.0.1`) and IPv6 (`::1`) addresses. - `filtered-transaction` - Filter out transactions for healthcheck and ping endpoints. - `web-crawlers` - Filter out known web...',
				},
				active: {
					type: 'boolean',
					description:
						'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
				},
				subfilters: {
					type: 'array',
					description:
						'Specifies which legacy browser filters should be active. Anything excluded from the list will be disabled. The options are: - `ie` - Internet Explorer Version 11 and lower - `edge` - Edge Version 110 and lower - `safari` - Safari Version 15 and lower - `firefox` - Firefox Version 110 and lower - `chrome` - Chrome Version 110 and lower - `opera` - Opera Version 99 and lower - `android` -...',
					items: {
						type: 'string',
						description:
							'* `ie` * `edge` * `safari` * `firefox` * `chrome` * `opera` * `android` * `opera_mini` * `ie_pre_9` * `ie9` * `ie10` * `ie11` * `opera_pre_15` * `android_pre_4` * `safari_pre_6` * `opera_mini_pre_8` * `edge_pre_79`',
						enum: [
							'ie',
							'edge',
							'safari',
							'firefox',
							'chrome',
							'opera',
							'android',
							'opera_mini',
							'ie_pre_9',
							'ie9',
							'ie10',
							'ie11',
							'opera_pre_15',
							'android_pre_4',
							'safari_pre_6',
							'opera_mini_pre_8',
							'edge_pre_79',
						],
					},
				},
			},
			required: ['filter_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		empty: true,
	}),
	'integrations.delete': () => ({
		id: 'integrations.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/integrations/{integration_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['integration_id', 'path', 'integration_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
			},
			required: ['integration_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'integrations.get': () => ({
		id: 'integrations.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/integrations/{integration_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['integration_id', 'path', 'integration_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
			},
			required: ['integration_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationIntegrationResponse' },
		empty: false,
	}),
	'integrations.list': () => ({
		id: 'integrations.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/integrations/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['providerKey', 'query', 'providerKey'],
			['features', 'query', 'features'],
			['includeConfig', 'query', 'includeConfig'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				providerKey: {
					type: 'string',
					description:
						'Specific integration provider to filter by such as `slack`. See our [Integrations Documentation](/product/integrations/) for an updated list of providers.',
				},
				features: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Integration features to filter by. See our [Integrations Documentation](/product/integrations/) for an updated list of features. Current available ones are: - `alert-rule` - `chat-unfurl` - `codeowners` - `commits` - `data-forwarding` - `deployment` - `enterprise-alert-rule` - `enterprise-incident-management` - `incident-management` - `issue-basic` - `issue-sync` - `mobile` - `serverless` -...',
				},
				includeConfig: {
					type: 'boolean',
					description:
						'Specify `True` to fetch third-party integration configurations. Note that this can add several seconds to the response time.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListOrganizationIntegrationResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'integrations.listChannels': () => ({
		id: 'integrations.listChannels',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/integrations/{integration_id}/channels/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['integration_id', 'path', 'integration_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
			},
			required: ['integration_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'IntegrationChannelsResponse' },
		empty: false,
	}),
	'integrations.listProviders': () => ({
		id: 'integrations.listProviders',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/config/integrations/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['providerKey', 'query', 'providerKey'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				providerKey: {
					type: 'string',
					description:
						'Specific integration provider to filter by such as `slack`. See our [Integrations Documentation](/product/integrations/) for an updated list of providers.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationConfigIntegrationsEndpointResponse' },
		empty: false,
	}),
	'integrations.listRepositories': () => ({
		id: 'integrations.listRepositories',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/integrations/{integration_id}/repos/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['integration_id', 'path', 'integration_id'],
			['search', 'query', 'search'],
			['installableOnly', 'query', 'installableOnly'],
			['accessibleOnly', 'query', 'accessibleOnly'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
				search: {
					type: 'string',
					description: 'Repository name to search for.',
				},
				installableOnly: {
					type: 'boolean',
					description:
						'Only return repositories that are not already installed in Sentry.',
				},
				accessibleOnly: {
					type: 'boolean',
					description:
						'Only search repositories accessible to the integration installation.',
				},
			},
			required: ['integration_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'IntegrationRepositoriesResponse' },
		empty: false,
	}),
	'integrations.validateChannel': () => ({
		id: 'integrations.validateChannel',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/integrations/{integration_id}/channel-validate/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['integration_id', 'path', 'integration_id'],
			['channel', 'query', 'channel'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
				channel: { type: 'string', minLength: 1 },
			},
			required: ['channel', 'integration_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'IntegrationChannelValidationResponse' },
		empty: false,
	}),
	'issueViews.create': () => ({
		id: 'issueViews.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/group-search-views/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['name', 'body', 'name'],
			['query', 'body', 'query'],
			['projects', 'body', 'projects'],
			['environments', 'body', 'environments'],
			['timeFilters', 'body', 'timeFilters'],
			['querySort', 'body', 'querySort'],
			['starred', 'body', 'starred'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				name: { type: 'string', description: 'The name of the issue view.' },
				query: {
					type: 'string',
					description:
						'The issue search query. Issue search does not support the `AND`/`OR` boolean operators or parenthesized boolean groups. To match any of several values, use the list form instead: `issue:[PROJ-AB1, PROJ-CD2]`, `issue.priority:[high, medium]`.',
				},
				projects: {
					type: 'array',
					description:
						'The project IDs included in the view. Use `-1` to include all projects.',
					items: { type: 'integer' },
				},
				environments: {
					type: 'array',
					description:
						'The environment names included in the view. An empty list includes all environments.',
					items: { type: 'string' },
				},
				timeFilters: {
					description: 'The time range for the view.',
					allOf: [{ $ref: 'GroupSearchViewTimeFilters' }],
				},
				querySort: {
					type: 'string',
					description:
						'How to sort issues in the view. * `date` - Last Seen * `new` - First Seen * `trends` - Trends * `freq` - Events * `user` - Users * `inbox` - Date Added * `recommended` - Recommended',
					enum: [
						'date',
						'new',
						'trends',
						'freq',
						'user',
						'inbox',
						'recommended',
					],
				},
				starred: {
					type: 'boolean',
					description: 'Whether to star the issue view for the current user.',
				},
			},
			required: [
				'environments',
				'name',
				'organization_id_or_slug',
				'projects',
				'query',
				'timeFilters',
			],
		},
		output: { $ref: 'OrganizationIssueView' },
		empty: false,
	}),
	'issueViews.list': () => ({
		id: 'issueViews.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/group-search-views/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['createdBy', 'query', 'createdBy'],
			['sort', 'query', 'sort'],
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				createdBy: {
					type: 'string',
					enum: ['me', 'others'],
					minLength: 1,
					description:
						'Whether to return issue views created by the current user or other members. * `me` * `others`',
				},
				sort: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								description:
									'* `popularity` * `-popularity` * `visited` * `-visited` * `name` * `-name` * `created` * `-created`',
								enum: [
									'popularity',
									'-popularity',
									'visited',
									'-visited',
									'name',
									'-name',
									'created',
									'-created',
								],
							},
						},
						{
							type: 'string',
							description:
								'* `popularity` * `-popularity` * `visited` * `-visited` * `name` * `-name` * `created` * `-created`',
							enum: [
								'popularity',
								'-popularity',
								'visited',
								'-visited',
								'name',
								'-name',
								'created',
								'-created',
							],
						},
					],
					description:
						'The fields used to sort issue views, in order of precedence.',
				},
				query: {
					type: 'string',
					minLength: 1,
					description:
						'A case-insensitive search against issue view names and queries.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'OrganizationIssueViewList' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'issues.bulkDelete': () => ({
		id: 'issues.bulkDelete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/issues/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['environment', 'query', 'environment'],
			['project', 'query', 'project'],
			['id', 'query', 'id'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				id: {
					anyOf: [
						{
							type: 'array',
							items: {
								anyOf: [
									{ type: 'integer' },
									{ type: 'string', pattern: '^-?[0-9]+$' },
								],
							},
						},
						{
							anyOf: [
								{ type: 'integer' },
								{ type: 'string', pattern: '^-?[0-9]+$' },
							],
						},
					],
					description:
						'The list of issue IDs to be removed. If not provided, it will attempt to remove the first 1000 issues.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				query: {
					type: 'string',
					description:
						'An optional search query for filtering issues. A default query will apply if no query is set. For all results use this parameter with an empty string.',
				},
				sort: { $ref: 'shared_7ed221c2b3' },
			},
			required: ['organization_id_or_slug'],
		},
		empty: true,
	}),
	'issues.bulkDeleteForProject': () => ({
		id: 'issues.bulkDeleteForProject',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['id', 'query', 'id'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the issues belong to.',
				},
				project_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the project the issues belong to.',
				},
				id: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'A list of IDs of the issues to be removed. This parameter shall be repeated for each issue, e.g. `?id=1&id=2&id=3`. If this parameter is not provided, it will attempt to remove the first 1000 issues.',
				},
				query: {
					type: 'string',
					description:
						'An optional Sentry structured search query that selects the issues to remove when `id` is not provided. If not provided an implied `"is:unresolved"` is assumed. Use `is:` (e.g. `is:resolved`) to limit it to issues with that status.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		empty: true,
	}),
};
