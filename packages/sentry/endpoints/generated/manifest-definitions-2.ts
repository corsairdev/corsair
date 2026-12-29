// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData2: Record<string, () => unknown> = {
	ProjectWithTeam: () => ({
		type: 'object',
		required: [
			'access',
			'avatar',
			'color',
			'dateCreated',
			'features',
			'firstEvent',
			'firstTransactionEvent',
			'hasAccess',
			'hasFeedbacks',
			'hasFlags',
			'hasInsightsAgentMonitoring',
			'hasInsightsAppStart',
			'hasInsightsAssets',
			'hasInsightsCaches',
			'hasInsightsDb',
			'hasInsightsHttp',
			'hasInsightsMCP',
			'hasInsightsQueues',
			'hasInsightsScreenLoad',
			'hasInsightsVitals',
			'hasLogs',
			'hasMinifiedStackTrace',
			'hasMonitors',
			'hasNewFeedbacks',
			'hasProfiles',
			'hasReplays',
			'hasSessions',
			'hasTraceMetrics',
			'id',
			'isBookmarked',
			'isInternal',
			'isMember',
			'isPublic',
			'name',
			'platform',
			'slug',
			'status',
			'teams',
		],
		properties: {
			stats: { $ref: 'shared_1facdc9ad1' },
			transactionStats: {
				type: 'array',
				description:
					'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
				items: {
					type: 'array',
					minLength: 2,
					maxLength: 2,
					items: { type: 'integer' },
				},
			},
			sessionStats: { $ref: 'shared_a4b9c754f9' },
			id: {
				type: 'string',
				description: 'ID of the project',
				pattern: '^[0-9]+$',
			},
			slug: {
				type: 'string',
				description: 'Slug of the project',
				pattern: '^[-a-zA-Z0-9_]+$',
			},
			name: { type: 'string', description: 'Name of the project' },
			platform: {
				type: 'string',
				nullable: true,
				description: 'Platform of the project',
			},
			dateCreated: {
				type: 'string',
				description: 'When the project was created (ISO 8601)',
			},
			isBookmarked: {
				type: 'boolean',
				description: 'Whether the requesting user bookmarked the project',
			},
			isMember: {
				type: 'boolean',
				description:
					'Whether the requesting user is a member of a team with access to the project',
			},
			features: {
				type: 'array',
				description: 'Features enabled for the project',
				items: { type: 'string' },
			},
			firstEvent: {
				type: 'string',
				nullable: true,
				description: 'When the project received its first event (ISO 8601)',
			},
			firstTransactionEvent: {
				type: 'boolean',
				description: 'Whether the project has sent transactions',
			},
			access: {
				type: 'array',
				description:
					'Scopes the requesting user has on the project through team membership and organization role',
				items: { type: 'string' },
			},
			hasAccess: {
				type: 'boolean',
				description: 'Whether the requesting user has access to the project',
			},
			hasFeedbacks: {
				type: 'boolean',
				description: 'Whether the project has sent user feedback',
			},
			hasFlags: {
				type: 'boolean',
				description: 'Whether the project has sent feature flags',
			},
			hasMinifiedStackTrace: {
				type: 'boolean',
				description:
					'Whether the project has sent an event with a minified stack trace',
			},
			hasMonitors: {
				type: 'boolean',
				description: 'Whether the project has cron monitors',
			},
			hasNewFeedbacks: {
				type: 'boolean',
				description:
					'Whether the project has sent user feedback from the user feedback widget',
			},
			hasProfiles: {
				type: 'boolean',
				description: 'Whether the project has sent profiles',
			},
			hasReplays: {
				type: 'boolean',
				description: 'Whether the project has sent replays',
			},
			hasSessions: {
				type: 'boolean',
				description: 'Whether the project has sent sessions',
			},
			hasInsightsHttp: {
				type: 'boolean',
				description:
					'Whether the project has sent HTTP request spans used by Insights',
			},
			hasInsightsDb: {
				type: 'boolean',
				description:
					'Whether the project has sent database spans used by Insights',
			},
			hasInsightsAssets: {
				type: 'boolean',
				description:
					'Whether the project has sent asset spans used by Insights',
			},
			hasInsightsAppStart: {
				type: 'boolean',
				description:
					'Whether the project has sent app start spans used by Insights',
			},
			hasInsightsScreenLoad: {
				type: 'boolean',
				description:
					'Whether the project has sent screen load spans used by Insights',
			},
			hasInsightsVitals: {
				type: 'boolean',
				description:
					'Whether the project has sent web vitals spans used by Insights',
			},
			hasInsightsCaches: {
				type: 'boolean',
				description:
					'Whether the project has sent cache spans used by Insights',
			},
			hasInsightsQueues: {
				type: 'boolean',
				description:
					'Whether the project has sent queue spans used by Insights',
			},
			hasInsightsAgentMonitoring: {
				type: 'boolean',
				description:
					'Whether the project has sent AI agent spans used by Insights',
			},
			hasInsightsMCP: {
				type: 'boolean',
				description: 'Whether the project has sent MCP spans used by Insights',
			},
			hasLogs: {
				type: 'boolean',
				description:
					'Whether the project has sent logs. Always true outside sentry.io',
			},
			hasTraceMetrics: {
				type: 'boolean',
				description:
					'Whether the project has sent trace metrics. Always true outside sentry.io',
			},
			isInternal: {
				type: 'boolean',
				description:
					"Whether this is the Sentry install's own internal project",
			},
			isPublic: {
				type: 'boolean',
				description: 'Whether the project is public',
			},
			avatar: { $ref: 'shared_79dc882322' },
			color: {
				type: 'string',
				description:
					'Hex color code for the project, derived from its slug unless set explicitly',
			},
			status: {
				type: 'string',
				description: 'Status of the project: active, deleted, or unknown',
			},
			team: {
				type: 'object',
				description: 'First team with access to the project; use teams instead',
				required: ['id', 'name', 'slug'],
				properties: {
					id: {
						type: 'string',
						description: 'ID of the team',
						pattern: '^[0-9]+$',
					},
					name: { type: 'string', description: 'Name of the team' },
					slug: {
						type: 'string',
						description: 'Slug of the team',
						pattern: '^[-a-zA-Z0-9_]+$',
					},
				},
			},
			teams: { $ref: 'shared_8043f4f9a0' },
		},
	}),
	RateLimit: () => ({
		type: 'object',
		description:
			'Applies a rate limit to cap the number of errors accepted during a given time window. To disable entirely set `rateLimit` to null. ``json { "rateLimit": { "window": 7200, // time in seconds "count": 1000 // error cap } } ``',
		properties: {
			count: { type: 'integer', nullable: true, minimum: 0 },
			window: { type: 'integer', nullable: true, minimum: 0, maximum: 86400 },
		},
	}),
	ReleaseFileResponse: () => ({
		type: 'object',
		required: ['dateCreated', 'dist', 'headers', 'id', 'name', 'sha1', 'size'],
		properties: {
			id: {
				description:
					'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
				anyOf: [
					{ type: 'string' },
					{ type: 'string', format: 'binary' },
					{ type: 'null' },
				],
			},
			name: {
				type: 'string',
				description: 'Name of the file, usually its URL',
			},
			dist: {
				type: 'string',
				nullable: true,
				description: 'Name of the distribution the file belongs to',
			},
			headers: {
				type: 'object',
				description:
					'HTTP headers stored with the file, such as Content-Type and Sourcemap',
				additionalProperties: { type: 'string' },
			},
			size: {
				type: 'integer',
				nullable: true,
				description: 'Size of the file in bytes',
			},
			sha1: {
				type: 'string',
				nullable: true,
				description: 'SHA-1 checksum of the file',
			},
			dateCreated: {
				type: 'string',
				description: 'When the file was uploaded (ISO 8601)',
			},
		},
	}),
	ReleaseThresholdStatusResponse: () => ({
		type: 'object',
		additionalProperties: {
			type: 'array',
			items: {
				type: 'object',
				required: [
					'end',
					'is_healthy',
					'key',
					'metric_value',
					'project_id',
					'project_slug',
					'start',
				],
				properties: {
					id: { type: 'string', description: 'ID of the threshold' },
					date_added: {
						type: 'string',
						description: 'When the threshold was created (ISO 8601)',
					},
					environment: {
						type: 'object',
						nullable: true,
						description:
							'Environment the threshold applies to. Null for all environments',
						required: ['id', 'name'],
						properties: {
							id: {
								type: 'string',
								description: 'ID of the environment',
								pattern: '^[0-9]+$',
							},
							name: { type: 'string', description: 'Name of the environment' },
						},
					},
					project: {
						type: 'object',
						description: 'Project the threshold applies to',
						required: [
							'access',
							'avatar',
							'color',
							'dateCreated',
							'features',
							'firstEvent',
							'firstTransactionEvent',
							'hasAccess',
							'hasFeedbacks',
							'hasFlags',
							'hasInsightsAgentMonitoring',
							'hasInsightsAppStart',
							'hasInsightsAssets',
							'hasInsightsCaches',
							'hasInsightsDb',
							'hasInsightsHttp',
							'hasInsightsMCP',
							'hasInsightsQueues',
							'hasInsightsScreenLoad',
							'hasInsightsVitals',
							'hasLogs',
							'hasMinifiedStackTrace',
							'hasMonitors',
							'hasNewFeedbacks',
							'hasProfiles',
							'hasReplays',
							'hasSessions',
							'hasTraceMetrics',
							'id',
							'isBookmarked',
							'isInternal',
							'isMember',
							'isPublic',
							'name',
							'platform',
							'slug',
							'status',
						],
						properties: {
							stats: { $ref: 'shared_1facdc9ad1' },
							transactionStats: {
								type: 'array',
								description:
									'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
								items: {
									type: 'array',
									minLength: 2,
									maxLength: 2,
									items: { type: 'integer' },
								},
							},
							sessionStats: { $ref: 'shared_a4b9c754f9' },
							id: {
								type: 'string',
								description: 'ID of the project',
								pattern: '^[0-9]+$',
							},
							slug: {
								type: 'string',
								description: 'Slug of the project',
								pattern: '^[-a-zA-Z0-9_]+$',
							},
							name: { type: 'string', description: 'Name of the project' },
							platform: {
								type: 'string',
								nullable: true,
								description: 'Platform of the project',
							},
							dateCreated: {
								type: 'string',
								description: 'When the project was created (ISO 8601)',
							},
							isBookmarked: {
								type: 'boolean',
								description:
									'Whether the requesting user bookmarked the project',
							},
							isMember: {
								type: 'boolean',
								description:
									'Whether the requesting user is a member of a team with access to the project',
							},
							features: {
								type: 'array',
								description: 'Features enabled for the project',
								items: { type: 'string' },
							},
							firstEvent: {
								type: 'string',
								nullable: true,
								description:
									'When the project received its first event (ISO 8601)',
							},
							firstTransactionEvent: {
								type: 'boolean',
								description: 'Whether the project has sent transactions',
							},
							access: {
								type: 'array',
								description:
									'Scopes the requesting user has on the project through team membership and organization role',
								items: { type: 'string' },
							},
							hasAccess: {
								type: 'boolean',
								description:
									'Whether the requesting user has access to the project',
							},
							hasFeedbacks: {
								type: 'boolean',
								description: 'Whether the project has sent user feedback',
							},
							hasFlags: {
								type: 'boolean',
								description: 'Whether the project has sent feature flags',
							},
							hasMinifiedStackTrace: {
								type: 'boolean',
								description:
									'Whether the project has sent an event with a minified stack trace',
							},
							hasMonitors: {
								type: 'boolean',
								description: 'Whether the project has cron monitors',
							},
							hasNewFeedbacks: {
								type: 'boolean',
								description:
									'Whether the project has sent user feedback from the user feedback widget',
							},
							hasProfiles: {
								type: 'boolean',
								description: 'Whether the project has sent profiles',
							},
							hasReplays: {
								type: 'boolean',
								description: 'Whether the project has sent replays',
							},
							hasSessions: {
								type: 'boolean',
								description: 'Whether the project has sent sessions',
							},
							hasInsightsHttp: {
								type: 'boolean',
								description:
									'Whether the project has sent HTTP request spans used by Insights',
							},
							hasInsightsDb: {
								type: 'boolean',
								description:
									'Whether the project has sent database spans used by Insights',
							},
							hasInsightsAssets: {
								type: 'boolean',
								description:
									'Whether the project has sent asset spans used by Insights',
							},
							hasInsightsAppStart: {
								type: 'boolean',
								description:
									'Whether the project has sent app start spans used by Insights',
							},
							hasInsightsScreenLoad: {
								type: 'boolean',
								description:
									'Whether the project has sent screen load spans used by Insights',
							},
							hasInsightsVitals: {
								type: 'boolean',
								description:
									'Whether the project has sent web vitals spans used by Insights',
							},
							hasInsightsCaches: {
								type: 'boolean',
								description:
									'Whether the project has sent cache spans used by Insights',
							},
							hasInsightsQueues: {
								type: 'boolean',
								description:
									'Whether the project has sent queue spans used by Insights',
							},
							hasInsightsAgentMonitoring: {
								type: 'boolean',
								description:
									'Whether the project has sent AI agent spans used by Insights',
							},
							hasInsightsMCP: {
								type: 'boolean',
								description:
									'Whether the project has sent MCP spans used by Insights',
							},
							hasLogs: {
								type: 'boolean',
								description:
									'Whether the project has sent logs. Always true outside sentry.io',
							},
							hasTraceMetrics: {
								type: 'boolean',
								description:
									'Whether the project has sent trace metrics. Always true outside sentry.io',
							},
							isInternal: {
								type: 'boolean',
								description:
									"Whether this is the Sentry install's own internal project",
							},
							isPublic: {
								type: 'boolean',
								description: 'Whether the project is public',
							},
							avatar: { $ref: 'shared_79dc882322' },
							color: {
								type: 'string',
								description:
									'Hex color code for the project, derived from its slug unless set explicitly',
							},
							status: {
								type: 'string',
								description:
									'Status of the project: active, deleted, or unknown',
							},
						},
					},
					release: {
						type: 'string',
						description:
							'Version of the release the threshold was checked against',
					},
					threshold_type: {
						type: 'string',
						description:
							'Metric the threshold checks: total_error_count, new_issue_count, unhandled_issue_count, regressed_issue_count, failure_rate, crash_free_session_rate or crash_free_user_rate',
						enum: [
							'total_error_count',
							'new_issue_count',
							'unhandled_issue_count',
							'regressed_issue_count',
							'failure_rate',
							'crash_free_session_rate',
							'crash_free_user_rate',
						],
					},
					trigger_type: {
						type: 'string',
						description:
							'Whether the threshold fails when the metric goes over or under value',
						enum: ['over', 'under'],
					},
					value: {
						type: 'integer',
						description: 'Value the metric is compared with',
					},
					window_in_seconds: {
						type: 'integer',
						description:
							'Time after the release or deploy during which the threshold is checked, in seconds',
					},
					end: {
						type: 'string',
						description:
							'End of the window the threshold was checked in (ISO 8601)',
					},
					is_healthy: {
						type: 'boolean',
						description: 'Whether the metric stayed within the threshold',
					},
					key: {
						type: 'string',
						description:
							'Key that groups thresholds of the same project and release',
					},
					project_slug: { type: 'string', description: 'Slug of the project' },
					project_id: { type: 'integer', description: 'ID of the project' },
					start: {
						type: 'string',
						description:
							'Start of the window the threshold was checked in: the latest deploy, or the release date (ISO 8601)',
					},
					metric_value: {
						description:
							"Value of the metric in the window. Null when it couldn't be computed",
						anyOf: [{ type: 'integer' }, { type: 'number' }, { type: 'null' }],
					},
				},
			},
		},
	}),
	ReplayDeletionJobCreateData: () => ({
		type: 'object',
		required: ['environments', 'query', 'rangeEnd', 'rangeStart'],
		properties: {
			rangeStart: { type: 'string' },
			rangeEnd: { type: 'string' },
			environments: { type: 'array', items: { type: 'string' } },
			query: { type: 'string', nullable: true },
		},
	}),
	RetrieveOrganizationAIConversationResponse: () => ({
		type: 'object',
		description: 'Span page plus conversation-level metadata.',
		required: [
			'conversationId',
			'projects',
			'spans',
			'stats',
			'title',
			'webUrl',
		],
		properties: {
			conversationId: { type: 'string', description: 'ID of the conversation' },
			title: {
				type: 'string',
				nullable: true,
				description:
					'Stored title of the conversation. Null when it has none yet',
			},
			projects: { $ref: 'shared_bd16ad9d87' },
			webUrl: {
				type: 'string',
				description: 'URL of the conversation in Sentry',
			},
			spans: {
				type: 'array',
				description: 'Spans recorded for the conversation, in start-time order',
				items: { type: 'object', additionalProperties: {} },
			},
			stats: {
				type: 'object',
				nullable: true,
				description:
					'Aggregate stats for the conversation. Only returned on the first page',
				required: [
					'cacheReadCost',
					'cacheReadTokens',
					'cacheWriteCost',
					'cacheWriteTokens',
					'endTimestamp',
					'errorToolNames',
					'errors',
					'generationDuration',
					'inputTokens',
					'llmCalls',
					'outputTokens',
					'reasoningCost',
					'reasoningTokens',
					'startTimestamp',
					'toolCalls',
					'toolErrors',
					'toolNames',
					'totalCost',
					'totalTokens',
					'usageByModel',
				],
				properties: {
					endTimestamp: {
						type: 'integer',
						description:
							"When the conversation's last AI span happened, as a Unix timestamp in milliseconds",
					},
					errors: {
						type: 'integer',
						description:
							"Number of spans whose status isn't ok, cancelled or unknown",
					},
					generationDuration: {
						type: 'number',
						description:
							"Total duration of the conversation's LLM calls in milliseconds",
					},
					inputTokens: {
						type: 'integer',
						description: 'Number of input tokens used by LLM calls',
					},
					llmCalls: { type: 'integer', description: 'Number of LLM calls' },
					outputTokens: {
						type: 'integer',
						description: 'Number of output tokens used by LLM calls',
					},
					startTimestamp: {
						type: 'integer',
						description:
							"When the conversation's first AI span happened, as a Unix timestamp in milliseconds",
					},
					toolCalls: { type: 'integer', description: 'Number of tool calls' },
					toolErrors: {
						type: 'integer',
						description: 'Number of failed tool calls',
					},
					toolNames: {
						type: 'array',
						description: 'Names of the tools called, sorted',
						items: { type: 'string' },
					},
					totalCost: { type: 'number', description: 'Total cost of LLM calls' },
					totalTokens: {
						type: 'integer',
						description: 'Total number of tokens used by LLM calls',
					},
					cacheReadTokens: {
						type: 'integer',
						description: 'Number of input tokens read from the cache',
					},
					cacheWriteTokens: {
						type: 'integer',
						description: 'Number of input tokens written to the cache',
					},
					errorToolNames: {
						type: 'array',
						description: 'Names of the tools used by spans with errors',
						items: { type: 'string' },
					},
					reasoningTokens: {
						type: 'integer',
						description: 'Number of reasoning tokens',
					},
					cacheReadCost: {
						type: 'number',
						description: 'Cost of cache-read tokens',
					},
					cacheWriteCost: {
						type: 'number',
						description: 'Cost of cache-write tokens',
					},
					reasoningCost: {
						type: 'number',
						description: 'Cost of reasoning tokens',
					},
					usageByModel: {
						type: 'array',
						description: 'Token usage and cost per model',
						items: {
							type: 'object',
							required: [
								'cacheReadCost',
								'cacheReadTokens',
								'cacheWriteCost',
								'cacheWriteTokens',
								'inputCost',
								'inputTokens',
								'llmCalls',
								'model',
								'outputCost',
								'outputTokens',
								'reasoningCost',
								'reasoningTokens',
								'totalCost',
								'totalTokens',
							],
							properties: {
								model: {
									type: 'string',
									nullable: true,
									description: 'Name of the model',
								},
								llmCalls: {
									type: 'integer',
									description: 'Number of LLM calls to the model',
								},
								inputTokens: {
									type: 'integer',
									description:
										'Number of input tokens, including cache-read and cache-write tokens',
								},
								outputTokens: {
									type: 'integer',
									description: 'Number of output tokens',
								},
								totalTokens: {
									type: 'integer',
									description: 'Total number of tokens',
								},
								cacheReadTokens: {
									type: 'integer',
									description: 'Number of input tokens read from the cache',
								},
								cacheWriteTokens: {
									type: 'integer',
									description: 'Number of input tokens written to the cache',
								},
								reasoningTokens: {
									type: 'integer',
									description: 'Number of reasoning tokens',
								},
								inputCost: {
									type: 'number',
									description:
										'Cost of input tokens, including cache-read and cache-write costs',
								},
								outputCost: {
									type: 'number',
									description:
										'Cost of output tokens, including reasoning cost',
								},
								cacheReadCost: {
									type: 'number',
									description: 'Cost of cache-read tokens',
								},
								cacheWriteCost: {
									type: 'number',
									description: 'Cost of cache-write tokens',
								},
								reasoningCost: {
									type: 'number',
									description: 'Cost of reasoning tokens',
								},
								totalCost: { type: 'number', description: 'Total cost' },
							},
						},
					},
				},
			},
		},
	}),
	SCIMListResourceTypesResponse: () => ({
		type: 'object',
		required: [
			'Resources',
			'itemsPerPage',
			'schemas',
			'startIndex',
			'totalResults',
		],
		properties: {
			schemas: {
				type: 'array',
				description:
					'SCIM schema URIs of the response, always the ListResponse message schema',
				items: { type: 'string' },
			},
			totalResults: {
				type: 'integer',
				description: 'Total number of resources that match the query',
			},
			startIndex: {
				type: 'integer',
				description: '1-based index of the first resource in this page',
			},
			itemsPerPage: {
				type: 'integer',
				description: 'Number of resources in this page',
			},
			Resources: {
				type: 'array',
				description: 'SCIM resource types Sentry supports',
				items: { $ref: 'SCIMResourceTypeResponse' },
			},
		},
	}),
	SCIMListResponseEnvelopeSCIMMemberIndexResponse: () => ({
		type: 'object',
		required: [
			'Resources',
			'itemsPerPage',
			'schemas',
			'startIndex',
			'totalResults',
		],
		properties: {
			schemas: {
				type: 'array',
				description:
					'SCIM schema URIs of the response, always the ListResponse message schema',
				items: { type: 'string' },
			},
			totalResults: {
				type: 'integer',
				description: 'Total number of resources that match the query',
			},
			startIndex: {
				type: 'integer',
				description: '1-based index of the first resource in this page',
			},
			itemsPerPage: {
				type: 'integer',
				description: 'Number of resources in this page',
			},
			Resources: {
				type: 'array',
				description: 'Organization members in this page, as SCIM users',
				items: { $ref: 'OrganizationMemberSCIM' },
			},
		},
	}),
	SCIMListResponseEnvelopeSCIMTeamIndexResponse: () => ({
		type: 'object',
		required: [
			'Resources',
			'itemsPerPage',
			'schemas',
			'startIndex',
			'totalResults',
		],
		properties: {
			schemas: {
				type: 'array',
				description:
					'SCIM schema URIs of the response, always the ListResponse message schema',
				items: { type: 'string' },
			},
			totalResults: {
				type: 'integer',
				description: 'Total number of resources that match the query',
			},
			startIndex: {
				type: 'integer',
				description: '1-based index of the first resource in this page',
			},
			itemsPerPage: {
				type: 'integer',
				description: 'Number of resources in this page',
			},
			Resources: {
				type: 'array',
				description: 'Teams in this page, as SCIM groups',
				items: { $ref: 'TeamSCIM' },
			},
		},
	}),
	SCIMResourceTypeResponse: () => ({
		type: 'object',
		required: [
			'description',
			'endpoint',
			'id',
			'meta',
			'name',
			'schema',
			'schemas',
		],
		properties: {
			schemas: {
				type: 'array',
				description:
					'SCIM schema URIs of the resource type, always the ResourceType schema',
				items: { type: 'string' },
			},
			id: {
				type: 'string',
				description: 'ID of the resource type: User or Group',
			},
			name: {
				type: 'string',
				description: 'Name of the resource type: User or Group',
			},
			description: {
				type: 'string',
				description: 'What the resource type maps to in Sentry',
			},
			endpoint: {
				type: 'string',
				description:
					"Path of the resource type's endpoint, relative to the SCIM base URL",
			},
			schema: {
				type: 'string',
				description: "URI of the resource type's core schema",
			},
			meta: {
				type: 'object',
				description: 'Resource type and location of the resource type',
				required: ['location', 'resourceType'],
				properties: {
					resourceType: {
						type: 'string',
						description:
							'SCIM resource type of the resource, such as Schema or ResourceType',
					},
					location: {
						type: 'string',
						description: 'Absolute URL of the resource',
					},
				},
			},
		},
	}),
	SCIMSchemaResponse: () => ({
		type: 'object',
		required: ['attributes', 'description', 'id', 'meta', 'name', 'schemas'],
		properties: {
			schemas: {
				type: 'array',
				description:
					'SCIM schema URIs of the response, always the Schema schema',
				items: { type: 'string' },
			},
			id: { type: 'string', description: 'URI of the schema' },
			name: {
				type: 'string',
				description: 'Name of the schema: User or Group',
			},
			description: {
				type: 'string',
				description: "What the schema's resources map to in Sentry",
			},
			attributes: {
				type: 'array',
				description: 'Attributes of the schema, as SCIM attribute definitions',
				items: {
					type: 'object',
					required: [
						'description',
						'multiValued',
						'mutability',
						'name',
						'required',
						'returned',
						'type',
					],
					properties: {
						name: { type: 'string', description: 'Name of the attribute' },
						type: {
							type: 'string',
							description: 'Data type of the attribute',
							enum: [
								'string',
								'boolean',
								'decimal',
								'integer',
								'dateTime',
								'reference',
								'complex',
								'binary',
							],
						},
						multiValued: {
							type: 'boolean',
							description: 'Whether the attribute holds a list of values',
						},
						description: {
							type: 'string',
							description: 'What the attribute holds',
						},
						required: {
							type: 'boolean',
							description: 'Whether the attribute is required',
						},
						caseExact: {
							type: 'boolean',
							description:
								'Whether string values are compared case-sensitively',
						},
						canonicalValues: {
							type: 'array',
							description: 'Values the attribute is expected to take',
							items: { type: 'string' },
						},
						mutability: {
							type: 'string',
							description: 'Whether and when the attribute can be changed',
							enum: ['readOnly', 'readWrite', 'immutable', 'writeOnly'],
						},
						returned: {
							type: 'string',
							description: 'When the attribute is returned in a response',
							enum: ['always', 'never', 'default', 'request'],
						},
						uniqueness: {
							type: 'string',
							description: 'Scope in which values are unique',
							enum: ['none', 'server', 'global'],
						},
						subAttributes: {
							type: 'array',
							description: 'Attributes of a complex attribute',
							items: {
								type: 'object',
								required: [
									'description',
									'multiValued',
									'mutability',
									'name',
									'required',
									'returned',
									'type',
								],
								properties: {
									name: {
										type: 'string',
										description: 'Name of the attribute',
									},
									type: {
										type: 'string',
										description: 'Data type of the attribute',
										enum: [
											'string',
											'boolean',
											'decimal',
											'integer',
											'dateTime',
											'reference',
											'complex',
											'binary',
										],
									},
									multiValued: {
										type: 'boolean',
										description: 'Whether the attribute holds a list of values',
									},
									description: {
										type: 'string',
										description: 'What the attribute holds',
									},
									required: {
										type: 'boolean',
										description: 'Whether the attribute is required',
									},
									caseExact: {
										type: 'boolean',
										description:
											'Whether string values are compared case-sensitively',
									},
									canonicalValues: {
										type: 'array',
										description: 'Values the attribute is expected to take',
										items: { type: 'string' },
									},
									mutability: {
										type: 'string',
										description:
											'Whether and when the attribute can be changed',
										enum: ['readOnly', 'readWrite', 'immutable', 'writeOnly'],
									},
									returned: {
										type: 'string',
										description: 'When the attribute is returned in a response',
										enum: ['always', 'never', 'default', 'request'],
									},
									uniqueness: {
										type: 'string',
										description: 'Scope in which values are unique',
										enum: ['none', 'server', 'global'],
									},
								},
							},
						},
					},
				},
			},
			meta: {
				type: 'object',
				description: 'Resource type and location of the schema',
				required: ['location', 'resourceType'],
				properties: {
					resourceType: {
						type: 'string',
						description:
							'SCIM resource type of the resource, such as Schema or ResourceType',
					},
					location: {
						type: 'string',
						description: 'Absolute URL of the resource',
					},
				},
			},
		},
	}),
	SCIMServiceProviderConfigResponse: () => ({
		type: 'object',
		required: [
			'authenticationSchemes',
			'bulk',
			'changePassword',
			'documentationUri',
			'etag',
			'filter',
			'meta',
			'patch',
			'schemas',
			'sort',
		],
		properties: {
			schemas: {
				type: 'array',
				description:
					'SCIM schema URIs of the response, always the ServiceProviderConfig schema',
				items: { type: 'string' },
			},
			documentationUri: {
				type: 'string',
				description: "URL of Sentry's SCIM documentation",
			},
			patch: {
				type: 'object',
				description: 'Whether PATCH operations are supported',
				required: ['supported'],
				properties: {
					supported: {
						type: 'boolean',
						description: 'Whether Sentry supports the feature',
					},
				},
			},
			bulk: {
				type: 'object',
				description: 'Bulk operation support',
				required: ['maxOperations', 'maxPayloadSize', 'supported'],
				properties: {
					supported: {
						type: 'boolean',
						description:
							'Whether Sentry supports bulk operations. Always false',
					},
					maxOperations: {
						type: 'integer',
						description:
							'Maximum number of operations in a bulk request. Always 0',
					},
					maxPayloadSize: {
						type: 'integer',
						description:
							'Maximum payload size of a bulk request in bytes. Always 0',
					},
				},
			},
			filter: {
				type: 'object',
				description: 'Filter support',
				required: ['maxResults', 'supported'],
				properties: {
					supported: {
						type: 'boolean',
						description:
							'Whether Sentry supports filtering. Only the eq operator is supported',
					},
					maxResults: {
						type: 'integer',
						description: 'Maximum number of resources returned in a page',
					},
				},
			},
			changePassword: {
				type: 'object',
				description: 'Whether password changes are supported',
				required: ['supported'],
				properties: {
					supported: {
						type: 'boolean',
						description: 'Whether Sentry supports the feature',
					},
				},
			},
			sort: {
				type: 'object',
				description: 'Whether sorting is supported',
				required: ['supported'],
				properties: {
					supported: {
						type: 'boolean',
						description: 'Whether Sentry supports the feature',
					},
				},
			},
			etag: {
				type: 'object',
				description: 'Whether ETags are supported',
				required: ['supported'],
				properties: {
					supported: {
						type: 'boolean',
						description: 'Whether Sentry supports the feature',
					},
				},
			},
			authenticationSchemes: {
				type: 'array',
				description: 'Authentication schemes the SCIM API accepts',
				items: {
					type: 'object',
					required: ['description', 'name', 'primary', 'specUri', 'type'],
					properties: {
						type: {
							type: 'string',
							description:
								'Type of the authentication scheme, always oauthbearertoken',
						},
						name: {
							type: 'string',
							description: 'Name of the authentication scheme',
						},
						description: {
							type: 'string',
							description: 'How to authenticate with the scheme',
						},
						specUri: {
							type: 'string',
							description: "URL of the scheme's specification",
						},
						primary: {
							type: 'boolean',
							description:
								'Whether this is the preferred authentication scheme',
						},
					},
				},
			},
			meta: {
				type: 'object',
				description: 'Resource type and location of the configuration',
				required: ['location', 'resourceType'],
				properties: {
					resourceType: {
						type: 'string',
						description:
							'SCIM resource type of the resource, such as Schema or ResourceType',
					},
					location: {
						type: 'string',
						description: 'Absolute URL of the resource',
					},
				},
			},
		},
	}),
	SCIMTeamPatchOperation: () => ({
		type: 'object',
		required: ['op'],
		properties: {
			op: { type: 'string' },
			value: { type: 'object', additionalProperties: {} },
			path: { type: 'string' },
		},
	}),
	SeerModelsResponse: () => ({
		type: 'object',
		description:
			'Response containing list of actively used LLM model names from Seer.',
		required: ['models'],
		properties: {
			models: {
				type: 'array',
				description: 'Names of the LLM models Seer uses',
				items: { type: 'string' },
			},
		},
	}),
	SeerProjectRepoCreate: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: ['repository_id'],
		properties: {
			repository_id: {
				type: 'integer',
				description:
					'The ID of an active, supported repository in the organization.',
			},
			branch_name: {
				type: 'string',
				nullable: true,
				description:
					"The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
			},
			instructions: {
				type: 'string',
				nullable: true,
				description:
					'Extra context Seer should use when working with this repository.',
			},
			branch_overrides: {
				type: 'array',
				description: 'Deprecated. Branch overrides selected by matching tags.',
				items: { $ref: 'BranchOverride' },
			},
		},
	}),
	SentryAppComponentsResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['error', 'schema', 'sentryApp', 'type', 'uuid'],
			properties: {
				uuid: { type: 'string', description: 'UUID of the component' },
				type: {
					type: 'string',
					description:
						'Type of the component, such as issue-link, stacktrace-link or alert-rule-action',
				},
				schema: {
					description: 'UI schema of the component',
					anyOf: [
						{
							type: 'object',
							required: ['type', 'link', 'create'],
							properties: {
								type: {
									type: 'string',
									description: 'Type of the element',
									enum: ['issue-link'],
								},
								link: {
									type: 'object',
									description: 'Form for linking an existing issue',
									required: ['uri', 'required_fields'],
									properties: {
										uri: {
											type: 'string',
											format: 'uri-reference',
											description:
												"Path on the integration's server that Sentry sends requests to",
											pattern: '^\\/',
										},
										required_fields: { $ref: 'shared_5390bc8ce6' },
										optional_fields: { $ref: 'shared_ffef97a11f' },
									},
								},
								create: {
									type: 'object',
									description: 'Form for creating an issue',
									required: ['uri', 'required_fields'],
									properties: {
										uri: {
											type: 'string',
											format: 'uri-reference',
											description:
												"Path on the integration's server that Sentry sends requests to",
											pattern: '^\\/',
										},
										required_fields: { $ref: 'shared_5390bc8ce6' },
										optional_fields: { $ref: 'shared_ffef97a11f' },
									},
								},
							},
						},
						{
							type: 'object',
							required: ['type', 'title', 'settings'],
							properties: {
								type: {
									type: 'string',
									description: 'Type of the element',
									enum: ['alert-rule-action'],
								},
								title: { type: 'string', description: 'Title of the element' },
								settings: {
									type: 'object',
									description: 'Settings form of the alert rule action',
									required: ['type', 'uri', 'required_fields'],
									properties: {
										type: {
											type: 'string',
											description: 'Type of the element',
											enum: ['alert-rule-settings'],
										},
										description: {
											type: 'string',
											description: 'Text shown above the settings form',
											minLength: 1,
											maxLength: 140,
										},
										uri: {
											type: 'string',
											format: 'uri-reference',
											description:
												"Path on the integration's server that Sentry sends requests to",
											pattern: '^\\/',
										},
										required_fields: { $ref: 'shared_5390bc8ce6' },
										optional_fields: { $ref: 'shared_ffef97a11f' },
									},
								},
							},
						},
						{
							type: 'object',
							required: ['type', 'title', 'elements'],
							properties: {
								type: {
									type: 'string',
									description: 'Type of the element',
									enum: ['issue-media'],
								},
								title: { type: 'string', description: 'Title of the element' },
								elements: {
									type: 'array',
									description: 'Media elements to show',
									minItems: 1,
									items: {
										anyOf: [
											{
												type: 'object',
												required: ['type', 'text'],
												properties: {
													type: {
														type: 'string',
														description: 'Type of the element',
														enum: ['header'],
													},
													text: {
														type: 'string',
														description: 'Text of the header',
													},
												},
											},
											{
												type: 'object',
												required: ['type', 'text'],
												properties: {
													type: {
														type: 'string',
														description: 'Type of the element',
														enum: ['markdown'],
													},
													text: {
														type: 'string',
														description: 'Markdown text',
													},
												},
											},
											{
												type: 'object',
												required: ['type', 'url'],
												properties: {
													type: {
														type: 'string',
														description: 'Type of the element',
														enum: ['image'],
													},
													url: {
														type: 'string',
														format: 'uri-reference',
														description: 'URL of the image',
														pattern: '^(?:https?|\\/)',
													},
													alt: {
														type: 'string',
														description: 'Alternative text of the image',
													},
												},
											},
											{
												type: 'object',
												required: ['type', 'url'],
												properties: {
													type: {
														type: 'string',
														description: 'Type of the element',
														enum: ['video'],
													},
													url: {
														type: 'string',
														format: 'uri-reference',
														description: 'URL of the video',
														pattern: '^(?:https?|\\/)',
													},
												},
											},
										],
									},
								},
							},
						},
						{
							type: 'object',
							required: ['type', 'uri'],
							properties: {
								type: {
									type: 'string',
									description: 'Type of the element',
									enum: ['stacktrace-link'],
								},
								uri: {
									type: 'string',
									format: 'uri-reference',
									description:
										"Path on the integration's server that Sentry sends requests to",
									pattern: '^\\/',
								},
								url: {
									type: 'string',
									description:
										'URL of the link, built from uri with the installation and project',
								},
							},
						},
					],
				},
				error: {
					description:
						"Error from loading the component. Empty when there's none",
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							properties: {
								detail: { type: 'string', description: 'Error message' },
								context: {
									type: 'object',
									description:
										'Additional public details about the error, if any',
									additionalProperties: {},
								},
							},
						},
					],
				},
				sentryApp: {
					type: 'object',
					description: 'Custom integration that provides the component',
					required: ['avatars', 'name', 'slug', 'uuid'],
					properties: {
						uuid: {
							type: 'string',
							description: 'UUID of the custom integration',
						},
						slug: {
							type: 'string',
							description: 'Slug of the custom integration',
						},
						name: {
							type: 'string',
							description: 'Name of the custom integration',
						},
						avatars: { $ref: 'shared_682f4a17ad' },
					},
				},
				installationUuid: {
					type: 'string',
					description:
						'UUID of the integration installation the component belongs to',
				},
			},
		},
	}),
	SentryAppDetailsResponse: () => ({
		type: 'object',
		required: [
			'allowedOrigins',
			'avatars',
			'events',
			'featureData',
			'isAlertable',
			'metadata',
			'name',
			'schema',
			'scopes',
			'slug',
			'status',
			'uuid',
			'verifyInstall',
			'webhookEvents',
			'webhookHeaders',
		],
		properties: {
			allowedOrigins: {
				type: 'array',
				description: 'Allowed origins for CORS',
				items: { type: 'string' },
			},
			avatars: { $ref: 'shared_682f4a17ad' },
			events: {
				type: 'array',
				description:
					"Resources the integration's webhooks are subscribed to, such as issue",
				items: { type: 'string' },
			},
			webhookEvents: {
				type: 'array',
				description:
					'Webhook events the integration is subscribed to, such as issue.resolved',
				items: { type: 'string' },
			},
			featureData: {
				type: 'array',
				description:
					'Features the integration supports. Empty for internal integrations',
				items: { type: 'string' },
			},
			isAlertable: {
				type: 'boolean',
				description: 'Whether the integration can be used in alert rules',
			},
			metadata: { type: 'string', description: 'Metadata of the integration' },
			name: { type: 'string', description: 'Name of the custom integration' },
			schema: {
				type: 'string',
				description:
					"UI components schema used to render the integration's UI elements",
			},
			scopes: {
				type: 'array',
				description: 'Permission scopes for API access',
				items: { type: 'string' },
			},
			slug: { type: 'string', description: 'Slug of the custom integration' },
			status: {
				type: 'string',
				description: 'Status of the integration',
				enum: [
					'unpublished',
					'published',
					'internal',
					'publish_request_inprogress',
					'deletion_in_progress',
				],
			},
			uuid: { type: 'string', description: 'UUID of the custom integration' },
			verifyInstall: {
				type: 'boolean',
				description:
					'Whether installations of the integration must be verified',
			},
			webhookHeaders: {
				type: 'array',
				description:
					'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
				items: { type: 'string' },
			},
			isDisabled: {
				type: 'boolean',
				description: 'Whether the integration is disabled',
			},
			author: {
				type: 'string',
				nullable: true,
				description: 'Author of the integration',
			},
			overview: {
				type: 'string',
				nullable: true,
				description: 'Description of the integration',
			},
			popularity: {
				type: 'integer',
				nullable: true,
				description: 'Popularity score of the integration',
			},
			redirectUrl: {
				type: 'string',
				nullable: true,
				description: 'URL to redirect to after installation',
			},
			webhookUrl: {
				type: 'string',
				nullable: true,
				description: 'Webhook destination URL',
			},
			clientSecret: {
				type: 'string',
				nullable: true,
				description:
					'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
			},
			datePublished: {
				type: 'string',
				description:
					'When the integration was published (ISO 8601). Only set for published integrations',
			},
			clientId: {
				type: 'string',
				description:
					'OAuth client ID. Only included for members of the owner organization',
			},
			owner: {
				type: 'object',
				description:
					'Organization that owns the integration. Only included for members of the owner organization',
				required: ['id', 'slug'],
				properties: {
					id: {
						type: 'integer',
						description: 'ID of the organization that owns the integration',
					},
					slug: {
						type: 'string',
						description: 'Slug of the organization that owns the integration',
					},
				},
			},
		},
	}),
	SentryAppExternalRequestOptionsResponse: () => ({
		type: 'object',
		required: ['choices'],
		properties: {
			choices: {
				type: 'array',
				description:
					'Select options returned by the installed app. Each choice is a `[value, label]` pair',
				items: { type: 'array', items: { type: 'string' } },
			},
			defaultValue: {
				type: 'string',
				description:
					'Value of the option to select by default, if the app returned one',
			},
		},
	}),
	SessionsQueryResult: () => ({
		type: 'object',
		required: ['end', 'groups', 'intervals', 'query', 'start'],
		properties: {
			start: {
				type: 'string',
				description: 'Start of the queried time range (ISO 8601)',
			},
			end: {
				type: 'string',
				description: 'End of the queried time range (ISO 8601)',
			},
			intervals: {
				type: 'array',
				description: 'Start of each interval in the series (ISO 8601)',
				items: { type: 'string' },
			},
			groups: {
				type: 'array',
				description: 'Result for each group',
				items: {
					type: 'object',
					required: ['by', 'series', 'totals'],
					properties: {
						by: {
							type: 'object',
							description: 'Values of the group-by columns of the group',
							properties: {
								project: { type: 'integer', description: 'ID of the project' },
								release: {
									type: 'string',
									description: 'Version of the release',
								},
								environment: {
									type: 'string',
									description: 'Name of the environment',
								},
								'session.status': {
									type: 'string',
									description:
										'Status of the sessions: healthy, abnormal, crashed or errored',
								},
							},
						},
						series: {
							type: 'object',
							description:
								'Value of each requested field for each interval, by field',
							additionalProperties: {
								type: 'array',
								items: { type: 'number', nullable: true },
							},
						},
						totals: {
							type: 'object',
							description:
								'Value of each requested field over the whole time range, by field',
							additionalProperties: { type: 'number', nullable: true },
						},
					},
				},
			},
			query: {
				type: 'string',
				description: 'Search query that filtered the sessions',
			},
		},
	}),
	SharedIssueResponse: () => ({
		type: 'object',
		required: [
			'culprit',
			'id',
			'isUnhandled',
			'issueCategory',
			'latestEvent',
			'permalink',
			'project',
			'shortId',
			'title',
		],
		properties: {
			culprit: {
				type: 'string',
				nullable: true,
				description: 'Function or module where the issue occurs',
			},
			id: { type: 'string', description: 'ID of the issue' },
			isUnhandled: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the issue includes unhandled events. Null when it isn't known",
			},
			issueCategory: {
				type: 'string',
				description: 'Issue category, such as error or performance',
			},
			permalink: { type: 'string', description: 'URL of the issue in Sentry' },
			shortId: {
				type: 'string',
				nullable: true,
				description: 'Short ID of the issue, such as PROJECT-1A',
			},
			title: { type: 'string', description: 'Title of the issue' },
			latestEvent: {
				type: 'object',
				nullable: true,
				description:
					'Latest event of the issue, without its user, tags, contexts, SDK, extra data, processing errors or breadcrumbs. Null when the issue has no stored event',
				required: [
					'_meta',
					'dateReceived',
					'dist',
					'entries',
					'eventID',
					'groupID',
					'id',
					'location',
					'message',
					'metadata',
					'occurrence',
					'packages',
					'platform',
					'projectID',
					'size',
					'title',
					'type',
				],
				properties: {
					id: {
						type: 'string',
						description: 'ID of the event',
						pattern: '^[0-9a-f]{32}$',
					},
					groupID: {
						type: 'string',
						nullable: true,
						description: 'ID of the issue the event belongs to',
						pattern: '^[0-9]+$',
					},
					eventID: {
						type: 'string',
						description: 'ID of the event',
						pattern: '^[0-9a-f]{32}$',
					},
					projectID: {
						type: 'string',
						description: 'ID of the project the event belongs to',
						pattern: '^[0-9]+$',
					},
					message: {
						type: 'string',
						nullable: true,
						description: 'Event message',
					},
					title: { type: 'string', description: 'Event title' },
					location: {
						type: 'string',
						nullable: true,
						description:
							'Source location of the event, such as a file and line',
					},
					platform: {
						type: 'string',
						nullable: true,
						description: 'Platform of the event, such as python or javascript',
					},
					dateReceived: {
						type: 'string',
						nullable: true,
						description: 'When Sentry received the event (ISO 8601)',
					},
					size: {
						type: 'integer',
						nullable: true,
						description: 'Size of the event payload in bytes',
					},
					entries: {
						type: 'array',
						description:
							'Event interfaces, such as exception, breadcrumbs and request, each with a type and data',
						items: {},
					},
					dist: {
						type: 'string',
						nullable: true,
						description: 'Distribution of the release the event was sent with',
					},
					packages: {
						type: 'object',
						description:
							'Modules loaded when the event occurred, keyed by module name with their versions',
						additionalProperties: { type: 'string', nullable: true },
					},
					type: {
						type: 'string',
						description: 'Event type, such as error, default or transaction',
						enum: [
							'default',
							'error',
							'csp',
							'nel',
							'hpkp',
							'expectct',
							'expectstaple',
							'transaction',
							'generic',
							'feedback',
						],
					},
					metadata: { $ref: 'shared_f835bf4df0' },
					occurrence: { $ref: 'shared_2e1d66df43' },
					_meta: {
						type: 'object',
						description:
							"Metadata about changes Sentry made to the event's fields, such as data scrubbing or trimming",
						additionalProperties: {},
					},
					crashFile: {
						type: 'string',
						nullable: true,
						description: 'Crash report attachment of the event, if any',
					},
					culprit: {
						type: 'string',
						nullable: true,
						description: 'Function or module that caused the event',
					},
					dateCreated: {
						type: 'string',
						description: 'When the event occurred (ISO 8601)',
					},
					fingerprints: {
						type: 'array',
						description: 'Grouping hashes calculated for the event',
						items: { type: 'string' },
					},
					groupingConfig: { $ref: 'shared_216423d0f4' },
					startTimestamp: {
						type: 'number',
						description:
							'When the transaction started, as a Unix timestamp in seconds',
					},
					endTimestamp: {
						type: 'number',
						description:
							'When the transaction ended, as a Unix timestamp in seconds',
					},
					measurements: { $ref: 'shared_35c7bd391b' },
					breakdowns: { $ref: 'shared_b7e291ab80' },
				},
			},
			project: {
				type: 'object',
				description: 'Project of the issue',
				required: ['color', 'features', 'name', 'organization', 'slug'],
				properties: {
					slug: { type: 'string', description: 'Slug of the project' },
					name: { type: 'string', description: 'Name of the project' },
					color: {
						type: 'string',
						description:
							'Color of the project, as a hex code such as `#bf6e3f`',
					},
					features: {
						type: 'array',
						description: "Always empty for a shared issue's project",
						items: { type: 'string' },
					},
					organization: {
						type: 'object',
						description: 'Organization the project belongs to',
						required: ['name', 'slug'],
						properties: {
							slug: { type: 'string', description: 'Slug of the organization' },
							name: { type: 'string', description: 'Name of the organization' },
						},
					},
				},
			},
		},
	}),
	ShortIdLookupResponse: () => ({
		type: 'object',
		required: [
			'group',
			'groupId',
			'organizationSlug',
			'projectSlug',
			'shortId',
		],
		properties: {
			organizationSlug: {
				type: 'string',
				description: 'Slug of the organization',
			},
			projectSlug: {
				type: 'string',
				description: "Slug of the issue's project",
			},
			groupId: { type: 'string', description: 'ID of the issue' },
			group: {
				type: 'object',
				description: 'The issue',
				required: [
					'annotations',
					'assignedTo',
					'culprit',
					'hasSeen',
					'id',
					'isBookmarked',
					'isPublic',
					'isSubscribed',
					'issueCategory',
					'issueType',
					'level',
					'logger',
					'metadata',
					'numComments',
					'permalink',
					'platform',
					'priority',
					'priorityLockedAt',
					'project',
					'seerAutofixLastTriggered',
					'seerExplorerAutofixLastTriggered',
					'seerFixabilityScore',
					'shareId',
					'shortId',
					'status',
					'statusDetails',
					'subscriptionDetails',
					'substatus',
					'title',
					'type',
				],
				properties: {
					isUnhandled: {
						type: 'boolean',
						description: 'Whether the issue includes unhandled events',
					},
					count: {
						type: 'string',
						description: 'Total number of events in the issue',
					},
					userCount: {
						type: 'integer',
						description: 'Number of users affected by the issue',
					},
					firstSeen: {
						type: 'string',
						nullable: true,
						description: 'When the issue was first seen (ISO 8601)',
					},
					lastSeen: {
						type: 'string',
						nullable: true,
						description: 'When the issue was last seen (ISO 8601)',
					},
					derivedData: { $ref: 'shared_a06a1397bb' },
					id: {
						type: 'string',
						description: 'ID of the issue',
						pattern: '^[0-9]+$',
					},
					shareId: {
						type: 'string',
						nullable: true,
						description:
							"ID used in the issue's public share URL. Null when the issue isn't shared",
					},
					shortId: {
						type: 'string',
						nullable: true,
						description: 'Short ID of the issue, such as PROJECT-1A',
					},
					title: { type: 'string', description: 'Title of the issue' },
					culprit: {
						type: 'string',
						nullable: true,
						description: 'Function or module where the issue occurs',
					},
					permalink: {
						type: 'string',
						description: 'URL of the issue in Sentry',
					},
					logger: {
						type: 'string',
						nullable: true,
						description: "Logger of the issue's events",
					},
					level: {
						type: 'string',
						description: 'Severity level of the issue',
						enum: [
							'sample',
							'debug',
							'info',
							'warning',
							'error',
							'fatal',
							'unknown',
						],
					},
					status: {
						type: 'string',
						description: 'Issue status',
						enum: [
							'resolved',
							'ignored',
							'pending_deletion',
							'pending_merge',
							'reprocessing',
							'unresolved',
						],
					},
					statusDetails: { $ref: 'shared_124f75f5e3' },
					substatus: {
						type: 'string',
						nullable: true,
						description:
							'Substatus of the issue, such as ongoing, regressed or escalating',
						enum: [
							'archived_until_escalating',
							'archived_until_condition_met',
							'archived_forever',
							'escalating',
							'ongoing',
							'regressed',
							'new',
							null,
						],
					},
					isPublic: {
						type: 'boolean',
						description: 'Whether the issue is shared publicly',
					},
					platform: {
						type: 'string',
						nullable: true,
						description: "Platform of the issue's events",
					},
					priority: {
						type: 'string',
						nullable: true,
						description: 'Priority of the issue: high, medium or low',
						enum: ['low', 'medium', 'high', null],
					},
					priorityLockedAt: {
						type: 'string',
						nullable: true,
						description:
							'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
					},
					seerFixabilityScore: {
						type: 'number',
						nullable: true,
						description:
							"Seer's score for how likely the issue is to be fixable",
					},
					seerAutofixLastTriggered: {
						type: 'string',
						nullable: true,
						description:
							'When Seer Autofix was last triggered for the issue (ISO 8601)',
					},
					seerExplorerAutofixLastTriggered: {
						type: 'string',
						nullable: true,
						description:
							'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
					},
					project: { $ref: 'shared_e65a978438' },
					type: {
						type: 'string',
						description: 'Event type of the issue, such as error or default',
						enum: [
							'default',
							'error',
							'csp',
							'nel',
							'hpkp',
							'expectct',
							'expectstaple',
							'transaction',
							'generic',
							'feedback',
						],
					},
					issueType: {
						type: 'string',
						description:
							'Issue type, such as error or performance_n_plus_one_db_queries',
					},
					issueCategory: {
						type: 'string',
						description: 'Issue category, such as error or performance',
					},
					metadata: { $ref: 'shared_3966510f6f' },
					numComments: {
						type: 'integer',
						description: 'Number of comments on the issue',
					},
					assignedTo: { $ref: 'shared_c5d83cb76d' },
					isBookmarked: {
						type: 'boolean',
						description: 'Whether the requesting user bookmarked the issue',
					},
					isSubscribed: {
						type: 'boolean',
						description:
							'Whether the requesting user is subscribed to the issue',
					},
					subscriptionDetails: { $ref: 'shared_b6728e06a4' },
					hasSeen: {
						type: 'boolean',
						description:
							'Whether the requesting user has seen the issue since it last occurred',
					},
					annotations: { $ref: 'shared_ef85edd8a3' },
				},
			},
			shortId: {
				type: 'string',
				description: 'Short ID of the issue, such as PROJECT-1A',
			},
		},
	}),
	SizeAnalysisResponse: () => ({
		type: 'object',
		required: [
			'analysisDuration',
			'analysisVersion',
			'appComponents',
			'appInfo',
			'baseAppInfo',
			'baseBuildId',
			'buildId',
			'comparisons',
			'downloadSize',
			'errorCode',
			'errorMessage',
			'gitInfo',
			'insights',
			'installSize',
			'state',
		],
		properties: {
			buildId: { type: 'string', description: 'ID of the build' },
			state: {
				type: 'string',
				description: 'State of the size analysis',
				enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'NOT_RAN'],
			},
			appInfo: { $ref: 'shared_d400d2ef92' },
			gitInfo: { $ref: 'shared_a8a4c22a80' },
			errorCode: {
				type: 'string',
				nullable: true,
				description: "Error code when the size analysis failed or didn't run",
			},
			errorMessage: {
				type: 'string',
				nullable: true,
				description:
					"Error message when the size analysis failed or didn't run",
			},
			downloadSize: {
				type: 'integer',
				nullable: true,
				description:
					'Download size of the build in bytes. Only set when the analysis completed',
			},
			installSize: {
				type: 'integer',
				nullable: true,
				description:
					'Install size of the build in bytes. Only set when the analysis completed',
			},
			analysisDuration: {
				type: 'number',
				nullable: true,
				description:
					'How long the analysis took, in seconds. Only set when the analysis completed',
			},
			analysisVersion: {
				type: 'string',
				nullable: true,
				description: 'Version of the analyzer that produced the results',
			},
			baseBuildId: {
				type: 'string',
				nullable: true,
				description:
					"ID of the base build the build is compared against. Null when there's no comparison",
			},
			baseAppInfo: {
				type: 'object',
				nullable: true,
				description:
					"App details of the base build. Null when there's no comparison",
				required: [
					'appId',
					'artifactType',
					'buildNumber',
					'dateAdded',
					'dateBuilt',
					'name',
					'version',
				],
				properties: {
					appId: {
						type: 'string',
						nullable: true,
						description: 'App identifier of the build',
					},
					name: { type: 'string', nullable: true, description: 'App name' },
					version: {
						type: 'string',
						nullable: true,
						description: 'Version of the build',
					},
					buildNumber: {
						type: 'integer',
						nullable: true,
						description: 'Build number',
					},
					artifactType: {
						type: 'string',
						nullable: true,
						description: 'Type of the build file',
						enum: ['XCARCHIVE', 'AAB', 'APK', null],
					},
					dateAdded: {
						type: 'string',
						nullable: true,
						description: 'When the build was uploaded (ISO 8601)',
					},
					dateBuilt: {
						type: 'string',
						nullable: true,
						description: 'When the build was built (ISO 8601)',
					},
				},
			},
			insights: {
				description:
					"Suggestions for reducing the build's size. Null when there are none",
				anyOf: [
					{
						type: 'object',
						required: [
							'duplicateFiles',
							'hermesDebugInfo',
							'largeAudio',
							'largeImages',
							'largeVideos',
							'multipleNativeLibraryArchs',
							'platform',
							'webpOptimization',
						],
						properties: {
							platform: {
								type: 'string',
								description: 'Platform of the build',
								enum: ['android'],
							},
							duplicateFiles: { $ref: 'shared_6027ce1fd3' },
							webpOptimization: {
								type: 'object',
								nullable: true,
								description: 'Images that can be converted to WebP',
								required: ['files', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: { $ref: 'shared_deb6cfcecd' },
								},
							},
							largeImages: { $ref: 'shared_71e884db19' },
							largeVideos: { $ref: 'shared_71d27c8a0a' },
							largeAudio: { $ref: 'shared_e43d9b25e2' },
							hermesDebugInfo: { $ref: 'shared_0a627f6946' },
							multipleNativeLibraryArchs: {
								type: 'object',
								nullable: true,
								description:
									'Native libraries for architectures other than arm64-v8a',
								required: ['files', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: { $ref: 'shared_deb6cfcecd' },
								},
							},
						},
					},
					{
						type: 'object',
						required: [
							'alternateIconsOptimization',
							'audioCompression',
							'duplicateFiles',
							'hermesDebugInfo',
							'imageOptimization',
							'largeAudios',
							'largeImages',
							'largeVideos',
							'localizedStringsMinify',
							'looseImages',
							'mainBinaryExportedSymbols',
							'platform',
							'smallFiles',
							'stripBinary',
							'unnecessaryFiles',
							'videoCompression',
						],
						properties: {
							platform: {
								type: 'string',
								description: 'Platform of the build',
								enum: ['apple'],
							},
							duplicateFiles: { $ref: 'shared_6027ce1fd3' },
							largeImages: { $ref: 'shared_71e884db19' },
							largeAudios: { $ref: 'shared_e43d9b25e2' },
							largeVideos: { $ref: 'shared_71d27c8a0a' },
							stripBinary: {
								type: 'object',
								nullable: true,
								description:
									'Binaries with debug sections or symbols that can be stripped',
								required: [
									'files',
									'totalDebugSectionsSavings',
									'totalSavings',
									'totalSymbolTableSavings',
								],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: {
										type: 'array',
										description: 'Binaries that can be stripped',
										items: {
											type: 'object',
											required: [
												'debugSectionsSavings',
												'filePath',
												'symbolTableSavings',
												'totalSavings',
											],
											properties: {
												filePath: {
													type: 'string',
													description: 'Path of the binary inside the build',
												},
												debugSectionsSavings: {
													type: 'integer',
													description:
														'Savings from stripping debug sections in bytes',
												},
												symbolTableSavings: {
													type: 'integer',
													description:
														'Savings from stripping the symbol table in bytes',
												},
												totalSavings: {
													type: 'integer',
													description:
														'Potential savings for the binary in bytes',
												},
											},
										},
									},
									totalDebugSectionsSavings: {
										type: 'integer',
										description:
											'Savings from stripping debug sections of all binaries in bytes',
									},
									totalSymbolTableSavings: {
										type: 'integer',
										description:
											'Savings from stripping symbol tables of all binaries in bytes',
									},
								},
							},
							localizedStringsMinify: {
								type: 'object',
								nullable: true,
								description:
									'Localized strings files with comments that can be stripped',
								required: ['files', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: { $ref: 'shared_deb6cfcecd' },
								},
							},
							smallFiles: {
								type: 'object',
								nullable: true,
								description: 'Files smaller than the file system block size',
								required: ['files', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: { $ref: 'shared_deb6cfcecd' },
								},
							},
							looseImages: {
								type: 'object',
								nullable: true,
								description: 'Images that could move into an asset catalog',
								required: ['groups', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									groups: { $ref: 'shared_60ff3759e7' },
								},
							},
							hermesDebugInfo: { $ref: 'shared_0a627f6946' },
							imageOptimization: {
								type: 'object',
								nullable: true,
								description: 'Images that can be optimized',
								required: ['optimizableFiles', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									optimizableFiles: { $ref: 'shared_031459778f' },
								},
							},
							mainBinaryExportedSymbols: {
								type: 'object',
								nullable: true,
								description:
									'Main binaries with export metadata that can be reduced',
								required: ['files', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: { $ref: 'shared_deb6cfcecd' },
								},
							},
							unnecessaryFiles: {
								type: 'object',
								nullable: true,
								description: 'Files that can be removed',
								required: ['files', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: { $ref: 'shared_deb6cfcecd' },
								},
							},
							audioCompression: {
								type: 'object',
								nullable: true,
								description: 'Audio files that can be compressed',
								required: ['files', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: { $ref: 'shared_deb6cfcecd' },
								},
							},
							videoCompression: {
								type: 'object',
								nullable: true,
								description: 'Videos that can be compressed',
								required: ['files', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									files: {
										type: 'array',
										description: 'Videos that can be compressed',
										items: {
											type: 'object',
											required: [
												'filePath',
												'recommendedCodec',
												'totalSavings',
											],
											properties: {
												filePath: {
													type: 'string',
													description: 'Path of the video inside the build',
												},
												totalSavings: {
													type: 'integer',
													description:
														'Potential savings for the video in bytes',
												},
												recommendedCodec: {
													type: 'string',
													description: 'Codec recommended for the video',
												},
											},
										},
									},
								},
							},
							alternateIconsOptimization: {
								type: 'object',
								nullable: true,
								description: 'Alternate app icons that can be optimized',
								required: ['optimizableFiles', 'totalSavings'],
								properties: {
									totalSavings: {
										type: 'integer',
										description: 'Potential savings of the insight in bytes',
									},
									optimizableFiles: { $ref: 'shared_031459778f' },
								},
							},
						},
					},
					{ type: 'null' },
				],
			},
			appComponents: {
				type: 'array',
				nullable: true,
				description:
					'Components of the build, such as watch apps or dynamic features, with their sizes',
				items: {
					type: 'object',
					required: [
						'appId',
						'componentType',
						'downloadSize',
						'installSize',
						'name',
						'path',
					],
					properties: {
						componentType: {
							type: 'string',
							description: 'Type of the component',
							enum: [
								'MAIN_ARTIFACT',
								'WATCH_ARTIFACT',
								'ANDROID_DYNAMIC_FEATURE',
								'APP_CLIP_ARTIFACT',
							],
						},
						name: { type: 'string', description: 'Name of the component' },
						appId: {
							type: 'string',
							description: 'App identifier of the component',
						},
						path: {
							type: 'string',
							description: 'Path of the component inside the build',
						},
						downloadSize: {
							type: 'integer',
							description: 'Download size of the component in bytes',
						},
						installSize: {
							type: 'integer',
							description: 'Install size of the component in bytes',
						},
					},
				},
			},
			comparisons: {
				type: 'array',
				nullable: true,
				description:
					"Size comparisons against the base build, one per component. Null when there's no base build",
				items: {
					type: 'object',
					required: [
						'diffItems',
						'errorCode',
						'errorMessage',
						'identifier',
						'insightDiffItems',
						'metricsArtifactType',
						'sizeMetricDiff',
						'state',
					],
					properties: {
						metricsArtifactType: {
							type: 'string',
							description: 'Type of the component compared',
							enum: [
								'MAIN_ARTIFACT',
								'WATCH_ARTIFACT',
								'ANDROID_DYNAMIC_FEATURE',
								'APP_CLIP_ARTIFACT',
							],
						},
						identifier: {
							type: 'string',
							nullable: true,
							description:
								'Identifier of the component, such as a dynamic feature name',
						},
						state: {
							type: 'string',
							description: 'State of the comparison',
							enum: ['PENDING', 'PROCESSING', 'SUCCESS', 'FAILED'],
						},
						errorCode: {
							type: 'string',
							nullable: true,
							description: 'Error code when the comparison failed',
						},
						errorMessage: {
							type: 'string',
							nullable: true,
							description: 'Error message when the comparison failed',
						},
						sizeMetricDiff: {
							type: 'object',
							nullable: true,
							description:
								'Head and base sizes. Only set when the comparison succeeded',
							required: [
								'baseDownloadSize',
								'baseInstallSize',
								'headDownloadSize',
								'headInstallSize',
								'identifier',
								'metricsArtifactType',
							],
							properties: {
								metricsArtifactType: {
									type: 'string',
									description: 'Type of the component the sizes are for',
									enum: [
										'MAIN_ARTIFACT',
										'WATCH_ARTIFACT',
										'ANDROID_DYNAMIC_FEATURE',
										'APP_CLIP_ARTIFACT',
									],
								},
								identifier: {
									type: 'string',
									nullable: true,
									description:
										'Identifier of the component, such as a dynamic feature name',
								},
								headInstallSize: {
									type: 'integer',
									description: 'Install size of the head build in bytes',
								},
								headDownloadSize: {
									type: 'integer',
									description: 'Download size of the head build in bytes',
								},
								baseInstallSize: {
									type: 'integer',
									description: 'Install size of the base build in bytes',
								},
								baseDownloadSize: {
									type: 'integer',
									description: 'Download size of the base build in bytes',
								},
							},
						},
						diffItems: {
							type: 'array',
							nullable: true,
							description:
								'File and group size changes. Only set when the comparison succeeded',
							items: { $ref: 'shared_cecacda9a1' },
						},
						insightDiffItems: {
							type: 'array',
							nullable: true,
							description:
								'Changes to size insights. Only set when the comparison succeeded',
							items: {
								type: 'object',
								required: [
									'fileDiffs',
									'groupDiffs',
									'insightType',
									'status',
									'totalSavingsChange',
								],
								properties: {
									insightType: {
										type: 'string',
										description:
											'Type of the insight, such as duplicate_files or large_images',
									},
									status: {
										type: 'string',
										description: 'How the insight changed',
										enum: ['new', 'resolved', 'unresolved'],
									},
									totalSavingsChange: {
										type: 'integer',
										description:
											"Change in the insight's potential savings in bytes",
									},
									fileDiffs: {
										type: 'array',
										description: 'File-level changes for the insight',
										items: { $ref: 'shared_cecacda9a1' },
									},
									groupDiffs: {
										type: 'array',
										description: 'Group-level changes for the insight',
										items: { $ref: 'shared_cecacda9a1' },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	SnapshotArchiveBuildResponse: () => ({
		type: 'object',
		required: ['detail'],
		properties: {
			detail: {
				type: 'string',
				description: 'Message saying that the archive is being built',
			},
		},
	}),
	SnapshotArchiveStatusResponse: () => ({
		type: 'object',
		required: ['ready'],
		properties: {
			ready: {
				type: 'boolean',
				description:
					"Whether the archive of the snapshot's images is built and ready",
			},
		},
	}),
	SnapshotCreateResponse: () => ({
		type: 'object',
		required: ['artifactId', 'imageCount', 'snapshotMetricsId', 'snapshotUrl'],
		properties: {
			artifactId: {
				type: 'string',
				description: 'ID of the build created for the snapshot',
			},
			snapshotMetricsId: { type: 'string', description: 'ID of the snapshot' },
			imageCount: {
				type: 'integer',
				description: 'Number of images in the snapshot',
			},
			snapshotUrl: {
				type: 'string',
				description: 'URL of the snapshot in Sentry',
			},
		},
	}),
	SnapshotDetailsResponse: () => ({
		type: 'object',
		properties: {
			head_artifact_id: {
				type: 'string',
				description: 'ID of the build the snapshot belongs to',
			},
			base_artifact_id: {
				type: 'string',
				nullable: true,
				description: 'ID of the base build the snapshot is compared against',
			},
			project_id: { type: 'string', description: 'ID of the project' },
			comparison_type: {
				type: 'string',
				description:
					'How the snapshot is compared: diff when a comparison exists, waiting_for_base when the build has a base commit but no comparison yet, or solo otherwise',
			},
			state: {
				type: 'string',
				description:
					'State of the build: UPLOADING, UPLOADED, PROCESSED or FAILED',
			},
			vcs_info: {
				type: 'object',
				description: 'Version control details of the build',
				properties: {
					head_sha: {
						type: 'string',
						nullable: true,
						description: 'Commit SHA of the build',
					},
					base_sha: {
						type: 'string',
						nullable: true,
						description: 'Commit SHA of the base the build is compared against',
					},
					provider: {
						type: 'string',
						nullable: true,
						description: 'Version control provider, such as github',
					},
					head_repo_name: {
						type: 'string',
						nullable: true,
						description: 'Repository name of the head commit',
					},
					base_repo_name: {
						type: 'string',
						nullable: true,
						description: 'Repository name of the base commit',
					},
					head_ref: {
						type: 'string',
						nullable: true,
						description: 'Branch or ref of the head commit',
						maxLength: 255,
						pattern:
							'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
					},
					base_ref: {
						type: 'string',
						nullable: true,
						description: 'Branch or ref of the base commit',
						maxLength: 255,
						pattern:
							'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
					},
					pr_number: {
						type: 'integer',
						nullable: true,
						description: 'Pull request number',
					},
				},
			},
			app_id: {
				type: 'string',
				nullable: true,
				description: 'App identifier of the build',
			},
			is_selective: {
				type: 'boolean',
				description:
					"Whether the upload contained only a subset of the app's images",
			},
			images: {
				type: 'array',
				description:
					'All images in the snapshot. Empty when comparison_type is diff',
				items: { $ref: 'shared_99caba0e2e' },
			},
			image_count: {
				type: 'integer',
				description: 'Number of images in the snapshot',
			},
			added: {
				type: 'array',
				description: 'Images in the head snapshot but not the base',
				items: { $ref: 'shared_99caba0e2e' },
			},
			added_count: { type: 'integer', description: 'Number of added images' },
			removed: {
				type: 'array',
				description: 'Images in the base snapshot but not the head',
				items: { $ref: 'shared_99caba0e2e' },
			},
			removed_count: {
				type: 'integer',
				description: 'Number of removed images',
			},
			renamed: {
				type: 'array',
				description: "Images whose file name changed but whose content didn't",
				items: { $ref: 'shared_5b40953027' },
			},
			renamed_count: {
				type: 'integer',
				description: 'Number of renamed images',
			},
			changed: {
				type: 'array',
				description:
					'Images whose changed pixels exceed the diff threshold, sorted by most changed first',
				items: { $ref: 'shared_5b40953027' },
			},
			changed_count: {
				type: 'integer',
				description: 'Number of changed images',
			},
			unchanged: {
				type: 'array',
				description: 'Images that match the base snapshot',
				items: { $ref: 'shared_99caba0e2e' },
			},
			unchanged_count: {
				type: 'integer',
				description: 'Number of unchanged images',
			},
			errored: {
				type: 'array',
				description: "Images that couldn't be compared",
				items: { $ref: 'shared_5b40953027' },
			},
			errored_count: {
				type: 'integer',
				description: 'Number of errored images',
			},
			skipped: {
				type: 'array',
				description: "Base images that a selective upload didn't include",
				items: { $ref: 'shared_99caba0e2e' },
			},
			skipped_count: {
				type: 'integer',
				description: 'Number of skipped images',
			},
			diff_threshold: {
				type: 'number',
				nullable: true,
				description:
					'Fraction of changed pixels, from 0 to 1, above which an image counts as changed. Images can override it',
			},
			comparison_state: {
				type: 'string',
				nullable: true,
				description:
					'State of the latest comparison: pending, processing, success, failed, waiting_for_base or no_base_build',
			},
			approval_status: {
				type: 'string',
				nullable: true,
				description:
					'Approval status of the latest comparison: approved, auto_approved or requires_approval',
			},
			comparison_error_message: {
				type: 'string',
				nullable: true,
				description: 'Error message when the latest comparison failed',
			},
			approvers: {
				type: 'array',
				description: 'People who approved the snapshot changes',
				items: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
							nullable: true,
							description:
								'Sentry user ID, or GitHub user ID for approvals from GitHub',
						},
						name: {
							type: 'string',
							nullable: true,
							description:
								'Display name of the approver, or GitHub login for approvals from GitHub',
						},
						email: {
							type: 'string',
							nullable: true,
							description:
								'Email address of the approver. Only set for Sentry users',
						},
						username: {
							type: 'string',
							nullable: true,
							description:
								'Username of the approver, or GitHub login for approvals from GitHub',
						},
						avatar_url: {
							type: 'string',
							nullable: true,
							description:
								'Avatar URL of the approver. Only set for approvals from GitHub',
						},
						approved_at: {
							type: 'string',
							nullable: true,
							description: 'When the approval was given (ISO 8601)',
						},
						source: {
							type: 'string',
							description: 'Where the approval was given: sentry or github',
							enum: ['sentry', 'github'],
						},
					},
				},
			},
		},
	}),
	SnapshotImageDetailResponse: () => ({
		type: 'object',
		properties: {
			image_file_name: {
				type: 'string',
				description: 'File name of the image',
			},
			comparison_status: {
				type: 'string',
				nullable: true,
				description:
					'Comparison result for the image: added, removed, changed, unchanged, renamed, errored or skipped. Null when there is no comparison',
			},
			head_image: {
				type: 'object',
				nullable: true,
				description:
					'Image in the head snapshot. Null when the image was removed',
				properties: {
					key: { type: 'string', description: 'Content hash of the image' },
					display_name: {
						type: 'string',
						nullable: true,
						description: 'Display name of the image',
					},
					group: {
						type: 'string',
						nullable: true,
						description: 'Group the image belongs to',
					},
					image_file_name: {
						type: 'string',
						description:
							'File name of the image, which identifies it within the snapshot',
					},
					width: {
						type: 'integer',
						description: 'Width of the image in pixels',
					},
					height: {
						type: 'integer',
						description: 'Height of the image in pixels',
					},
					canvas_theme: {
						type: 'string',
						nullable: true,
						description: 'Theme the image was rendered with: light or dark',
						enum: ['light', 'dark', null],
					},
					diff_threshold: {
						type: 'number',
						nullable: true,
						description:
							'Fraction of changed pixels, from 0 to 1, above which the image counts as changed',
					},
					description: {
						type: 'string',
						nullable: true,
						description: 'Description of the image',
					},
					tags: {
						type: 'object',
						nullable: true,
						description: 'Tags attached to the image',
						additionalProperties: { type: 'string' },
					},
					image_url: {
						type: 'string',
						description: 'API URL to download the image',
					},
				},
			},
			base_image: {
				type: 'object',
				nullable: true,
				description: 'Image in the base snapshot',
				properties: {
					key: { type: 'string', description: 'Content hash of the image' },
					display_name: {
						type: 'string',
						nullable: true,
						description: 'Display name of the image',
					},
					group: {
						type: 'string',
						nullable: true,
						description: 'Group the image belongs to',
					},
					image_file_name: {
						type: 'string',
						description:
							'File name of the image, which identifies it within the snapshot',
					},
					width: {
						type: 'integer',
						description: 'Width of the image in pixels',
					},
					height: {
						type: 'integer',
						description: 'Height of the image in pixels',
					},
					canvas_theme: {
						type: 'string',
						nullable: true,
						description: 'Theme the image was rendered with: light or dark',
						enum: ['light', 'dark', null],
					},
					diff_threshold: {
						type: 'number',
						nullable: true,
						description:
							'Fraction of changed pixels, from 0 to 1, above which the image counts as changed',
					},
					description: {
						type: 'string',
						nullable: true,
						description: 'Description of the image',
					},
					tags: {
						type: 'object',
						nullable: true,
						description: 'Tags attached to the image',
						additionalProperties: { type: 'string' },
					},
					image_url: {
						type: 'string',
						description: 'API URL to download the image',
					},
				},
			},
			diff_image_url: {
				type: 'string',
				nullable: true,
				description:
					'API URL to download the diff mask image. Only set for changed images',
			},
			diff_percentage: {
				type: 'number',
				nullable: true,
				description:
					'Fraction of pixels that changed, from 0 to 1. Only set for changed images',
			},
			previous_image_file_name: {
				type: 'string',
				nullable: true,
				description:
					'Previous file name of the image. Only set for renamed images',
			},
		},
	}),
	SnubaQueryValidator: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: [
			'aggregate',
			'dataset',
			'environment',
			'event_types',
			'query',
			'time_window',
		],
		properties: {
			query_type: { type: 'integer' },
			dataset: { type: 'string' },
			query: { type: 'string' },
			aggregate: { type: 'string' },
			time_window: { type: 'integer' },
			environment: { type: 'string', nullable: true, maxLength: 64 },
			event_types: { type: 'array', items: { type: 'string' } },
			group_by: { type: 'array', items: { type: 'string', maxLength: 200 } },
			extrapolation_mode: { type: 'string', nullable: true },
		},
	}),
	SourceMapDebug: () => ({
		type: 'object',
		required: [
			'dist',
			'exceptions',
			'has_debug_ids',
			'has_scraping_data',
			'has_uploaded_some_artifact_with_a_debug_id',
			'min_debug_id_sdk_version',
			'project_has_some_artifact_bundle',
			'release',
			'release_has_some_artifact',
			'sdk_debug_id_support',
			'sdk_version',
		],
		properties: {
			dist: {
				type: 'string',
				nullable: true,
				description: 'Distribution of the event',
			},
			release: {
				type: 'string',
				nullable: true,
				description: 'Release of the event',
			},
			exceptions: {
				type: 'array',
				description: 'Source map debug results for each exception in the event',
				items: {
					type: 'object',
					required: ['frames'],
					properties: {
						frames: {
							type: 'array',
							description:
								'Source map debug results for each frame of the exception',
							items: {
								type: 'object',
								required: [
									'debug_id_process',
									'release_process',
									'scraping_process',
								],
								properties: {
									debug_id_process: {
										type: 'object',
										description:
											'Results of resolving the frame with debug IDs',
										required: [
											'debug_id',
											'uploaded_source_file_with_correct_debug_id',
											'uploaded_source_map_with_correct_debug_id',
										],
										properties: {
											debug_id: {
												type: 'string',
												nullable: true,
												description:
													"Debug ID of the frame's source file. Null when the frame has none",
											},
											uploaded_source_file_with_correct_debug_id: {
												type: 'boolean',
												description:
													"Whether a source file with the frame's debug ID was uploaded",
											},
											uploaded_source_map_with_correct_debug_id: {
												type: 'boolean',
												description:
													"Whether a source map with the frame's debug ID was uploaded",
											},
										},
									},
									release_process: {
										type: 'object',
										nullable: true,
										description:
											'Results of resolving the frame with release artifacts. Null when the event has no release',
										required: [
											'abs_path',
											'matching_source_file_names',
											'matching_source_map_name',
											'source_file_lookup_result',
											'source_map_lookup_result',
											'source_map_reference',
										],
										properties: {
											abs_path: {
												type: 'string',
												description: "Absolute path of the frame's file",
											},
											matching_source_file_names: {
												type: 'array',
												description:
													"Uploaded file names that could match the frame's file",
												items: { type: 'string' },
											},
											matching_source_map_name: {
												type: 'string',
												nullable: true,
												description:
													"Name of the uploaded source map that matches the frame's file",
											},
											source_map_reference: {
												type: 'string',
												nullable: true,
												description:
													'Source map the source file refers to, from its sourceMappingURL or SourceMap header',
											},
											source_file_lookup_result: {
												type: 'string',
												description:
													'Result of looking up the source file in the release: found, wrong-dist or unsuccessful',
												enum: ['found', 'wrong-dist', 'unsuccessful'],
											},
											source_map_lookup_result: {
												type: 'string',
												description:
													'Result of looking up the source map in the release: found, wrong-dist or unsuccessful',
												enum: ['found', 'wrong-dist', 'unsuccessful'],
											},
										},
									},
									scraping_process: {
										type: 'object',
										description:
											"Results of fetching the frame's files from the web",
										required: ['source_file', 'source_map'],
										properties: {
											source_file: {
												description:
													"Result of fetching the frame's source file from the web. Null when there's no data",
												anyOf: [
													{
														type: 'object',
														required: ['status', 'url'],
														properties: {
															url: {
																type: 'string',
																description: 'URL Sentry fetched',
															},
															status: {
																type: 'string',
																description:
																	'Result of fetching the file, always success',
																enum: ['success'],
															},
														},
													},
													{
														type: 'object',
														required: ['status', 'url'],
														properties: {
															url: {
																type: 'string',
																description: "URL Sentry didn't fetch",
															},
															status: {
																type: 'string',
																description:
																	'Result of fetching the file, always not_attempted',
																enum: ['not_attempted'],
															},
														},
													},
													{ $ref: 'shared_161f118a4b' },
													{ type: 'null' },
												],
											},
											source_map: {
												description:
													"Result of fetching the frame's source map from the web. Null when there's no data",
												anyOf: [
													{
														type: 'object',
														required: ['status', 'url'],
														properties: {
															url: {
																type: 'string',
																description: 'URL Sentry fetched',
															},
															status: {
																type: 'string',
																description:
																	'Result of fetching the file, always success',
																enum: ['success'],
															},
														},
													},
													{
														type: 'object',
														required: ['status', 'url'],
														properties: {
															url: {
																type: 'string',
																description: "URL Sentry didn't fetch",
															},
															status: {
																type: 'string',
																description:
																	'Result of fetching the file, always not_attempted',
																enum: ['not_attempted'],
															},
														},
													},
													{ $ref: 'shared_161f118a4b' },
													{ type: 'null' },
												],
											},
										},
									},
								},
							},
						},
					},
				},
			},
			has_debug_ids: {
				type: 'boolean',
				description: 'Whether the event has debug IDs',
			},
			min_debug_id_sdk_version: {
				type: 'string',
				nullable: true,
				description:
					"Minimum SDK version that supports debug IDs. Null when there's none",
			},
			sdk_version: {
				type: 'string',
				nullable: true,
				description: 'Version of the SDK that sent the event',
			},
			project_has_some_artifact_bundle: {
				type: 'boolean',
				description: 'Whether the project has any artifact bundles',
			},
			release_has_some_artifact: {
				type: 'boolean',
				description: "Whether the event's release has any uploaded artifacts",
			},
			has_uploaded_some_artifact_with_a_debug_id: {
				type: 'boolean',
				description:
					'Whether any artifact with a debug ID was uploaded for the project',
			},
			sdk_debug_id_support: {
				type: 'string',
				description:
					"Whether the event's SDK supports debug IDs: not-supported, unofficial-sdk, needs-upgrade or full",
				enum: ['not-supported', 'unofficial-sdk', 'needs-upgrade', 'full'],
			},
			has_scraping_data: {
				type: 'boolean',
				description:
					'Whether the event has data about fetching source files from the web',
			},
		},
	}),
	StackPrefixesResponse: () => ({
		type: 'object',
		required: ['prefixes'],
		properties: {
			prefixes: {
				type: 'array',
				description: "Path prefixes of the project's stack trace frames",
				items: {
					type: 'object',
					required: ['fileCount', 'path'],
					properties: {
						path: { type: 'string', description: 'Path prefix' },
						fileCount: {
							type: 'integer',
							description: 'Number of files under the prefix',
						},
					},
				},
			},
		},
	}),
	StacktraceLinkResponse: () => ({
		type: 'object',
		required: ['config', 'error', 'integrations', 'sourceUrl'],
		properties: {
			sourcePath: {
				type: 'string',
				nullable: true,
				description:
					'Path of the file in the repository after the code mapping is applied',
			},
			attemptedUrl: {
				type: 'string',
				nullable: true,
				description: "URL Sentry tried when it couldn't find the file",
			},
			error: {
				type: 'string',
				nullable: true,
				description:
					'Why no link was found, such as no_code_mappings_for_project, stack_root_mismatch or file_not_found. Null when a link was found',
			},
			config: {
				type: 'object',
				nullable: true,
				description:
					'Code mapping used for the link. Null when no code mapping matches',
				required: [
					'automaticallyGenerated',
					'defaultBranch',
					'hasCodeOwner',
					'id',
					'integrationId',
					'projectId',
					'projectSlug',
					'provider',
					'repoId',
					'repoName',
					'sourceRoot',
					'stackRoot',
				],
				properties: {
					id: { type: 'string', description: 'ID of the code mapping' },
					projectId: { type: 'string', description: 'ID of the project' },
					projectSlug: { type: 'string', description: 'Slug of the project' },
					repoId: { type: 'string', description: 'ID of the repository' },
					repoName: { type: 'string', description: 'Name of the repository' },
					integrationId: {
						type: 'string',
						nullable: true,
						description: "ID of the repository's integration",
					},
					provider: { $ref: 'shared_c2c9fdab64' },
					stackRoot: {
						type: 'string',
						description: 'Stack trace path prefix that the mapping replaces',
					},
					sourceRoot: {
						type: 'string',
						description: 'Repository path prefix that replaces the stack root',
					},
					defaultBranch: {
						type: 'string',
						nullable: true,
						description: 'Branch to link source files on',
					},
					automaticallyGenerated: {
						type: 'boolean',
						description: 'Whether Sentry created the mapping automatically',
					},
					hasCodeOwner: {
						type: 'boolean',
						description: 'Whether the mapping has a CODEOWNERS file linked',
					},
				},
			},
			sourceUrl: {
				type: 'string',
				nullable: true,
				description:
					'URL of the file in the repository. Null when no link was found',
			},
			integrations: {
				type: 'array',
				description: 'Source code integrations of the organization',
				items: {
					type: 'object',
					required: [
						'accountType',
						'domainName',
						'icon',
						'id',
						'missingFeatures',
						'name',
						'outOfDate',
						'provider',
						'scopes',
						'status',
					],
					properties: {
						id: { type: 'string', description: 'ID of the integration' },
						name: {
							type: 'string',
							description:
								'Name of the integration, usually the connected account or workspace',
						},
						icon: {
							type: 'string',
							nullable: true,
							description: "URL of the connected account's icon",
						},
						domainName: {
							type: 'string',
							nullable: true,
							description:
								'Domain of the connected account, such as github.com/example-org',
						},
						accountType: {
							type: 'string',
							nullable: true,
							description:
								'Type of the connected account, such as Organization or User',
						},
						scopes: {
							type: 'array',
							nullable: true,
							description: 'Permission scopes granted to the integration',
							items: { type: 'string' },
						},
						outOfDate: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the installation lacks permissions the latest version of the integration needs. Null for providers without a permissions model',
						},
						missingFeatures: { $ref: 'shared_db2ccc29ed' },
						status: {
							type: 'string',
							description: 'Status of the integration',
							enum: [
								'active',
								'disabled',
								'pending_deletion',
								'deletion_in_progress',
							],
						},
						provider: { $ref: 'shared_269acca8a1' },
					},
				},
			},
		},
	}),
	StatusDetailsValidator: () => ({
		type: 'object',
		properties: {
			inNextRelease: {
				type: 'boolean',
				description:
					'If true, marks the issue as resolved in the next release.',
			},
			inRelease: {
				type: 'string',
				description:
					'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
			},
			inCommit: {
				description:
					'The commit data that the issue should use for resolution.',
				allOf: [{ $ref: 'InCommitValidator' }],
			},
			ignoreDuration: {
				type: 'integer',
				description: 'Ignore the issue until for this many minutes.',
				minimum: 0,
			},
			ignoreCount: {
				type: 'integer',
				description:
					'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
				minimum: 0,
			},
			ignoreWindow: {
				type: 'integer',
				description:
					'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
				minimum: 0,
				maximum: 10080,
			},
			ignoreUserCount: {
				type: 'integer',
				description:
					'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
				minimum: 0,
			},
			ignoreUserWindow: {
				type: 'integer',
				description:
					'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
				minimum: 0,
				maximum: 10080,
			},
		},
	}),
	SubmitUserFeedbackResponse: () => ({
		type: 'object',
		required: [
			'comments',
			'dateCreated',
			'email',
			'event',
			'eventID',
			'id',
			'issue',
			'name',
			'user',
		],
		properties: {
			id: { type: 'string', description: 'ID of the feedback' },
			eventID: {
				type: 'string',
				description: 'ID of the event the feedback is attached to',
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					"Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
			},
			email: {
				type: 'string',
				nullable: true,
				description:
					"Email address of the user who submitted the feedback. Falls back to the event user's email address",
			},
			comments: { type: 'string', description: 'Comments the user submitted' },
			dateCreated: {
				type: 'string',
				description: 'When the feedback was submitted (ISO 8601)',
			},
			user: { $ref: 'shared_f5bbd715f1' },
			event: {
				type: 'object',
				description: 'Event the feedback is attached to',
				required: ['eventID', 'id'],
				properties: {
					id: {
						type: 'string',
						description: 'ID of the event the feedback is attached to',
					},
					eventID: {
						type: 'string',
						description: 'ID of the event the feedback is attached to',
					},
				},
			},
			issue: {
				type: 'object',
				nullable: true,
				description:
					"Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
				required: [
					'annotations',
					'assignedTo',
					'culprit',
					'hasSeen',
					'id',
					'isBookmarked',
					'isPublic',
					'isSubscribed',
					'issueCategory',
					'issueType',
					'level',
					'logger',
					'metadata',
					'numComments',
					'permalink',
					'platform',
					'priority',
					'priorityLockedAt',
					'project',
					'seerAutofixLastTriggered',
					'seerExplorerAutofixLastTriggered',
					'seerFixabilityScore',
					'shareId',
					'shortId',
					'status',
					'statusDetails',
					'subscriptionDetails',
					'substatus',
					'title',
					'type',
				],
				properties: {
					isUnhandled: {
						type: 'boolean',
						description: 'Whether the issue includes unhandled events',
					},
					count: {
						type: 'string',
						description: 'Total number of events in the issue',
					},
					userCount: {
						type: 'integer',
						description: 'Number of users affected by the issue',
					},
					firstSeen: {
						type: 'string',
						nullable: true,
						description: 'When the issue was first seen (ISO 8601)',
					},
					lastSeen: {
						type: 'string',
						nullable: true,
						description: 'When the issue was last seen (ISO 8601)',
					},
					derivedData: { $ref: 'shared_a06a1397bb' },
					id: {
						type: 'string',
						description: 'ID of the issue',
						pattern: '^[0-9]+$',
					},
					shareId: {
						type: 'string',
						nullable: true,
						description:
							"ID used in the issue's public share URL. Null when the issue isn't shared",
					},
					shortId: {
						type: 'string',
						nullable: true,
						description: 'Short ID of the issue, such as PROJECT-1A',
					},
					title: { type: 'string', description: 'Title of the issue' },
					culprit: {
						type: 'string',
						nullable: true,
						description: 'Function or module where the issue occurs',
					},
					permalink: {
						type: 'string',
						description: 'URL of the issue in Sentry',
					},
					logger: {
						type: 'string',
						nullable: true,
						description: "Logger of the issue's events",
					},
					level: {
						type: 'string',
						description: 'Severity level of the issue',
						enum: [
							'sample',
							'debug',
							'info',
							'warning',
							'error',
							'fatal',
							'unknown',
						],
					},
					status: {
						type: 'string',
						description: 'Issue status',
						enum: [
							'resolved',
							'ignored',
							'pending_deletion',
							'pending_merge',
							'reprocessing',
							'unresolved',
						],
					},
					statusDetails: { $ref: 'shared_124f75f5e3' },
					substatus: {
						type: 'string',
						nullable: true,
						description:
							'Substatus of the issue, such as ongoing, regressed or escalating',
						enum: [
							'archived_until_escalating',
							'archived_until_condition_met',
							'archived_forever',
							'escalating',
							'ongoing',
							'regressed',
							'new',
							null,
						],
					},
					isPublic: {
						type: 'boolean',
						description: 'Whether the issue is shared publicly',
					},
					platform: {
						type: 'string',
						nullable: true,
						description: "Platform of the issue's events",
					},
					priority: {
						type: 'string',
						nullable: true,
						description: 'Priority of the issue: high, medium or low',
						enum: ['low', 'medium', 'high', null],
					},
					priorityLockedAt: {
						type: 'string',
						nullable: true,
						description:
							'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
					},
					seerFixabilityScore: {
						type: 'number',
						nullable: true,
						description:
							"Seer's score for how likely the issue is to be fixable",
					},
					seerAutofixLastTriggered: {
						type: 'string',
						nullable: true,
						description:
							'When Seer Autofix was last triggered for the issue (ISO 8601)',
					},
					seerExplorerAutofixLastTriggered: {
						type: 'string',
						nullable: true,
						description:
							'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
					},
					project: { $ref: 'shared_e65a978438' },
					type: {
						type: 'string',
						description: 'Event type of the issue, such as error or default',
						enum: [
							'default',
							'error',
							'csp',
							'nel',
							'hpkp',
							'expectct',
							'expectstaple',
							'transaction',
							'generic',
							'feedback',
						],
					},
					issueType: {
						type: 'string',
						description:
							'Issue type, such as error or performance_n_plus_one_db_queries',
					},
					issueCategory: {
						type: 'string',
						description: 'Issue category, such as error or performance',
					},
					metadata: { $ref: 'shared_3966510f6f' },
					numComments: {
						type: 'integer',
						description: 'Number of comments on the issue',
					},
					assignedTo: { $ref: 'shared_c5d83cb76d' },
					isBookmarked: {
						type: 'boolean',
						description: 'Whether the requesting user bookmarked the issue',
					},
					isSubscribed: {
						type: 'boolean',
						description:
							'Whether the requesting user is subscribed to the issue',
					},
					subscriptionDetails: { $ref: 'shared_b6728e06a4' },
					hasSeen: {
						type: 'boolean',
						description:
							'Whether the requesting user has seen the issue since it last occurred',
					},
					annotations: { $ref: 'shared_ef85edd8a3' },
				},
			},
		},
	}),
	TagKeyDetailsDict: () => ({
		type: 'object',
		required: ['key', 'name'],
		properties: {
			uniqueValues: {
				type: 'integer',
				nullable: true,
				description: 'Number of distinct values seen for the tag key',
			},
			totalValues: {
				type: 'integer',
				nullable: true,
				description:
					"Number of events counted for the tag key. For an issue tag, this is the issue's retained event count, including events without the tag",
			},
			topValues: {
				type: 'array',
				nullable: true,
				description: 'Most frequent values of the tag key, ordered by count',
				items: { $ref: 'shared_dcba5b3875' },
			},
			key: {
				type: 'string',
				description:
					'Tag key, with the `sentry:` prefix removed from built-in keys',
			},
			name: { type: 'string', description: 'Display label of the tag key' },
		},
	}),
	TagKeyValuesDict: () => ({
		type: 'array',
		items: { $ref: 'shared_dcba5b3875' },
	}),
	Team: () => ({
		type: 'object',
		required: [
			'access',
			'avatar',
			'dateCreated',
			'flags',
			'hasAccess',
			'id',
			'isMember',
			'isPending',
			'memberCount',
			'name',
			'slug',
			'teamRole',
		],
		properties: {
			id: { type: 'string', description: 'Team ID', pattern: '^[0-9]+$' },
			slug: {
				type: 'string',
				description: 'Team slug, unique within the organization',
				pattern: '^[-a-zA-Z0-9_]+$',
			},
			name: { type: 'string', description: 'Display name of the team' },
			dateCreated: {
				type: 'string',
				nullable: true,
				description: 'When the team was created (ISO 8601)',
			},
			isMember: {
				type: 'boolean',
				description: 'Whether the requesting user is a member of the team',
			},
			teamRole: {
				type: 'string',
				nullable: true,
				description: "The requesting user's role in the team",
			},
			flags: {
				type: 'object',
				description:
					'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
				additionalProperties: { type: 'boolean' },
			},
			access: {
				type: 'array',
				description:
					'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
				items: { type: 'string' },
			},
			hasAccess: {
				type: 'boolean',
				description:
					'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
			},
			isPending: {
				type: 'boolean',
				description:
					'Whether the requesting user has a pending request to join the team',
			},
			memberCount: {
				type: 'integer',
				description: 'Number of members in the team',
			},
			avatar: { $ref: 'shared_05eebeffcd' },
			externalTeams: {
				type: 'array',
				description:
					'Teams in external providers, such as Slack or GitHub, that are linked to this team',
				items: { $ref: 'ExternalActor' },
			},
			organization: {
				type: 'object',
				description: 'Organization the team belongs to',
				required: [
					'allowMemberInvite',
					'allowMemberProjectCreation',
					'allowSuperuserAccess',
					'avatar',
					'dateCreated',
					'hasAuthProvider',
					'id',
					'isEarlyAdopter',
					'links',
					'name',
					'require2FA',
					'slug',
					'status',
				],
				properties: {
					features: {
						type: 'array',
						description: 'Features enabled for the organization',
						items: { type: 'string' },
					},
					extraOptions: {
						type: 'object',
						description: 'Server-wide options that the Sentry UI reads',
						additionalProperties: { type: 'object', additionalProperties: {} },
					},
					access: {
						type: 'array',
						description: 'Scopes the requesting user has in the organization',
						items: { type: 'string' },
					},
					onboardingTasks: {
						type: 'array',
						description:
							'Onboarding tasks the organization has completed or skipped',
						items: {
							type: 'object',
							required: [
								'completionSeen',
								'data',
								'dateCompleted',
								'status',
								'task',
							],
							properties: {
								task: {
									type: 'string',
									nullable: true,
									description: 'Onboarding task key, such as create_project',
								},
								status: {
									type: 'string',
									description: 'Task status: complete or skipped',
								},
								completionSeen: {
									type: 'string',
									nullable: true,
									description:
										"When the task's completion was marked as seen, or null",
								},
								dateCompleted: {
									type: 'string',
									description: 'When the task was completed or skipped',
								},
								data: {
									type: 'object',
									description:
										"Data recorded for the task. Most tasks record none, so it's often empty",
									properties: {
										invited_member_id: {
											type: 'integer',
											description:
												'ID of the member whose invite completed the invite_member task',
										},
										platform: {
											type: 'string',
											nullable: true,
											description:
												'Platform of the first event, for the first_event task',
										},
										plugin: {
											type: 'string',
											description: 'Slug of the plugin enabled for the task',
										},
										providers: {
											type: 'array',
											description:
												'Integration providers installed for the integrations task',
											items: { type: 'string' },
										},
									},
								},
							},
						},
					},
					id: {
						type: 'string',
						description: 'Organization ID',
						pattern: '^[0-9]+$',
					},
					slug: {
						type: 'string',
						description: 'Organization slug',
						pattern: '^[-a-zA-Z0-9_]+$',
					},
					status: {
						type: 'object',
						description: 'Organization status',
						required: ['id', 'name'],
						properties: {
							id: {
								type: 'string',
								description:
									'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
							},
							name: {
								type: 'string',
								description: 'Status label, such as active or pending deletion',
							},
						},
					},
					name: {
						type: 'string',
						description: 'Organization name, or its slug when it has no name',
					},
					dateCreated: {
						type: 'string',
						description: 'When the organization was created (ISO 8601)',
					},
					isEarlyAdopter: {
						type: 'boolean',
						description: 'Whether the organization is an early adopter',
					},
					require2FA: {
						type: 'boolean',
						description: 'Whether members must use two-factor authentication',
					},
					avatar: {
						type: 'object',
						description: 'Organization avatar',
						properties: {
							avatarType: {
								type: 'string',
								description: 'Avatar type',
								enum: ['letter_avatar', 'upload', 'gravatar'],
							},
							avatarUuid: {
								type: 'string',
								nullable: true,
								description: 'ID of the uploaded avatar image, or null',
								pattern: '^[0-9a-f]{32}$',
							},
							avatarUrl: {
								type: 'string',
								nullable: true,
								description: 'URL of the avatar image, or null if none is set',
							},
						},
					},
					links: {
						type: 'object',
						description: 'Organization and region URLs',
						required: ['organizationUrl', 'regionUrl'],
						properties: {
							organizationUrl: {
								type: 'string',
								description: 'Base URL of the organization',
							},
							regionUrl: {
								type: 'string',
								description:
									"Base URL of the API for the organization's region",
							},
						},
					},
					hasAuthProvider: {
						type: 'boolean',
						description: 'Whether SSO is configured for the organization',
					},
					allowMemberInvite: {
						type: 'boolean',
						description: 'Whether members can invite other members',
					},
					allowMemberProjectCreation: {
						type: 'boolean',
						description: 'Whether members can create projects',
					},
					allowSuperuserAccess: {
						type: 'boolean',
						description:
							'Whether Sentry superusers can access the organization',
					},
				},
			},
			projects: {
				type: 'array',
				description: 'Projects the team has access to',
				items: {
					type: 'object',
					required: [
						'access',
						'avatar',
						'color',
						'dateCreated',
						'features',
						'firstEvent',
						'firstTransactionEvent',
						'hasAccess',
						'hasFeedbacks',
						'hasFlags',
						'hasInsightsAgentMonitoring',
						'hasInsightsAppStart',
						'hasInsightsAssets',
						'hasInsightsCaches',
						'hasInsightsDb',
						'hasInsightsHttp',
						'hasInsightsMCP',
						'hasInsightsQueues',
						'hasInsightsScreenLoad',
						'hasInsightsVitals',
						'hasLogs',
						'hasMinifiedStackTrace',
						'hasMonitors',
						'hasNewFeedbacks',
						'hasProfiles',
						'hasReplays',
						'hasSessions',
						'hasTraceMetrics',
						'id',
						'isBookmarked',
						'isInternal',
						'isMember',
						'isPublic',
						'name',
						'platform',
						'slug',
						'status',
					],
					properties: {
						stats: { $ref: 'shared_1facdc9ad1' },
						transactionStats: {
							type: 'array',
							description:
								'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
							items: {
								type: 'array',
								minLength: 2,
								maxLength: 2,
								items: { type: 'integer' },
							},
						},
						sessionStats: { $ref: 'shared_a4b9c754f9' },
						id: {
							type: 'string',
							description: 'ID of the project',
							pattern: '^[0-9]+$',
						},
						slug: {
							type: 'string',
							description: 'Slug of the project',
							pattern: '^[-a-zA-Z0-9_]+$',
						},
						name: { type: 'string', description: 'Name of the project' },
						platform: {
							type: 'string',
							nullable: true,
							description: 'Platform of the project',
						},
						dateCreated: {
							type: 'string',
							description: 'When the project was created (ISO 8601)',
						},
						isBookmarked: {
							type: 'boolean',
							description: 'Whether the requesting user bookmarked the project',
						},
						isMember: {
							type: 'boolean',
							description:
								'Whether the requesting user is a member of a team with access to the project',
						},
						features: {
							type: 'array',
							description: 'Features enabled for the project',
							items: { type: 'string' },
						},
						firstEvent: {
							type: 'string',
							nullable: true,
							description:
								'When the project received its first event (ISO 8601)',
						},
						firstTransactionEvent: {
							type: 'boolean',
							description: 'Whether the project has sent transactions',
						},
						access: {
							type: 'array',
							description:
								'Scopes the requesting user has on the project through team membership and organization role',
							items: { type: 'string' },
						},
						hasAccess: {
							type: 'boolean',
							description:
								'Whether the requesting user has access to the project',
						},
						hasFeedbacks: {
							type: 'boolean',
							description: 'Whether the project has sent user feedback',
						},
						hasFlags: {
							type: 'boolean',
							description: 'Whether the project has sent feature flags',
						},
						hasMinifiedStackTrace: {
							type: 'boolean',
							description:
								'Whether the project has sent an event with a minified stack trace',
						},
						hasMonitors: {
							type: 'boolean',
							description: 'Whether the project has cron monitors',
						},
						hasNewFeedbacks: {
							type: 'boolean',
							description:
								'Whether the project has sent user feedback from the user feedback widget',
						},
						hasProfiles: {
							type: 'boolean',
							description: 'Whether the project has sent profiles',
						},
						hasReplays: {
							type: 'boolean',
							description: 'Whether the project has sent replays',
						},
						hasSessions: {
							type: 'boolean',
							description: 'Whether the project has sent sessions',
						},
						hasInsightsHttp: {
							type: 'boolean',
							description:
								'Whether the project has sent HTTP request spans used by Insights',
						},
						hasInsightsDb: {
							type: 'boolean',
							description:
								'Whether the project has sent database spans used by Insights',
						},
						hasInsightsAssets: {
							type: 'boolean',
							description:
								'Whether the project has sent asset spans used by Insights',
						},
						hasInsightsAppStart: {
							type: 'boolean',
							description:
								'Whether the project has sent app start spans used by Insights',
						},
						hasInsightsScreenLoad: {
							type: 'boolean',
							description:
								'Whether the project has sent screen load spans used by Insights',
						},
						hasInsightsVitals: {
							type: 'boolean',
							description:
								'Whether the project has sent web vitals spans used by Insights',
						},
						hasInsightsCaches: {
							type: 'boolean',
							description:
								'Whether the project has sent cache spans used by Insights',
						},
						hasInsightsQueues: {
							type: 'boolean',
							description:
								'Whether the project has sent queue spans used by Insights',
						},
						hasInsightsAgentMonitoring: {
							type: 'boolean',
							description:
								'Whether the project has sent AI agent spans used by Insights',
						},
						hasInsightsMCP: {
							type: 'boolean',
							description:
								'Whether the project has sent MCP spans used by Insights',
						},
						hasLogs: {
							type: 'boolean',
							description:
								'Whether the project has sent logs. Always true outside sentry.io',
						},
						hasTraceMetrics: {
							type: 'boolean',
							description:
								'Whether the project has sent trace metrics. Always true outside sentry.io',
						},
						isInternal: {
							type: 'boolean',
							description:
								"Whether this is the Sentry install's own internal project",
						},
						isPublic: {
							type: 'boolean',
							description: 'Whether the project is public',
						},
						avatar: { $ref: 'shared_79dc882322' },
						color: {
							type: 'string',
							description:
								'Hex color code for the project, derived from its slug unless set explicitly',
						},
						status: {
							type: 'string',
							description: 'Status of the project: active, deleted, or unknown',
						},
					},
				},
			},
		},
	}),
	TeamSCIM: () => ({
		type: 'object',
		required: ['displayName', 'id', 'meta', 'schemas'],
		properties: {
			schemas: {
				type: 'array',
				description: 'SCIM schema URIs of the resource',
				items: { type: 'string' },
			},
			id: { type: 'string', description: 'Team ID' },
			displayName: { type: 'string', description: 'Display name of the team' },
			meta: {
				type: 'object',
				description: 'SCIM resource metadata',
				required: ['resourceType'],
				properties: {
					resourceType: {
						type: 'string',
						description: 'SCIM resource type, such as User or Group',
					},
				},
			},
			members: {
				type: 'array',
				description:
					'Members of the team. Included only when members are requested',
				items: {
					type: 'object',
					required: ['display', 'value'],
					properties: {
						value: { type: 'string', description: 'Organization member ID' },
						display: {
							type: 'string',
							description: 'Email address of the member',
						},
					},
				},
			},
		},
	}),
	TraceItemDetailsResponse: () => ({
		type: 'object',
		required: ['attributes', 'itemId', 'links', 'meta', 'timestamp'],
		properties: {
			itemId: {
				type: 'string',
				description:
					'The ID of the item. For a span, this is the 16-character span ID',
			},
			timestamp: {
				type: 'string',
				description:
					'When the item happened, as an RFC 3339 UTC timestamp ending in `Z`',
			},
			attributes: {
				type: 'array',
				description:
					'The attributes of the item, sorted by type and then by name',
				items: {
					type: 'object',
					required: ['name', 'type', 'value'],
					properties: {
						name: {
							type: 'string',
							description:
								'The public name of the attribute, such as `severity`. A custom number or boolean attribute is named `tags[,number]` or `tags[,boolean]`',
						},
						rawName: {
							type: 'string',
							description: 'The name the attribute is stored under',
						},
						type: {
							description:
								'The type of the attribute value: `str`, `int`, `float`, `bool` or `array`',
							anyOf: [
								{ type: 'string', enum: ['str', 'int', 'float', 'bool'] },
								{ type: 'string', enum: ['array'] },
							],
						},
						value: {
							description:
								'The attribute value. An `int` value is a string, so 64-bit integers keep their precision. An `array` value is a list of values of one type',
							anyOf: [
								{ type: 'number' },
								{ type: 'boolean' },
								{ type: 'string' },
								{
									type: 'array',
									items: {
										anyOf: [
											{ type: 'number' },
											{ type: 'boolean' },
											{ type: 'string' },
										],
									},
								},
							],
						},
					},
				},
			},
			meta: {
				type: 'object',
				description:
					'Processing metadata, keyed by attribute name, for attributes that were changed during ingestion, such as a value that was trimmed for length',
				additionalProperties: {
					description: 'Any JSON value',
					anyOf: [
						{ type: 'object', nullable: true, additionalProperties: true },
						{ type: 'array', items: {} },
						{ type: 'string' },
						{ type: 'number' },
						{ type: 'boolean' },
					],
				},
			},
			links: {
				type: 'array',
				nullable: true,
				description: 'The span links of the item, or null if it has none',
				items: {
					type: 'object',
					required: ['itemId', 'traceId'],
					properties: {
						itemId: {
							type: 'string',
							description: 'The ID of the linked span',
						},
						traceId: {
							type: 'string',
							description: 'The ID of the trace the linked span belongs to',
						},
						sampled: {
							type: 'boolean',
							description: 'Whether the linked span was sampled',
						},
						attributes: {
							type: 'array',
							description:
								"The attributes of the link. Attributes with values that aren't a string, number or boolean are left out",
							items: {
								type: 'object',
								required: ['name', 'type', 'value'],
								properties: {
									name: {
										type: 'string',
										description:
											'The name of the link attribute, such as `sentry.link.type`',
									},
									value: {
										description: 'The link attribute value',
										anyOf: [
											{ type: 'string' },
											{ type: 'integer' },
											{ type: 'number' },
											{ type: 'boolean' },
										],
									},
									type: {
										type: 'string',
										description: 'The type of the link attribute value',
										enum: ['str', 'int', 'float', 'bool'],
									},
								},
							},
						},
					},
				},
			},
			event: {
				type: 'object',
				description:
					'Fields of the event the item came from that are stored with it. Only present when at least one of them is',
				properties: {
					contexts: {
						description: 'The contexts of the event the item came from',
						anyOf: [
							{ type: 'object', nullable: true, additionalProperties: true },
							{ type: 'array', items: {} },
							{ type: 'string' },
							{ type: 'number' },
							{ type: 'boolean' },
						],
					},
					extra: {
						description: 'The extra data of the event the item came from',
						anyOf: [
							{ type: 'object', nullable: true, additionalProperties: true },
							{ type: 'array', items: {} },
							{ type: 'string' },
							{ type: 'number' },
							{ type: 'boolean' },
						],
					},
					breadcrumbs: {
						description:
							'The breadcrumbs of the event the item came from. Breadcrumb timestamps are ISO 8601 strings',
						anyOf: [
							{ type: 'object', nullable: true, additionalProperties: true },
							{ type: 'array', items: {} },
							{ type: 'string' },
							{ type: 'number' },
							{ type: 'boolean' },
						],
					},
				},
			},
		},
	}),
	TraceItemStatsResponse: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'array',
				description: 'Requested stats',
				items: {
					type: 'object',
					required: ['attributeDistributions'],
					properties: {
						attributeDistributions: {
							type: 'object',
							description: 'Value distributions of the attributes',
							required: ['data'],
							properties: {
								data: {
									type: 'object',
									description:
										'Value distribution of each attribute, by attribute name',
									additionalProperties: {
										type: 'array',
										items: {
											type: 'object',
											required: ['label', 'value'],
											properties: {
												label: {
													type: 'string',
													description: 'Value of the attribute',
												},
												value: {
													type: 'number',
													description: 'Number of items with the value',
												},
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	TraceLogsResponse: () => ({
		type: 'object',
		required: ['confidence', 'data', 'meta'],
		properties: {
			data: {
				type: 'array',
				description: 'The logs, sorted by the `sort` parameter',
				items: {
					type: 'object',
					required: [
						'id',
						'message',
						'project.id',
						'severity',
						'severity_number',
						'timestamp',
						'timestamp_precise',
						'trace',
					],
					properties: {
						id: { type: 'string', description: 'The ID of the log' },
						'project.id': {
							type: 'integer',
							description: 'The ID of the project the log belongs to',
						},
						trace: {
							type: 'string',
							description: 'The ID of the trace the log belongs to',
						},
						severity_number: {
							type: 'integer',
							description:
								'The OpenTelemetry severity number of the log, from 1 to 24, or 0 if unset',
						},
						severity: {
							type: 'string',
							description:
								'The severity text of the log, such as `info` or `error`',
						},
						timestamp: {
							type: 'string',
							description: 'When the log was recorded',
						},
						timestamp_precise: {
							type: 'integer',
							description:
								'When the log was recorded, in nanoseconds since the Unix epoch',
						},
						message: { type: 'string', description: 'The body of the log' },
					},
				},
			},
			meta: {
				type: 'object',
				description: 'Metadata about the query and its fields',
				required: ['fields'],
				properties: {
					fields: {
						type: 'object',
						description: 'Type of each returned field, keyed by field name',
						additionalProperties: { type: 'string' },
					},
					full_scan: {
						type: 'boolean',
						description:
							'Whether the query scanned the full data set rather than a downsampled sample',
					},
					bytes_scanned: {
						type: 'integer',
						nullable: true,
						description:
							"Number of bytes the query scanned, or null if it wasn't reported",
					},
					routingHint: {
						type: 'string',
						description:
							'Opaque routing hint of the query. Pass it unchanged as routing_hint when fetching the details of a log',
					},
				},
			},
			confidence: {
				type: 'array',
				description:
					'Sampling confidence of each row in `data`, keyed by field. Logs are not aggregated, so each entry is an empty object',
				items: {
					type: 'object',
					additionalProperties: {
						type: 'string',
						nullable: true,
						enum: ['low', 'high', null],
					},
				},
			},
		},
	}),
	UptimeMonitorDataSourceValidator: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: ['interval_seconds', 'timeout_ms', 'url'],
		properties: {
			url: { type: 'string', maxLength: 255 },
			headers: {
				type: 'object',
				description: 'Additional headers to send with the check request.',
				additionalProperties: {},
			},
			timeout_ms: {
				type: 'integer',
				description:
					'The number of milliseconds the request will wait for a response before timing-out.',
				minimum: 1000,
				maximum: 60000,
			},
			method: {
				type: 'string',
				description:
					'The HTTP method used to make the check request. * `GET` * `POST` * `HEAD` * `PUT` * `DELETE` * `PATCH` * `OPTIONS`',
				enum: ['GET', 'POST', 'HEAD', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
			},
			trace_sampling: {
				type: 'boolean',
				description:
					'When enabled allows check requets to be considered for dowstream performance tracing.',
			},
			response_capture_enabled: {
				type: 'boolean',
				description:
					'When enabled, response body and headers will be captured on check failures.',
			},
			body: {
				type: 'string',
				nullable: true,
				description: 'The body to send with the check request.',
			},
			interval_seconds: {
				type: 'integer',
				description:
					'Time in seconds between uptime checks. * `60` - 1 minute * `300` - 5 minutes * `600` - 10 minutes * `1200` - 20 minutes * `1800` - 30 minutes * `3600` - 1 hour',
				enum: [60, 300, 600, 1200, 1800, 3600],
			},
			assertion: {
				type: 'object',
				nullable: true,
				description: 'The assertion to send with the check request.',
				additionalProperties: {},
			},
		},
	}),
	WidgetLayout: () => ({
		type: 'object',
		description:
			'Widget grid layout position and dimensions. The dashboard uses a 6-column grid. Required keys: x, y, w, h, minH. Constraints: x (0-5), y (>= 0), w (1-6), h (>= 1), minH (>= 1), and x + w <= 6.',
		required: ['h', 'min_h', 'w', 'x', 'y'],
		properties: {
			x: {
				type: 'integer',
				description: 'Column position (0-indexed).',
				minimum: 0,
				maximum: 5,
			},
			y: {
				type: 'integer',
				description: 'Row position (0-indexed).',
				minimum: 0,
			},
			w: {
				type: 'integer',
				description: 'Width in grid columns (1-6).',
				minimum: 1,
				maximum: 6,
			},
			h: { type: 'integer', description: 'Height in grid rows.', minimum: 1 },
			min_h: {
				type: 'integer',
				description: 'Minimum height in grid rows.',
				minimum: 1,
			},
		},
	}),
	Workflow: () => ({
		type: 'object',
		required: [
			'actionFilters',
			'config',
			'createdBy',
			'dateCreated',
			'dateUpdated',
			'detectorIds',
			'enabled',
			'environment',
			'id',
			'lastTriggered',
			'name',
			'organizationId',
			'owner',
			'triggers',
			'type',
		],
		properties: {
			id: { type: 'string', description: 'Workflow ID' },
			name: { type: 'string', description: 'Workflow name' },
			type: {
				type: 'string',
				description: 'Type of the workflow, such as alert',
			},
			organizationId: {
				type: 'string',
				description: 'ID of the organization the workflow belongs to',
			},
			createdBy: {
				type: 'string',
				nullable: true,
				description: 'ID of the user who created the workflow',
			},
			dateCreated: {
				type: 'string',
				description: 'When the workflow was created (ISO 8601)',
			},
			dateUpdated: {
				type: 'string',
				description: 'When the workflow was last updated (ISO 8601)',
			},
			triggers: {
				type: 'object',
				nullable: true,
				description: 'Conditions on which the workflow triggers',
				properties: {
					id: { type: 'string', description: 'ID of the condition group' },
					organizationId: {
						type: 'string',
						description: 'ID of the organization',
					},
					logicType: {
						type: 'string',
						description: 'How the conditions in the group combine',
						enum: ['any', 'any-short', 'all', 'none'],
					},
					conditions: { $ref: 'shared_d451304612' },
					actions: { $ref: 'shared_6f71cccb7d' },
				},
			},
			actionFilters: {
				type: 'array',
				nullable: true,
				description:
					'Filters to run before actions fire, each with the actions to fire',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string', description: 'ID of the condition group' },
						organizationId: {
							type: 'string',
							description: 'ID of the organization',
						},
						logicType: {
							type: 'string',
							description: 'How the conditions in the group combine',
							enum: ['any', 'any-short', 'all', 'none'],
						},
						conditions: { $ref: 'shared_d451304612' },
						actions: { $ref: 'shared_6f71cccb7d' },
					},
				},
			},
			environment: {
				type: 'string',
				nullable: true,
				description:
					'Name of the environment the workflow is limited to. Null for all environments',
			},
			config: {
				type: 'object',
				description:
					'Configuration of the workflow, such as frequency in minutes',
				additionalProperties: false,
				properties: {
					frequency: {
						type: 'integer',
						description:
							'How often the workflow should fire for a Group (minutes)',
						minimum: 0,
					},
				},
			},
			detectorIds: {
				type: 'array',
				nullable: true,
				description: 'IDs of the monitors connected to the workflow',
				items: { type: 'string' },
			},
			enabled: {
				type: 'boolean',
				description: 'Whether the workflow is enabled',
			},
			lastTriggered: {
				type: 'string',
				nullable: true,
				description: 'When the workflow last fired (ISO 8601)',
			},
			owner: {
				type: 'string',
				nullable: true,
				description:
					'Team or user that owns the workflow, such as user:123 or team:456',
			},
		},
	}),
	WorkflowAction: () => ({
		oneOf: [
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['discord'] },
					data: {
						type: 'object',
						description: 'Schema for Discord action data blob',
						additionalProperties: false,
						properties: {
							tags: {
								type: 'string',
								description: 'Tags to add to the message',
							},
						},
					},
					config: {
						type: 'object',
						description: 'The configuration schema for a Discord Action',
						required: ['targetIdentifier', 'targetType'],
						additionalProperties: false,
						properties: {
							targetIdentifier: { type: 'string' },
							targetDisplay: { type: 'string', nullable: true },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['email'] },
					data: {
						type: 'object',
						additionalProperties: false,
						properties: {
							fallthroughType: {
								type: 'string',
								description:
									'The fallthrough type for issue owners email notifications',
								enum: ['AllMembers', 'ActiveMembers', 'NoOne'],
							},
						},
					},
					config: {
						type: 'object',
						description: 'The configuration schema for an email Action',
						required: ['targetType'],
						additionalProperties: false,
						properties: {
							targetIdentifier: {
								type: 'string',
								nullable: true,
								description:
									"The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
							},
							targetDisplay: { nullable: true },
							targetType: {
								type: 'string',
								enum: ['user', 'team', 'issue_owners'],
							},
						},
					},
					status: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['github'] },
					data: { $ref: 'shared_ef7bd5e364' },
					config: {
						type: 'object',
						description: 'The configuration schema for a Ticketing Action',
						properties: {
							targetIdentifier: { nullable: true },
							targetDisplay: { nullable: true },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['github_enterprise'] },
					data: { $ref: 'shared_ef7bd5e364' },
					config: {
						type: 'object',
						description: 'The configuration schema for a Ticketing Action',
						properties: {
							targetIdentifier: { nullable: true },
							targetDisplay: { nullable: true },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['jira'] },
					data: { $ref: 'shared_2dfbb0ec03' },
					config: {
						type: 'object',
						description: 'The configuration schema for a Ticketing Action',
						properties: {
							targetIdentifier: { nullable: true },
							targetDisplay: { nullable: true },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['jira_server'] },
					data: { $ref: 'shared_2dfbb0ec03' },
					config: {
						type: 'object',
						description: 'The configuration schema for a Ticketing Action',
						properties: {
							targetIdentifier: { nullable: true },
							targetDisplay: { nullable: true },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['msteams'] },
					data: {
						type: 'object',
						description: 'Schema for MSTeams action data blob',
						additionalProperties: false,
						properties: {},
					},
					config: {
						type: 'object',
						description: 'The configuration schema for a Messaging Action',
						required: ['targetDisplay', 'targetType'],
						additionalProperties: false,
						properties: {
							targetIdentifier: { type: 'string' },
							targetDisplay: { type: 'string' },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['opsgenie'] },
					data: {
						type: 'object',
						additionalProperties: false,
						properties: {
							priority: {
								type: 'string',
								description: 'The priority of the opsgenie action',
								enum: ['P1', 'P2', 'P3', 'P4', 'P5'],
							},
						},
					},
					config: { $ref: 'shared_54712c3e7d' },
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['pagerduty'] },
					data: {
						type: 'object',
						additionalProperties: false,
						properties: {
							priority: {
								type: 'string',
								description: 'The priority of the pagerduty action',
								enum: ['default', 'critical', 'warning', 'error', 'info'],
							},
						},
					},
					config: { $ref: 'shared_54712c3e7d' },
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['seer_workflow'] },
					data: { type: 'object', additionalProperties: false, properties: {} },
					config: {
						type: 'object',
						additionalProperties: false,
						properties: {},
					},
					status: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['sentry_app'] },
					data: {
						type: 'object',
						description: 'The data schema for a Sentry App Action',
						additionalProperties: false,
						properties: { settings: { type: 'array' } },
					},
					config: {
						type: 'object',
						description: 'The configuration schema for a Sentry App Action',
						required: ['targetType', 'targetIdentifier'],
						additionalProperties: false,
						properties: {
							targetIdentifier: { type: 'string', pattern: '^[0-9]+$' },
							targetDisplay: { type: 'string', nullable: true },
							targetType: { type: 'string', enum: ['sentry_app'] },
						},
					},
					status: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['slack'] },
					data: {
						type: 'object',
						description: 'Schema for Slack action data blob',
						additionalProperties: false,
						properties: {
							tags: {
								type: 'string',
								description: 'Tags to add to the message',
							},
							notes: {
								type: 'string',
								description: 'Notes to add to the message',
							},
						},
					},
					config: {
						type: 'object',
						description: 'The configuration schema for a Messaging Action',
						required: ['targetType'],
						additionalProperties: false,
						properties: {
							targetIdentifier: { type: 'string' },
							targetDisplay: { type: 'string' },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['slack_staging'] },
					data: {
						type: 'object',
						description: 'Schema for Slack action data blob',
						additionalProperties: false,
						properties: {
							tags: {
								type: 'string',
								description: 'Tags to add to the message',
							},
							notes: {
								type: 'string',
								description: 'Notes to add to the message',
							},
						},
					},
					config: {
						type: 'object',
						description: 'The configuration schema for a Messaging Action',
						required: ['targetType'],
						additionalProperties: false,
						properties: {
							targetIdentifier: { type: 'string' },
							targetDisplay: { type: 'string' },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config', 'integrationId'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['vsts'] },
					data: { $ref: 'shared_2dfbb0ec03' },
					config: {
						type: 'object',
						description: 'The configuration schema for a Ticketing Action',
						properties: {
							targetIdentifier: { nullable: true },
							targetDisplay: { nullable: true },
							targetType: { type: 'string', enum: ['specific'] },
						},
					},
					status: { type: 'string' },
					integrationId: { type: 'string' },
				},
			},
			{
				type: 'object',
				required: ['type', 'data', 'config'],
				properties: {
					id: { type: 'string' },
					type: { type: 'string', enum: ['webhook'] },
					data: { type: 'object' },
					config: {
						type: 'object',
						description: 'The configuration schema for Webhook Actions',
						properties: {
							targetIdentifier: { type: 'string' },
							targetDisplay: { nullable: true },
							targetType: { type: 'null' },
						},
					},
					status: { type: 'string' },
				},
			},
		],
	}),
	shared_002dbc6099: () => ({
		type: 'string',
		enum: [
			'errors',
			'logs',
			'profile_functions',
			'spans',
			'tracemetrics',
			'uptime_results',
		],
		description:
			'Which dataset to query. The chosen dataset determines which fields are queryable. - `errors` - Error events. - `logs` - Structured log events. - `profile_functions` - Function-level Profiling data. - `spans` - Distributed tracing span events. - `tracemetrics` - Application Metrics. - `uptime_results` - Uptime monitoring check results.',
	}),
	shared_027268a2c3: () => ({
		type: 'object',
		description: 'Configuration for preprod static analysis detector',
		required: ['thresholdType', 'measurement'],
		additionalProperties: false,
		properties: {
			thresholdType: {
				type: 'string',
				description: 'The type of threshold to apply',
				enum: ['absolute_diff', 'absolute', 'relative_diff'],
			},
			measurement: {
				type: 'string',
				description: 'The measurement to track',
				enum: ['install_size', 'download_size'],
			},
			query: {
				type: 'string',
				description: 'Search query to filter which artifacts are monitored',
			},
		},
	}),
	shared_031459778f: () => ({
		type: 'array',
		description: 'Images that can be optimized',
		items: {
			type: 'object',
			required: [
				'colorspace',
				'conversionSavings',
				'currentSize',
				'filePath',
				'heicSize',
				'idiom',
				'minifiedSize',
				'minifySavings',
			],
			properties: {
				filePath: {
					type: 'string',
					description: 'Path of the image inside the build',
				},
				currentSize: {
					type: 'integer',
					description: 'Current size of the image in bytes',
				},
				minifySavings: {
					type: 'integer',
					description: 'Savings from minifying the image in bytes',
				},
				minifiedSize: {
					type: 'integer',
					nullable: true,
					description:
						'Size of the minified image in bytes. Null when not computed',
				},
				conversionSavings: {
					type: 'integer',
					description: 'Savings from converting the image to HEIC in bytes',
				},
				heicSize: {
					type: 'integer',
					nullable: true,
					description:
						'Size of the image as HEIC in bytes. Null when not computed',
				},
				idiom: {
					type: 'string',
					nullable: true,
					description:
						'Asset catalog idiom of the image. Null outside asset catalogs',
				},
				colorspace: {
					type: 'string',
					nullable: true,
					description:
						'Asset catalog color space of the image. Null outside asset catalogs',
				},
			},
		},
	}),
	shared_038aa9ad73: () => ({
		type: 'object',
		description: 'User avatar',
		properties: {
			avatarType: {
				type: 'string',
				description: 'Avatar type',
				enum: ['letter_avatar', 'upload', 'gravatar'],
			},
			avatarUuid: {
				type: 'string',
				nullable: true,
				description: 'ID of the uploaded avatar image, or null',
				pattern: '^[0-9a-f]{32}$',
			},
			avatarUrl: {
				type: 'string',
				nullable: true,
				description: 'URL of the avatar image, or null if none is set',
			},
		},
	}),
	shared_05eebeffcd: () => ({
		type: 'object',
		description: 'Team avatar',
		properties: {
			avatarType: {
				type: 'string',
				description: 'Avatar type',
				enum: ['letter_avatar', 'upload', 'gravatar'],
			},
			avatarUuid: {
				type: 'string',
				nullable: true,
				description: 'ID of the uploaded avatar image, or null',
				pattern: '^[0-9a-f]{32}$',
			},
			avatarUrl: {
				type: 'string',
				nullable: true,
				description: 'URL of the avatar image, or null if none is set',
			},
		},
	}),
	shared_05fc35c02f: () => ({
		type: 'string',
		enum: ['sum(quantity)', 'sum(times_seen)'],
		minLength: 1,
		description:
			"the `sum(quantity)` field is bytes for attachments, and all others the 'event' count for those types of events. `sum(times_seen)` sums the number of times an event has been seen. For 'normal' event types, this will be equal to `sum(quantity)` for now. For sessions, quantity will sum the total number of events seen in a session, while `times_seen` will be the unique number of sessions. and for...",
	}),
	shared_08cbb68a60: () => ({
		type: 'object',
		required: ['logicType'],
		properties: {
			id: { type: 'integer' },
			logicType: { type: 'string', enum: ['any-short'] },
			conditions: {
				type: 'array',
				items: {
					oneOf: [
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['every_event'] },
								comparison: { type: 'boolean' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['first_seen_event'] },
								comparison: { type: 'boolean' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['issue_resolved_trigger'] },
								comparison: { type: 'boolean' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['reappeared_event'] },
								comparison: { type: 'boolean' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['regression_event'] },
								comparison: { type: 'boolean' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['seer_activity_trigger'] },
								comparison: {
									type: 'array',
									minItems: 1,
									uniqueItems: true,
									items: {
										type: 'string',
										enum: [
											'rca_completed',
											'solution_completed',
											'coding_completed',
											'pr_ready_for_review',
										],
									},
								},
								conditionResult: {},
							},
						},
					],
				},
			},
		},
	}),
	shared_09421ff68f: () => ({
		oneOf: [
			{ $ref: 'shared_545dc37c09' },
			{ $ref: 'shared_2617dba428' },
			{ $ref: 'shared_fe5beda48f' },
			{ $ref: 'shared_bbee74aa92' },
			{ $ref: 'shared_cddaf9bc7c' },
		],
	}),
	shared_0a627f6946: () => ({
		type: 'object',
		nullable: true,
		description: 'Hermes bytecode files that contain debug info',
		required: ['files', 'totalSavings'],
		properties: {
			totalSavings: {
				type: 'integer',
				description: 'Potential savings of the insight in bytes',
			},
			files: { $ref: 'shared_deb6cfcecd' },
		},
	}),
	shared_0ecacd0f4d: () => ({
		type: 'object',
		required: ['dateCreated', 'dateUsed', 'id', 'name', 'type'],
		properties: {
			id: { type: 'string', description: 'Authenticator ID' },
			type: {
				type: 'string',
				description: 'Authenticator type, such as totp, sms, u2f or recovery',
			},
			name: {
				type: 'string',
				description: 'Display name of the authenticator type',
			},
			dateCreated: {
				type: 'string',
				description: 'When the authenticator was added',
			},
			dateUsed: {
				type: 'string',
				nullable: true,
				description: 'When the authenticator was last used, or null',
			},
		},
	}),
	shared_124f75f5e3: () => ({
		type: 'object',
		description:
			"Details of the issue's status, such as when an ignore expires or which release resolves it",
		properties: {
			ignoreCount: {
				type: 'integer',
				nullable: true,
				description:
					'Number of additional events after which the issue stops being ignored',
			},
			ignoreUntil: {
				type: 'string',
				nullable: true,
				description: 'When the issue stops being ignored (ISO 8601)',
			},
			ignoreUserCount: {
				type: 'integer',
				nullable: true,
				description:
					'Number of additional affected users after which the issue stops being ignored',
			},
			ignoreUserWindow: {
				type: 'integer',
				nullable: true,
				description: 'Time window in minutes for ignoreUserCount',
			},
			ignoreWindow: {
				type: 'integer',
				nullable: true,
				description: 'Time window in minutes for ignoreCount',
			},
			actor: {
				type: 'object',
				nullable: true,
				description: 'User who ignored or resolved the issue',
				required: [
					'avatarUrl',
					'dateJoined',
					'email',
					'emails',
					'experiments',
					'has2fa',
					'hasPasswordAuth',
					'id',
					'isActive',
					'isManaged',
					'isStaff',
					'isSuperuser',
					'isSuspended',
					'lastActive',
					'lastLogin',
					'name',
					'username',
				],
				properties: {
					identities: { $ref: 'shared_764260911b' },
					avatar: { $ref: 'shared_038aa9ad73' },
					authenticators: { $ref: 'shared_df4c1a5c20' },
					canReset2fa: {
						type: 'boolean',
						description:
							"Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
					},
					id: { type: 'string', description: 'User ID', pattern: '^[0-9]+$' },
					name: {
						type: 'string',
						description:
							"Display name: the user's name, or their email or username if no name is set",
					},
					username: { type: 'string', description: 'Username' },
					email: { type: 'string', description: 'Primary email address' },
					avatarUrl: {
						type: 'string',
						description: 'Gravatar URL for the primary email address',
					},
					isActive: {
						type: 'boolean',
						description: 'Whether the account is active',
					},
					isSuspended: {
						type: 'boolean',
						description:
							"Whether the account is suspended. Suspended users can't sign in",
					},
					hasPasswordAuth: {
						type: 'boolean',
						description: 'Whether the user has a password set',
					},
					isManaged: {
						type: 'boolean',
						description:
							'Whether the account is managed, which stops the user from changing their username, password and similar details',
					},
					dateJoined: {
						type: 'string',
						description: 'When the account was created',
					},
					lastLogin: {
						type: 'string',
						nullable: true,
						description: 'When the user last signed in, or null',
					},
					has2fa: {
						type: 'boolean',
						description:
							'Whether the user has two-factor authentication enabled',
					},
					lastActive: {
						type: 'string',
						nullable: true,
						description: 'When the user was last active, or null',
					},
					isSuperuser: {
						type: 'boolean',
						description: 'Whether the user is a superuser',
					},
					isStaff: {
						type: 'boolean',
						description: 'Whether the user has staff status',
					},
					experiments: {
						type: 'object',
						description: 'Deprecated. Always an empty object',
						additionalProperties: { type: 'string' },
					},
					emails: { $ref: 'shared_3a50c791f6' },
				},
			},
			inNextRelease: {
				type: 'boolean',
				description: 'Whether the issue is resolved in the next release',
			},
			inRelease: {
				type: 'string',
				description: 'Version of the release the issue is resolved in',
			},
			inCommit: {
				type: 'string',
				description: 'Commit the issue is resolved in',
			},
			pendingEvents: {
				type: 'integer',
				description: 'Number of events still waiting to be reprocessed',
			},
			info: {
				type: 'object',
				nullable: true,
				description: 'Reprocessing progress details',
				required: ['dateCreated', 'syncCount', 'totalEvents'],
				properties: {
					dateCreated: {
						type: 'string',
						description: 'When reprocessing started (ISO 8601)',
					},
					syncCount: {
						type: 'integer',
						description:
							'Number of events in the issue when reprocessing started',
					},
					totalEvents: {
						type: 'integer',
						description:
							'Number of events to reprocess, at most the requested maximum',
					},
				},
			},
		},
	}),
	shared_1376ee8f0d: () => ({
		type: 'object',
		required: ['items', 'nextCursor', 'hasMore'],
		'x-page': true,
		properties: {
			items: { $ref: 'ListClientKeysResponse' },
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
	}),
	shared_161f118a4b: () => ({
		type: 'object',
		required: ['details', 'reason', 'status', 'url'],
		properties: {
			url: { type: 'string', description: 'URL Sentry failed to fetch' },
			status: {
				type: 'string',
				description: 'Result of fetching the file, always failure',
				enum: ['failure'],
			},
			reason: {
				type: 'string',
				description:
					'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
				enum: [
					'not_found',
					'disabled',
					'invalid_host',
					'permission_denied',
					'timeout',
					'download_error',
					'other',
				],
			},
			details: {
				type: 'string',
				nullable: true,
				description: 'More details about the failure',
			},
		},
	}),
	shared_17b0c9949e: () => ({
		type: 'object',
		description:
			"The configuration for the data forwarder, specific to the provider type. For a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. For a 'segment' provider, the required keys are write_key. For a 'splunk' provider, the required keys are instance_url, index, source, token.",
		additionalProperties: { type: 'string' },
	}),
	shared_19ea2767db: () => ({
		description:
			'Author of the pull request, or an empty object when it has none',
		anyOf: [
			{
				type: 'object',
				required: [
					'avatarUrl',
					'dateJoined',
					'email',
					'emails',
					'experiments',
					'has2fa',
					'hasPasswordAuth',
					'id',
					'isActive',
					'isManaged',
					'isStaff',
					'isSuperuser',
					'isSuspended',
					'lastActive',
					'lastLogin',
					'name',
					'username',
				],
				properties: {
					identities: {
						type: 'array',
						description:
							'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
						items: {
							type: 'object',
							required: [
								'dateSynced',
								'dateVerified',
								'id',
								'name',
								'organization',
								'provider',
							],
							properties: {
								id: { type: 'string', description: 'SSO identity ID' },
								name: {
									type: 'string',
									description: "User's identifier at the auth provider",
								},
								organization: {
									type: 'object',
									description: 'Organization the auth provider belongs to',
									required: ['name', 'slug'],
									properties: {
										slug: { type: 'string', description: 'Organization slug' },
										name: { type: 'string', description: 'Organization name' },
									},
								},
								provider: {
									type: 'object',
									description: 'Auth provider of the identity',
									required: ['id', 'name'],
									properties: {
										id: {
											type: 'string',
											description: 'Auth provider key, such as google or saml2',
										},
										name: {
											type: 'string',
											description: 'Display name of the auth provider',
										},
									},
								},
								dateVerified: {
									type: 'string',
									description:
										'When the identity was last verified by signing in through the auth provider',
								},
								dateSynced: {
									type: 'string',
									description:
										'When the identity was last synced from the auth provider',
								},
							},
						},
					},
					avatar: {
						type: 'object',
						description: 'User avatar',
						properties: {
							avatarType: {
								type: 'string',
								description: 'Avatar type',
								enum: ['letter_avatar', 'upload', 'gravatar'],
							},
							avatarUuid: {
								type: 'string',
								nullable: true,
								description: 'ID of the uploaded avatar image, or null',
								pattern: '^[0-9a-f]{32}$',
							},
							avatarUrl: {
								type: 'string',
								nullable: true,
								description: 'URL of the avatar image, or null if none is set',
							},
						},
					},
					authenticators: {
						type: 'array',
						description:
							'Two-factor authenticators of the user, without backup methods such as recovery codes',
						items: {
							type: 'object',
							required: ['dateCreated', 'dateUsed', 'id', 'name', 'type'],
							properties: {
								id: { type: 'string', description: 'Authenticator ID' },
								type: {
									type: 'string',
									description:
										'Authenticator type, such as totp, sms, u2f or recovery',
								},
								name: {
									type: 'string',
									description: 'Display name of the authenticator type',
								},
								dateCreated: {
									type: 'string',
									description: 'When the authenticator was added',
								},
								dateUsed: {
									type: 'string',
									nullable: true,
									description: 'When the authenticator was last used, or null',
								},
							},
						},
					},
					canReset2fa: {
						type: 'boolean',
						description:
							"Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
					},
					id: { type: 'string', description: 'User ID', pattern: '^[0-9]+$' },
					name: {
						type: 'string',
						description:
							"Display name: the user's name, or their email or username if no name is set",
					},
					username: { type: 'string', description: 'Username' },
					email: { type: 'string', description: 'Primary email address' },
					avatarUrl: {
						type: 'string',
						description: 'Gravatar URL for the primary email address',
					},
					isActive: {
						type: 'boolean',
						description: 'Whether the account is active',
					},
					isSuspended: {
						type: 'boolean',
						description:
							"Whether the account is suspended. Suspended users can't sign in",
					},
					hasPasswordAuth: {
						type: 'boolean',
						description: 'Whether the user has a password set',
					},
					isManaged: {
						type: 'boolean',
						description:
							'Whether the account is managed, which stops the user from changing their username, password and similar details',
					},
					dateJoined: {
						type: 'string',
						description: 'When the account was created',
					},
					lastLogin: {
						type: 'string',
						nullable: true,
						description: 'When the user last signed in, or null',
					},
					has2fa: {
						type: 'boolean',
						description:
							'Whether the user has two-factor authentication enabled',
					},
					lastActive: {
						type: 'string',
						nullable: true,
						description: 'When the user was last active, or null',
					},
					isSuperuser: {
						type: 'boolean',
						description: 'Whether the user is a superuser',
					},
					isStaff: {
						type: 'boolean',
						description: 'Whether the user has staff status',
					},
					experiments: {
						type: 'object',
						description: 'Deprecated. Always an empty object',
						additionalProperties: { type: 'string' },
					},
					emails: {
						type: 'array',
						description:
							'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
						items: {
							type: 'object',
							required: ['email', 'id', 'is_verified'],
							properties: {
								id: { type: 'string', description: 'Email ID' },
								email: { type: 'string', description: 'Email address' },
								is_verified: {
									type: 'boolean',
									description: 'Whether the email address is verified',
								},
							},
						},
					},
				},
			},
			{
				type: 'object',
				required: ['email', 'name'],
				properties: {
					name: {
						type: 'string',
						nullable: true,
						description: 'Commit author name',
					},
					email: { type: 'string', description: 'Commit author email' },
				},
			},
			{
				type: 'object',
				description:
					"The commit and pull request serializers emit `{}` for `author` when there's no mapped author, so the published schema must allow an empty object alongside a populated `Author`.",
			},
		],
	}),
	shared_1d463371bb: () => ({
		anyOf: [
			{
				type: 'object',
				required: ['type', 'name', 'label'],
				properties: {
					type: {
						type: 'string',
						description: 'Type of the element',
						enum: ['select'],
					},
					label: { type: 'string', description: 'Label of the form field' },
					name: {
						type: 'string',
						description:
							'Name of the form field, which keys its value in the submitted form',
					},
					async: {
						type: 'boolean',
						description:
							'Whether the field loads its options from uri as the user types',
					},
					skip_load_on_open: {
						type: 'boolean',
						description:
							'Whether to skip loading the options from uri when the form opens',
					},
					multiple: {
						type: 'boolean',
						description: 'Whether more than one option can be selected',
					},
					uri: {
						type: 'string',
						format: 'uri-reference',
						description:
							"Path on the integration's server that Sentry sends requests to",
						pattern: '^\\/',
					},
					options: {
						type: 'array',
						description: 'Options to choose from, each a two-item array',
						minItems: 1,
						items: {
							type: 'array',
							minItems: 2,
							maxItems: 2,
							items: { anyOf: [{ type: 'string' }, { type: 'number' }] },
						},
					},
					depends_on: {
						type: 'array',
						description:
							"Names of the fields that this field's options depend on",
						minItems: 1,
						items: { type: 'string' },
					},
					choices: {
						type: 'array',
						description:
							'Options to choose from, loaded from options or from uri. Each is a two-item array',
						items: {
							type: 'array',
							minItems: 2,
							maxItems: 2,
							items: { anyOf: [{ type: 'string' }, { type: 'number' }] },
						},
					},
					defaultValue: {
						type: 'string',
						description:
							'Value selected by default, from the options loaded from uri',
					},
				},
			},
			{
				type: 'object',
				required: ['type', 'label', 'name'],
				properties: {
					type: {
						type: 'string',
						description: 'Type of the element',
						enum: ['text'],
					},
					label: { type: 'string', description: 'Label of the form field' },
					name: {
						type: 'string',
						description:
							'Name of the form field, which keys its value in the submitted form',
					},
					default: {
						type: 'string',
						description: 'Issue field that prefills the field',
						enum: ['issue.title', 'issue.description'],
					},
				},
			},
			{
				type: 'object',
				required: ['type', 'label', 'name'],
				properties: {
					type: {
						type: 'string',
						description: 'Type of the element',
						enum: ['textarea'],
					},
					label: { type: 'string', description: 'Label of the form field' },
					name: {
						type: 'string',
						description:
							'Name of the form field, which keys its value in the submitted form',
					},
					default: {
						type: 'string',
						description: 'Issue field that prefills the field',
						enum: ['issue.title', 'issue.description'],
					},
				},
			},
		],
	}),
	shared_1d9e5bd566: () => ({
		type: 'object',
		required: ['items', 'nextCursor', 'hasMore'],
		'x-page': true,
		properties: {
			items: { $ref: 'ListOrganizationReleaseCommitsResponse' },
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
	}),
	shared_1e9dfc82ff: () => ({
		type: 'string',
		enum: [
			'message',
			'platform',
			'environment',
			'type',
			'error.handled',
			'error.unhandled',
			'error.main_thread',
			'exception.type',
			'exception.value',
			'user.id',
			'user.email',
			'user.username',
			'user.ip_address',
			'http.method',
			'http.url',
			'http.status_code',
			'sdk.name',
			'stacktrace.code',
			'stacktrace.module',
			'stacktrace.filename',
			'stacktrace.abs_path',
			'stacktrace.package',
			'unreal.crash_type',
			'app.in_foreground',
			'os.distribution_name',
			'os.distribution_version',
			'symbolicated_in_app',
			'ota_updates.channel',
			'ota_updates.runtime_version',
			'ota_updates.update_id',
		],
	}),
	shared_1eff81e1ed: () => ({
		type: 'array',
		description: 'Suggestions that become possible after this one is applied',
		items: {
			anyOf: [
				{
					type: 'object',
					description:
						"Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
				{
					type: 'object',
					description:
						"Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
				{
					type: 'object',
					description:
						"Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
			],
		},
	}),
	shared_1facdc9ad1: () => ({
		description:
			'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
		anyOf: [
			{
				type: 'array',
				items: {
					type: 'array',
					minLength: 2,
					maxLength: 2,
					items: { type: 'integer' },
				},
			},
			{ type: 'object', additionalProperties: { type: 'integer' } },
		],
	}),
	shared_216423d0f4: () => ({
		type: 'object',
		description: 'Grouping configuration used to group the event',
		required: ['enhancements', 'id'],
		properties: {
			id: {
				type: 'string',
				description: 'ID of the grouping config, such as newstyle:2026-01-20',
			},
			enhancements: {
				type: 'string',
				description: 'Stack trace rules of the project, as an encoded string',
			},
		},
	}),
	shared_2595f2cfea: () => ({
		type: 'string',
		description:
			'The provider of the external actor. * `github` * `github_enterprise` * `jira_server` * `slack` * `slack_staging` * `perforce` * `gitlab` * `cursor_origin` * `msteams` * `custom_scm`',
		enum: [
			'github',
			'github_enterprise',
			'jira_server',
			'slack',
			'slack_staging',
			'perforce',
			'gitlab',
			'cursor_origin',
			'msteams',
			'custom_scm',
		],
	}),
};
