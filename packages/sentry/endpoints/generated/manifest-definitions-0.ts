// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData0: Record<string, () => unknown> = {
	ActionFilterValidator: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: ['actions', 'logicType'],
		properties: {
			id: { type: 'integer' },
			logicType: {
				type: 'string',
				description: '* `any` * `any-short` * `all` * `none`',
				enum: ['any', 'any-short', 'all', 'none'],
			},
			conditions: {
				type: 'array',
				items: {
					oneOf: [
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['age_comparison'] },
								comparison: {
									type: 'object',
									required: ['comparisonType', 'value', 'time'],
									additionalProperties: false,
									properties: {
										comparisonType: {
											type: 'string',
											enum: ['older', 'newer'],
										},
										value: { type: 'integer', minimum: 0 },
										time: {
											type: 'string',
											enum: ['minute', 'hour', 'day', 'week'],
										},
									},
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['assigned_to'] },
								comparison: {
									type: 'object',
									required: ['targetType'],
									additionalProperties: false,
									properties: {
										targetType: {
											type: 'string',
											enum: ['Unassigned', 'Team', 'Member'],
										},
										targetIdentifier: {
											oneOf: [{ type: 'integer' }, { type: 'string' }],
										},
									},
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['event_attribute'] },
								comparison: { $ref: 'shared_78f595958d' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['event_frequency_count'] },
								comparison: { $ref: 'shared_b7313130c5' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['event_frequency_percent'] },
								comparison: { $ref: 'shared_4484a02a2d' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: {
									type: 'string',
									enum: ['event_unique_user_frequency_count'],
								},
								comparison: { $ref: 'shared_b7313130c5' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: {
									type: 'string',
									enum: ['event_unique_user_frequency_percent'],
								},
								comparison: { $ref: 'shared_4484a02a2d' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['issue_category'] },
								comparison: {
									type: 'object',
									required: ['value'],
									additionalProperties: false,
									properties: {
										value: {
											type: 'integer',
											enum: [
												1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
												17, 19,
											],
										},
										include: { type: 'boolean' },
									},
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['issue_occurrences'] },
								comparison: {
									type: 'object',
									required: ['value'],
									additionalProperties: false,
									properties: { value: { type: 'integer', minimum: 0 } },
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['issue_priority_deescalating'] },
								comparison: { type: 'integer', enum: [25, 50, 75] },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: {
									type: 'string',
									enum: ['issue_priority_greater_or_equal'],
								},
								comparison: { type: 'integer', enum: [25, 50, 75] },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['issue_type'] },
								comparison: {
									type: 'object',
									required: ['value'],
									additionalProperties: false,
									properties: {
										value: {
											type: 'string',
											enum: [
												'performance_slow_db_query',
												'performance_render_blocking_asset_span',
												'performance_n_plus_one_db_queries',
												'performance_n_plus_one_db_queries_experimental',
												'performance_consecutive_db_queries',
												'performance_file_io_main_thread',
												'performance_consecutive_http',
												'performance_n_plus_one_api_calls',
												'performance_n_plus_one_api_calls_experimental',
												'performance_m_n_plus_one_db_queries',
												'performance_m_n_plus_one_db_queries_experimental',
												'performance_uncompressed_assets',
												'performance_db_main_thread',
												'performance_large_http_payload',
												'performance_http_overhead',
												'performance_p95_endpoint_regression',
												'performance_streamed_spans_exp',
												'db_query_injection_vulnerability',
												'query_injection_vulnerability',
												'profile_file_io_main_thread',
												'profile_image_decode_main_thread',
												'profile_json_decode_main_thread',
												'profile_regex_main_thread',
												'profile_frame_drop',
												'profile_function_regression',
												'llm_detected_experimental',
												'llm_detected_experimental_v2',
												'ai_detected_http',
												'ai_detected_db',
												'ai_detected_runtime_performance',
												'ai_detected_security',
												'ai_detected_code_health',
												'ai_detected_general',
												'replay_click_rage',
												'replay_hydration_error',
												'feedback',
												'web_vitals',
												'issue_stream',
												'metric_issue',
												'error',
												'uptime_domain_failure',
												'send-test-notification',
												'monitor_check_in_failure',
												'sourcemap_configuration',
												'low_value_span_configuration',
												'preprod_size_analysis',
											],
										},
										include: { type: 'boolean' },
									},
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['latest_adopted_release'] },
								comparison: {
									type: 'object',
									required: ['releaseAgeType', 'ageComparison', 'environment'],
									additionalProperties: false,
									properties: {
										releaseAgeType: {
											type: 'string',
											enum: ['oldest', 'newest'],
										},
										ageComparison: { type: 'string', enum: ['older', 'newer'] },
										environment: { type: 'string' },
									},
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['latest_release'] },
								comparison: { type: 'boolean' },
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['level'] },
								comparison: {
									type: 'object',
									required: ['level', 'match'],
									additionalProperties: false,
									properties: {
										level: { type: 'integer', enum: [0, 10, 20, 30, 40, 50] },
										match: { type: 'string', enum: ['eq', 'gte', 'lte'] },
									},
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['percent_sessions_count'] },
								comparison: {
									type: 'object',
									required: ['interval', 'value'],
									additionalProperties: false,
									properties: {
										interval: {
											type: 'string',
											enum: ['1m', '5m', '10m', '30m', '1h'],
										},
										value: { type: 'number', minimum: 0, maximum: 100 },
										filters: { $ref: 'shared_41a17f6b17' },
									},
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['percent_sessions_percent'] },
								comparison: {
									type: 'object',
									required: ['interval', 'value', 'comparisonInterval'],
									additionalProperties: false,
									properties: {
										interval: {
											type: 'string',
											enum: ['1m', '5m', '10m', '30m', '1h'],
										},
										value: { type: 'number', minimum: 0 },
										comparisonInterval: {
											type: 'string',
											enum: ['5m', '15m', '1h', '1d', '1w', '30d'],
										},
										filters: { $ref: 'shared_41a17f6b17' },
									},
								},
								conditionResult: {},
							},
						},
						{
							type: 'object',
							required: ['type', 'comparison', 'conditionResult'],
							properties: {
								id: { type: 'integer' },
								type: { type: 'string', enum: ['tagged_event'] },
								comparison: { $ref: 'shared_f4e54157f9' },
								conditionResult: {},
							},
						},
					],
				},
			},
			actions: { type: 'array', items: { $ref: 'WorkflowAction' } },
		},
	}),
	ApiIndexResponse: () => ({
		type: 'object',
		required: ['auth', 'user', 'version'],
		properties: {
			version: { type: 'string', description: 'API version. Always "0"' },
			auth: {
				type: 'object',
				nullable: true,
				description:
					'The credentials that authenticated the request, or null for session and anonymous requests',
				required: ['scopes'],
				properties: {
					scopes: {
						type: 'array',
						description:
							'Scopes stored on the token or API key that authenticated the request',
						items: { type: 'string' },
					},
				},
			},
			user: {
				type: 'object',
				nullable: true,
				description:
					'The authenticated user, or null for anonymous requests and requests made with an API key or organization auth token',
				required: [
					'avatarUrl',
					'dateJoined',
					'email',
					'emails',
					'experiments',
					'flags',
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
					'options',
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
					options: {
						type: 'object',
						description: 'Preferences of the user',
						required: [
							'clock24Hours',
							'defaultIssueEvent',
							'language',
							'prefersIssueDetailsStreamlinedUI',
							'stacktraceOrder',
							'theme',
							'timezone',
						],
						properties: {
							theme: {
								type: 'string',
								description:
									'UI theme: "light", "dark" or "system". Defaults to "system"',
							},
							language: {
								type: 'string',
								description: 'UI language code, such as `en`',
							},
							stacktraceOrder: {
								type: 'integer',
								description:
									'Stack trace frame order: -1 for the default (most recent first), 1 for most recent last, 2 for most recent first',
								enum: [-1, 1, 2],
							},
							defaultIssueEvent: {
								type: 'string',
								description:
									'Event shown by default on issue details: "recommended", "latest" or "oldest"',
							},
							timezone: {
								type: 'string',
								description: 'Time zone for displayed dates, such as `UTC`',
							},
							clock24Hours: {
								type: 'boolean',
								description: 'Whether times are shown in 24-hour format',
							},
							prefersIssueDetailsStreamlinedUI: {
								type: 'boolean',
								nullable: true,
								description:
									"Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
							},
						},
					},
					flags: {
						type: 'object',
						description: 'Account flags of the user',
						required: ['newsletter_consent_prompt'],
						properties: {
							newsletter_consent_prompt: {
								type: 'boolean',
								description: 'Whether to ask the user for newsletter consent',
							},
						},
					},
				},
			},
		},
	}),
	ArtifactBundleAssembleResponse: () => ({
		type: 'object',
		required: ['missingChunks', 'state'],
		properties: {
			state: {
				type: 'string',
				description:
					'State of the bundle: ok, not_found, created, assembling or error',
			},
			missingChunks: {
				type: 'array',
				description: "Checksums of the chunks the server doesn't have yet",
				items: { type: 'string' },
			},
			detail: {
				type: 'string',
				nullable: true,
				description: 'Error message when the state is error',
			},
		},
	}),
	AssembleProjectDebugFilesResponse: () => ({
		type: 'object',
		additionalProperties: {
			type: 'object',
			required: ['missingChunks', 'state'],
			properties: {
				state: {
					type: 'string',
					description:
						'State of the file: ok, not_found, created, assembling or error',
				},
				missingChunks: {
					type: 'array',
					description: "Checksums of the chunks the server doesn't have yet",
					items: { type: 'string' },
				},
				detail: {
					type: 'string',
					nullable: true,
					description: 'Error message when the state is error',
				},
				dif: {
					type: 'object',
					description:
						'Debug file created from the chunks. Only set when the state is ok',
					required: [
						'codeId',
						'cpuName',
						'data',
						'dateCreated',
						'debugId',
						'headers',
						'id',
						'objectName',
						'sha1',
						'size',
						'symbolType',
						'uuid',
					],
					properties: {
						id: { type: 'string', description: 'ID of the debug file' },
						uuid: {
							type: 'string',
							description: 'Debug ID without the age suffix, as a UUID',
						},
						debugId: { type: 'string', description: 'Debug ID of the file' },
						codeId: {
							type: 'string',
							nullable: true,
							description:
								'Code ID of the file, such as the GNU build ID. Null when the file has none',
						},
						cpuName: {
							type: 'string',
							description:
								'CPU architecture of the file, such as x86_64 or arm64',
						},
						objectName: {
							type: 'string',
							description: 'Name of the object file',
						},
						symbolType: {
							type: 'string',
							description:
								'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
						},
						headers: {
							type: 'object',
							description:
								'HTTP headers to download the file with, such as Content-Type',
							additionalProperties: { type: 'string' },
						},
						size: { type: 'integer', description: 'Size of the file in bytes' },
						sha1: { type: 'string', description: 'SHA-1 checksum of the file' },
						dateCreated: {
							type: 'string',
							description: 'When the file was uploaded (ISO 8601)',
						},
						data: { $ref: 'shared_99a9b919d4' },
					},
				},
			},
		},
	}),
	AutofixPostResponse: () => ({
		type: 'object',
		description:
			'Response type for the POST endpoint (default kickoff and step paths).',
		required: ['feature_id', 'run_id', 'sentry_run_id'],
		properties: {
			run_id: { type: 'integer', description: 'ID of the Autofix run in Seer' },
			sentry_run_id: {
				type: 'string',
				nullable: true,
				description: 'ID of the run in Sentry. Null for legacy runs',
			},
			feature_id: {
				type: 'string',
				description:
					'"autofix_single_run" for a single-run Autofix run, otherwise "autofix"',
			},
		},
	}),
	AutofixStateResponse: () => ({
		type: 'object',
		description: 'Response type for the GET endpoint',
		required: ['autofix'],
		properties: {
			formatted: { $ref: 'shared_8c35db3426' },
			autofix: {
				type: 'object',
				nullable: true,
				description: "Autofix state of the issue. Null when Autofix hasn't run",
				additionalProperties: {},
			},
		},
	}),
	BaseDataConditionGroupValidator: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: ['logicType'],
		properties: {
			id: { type: 'integer' },
			logicType: {
				type: 'string',
				description: '* `any` * `any-short` * `all` * `none`',
				enum: ['any', 'any-short', 'all', 'none'],
			},
			conditions: { type: 'array', items: {} },
		},
	}),
	BaseTeam: () => ({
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
		},
	}),
	BranchOverride: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: ['branch_name', 'tag_name', 'tag_value'],
		properties: {
			tag_name: { type: 'string', description: 'Event tag key to match.' },
			tag_value: { type: 'string', description: 'Event tag value to match.' },
			branch_name: {
				type: 'string',
				description:
					'The repository branch Seer uses for issues whose events have this tag value.',
			},
		},
	}),
	BulkCodeMappingsPartialResponse: () => ({
		type: 'object',
		required: ['created', 'errors', 'mappings', 'updated'],
		properties: {
			created: { type: 'integer', description: 'Number of mappings created' },
			updated: {
				type: 'integer',
				description: 'Number of existing mappings updated',
			},
			errors: {
				type: 'integer',
				description: 'Number of mappings that failed',
			},
			mappings: {
				type: 'array',
				description: 'Result for each requested mapping, in request order',
				items: {
					type: 'object',
					required: ['sourceRoot', 'stackRoot', 'status'],
					properties: {
						stackRoot: {
							type: 'string',
							description: 'Stack trace path prefix of the mapping',
						},
						sourceRoot: {
							type: 'string',
							description: 'Repository path prefix of the mapping',
						},
						status: {
							type: 'string',
							description: 'Whether the mapping was created, updated or failed',
							enum: ['created', 'updated', 'error'],
						},
						detail: {
							type: 'string',
							description:
								'Why the mapping failed. Only set when status is error',
						},
					},
				},
			},
		},
	}),
	BulkUpdateProjectEnvironments: () => ({
		type: 'array',
		items: { $ref: 'EnvironmentProject' },
	}),
	CheckInList: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'dateAdded',
				'dateClock',
				'dateCreated',
				'dateInProgress',
				'dateUpdated',
				'duration',
				'environment',
				'expectedTime',
				'id',
				'monitorConfig',
				'status',
			],
			properties: {
				groups: {
					type: 'array',
					description:
						"Issues linked to the check-in's trace. Only included when requested with expand=groups",
					items: { type: 'string' },
				},
				id: { type: 'string', description: 'ID of the check-in' },
				environment: {
					type: 'string',
					description: 'Name of the environment the check-in belongs to',
				},
				status: {
					type: 'string',
					description: 'Status of the check-in',
					enum: ['unknown', 'ok', 'error', 'in_progress', 'missed', 'timeout'],
				},
				duration: {
					type: 'integer',
					nullable: true,
					description: 'Duration of the job run in milliseconds',
				},
				dateCreated: {
					type: 'string',
					nullable: true,
					description: 'When the check-in was stored (ISO 8601)',
				},
				dateAdded: {
					type: 'string',
					description: 'When the check-in was received (ISO 8601)',
				},
				dateUpdated: {
					type: 'string',
					description: 'When the check-in was last updated (ISO 8601)',
				},
				dateInProgress: {
					type: 'string',
					nullable: true,
					description:
						'When the first in_progress check-in was received (ISO 8601). Null when none was sent',
				},
				dateClock: {
					type: 'string',
					nullable: true,
					description:
						'Clock time the check-in was processed at, relative to other check-in tasks (ISO 8601)',
				},
				expectedTime: {
					type: 'string',
					nullable: true,
					description: 'When the check-in was expected (ISO 8601)',
				},
				monitorConfig: {
					type: 'object',
					description: 'Monitor configuration when the check-in was received',
					required: [
						'alert_rule_id',
						'checkin_margin',
						'failure_issue_threshold',
						'max_runtime',
						'recovery_threshold',
						'schedule',
						'schedule_type',
						'timezone',
					],
					properties: {
						schedule_type: {
							type: 'string',
							description: 'Type of schedule: crontab or interval',
							enum: ['crontab', 'interval'],
						},
						schedule: { $ref: 'shared_e7c36b9aae' },
						checkin_margin: {
							type: 'integer',
							nullable: true,
							description:
								'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
						},
						max_runtime: {
							type: 'integer',
							nullable: true,
							description:
								'How long in minutes a check-in can stay in progress before it counts as failed',
						},
						timezone: {
							type: 'string',
							nullable: true,
							description:
								'Timezone the schedule is evaluated in, as a tz database name',
						},
						failure_issue_threshold: {
							type: 'integer',
							nullable: true,
							description:
								'Number of consecutive missed or failed check-ins before an issue is created',
						},
						recovery_threshold: {
							type: 'integer',
							nullable: true,
							description:
								'Number of consecutive successful check-ins before the issue is resolved',
						},
						alert_rule_id: {
							type: 'integer',
							nullable: true,
							description: 'ID of the alert rule linked to the monitor',
						},
					},
				},
			},
		},
	}),
	ChunkUploadOptionsResponse: () => ({
		type: 'object',
		required: [
			'accept',
			'chunkSize',
			'chunksPerRequest',
			'compression',
			'concurrency',
			'hashAlgorithm',
			'maxFileSize',
			'maxRequestSize',
			'url',
		],
		properties: {
			url: { type: 'string', description: 'URL to upload chunks to' },
			chunkSize: {
				type: 'integer',
				description: 'Size of each chunk in bytes',
			},
			chunksPerRequest: {
				type: 'integer',
				description: 'Maximum number of chunks in one upload request',
			},
			maxFileSize: {
				type: 'integer',
				description: 'Maximum size of an assembled file in bytes',
			},
			maxRequestSize: {
				type: 'integer',
				description: 'Maximum size of one upload request in bytes',
			},
			concurrency: {
				type: 'integer',
				description:
					'Maximum number of upload requests to run at the same time',
			},
			hashAlgorithm: {
				type: 'string',
				description: 'Algorithm used to checksum chunks, always sha1',
			},
			compression: {
				type: 'array',
				description:
					'Compression formats the server accepts for chunks, such as gzip and zstd. Empty when compression is off',
				items: { type: 'string' },
			},
			accept: {
				type: 'array',
				description:
					'Kinds of files the server can assemble from chunks, such as debug_files or artifact_bundles',
				items: { type: 'string' },
			},
		},
	}),
	CommitSerializerResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'dateCreated',
				'id',
				'message',
				'pullRequest',
				'suspectCommitType',
			],
			properties: {
				id: { type: 'string', description: 'Commit SHA' },
				message: {
					type: 'string',
					nullable: true,
					description: 'Commit message',
				},
				dateCreated: {
					type: 'string',
					description: 'When the commit was made (ISO 8601)',
				},
				pullRequest: { $ref: 'shared_91611e50e1' },
				suspectCommitType: {
					type: 'string',
					description:
						'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
				},
				repository: { $ref: 'shared_6b9c87ff9a' },
				author: { $ref: 'shared_f0261a7352' },
			},
		},
	}),
	ConfigValidator: () => ({
		type: 'object',
		required: ['schedule'],
		properties: {
			schedule_type: {
				type: 'string',
				description:
					'Currently supports "crontab" or "interval" * `crontab` * `interval`',
				enum: ['crontab', 'interval'],
			},
			schedule: {
				description:
					"Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
			},
			checkin_margin: {
				type: 'integer',
				nullable: true,
				description:
					'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
				minimum: 1,
				maximum: 40320,
			},
			max_runtime: {
				type: 'integer',
				nullable: true,
				description:
					'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
				minimum: 1,
				maximum: 10080,
			},
			timezone: {
				type: 'string',
				description:
					'tz database style timezone string * `Africa/Abidjan` * `Africa/Accra` * `Africa/Addis_Ababa` * `Africa/Algiers` * `Africa/Asmara` * `Africa/Asmera` * `Africa/Bamako` * `Africa/Bangui` * `Africa/Banjul` * `Africa/Bissau` * `Africa/Blantyre` * `Africa/Brazzaville` * `Africa/Bujumbura` * `Africa/Cairo` * `Africa/Casablanca` * `Africa/Ceuta` * `Africa/Conakry` * `Africa/Dakar` *...',
				enum: [
					'Africa/Abidjan',
					'Africa/Accra',
					'Africa/Addis_Ababa',
					'Africa/Algiers',
					'Africa/Asmara',
					'Africa/Asmera',
					'Africa/Bamako',
					'Africa/Bangui',
					'Africa/Banjul',
					'Africa/Bissau',
					'Africa/Blantyre',
					'Africa/Brazzaville',
					'Africa/Bujumbura',
					'Africa/Cairo',
					'Africa/Casablanca',
					'Africa/Ceuta',
					'Africa/Conakry',
					'Africa/Dakar',
					'Africa/Dar_es_Salaam',
					'Africa/Djibouti',
					'Africa/Douala',
					'Africa/El_Aaiun',
					'Africa/Freetown',
					'Africa/Gaborone',
					'Africa/Harare',
					'Africa/Johannesburg',
					'Africa/Juba',
					'Africa/Kampala',
					'Africa/Khartoum',
					'Africa/Kigali',
					'Africa/Kinshasa',
					'Africa/Lagos',
					'Africa/Libreville',
					'Africa/Lome',
					'Africa/Luanda',
					'Africa/Lubumbashi',
					'Africa/Lusaka',
					'Africa/Malabo',
					'Africa/Maputo',
					'Africa/Maseru',
					'Africa/Mbabane',
					'Africa/Mogadishu',
					'Africa/Monrovia',
					'Africa/Nairobi',
					'Africa/Ndjamena',
					'Africa/Niamey',
					'Africa/Nouakchott',
					'Africa/Ouagadougou',
					'Africa/Porto-Novo',
					'Africa/Sao_Tome',
					'Africa/Timbuktu',
					'Africa/Tripoli',
					'Africa/Tunis',
					'Africa/Windhoek',
					'America/Adak',
					'America/Anchorage',
					'America/Anguilla',
					'America/Antigua',
					'America/Araguaina',
					'America/Argentina/Buenos_Aires',
					'America/Argentina/Catamarca',
					'America/Argentina/ComodRivadavia',
					'America/Argentina/Cordoba',
					'America/Argentina/Jujuy',
					'America/Argentina/La_Rioja',
					'America/Argentina/Mendoza',
					'America/Argentina/Rio_Gallegos',
					'America/Argentina/Salta',
					'America/Argentina/San_Juan',
					'America/Argentina/San_Luis',
					'America/Argentina/Tucuman',
					'America/Argentina/Ushuaia',
					'America/Aruba',
					'America/Asuncion',
					'America/Atikokan',
					'America/Atka',
					'America/Bahia',
					'America/Bahia_Banderas',
					'America/Barbados',
					'America/Belem',
					'America/Belize',
					'America/Blanc-Sablon',
					'America/Boa_Vista',
					'America/Bogota',
					'America/Boise',
					'America/Buenos_Aires',
					'America/Cambridge_Bay',
					'America/Campo_Grande',
					'America/Cancun',
					'America/Caracas',
					'America/Catamarca',
					'America/Cayenne',
					'America/Cayman',
					'America/Chicago',
					'America/Chihuahua',
					'America/Ciudad_Juarez',
					'America/Coral_Harbour',
					'America/Cordoba',
					'America/Costa_Rica',
					'America/Coyhaique',
					'America/Creston',
					'America/Cuiaba',
					'America/Curacao',
					'America/Danmarkshavn',
					'America/Dawson',
					'America/Dawson_Creek',
					'America/Denver',
					'America/Detroit',
					'America/Dominica',
					'America/Edmonton',
					'America/Eirunepe',
					'America/El_Salvador',
					'America/Ensenada',
					'America/Fort_Nelson',
					'America/Fort_Wayne',
					'America/Fortaleza',
					'America/Glace_Bay',
					'America/Godthab',
					'America/Goose_Bay',
					'America/Grand_Turk',
					'America/Grenada',
					'America/Guadeloupe',
					'America/Guatemala',
					'America/Guayaquil',
					'America/Guyana',
					'America/Halifax',
					'America/Havana',
					'America/Hermosillo',
					'America/Indiana/Indianapolis',
					'America/Indiana/Knox',
					'America/Indiana/Marengo',
					'America/Indiana/Petersburg',
					'America/Indiana/Tell_City',
					'America/Indiana/Vevay',
					'America/Indiana/Vincennes',
					'America/Indiana/Winamac',
					'America/Indianapolis',
					'America/Inuvik',
					'America/Iqaluit',
					'America/Jamaica',
					'America/Jujuy',
					'America/Juneau',
					'America/Kentucky/Louisville',
					'America/Kentucky/Monticello',
					'America/Knox_IN',
					'America/Kralendijk',
					'America/La_Paz',
					'America/Lima',
					'America/Los_Angeles',
					'America/Louisville',
					'America/Lower_Princes',
					'America/Maceio',
					'America/Managua',
					'America/Manaus',
					'America/Marigot',
					'America/Martinique',
					'America/Matamoros',
					'America/Mazatlan',
					'America/Mendoza',
					'America/Menominee',
					'America/Merida',
					'America/Metlakatla',
					'America/Mexico_City',
					'America/Miquelon',
					'America/Moncton',
					'America/Monterrey',
					'America/Montevideo',
					'America/Montreal',
					'America/Montserrat',
					'America/Nassau',
					'America/New_York',
					'America/Nipigon',
					'America/Nome',
					'America/Noronha',
					'America/North_Dakota/Beulah',
					'America/North_Dakota/Center',
					'America/North_Dakota/New_Salem',
					'America/Nuuk',
					'America/Ojinaga',
					'America/Panama',
					'America/Pangnirtung',
					'America/Paramaribo',
					'America/Phoenix',
					'America/Port-au-Prince',
					'America/Port_of_Spain',
					'America/Porto_Acre',
					'America/Porto_Velho',
					'America/Puerto_Rico',
					'America/Punta_Arenas',
					'America/Rainy_River',
					'America/Rankin_Inlet',
					'America/Recife',
					'America/Regina',
					'America/Resolute',
					'America/Rio_Branco',
					'America/Rosario',
					'America/Santa_Isabel',
					'America/Santarem',
					'America/Santiago',
					'America/Santo_Domingo',
					'America/Sao_Paulo',
					'America/Scoresbysund',
					'America/Shiprock',
					'America/Sitka',
					'America/St_Barthelemy',
					'America/St_Johns',
					'America/St_Kitts',
					'America/St_Lucia',
					'America/St_Thomas',
					'America/St_Vincent',
					'America/Swift_Current',
					'America/Tegucigalpa',
					'America/Thule',
					'America/Thunder_Bay',
					'America/Tijuana',
					'America/Toronto',
					'America/Tortola',
					'America/Vancouver',
					'America/Virgin',
					'America/Whitehorse',
					'America/Winnipeg',
					'America/Yakutat',
					'America/Yellowknife',
					'Antarctica/Casey',
					'Antarctica/Davis',
					'Antarctica/DumontDUrville',
					'Antarctica/Macquarie',
					'Antarctica/Mawson',
					'Antarctica/McMurdo',
					'Antarctica/Palmer',
					'Antarctica/Rothera',
					'Antarctica/South_Pole',
					'Antarctica/Syowa',
					'Antarctica/Troll',
					'Antarctica/Vostok',
					'Arctic/Longyearbyen',
					'Asia/Aden',
					'Asia/Almaty',
					'Asia/Amman',
					'Asia/Anadyr',
					'Asia/Aqtau',
					'Asia/Aqtobe',
					'Asia/Ashgabat',
					'Asia/Ashkhabad',
					'Asia/Atyrau',
					'Asia/Baghdad',
					'Asia/Bahrain',
					'Asia/Baku',
					'Asia/Bangkok',
					'Asia/Barnaul',
					'Asia/Beirut',
					'Asia/Bishkek',
					'Asia/Brunei',
					'Asia/Calcutta',
					'Asia/Chita',
					'Asia/Choibalsan',
					'Asia/Chongqing',
					'Asia/Chungking',
					'Asia/Colombo',
					'Asia/Dacca',
					'Asia/Damascus',
					'Asia/Dhaka',
					'Asia/Dili',
					'Asia/Dubai',
					'Asia/Dushanbe',
					'Asia/Famagusta',
					'Asia/Gaza',
					'Asia/Harbin',
					'Asia/Hebron',
					'Asia/Ho_Chi_Minh',
					'Asia/Hong_Kong',
					'Asia/Hovd',
					'Asia/Irkutsk',
					'Asia/Istanbul',
					'Asia/Jakarta',
					'Asia/Jayapura',
					'Asia/Jerusalem',
					'Asia/Kabul',
					'Asia/Kamchatka',
					'Asia/Karachi',
					'Asia/Kashgar',
					'Asia/Kathmandu',
					'Asia/Katmandu',
					'Asia/Khandyga',
					'Asia/Kolkata',
					'Asia/Krasnoyarsk',
					'Asia/Kuala_Lumpur',
					'Asia/Kuching',
					'Asia/Kuwait',
					'Asia/Macao',
					'Asia/Macau',
					'Asia/Magadan',
					'Asia/Makassar',
					'Asia/Manila',
					'Asia/Muscat',
					'Asia/Nicosia',
					'Asia/Novokuznetsk',
					'Asia/Novosibirsk',
					'Asia/Omsk',
					'Asia/Oral',
					'Asia/Phnom_Penh',
					'Asia/Pontianak',
					'Asia/Pyongyang',
					'Asia/Qatar',
					'Asia/Qostanay',
					'Asia/Qyzylorda',
					'Asia/Rangoon',
					'Asia/Riyadh',
					'Asia/Saigon',
					'Asia/Sakhalin',
					'Asia/Samarkand',
					'Asia/Seoul',
					'Asia/Shanghai',
					'Asia/Singapore',
					'Asia/Srednekolymsk',
					'Asia/Taipei',
					'Asia/Tashkent',
					'Asia/Tbilisi',
					'Asia/Tehran',
					'Asia/Tel_Aviv',
					'Asia/Thimbu',
					'Asia/Thimphu',
					'Asia/Tokyo',
					'Asia/Tomsk',
					'Asia/Ujung_Pandang',
					'Asia/Ulaanbaatar',
					'Asia/Ulan_Bator',
					'Asia/Urumqi',
					'Asia/Ust-Nera',
					'Asia/Vientiane',
					'Asia/Vladivostok',
					'Asia/Yakutsk',
					'Asia/Yangon',
					'Asia/Yekaterinburg',
					'Asia/Yerevan',
					'Atlantic/Azores',
					'Atlantic/Bermuda',
					'Atlantic/Canary',
					'Atlantic/Cape_Verde',
					'Atlantic/Faeroe',
					'Atlantic/Faroe',
					'Atlantic/Jan_Mayen',
					'Atlantic/Madeira',
					'Atlantic/Reykjavik',
					'Atlantic/South_Georgia',
					'Atlantic/St_Helena',
					'Atlantic/Stanley',
					'Australia/ACT',
					'Australia/Adelaide',
					'Australia/Brisbane',
					'Australia/Broken_Hill',
					'Australia/Canberra',
					'Australia/Currie',
					'Australia/Darwin',
					'Australia/Eucla',
					'Australia/Hobart',
					'Australia/LHI',
					'Australia/Lindeman',
					'Australia/Lord_Howe',
					'Australia/Melbourne',
					'Australia/NSW',
					'Australia/North',
					'Australia/Perth',
					'Australia/Queensland',
					'Australia/South',
					'Australia/Sydney',
					'Australia/Tasmania',
					'Australia/Victoria',
					'Australia/West',
					'Australia/Yancowinna',
					'Brazil/Acre',
					'Brazil/DeNoronha',
					'Brazil/East',
					'Brazil/West',
					'CET',
					'CST6CDT',
					'Canada/Atlantic',
					'Canada/Central',
					'Canada/Eastern',
					'Canada/Mountain',
					'Canada/Newfoundland',
					'Canada/Pacific',
					'Canada/Saskatchewan',
					'Canada/Yukon',
					'Chile/Continental',
					'Chile/EasterIsland',
					'Cuba',
					'EET',
					'EST',
					'EST5EDT',
					'Egypt',
					'Eire',
					'Etc/GMT',
					'Etc/GMT+0',
					'Etc/GMT+1',
					'Etc/GMT+10',
					'Etc/GMT+11',
					'Etc/GMT+12',
					'Etc/GMT+2',
					'Etc/GMT+3',
					'Etc/GMT+4',
					'Etc/GMT+5',
					'Etc/GMT+6',
					'Etc/GMT+7',
					'Etc/GMT+8',
					'Etc/GMT+9',
					'Etc/GMT-0',
					'Etc/GMT-1',
					'Etc/GMT-10',
					'Etc/GMT-11',
					'Etc/GMT-12',
					'Etc/GMT-13',
					'Etc/GMT-14',
					'Etc/GMT-2',
					'Etc/GMT-3',
					'Etc/GMT-4',
					'Etc/GMT-5',
					'Etc/GMT-6',
					'Etc/GMT-7',
					'Etc/GMT-8',
					'Etc/GMT-9',
					'Etc/GMT0',
					'Etc/Greenwich',
					'Etc/UCT',
					'Etc/UTC',
					'Etc/Universal',
					'Etc/Zulu',
					'Europe/Amsterdam',
					'Europe/Andorra',
					'Europe/Astrakhan',
					'Europe/Athens',
					'Europe/Belfast',
					'Europe/Belgrade',
					'Europe/Berlin',
					'Europe/Bratislava',
					'Europe/Brussels',
					'Europe/Bucharest',
					'Europe/Budapest',
					'Europe/Busingen',
					'Europe/Chisinau',
					'Europe/Copenhagen',
					'Europe/Dublin',
					'Europe/Gibraltar',
					'Europe/Guernsey',
					'Europe/Helsinki',
					'Europe/Isle_of_Man',
					'Europe/Istanbul',
					'Europe/Jersey',
					'Europe/Kaliningrad',
					'Europe/Kiev',
					'Europe/Kirov',
					'Europe/Kyiv',
					'Europe/Lisbon',
					'Europe/Ljubljana',
					'Europe/London',
					'Europe/Luxembourg',
					'Europe/Madrid',
					'Europe/Malta',
					'Europe/Mariehamn',
					'Europe/Minsk',
					'Europe/Monaco',
					'Europe/Moscow',
					'Europe/Nicosia',
					'Europe/Oslo',
					'Europe/Paris',
					'Europe/Podgorica',
					'Europe/Prague',
					'Europe/Riga',
					'Europe/Rome',
					'Europe/Samara',
					'Europe/San_Marino',
					'Europe/Sarajevo',
					'Europe/Saratov',
					'Europe/Simferopol',
					'Europe/Skopje',
					'Europe/Sofia',
					'Europe/Stockholm',
					'Europe/Tallinn',
					'Europe/Tirane',
					'Europe/Tiraspol',
					'Europe/Ulyanovsk',
					'Europe/Uzhgorod',
					'Europe/Vaduz',
					'Europe/Vatican',
					'Europe/Vienna',
					'Europe/Vilnius',
					'Europe/Volgograd',
					'Europe/Warsaw',
					'Europe/Zagreb',
					'Europe/Zaporozhye',
					'Europe/Zurich',
					'GB',
					'GB-Eire',
					'GMT',
					'GMT+0',
					'GMT-0',
					'GMT0',
					'Greenwich',
					'HST',
					'Hongkong',
					'Iceland',
					'Indian/Antananarivo',
					'Indian/Chagos',
					'Indian/Christmas',
					'Indian/Cocos',
					'Indian/Comoro',
					'Indian/Kerguelen',
					'Indian/Mahe',
					'Indian/Maldives',
					'Indian/Mauritius',
					'Indian/Mayotte',
					'Indian/Reunion',
					'Iran',
					'Israel',
					'Jamaica',
					'Japan',
					'Kwajalein',
					'Libya',
					'MET',
					'MST',
					'MST7MDT',
					'Mexico/BajaNorte',
					'Mexico/BajaSur',
					'Mexico/General',
					'NZ',
					'NZ-CHAT',
					'Navajo',
					'PRC',
					'PST8PDT',
					'Pacific/Apia',
					'Pacific/Auckland',
					'Pacific/Bougainville',
					'Pacific/Chatham',
					'Pacific/Chuuk',
					'Pacific/Easter',
					'Pacific/Efate',
					'Pacific/Enderbury',
					'Pacific/Fakaofo',
					'Pacific/Fiji',
					'Pacific/Funafuti',
					'Pacific/Galapagos',
					'Pacific/Gambier',
					'Pacific/Guadalcanal',
					'Pacific/Guam',
					'Pacific/Honolulu',
					'Pacific/Johnston',
					'Pacific/Kanton',
					'Pacific/Kiritimati',
					'Pacific/Kosrae',
					'Pacific/Kwajalein',
					'Pacific/Majuro',
					'Pacific/Marquesas',
					'Pacific/Midway',
					'Pacific/Nauru',
					'Pacific/Niue',
					'Pacific/Norfolk',
					'Pacific/Noumea',
					'Pacific/Pago_Pago',
					'Pacific/Palau',
					'Pacific/Pitcairn',
					'Pacific/Pohnpei',
					'Pacific/Ponape',
					'Pacific/Port_Moresby',
					'Pacific/Rarotonga',
					'Pacific/Saipan',
					'Pacific/Samoa',
					'Pacific/Tahiti',
					'Pacific/Tarawa',
					'Pacific/Tongatapu',
					'Pacific/Truk',
					'Pacific/Wake',
					'Pacific/Wallis',
					'Pacific/Yap',
					'Poland',
					'Portugal',
					'ROC',
					'ROK',
					'Singapore',
					'Turkey',
					'UCT',
					'US/Alaska',
					'US/Aleutian',
					'US/Arizona',
					'US/Central',
					'US/East-Indiana',
					'US/Eastern',
					'US/Hawaii',
					'US/Indiana-Starke',
					'US/Michigan',
					'US/Mountain',
					'US/Pacific',
					'US/Samoa',
					'UTC',
					'Universal',
					'W-SU',
					'WET',
					'Zulu',
					'localtime',
					'',
				],
			},
			failure_issue_threshold: {
				type: 'integer',
				nullable: true,
				description:
					'How many consecutive missed or failed check-ins in a row before creating a new issue.',
				minimum: 1,
				maximum: 720,
			},
			recovery_threshold: {
				type: 'integer',
				nullable: true,
				description:
					'How many successful check-ins in a row before resolving an issue.',
				minimum: 1,
				maximum: 720,
			},
		},
	}),
	CreateOrganizationReleaseResponse: () => ({
		type: 'object',
		required: [
			'authors',
			'commitCount',
			'data',
			'deployCount',
			'id',
			'newGroups',
			'projects',
			'shortVersion',
			'status',
			'version',
			'versionInfo',
		],
		properties: {
			ref: {
				type: 'string',
				nullable: true,
				description: 'Version control reference, such as a commit SHA or tag',
			},
			url: { type: 'string', nullable: true, description: 'Release URL' },
			dateReleased: {
				type: 'string',
				nullable: true,
				description: 'When the release went live (ISO 8601)',
			},
			dateCreated: {
				type: 'string',
				nullable: true,
				description: 'When the release was created (ISO 8601)',
			},
			dateStarted: {
				type: 'string',
				nullable: true,
				description: 'When the release started (ISO 8601)',
			},
			owner: {
				type: 'object',
				nullable: true,
				description: 'Release owner',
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
			lastCommit: { $ref: 'shared_b3ea624b71' },
			lastDeploy: { $ref: 'shared_a8d2cd2a81' },
			firstEvent: {
				type: 'string',
				nullable: true,
				description: 'When the release received its first event (ISO 8601)',
			},
			lastEvent: {
				type: 'string',
				nullable: true,
				description:
					'When the release received its most recent event (ISO 8601)',
			},
			currentProjectMeta: {
				type: 'object',
				nullable: true,
				description:
					'Session bounds and neighboring release versions in the current project, when a project is requested',
				properties: {
					sessionsLowerBound: {
						type: 'string',
						nullable: true,
						description:
							"Start of the release's sessions in the project (ISO 8601)",
					},
					sessionsUpperBound: {
						type: 'string',
						nullable: true,
						description:
							"End of the release's sessions in the project (ISO 8601)",
					},
					nextReleaseVersion: {
						type: 'string',
						nullable: true,
						description: 'Version of the next release in the project',
					},
					prevReleaseVersion: {
						type: 'string',
						nullable: true,
						description: 'Version of the previous release in the project',
					},
					firstReleaseVersion: {
						type: 'string',
						nullable: true,
						description: 'Version of the first release in the project',
					},
					lastReleaseVersion: {
						type: 'string',
						nullable: true,
						description: 'Version of the latest release in the project',
					},
				},
			},
			userAgent: {
				type: 'string',
				nullable: true,
				description: 'User agent of the client that created the release',
			},
			adoptionStages: {
				type: 'object',
				nullable: true,
				description:
					'Adoption stage of the release in each project, keyed by project slug',
				additionalProperties: {
					type: 'object',
					required: ['adopted', 'stage', 'unadopted'],
					properties: {
						stage: {
							type: 'string',
							description: 'Adoption stage of the release',
							enum: ['adopted', 'low_adoption', 'replaced'],
						},
						adopted: {
							type: 'string',
							nullable: true,
							description: 'When the release was adopted (ISO 8601)',
						},
						unadopted: {
							type: 'string',
							nullable: true,
							description: 'When the release stopped being adopted (ISO 8601)',
						},
					},
				},
			},
			id: { type: 'integer', description: 'Release ID' },
			version: { type: 'string', description: 'Version of the release' },
			newGroups: {
				type: 'integer',
				description: 'Number of new issues first seen in the release',
			},
			status: {
				type: 'string',
				description: 'Release status',
				enum: ['open', 'archived'],
			},
			shortVersion: {
				type: 'string',
				description: 'Shortened release version',
			},
			versionInfo: { $ref: 'shared_f01a436bba' },
			data: {
				type: 'object',
				description: 'Extra data stored on the release',
				additionalProperties: {},
			},
			commitCount: {
				type: 'integer',
				description: 'Number of commits in the release',
			},
			deployCount: {
				type: 'integer',
				description: 'Number of deploys of the release',
			},
			authors: {
				type: 'array',
				description: "Authors of the release's commits",
				items: {
					anyOf: [
						{ $ref: 'shared_3c90cceb49' },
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
					],
				},
			},
			projects: {
				type: 'array',
				description: 'Projects in the release',
				items: {
					type: 'object',
					required: [
						'hasHealthData',
						'id',
						'name',
						'newGroups',
						'platform',
						'platforms',
						'slug',
					],
					properties: {
						healthData: {
							type: 'object',
							nullable: true,
							description:
								'Release health data for the project. Only included when health data is requested',
							required: [
								'hasHealthData',
								'sessionsCrashed',
								'sessionsErrored',
								'stats',
							],
							properties: {
								durationP50: {
									type: 'number',
									nullable: true,
									description: 'Median session duration in seconds',
								},
								durationP90: {
									type: 'number',
									nullable: true,
									description: '90th percentile session duration in seconds',
								},
								crashFreeUsers: {
									type: 'number',
									nullable: true,
									description:
										"Percentage of users who didn't experience a crash",
								},
								crashFreeSessions: {
									type: 'number',
									nullable: true,
									description: "Percentage of sessions that didn't crash",
								},
								totalUsers: {
									type: 'integer',
									nullable: true,
									description: 'Total number of users in the release',
								},
								totalUsers24h: {
									type: 'integer',
									nullable: true,
									description:
										'Number of users in the release over the last 24 hours',
								},
								totalProjectUsers24h: {
									type: 'integer',
									nullable: true,
									description:
										'Number of users in the project over the last 24 hours',
								},
								totalSessions: {
									type: 'integer',
									nullable: true,
									description: 'Total number of sessions in the release',
								},
								totalSessions24h: {
									type: 'integer',
									nullable: true,
									description:
										'Number of sessions in the release over the last 24 hours',
								},
								totalProjectSessions24h: {
									type: 'integer',
									nullable: true,
									description:
										'Number of sessions in the project over the last 24 hours',
								},
								adoption: {
									type: 'number',
									nullable: true,
									description:
										"Percentage of the project's users over the last 24 hours that were on the release",
								},
								sessionsAdoption: {
									type: 'number',
									nullable: true,
									description:
										"Percentage of the project's sessions over the last 24 hours that were on the release",
								},
								sessionsCrashed: {
									type: 'integer',
									description: 'Number of crashed sessions',
								},
								sessionsErrored: {
									type: 'integer',
									description: 'Number of sessions with errors',
								},
								hasHealthData: {
									type: 'boolean',
									description: 'Whether the release has session data',
								},
								stats: {
									type: 'object',
									description:
										'Session or user counts over time, keyed by stats period',
									additionalProperties: {
										type: 'array',
										items: { type: 'array', items: { type: 'integer' } },
									},
								},
							},
						},
						dateReleased: {
							type: 'string',
							nullable: true,
							description:
								'When the release was released in the project (ISO 8601)',
						},
						dateCreated: {
							type: 'string',
							nullable: true,
							description: 'When the release was created (ISO 8601)',
						},
						dateStarted: {
							type: 'string',
							nullable: true,
							description: 'When work on the release started (ISO 8601)',
						},
						id: { type: 'integer', description: 'ID of the project' },
						slug: { type: 'string', description: 'Slug of the project' },
						name: { type: 'string', description: 'Name of the project' },
						platform: {
							type: 'string',
							nullable: true,
							description: 'Platform of the project',
						},
						platforms: {
							type: 'array',
							nullable: true,
							description: 'Platforms of the project',
							items: { type: 'string' },
						},
						hasHealthData: {
							type: 'boolean',
							description:
								'Whether the release has session data in the project',
						},
						newGroups: {
							type: 'integer',
							description:
								'Number of new issues first seen in the release in the project',
						},
					},
				},
			},
		},
	}),
	CreateReplayDeletionJob: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'object',
				description: 'The deletion job',
				required: [
					'countDeleted',
					'dateCreated',
					'dateUpdated',
					'environments',
					'id',
					'query',
					'rangeEnd',
					'rangeStart',
					'status',
				],
				properties: {
					id: { type: 'integer', description: 'ID of the deletion job' },
					dateCreated: {
						type: 'string',
						description: 'When the job was created',
					},
					dateUpdated: {
						type: 'string',
						description: 'When the job was last updated',
					},
					rangeStart: {
						type: 'string',
						description: 'Earliest UTC timestamp in the deletion range',
					},
					rangeEnd: {
						type: 'string',
						description: 'Latest UTC timestamp in the deletion range',
					},
					environments: {
						type: 'array',
						description:
							'Environments of the replays to delete. Empty means all environments',
						items: { type: 'string' },
					},
					status: {
						type: 'string',
						description:
							'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
					},
					query: {
						type: 'string',
						description: 'Search query that matches the replays to delete',
					},
					countDeleted: {
						type: 'integer',
						description: 'Number of replays the job has deleted',
					},
				},
			},
		},
	}),
	CustomInboundFilter: () => ({
		type: 'object',
		required: [
			'conditions',
			'dataType',
			'dateCreated',
			'dateUpdated',
			'id',
			'legacyFilter',
		],
		properties: {
			id: { type: 'string', description: 'The ID of the filter.' },
			dataType: { $ref: 'shared_6aeab0e587' },
			conditions: { $ref: 'shared_88c5ae7821' },
			dateCreated: {
				type: 'string',
				description: 'When the filter was created.',
			},
			dateUpdated: {
				type: 'string',
				description: 'When the filter was last changed.',
			},
			legacyFilter: {
				type: 'string',
				nullable: true,
				description:
					'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
			},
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
	}),
	CustomInboundFilterCondition: () => ({
		type: 'object',
		required: ['type', 'value'],
		properties: {
			type: {
				type: 'string',
				description:
					'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types. * `error_type` * `error_message` * `log_message` * `metric_name` * `release` * `environment` *...',
				enum: [
					'error_type',
					'error_message',
					'log_message',
					'metric_name',
					'release',
					'environment',
					'ip_address',
					'geo_country_code',
				],
			},
			operator: {
				type: 'string',
				description:
					'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each...',
				enum: [
					'glob',
					'equals',
					'starts_with',
					'contains',
					'ends_with',
					'does_not_start_with',
					'does_not_contain',
					'does_not_end_with',
					'cidr',
					'not_cidr',
					'gt',
					'gte',
					'lt',
					'lte',
				],
			},
			value: {
				type: 'array',
				description:
					'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
				items: { type: 'string' },
			},
		},
	}),
	DashboardCreateWidget: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		properties: {
			id: {
				type: 'string',
				description:
					'ID of an existing widget. Omit it to create a new widget.',
			},
			title: {
				type: 'string',
				description: 'Title of the widget.',
				maxLength: 255,
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'Description of the widget.',
			},
			thresholds: {
				type: 'object',
				nullable: true,
				description: "Thresholds that color the widget's values.",
				additionalProperties: {},
			},
			display_type: { $ref: 'shared_65de3a3291' },
			interval: {
				type: 'string',
				description: "Time interval for the widget's series, such as 5m.",
				maxLength: 10,
			},
			queries: {
				type: 'array',
				description: "Queries that provide the widget's data.",
				items: { $ref: 'DashboardWidgetQuery' },
			},
			widget_type: { $ref: 'shared_43cae37086' },
			limit: {
				type: 'integer',
				nullable: true,
				description: 'Maximum number of series or rows the widget shows.',
				minimum: 1,
			},
			layout: {
				nullable: true,
				allOf: [{ $ref: 'DashboardCreateWidgetLayout' }],
			},
			axis_range: {
				type: 'string',
				nullable: true,
				description: 'Y-axis range: auto or dataMin. * `auto` * `dataMin`',
				enum: ['auto', 'dataMin', null],
			},
			legend_type: {
				type: 'string',
				nullable: true,
				description:
					'Legend style: default or breakdown. * `default` * `breakdown`',
				enum: ['default', 'breakdown', null],
			},
		},
	}),
	DashboardCreateWidgetLayout: () => ({
		type: 'object',
		description:
			'Widget grid layout position and dimensions for dashboard creation. The dashboard uses a 6-column grid. Required keys: x, y, w, h. Constraints: x (0-5), y (>= 0), w (1-6), h (>= 1), and x + w <= 6.',
		required: ['h', 'w', 'x', 'y'],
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
		},
	}),
	DashboardDetailsModel: () => ({
		type: 'object',
		required: [
			'createdBy',
			'dateCreated',
			'filters',
			'id',
			'isFavorited',
			'permissions',
			'prebuiltId',
			'projects',
			'queryPriority',
			'title',
			'widgets',
		],
		properties: {
			environment: {
				type: 'array',
				description: 'Saved environment filter for the dashboard',
				items: { type: 'string' },
			},
			period: {
				type: 'string',
				description: 'Saved relative time range, such as 24h',
			},
			utc: {
				type: 'string',
				description: 'Whether the saved time range is shown in UTC',
			},
			expired: {
				type: 'boolean',
				description:
					'Whether the saved start time was outside data retention and was moved forward',
			},
			start: {
				type: 'string',
				description: 'Saved start of the time range (ISO 8601)',
			},
			end: {
				type: 'string',
				description: 'Saved end of the time range (ISO 8601)',
			},
			id: { type: 'string', description: 'ID of the dashboard' },
			title: { type: 'string', description: 'Title of the dashboard' },
			dateCreated: {
				type: 'string',
				description: 'When the dashboard was created (ISO 8601)',
			},
			createdBy: { $ref: 'shared_aadf727ef6' },
			widgets: {
				type: 'array',
				description: 'Widgets on the dashboard',
				items: {
					type: 'object',
					required: [
						'axisRange',
						'changedReason',
						'dashboardId',
						'datasetSource',
						'dateCreated',
						'description',
						'displayType',
						'id',
						'interval',
						'layout',
						'legendType',
						'limit',
						'queries',
						'thresholds',
						'title',
						'widgetType',
					],
					properties: {
						id: { type: 'string', description: 'ID of the widget' },
						title: { type: 'string', description: 'Title of the widget' },
						description: {
							type: 'string',
							nullable: true,
							description: 'Description of the widget',
						},
						displayType: {
							type: 'string',
							nullable: true,
							description:
								'How the widget is displayed, such as line, area, bar, table or big_number',
						},
						thresholds: {
							type: 'object',
							nullable: true,
							description: "Thresholds that color the widget's values",
							required: ['max_values', 'unit'],
							properties: {
								preferredPolarity: {
									type: 'string',
									description:
										'Whether higher (+) or lower (-) values are better. Empty when unset',
								},
								timeWindow: {
									type: 'string',
									description:
										'Time window the thresholds apply to, as a stats period such as 5m, 1h or 1d',
								},
								max_values: {
									type: 'object',
									description: 'Threshold maximums, keyed max1 and max2',
									additionalProperties: { type: 'integer' },
								},
								unit: {
									type: 'string',
									description: 'Unit of the threshold values',
								},
							},
						},
						interval: {
							type: 'string',
							description: "Time interval for the widget's series, such as 5m",
						},
						dateCreated: {
							type: 'string',
							description: 'When the widget was created (ISO 8601)',
						},
						dashboardId: {
							type: 'string',
							description: 'ID of the dashboard the widget belongs to',
						},
						queries: {
							type: 'array',
							description: "Queries that provide the widget's data",
							items: {
								type: 'object',
								required: [
									'aggregates',
									'columns',
									'conditions',
									'fieldAliases',
									'fields',
									'id',
									'isHidden',
									'linkedDashboards',
									'name',
									'onDemand',
									'orderby',
									'selectedAggregate',
									'transformations',
									'widgetId',
								],
								properties: {
									id: { type: 'string', description: 'ID of the widget query' },
									name: {
										type: 'string',
										description: 'Name of the query, used as the series name',
									},
									fields: {
										type: 'array',
										description: 'Fields the query selects',
										items: { type: 'string' },
									},
									aggregates: {
										type: 'array',
										description: 'Aggregate functions the query computes',
										items: { type: 'string' },
									},
									transformations: {
										type: 'object',
										description:
											"Transformations applied to aggregates, keyed by the aggregate's index",
										additionalProperties: {
											type: 'array',
											items: { type: 'string' },
										},
									},
									columns: {
										type: 'array',
										description: 'Columns the query groups by',
										items: { type: 'string' },
									},
									fieldAliases: {
										type: 'array',
										description:
											'Aliases shown in place of field names in table headers',
										items: { type: 'string' },
									},
									conditions: {
										type: 'string',
										description: 'Search query that filters the data',
									},
									orderby: {
										type: 'string',
										description: 'Field the results are sorted by',
									},
									widgetId: {
										type: 'string',
										description: 'ID of the widget the query belongs to',
									},
									onDemand: {
										type: 'array',
										description:
											'On-demand metric extraction settings for the query',
										items: {
											type: 'object',
											required: [
												'dashboardWidgetQueryId',
												'enabled',
												'extractionState',
											],
											properties: {
												enabled: {
													type: 'boolean',
													description:
														'Whether on-demand metric extraction is enabled for the query',
												},
												extractionState: {
													type: 'string',
													description:
														'On-demand extraction state, such as enabled:enrolled or disabled:high-cardinality',
												},
												dashboardWidgetQueryId: {
													type: 'integer',
													description: 'ID of the widget query',
												},
											},
										},
									},
									isHidden: {
										type: 'boolean',
										description: 'Whether the query is hidden from the UI',
									},
									selectedAggregate: {
										type: 'integer',
										nullable: true,
										description:
											'Index of the aggregate shown by Big Number widgets',
									},
									linkedDashboards: {
										type: 'array',
										description:
											"Dashboards linked from fields in the query's results",
										items: {
											type: 'object',
											required: ['dashboardId', 'field'],
											properties: {
												field: {
													type: 'string',
													description: 'Field that links to the dashboard',
												},
												dashboardId: {
													type: 'integer',
													description: 'ID of the linked dashboard',
												},
											},
										},
									},
								},
							},
						},
						limit: {
							type: 'integer',
							nullable: true,
							description: 'Maximum number of series or rows the widget shows',
						},
						widgetType: {
							type: 'string',
							nullable: true,
							description:
								'Dataset the widget queries, such as error-events, spans, logs or issue',
						},
						layout: {
							type: 'object',
							nullable: true,
							description:
								'Position and size of the widget on the dashboard grid',
							additionalProperties: { type: 'integer' },
						},
						axisRange: {
							type: 'string',
							nullable: true,
							description: 'Y-axis range: auto or dataMin',
						},
						legendType: {
							type: 'string',
							nullable: true,
							description: 'Legend style: default or breakdown',
							enum: ['default', 'breakdown', null],
						},
						datasetSource: {
							type: 'string',
							nullable: true,
							description:
								"Whether the widget's dataset was chosen by the user or inferred",
						},
						exploreUrls: {
							type: 'array',
							nullable: true,
							description:
								'Explore URLs for each query, for widgets that query transactions',
							items: { type: 'string' },
						},
						changedReason: {
							type: 'array',
							nullable: true,
							description:
								'Parts of each query that were dropped when the widget was migrated from transactions to spans',
							items: {
								type: 'object',
								required: ['equations', 'orderby', 'selected_columns'],
								properties: {
									orderby: {
										type: 'array',
										nullable: true,
										description:
											'Sort orders that were dropped when the widget was migrated from transactions to spans',
										items: {
											type: 'object',
											additionalProperties: { type: 'string' },
										},
									},
									equations: {
										type: 'array',
										nullable: true,
										description:
											'Equations that were dropped when the widget was migrated from transactions to spans',
										items: {
											type: 'object',
											additionalProperties: {
												anyOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
										},
									},
									selected_columns: {
										type: 'array',
										description:
											'Columns that were dropped when the widget was migrated from transactions to spans',
										items: { type: 'string' },
									},
								},
							},
						},
					},
				},
			},
			projects: {
				type: 'array',
				description:
					'Saved project filter for the dashboard. [-1] means all projects',
				items: { type: 'integer' },
			},
			filters: { $ref: 'shared_b96d36832c' },
			permissions: { $ref: 'shared_962f2b8449' },
			isFavorited: {
				type: 'boolean',
				description: 'Whether the requesting user favorited the dashboard',
			},
			prebuiltId: {
				type: 'integer',
				nullable: true,
				description: 'ID of the prebuilt dashboard this dashboard comes from',
			},
			queryPriority: {
				type: 'string',
				description: 'Query priority for the dashboard: normal or faster',
			},
		},
	}),
	DashboardListResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'createdBy',
				'dateCreated',
				'environment',
				'filters',
				'id',
				'isFavorited',
				'lastVisited',
				'permissions',
				'prebuiltId',
				'projects',
				'title',
				'widgetDisplay',
				'widgetPreview',
			],
			properties: {
				id: { type: 'string', description: 'ID of the dashboard' },
				title: { type: 'string', description: 'Title of the dashboard' },
				dateCreated: {
					type: 'string',
					description: 'When the dashboard was created (ISO 8601)',
				},
				createdBy: { $ref: 'shared_aadf727ef6' },
				environment: {
					type: 'array',
					description: 'Saved environment filter for the dashboard',
					items: { type: 'string' },
				},
				filters: { $ref: 'shared_b96d36832c' },
				lastVisited: {
					type: 'string',
					nullable: true,
					description: 'When the dashboard was last visited (ISO 8601)',
				},
				widgetDisplay: {
					type: 'array',
					description: 'Display type of each widget, in order',
					items: { type: 'string', nullable: true },
				},
				widgetPreview: {
					type: 'array',
					description:
						'Display type and layout of each widget, for rendering a preview',
					items: {
						type: 'object',
						additionalProperties: { type: 'string', nullable: true },
					},
				},
				permissions: { $ref: 'shared_962f2b8449' },
				isFavorited: {
					type: 'boolean',
					description: 'Whether the requesting user favorited the dashboard',
				},
				projects: {
					type: 'array',
					description:
						'Saved project filter for the dashboard. [-1] means all projects',
					items: { type: 'integer' },
				},
				prebuiltId: {
					type: 'integer',
					nullable: true,
					description: 'ID of the prebuilt dashboard this dashboard comes from',
				},
			},
		},
	}),
	DashboardPermissions: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: ['is_editable_by_everyone'],
		properties: {
			is_editable_by_everyone: {
				type: 'boolean',
				description: 'Whether the dashboard is editable by everyone.',
			},
			teams_with_edit_access: {
				type: 'array',
				description: 'List of team IDs that have edit access to a dashboard.',
				items: { type: 'integer' },
			},
		},
	}),
	DashboardRevisionListResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['createdBy', 'dateCreated', 'id', 'source', 'title'],
			properties: {
				id: { type: 'string', description: 'ID of the revision' },
				title: {
					type: 'string',
					description: 'Title of the dashboard in this revision',
				},
				dateCreated: {
					type: 'string',
					description: 'When the revision was recorded (ISO 8601)',
				},
				createdBy: {
					type: 'object',
					nullable: true,
					description:
						'User whose change recorded the revision, or null if there is no such user or it was deleted',
					required: ['avatarType', 'avatarUrl', 'email', 'id', 'name'],
					properties: {
						id: { type: 'string', description: 'ID of the user' },
						name: { type: 'string', description: 'Display name of the user' },
						email: {
							type: 'string',
							description: 'Primary email address of the user',
						},
						avatarType: {
							type: 'string',
							nullable: true,
							description:
								'Avatar type, such as letter_avatar, upload or gravatar',
						},
						avatarUrl: {
							type: 'string',
							nullable: true,
							description: 'URL of the avatar image, or null if none is set',
						},
					},
				},
				source: {
					type: 'string',
					description:
						'Change that recorded the revision, which holds the dashboard as it was just before that change: edit (a dashboard edit), edit-with-agent (an edit the client marked as made by an AI agent) or pre-restore (a restore of another revision)',
				},
			},
		},
	}),
	DashboardWidget: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		properties: {
			id: {
				type: 'string',
				description:
					'ID of an existing widget. Omit it to create a new widget.',
			},
			title: {
				type: 'string',
				description: 'Title of the widget.',
				maxLength: 255,
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'Description of the widget.',
			},
			thresholds: {
				type: 'object',
				nullable: true,
				description: "Thresholds that color the widget's values.",
				additionalProperties: {},
			},
			display_type: { $ref: 'shared_65de3a3291' },
			interval: {
				type: 'string',
				description: "Time interval for the widget's series, such as 5m.",
				maxLength: 10,
			},
			queries: {
				type: 'array',
				description: "Queries that provide the widget's data.",
				items: { $ref: 'DashboardWidgetQuery' },
			},
			widget_type: { $ref: 'shared_43cae37086' },
			limit: {
				type: 'integer',
				nullable: true,
				description: 'Maximum number of series or rows the widget shows.',
				minimum: 1,
			},
			layout: {
				nullable: true,
				description: 'Position and size of the widget on the dashboard grid.',
				allOf: [{ $ref: 'WidgetLayout' }],
			},
			axis_range: {
				type: 'string',
				nullable: true,
				description: 'Y-axis range: auto or dataMin. * `auto` * `dataMin`',
				enum: ['auto', 'dataMin', null],
			},
			legend_type: {
				type: 'string',
				nullable: true,
				description:
					'Legend style: default or breakdown. * `default` * `breakdown`',
				enum: ['default', 'breakdown', null],
			},
		},
	}),
	DashboardWidgetQuery: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		properties: {
			id: { type: 'string' },
			fields: { type: 'array', items: { type: 'string' } },
			aggregates: { type: 'array', nullable: true, items: { type: 'string' } },
			transformations: {
				type: 'object',
				additionalProperties: { type: 'array', items: { type: 'string' } },
			},
			columns: { type: 'array', nullable: true, items: { type: 'string' } },
			field_aliases: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
			name: { type: 'string' },
			conditions: { type: 'string' },
			orderby: { type: 'string' },
			is_hidden: { type: 'boolean' },
			on_demand_extraction: { $ref: 'DashboardWidgetQueryOnDemand' },
			on_demand_extraction_disabled: { type: 'boolean' },
			selected_aggregate: { type: 'integer', nullable: true },
			linked_dashboards: {
				type: 'array',
				nullable: true,
				items: { $ref: 'LinkedDashboard' },
			},
		},
	}),
	DashboardWidgetQueryOnDemand: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		properties: {
			extraction_state: { type: 'string' },
			enabled: { type: 'boolean' },
		},
	}),
	DataForwarderResponse: () => ({
		type: 'object',
		required: [
			'config',
			'dateAdded',
			'dateUpdated',
			'enrollNewProjects',
			'enrolledProjects',
			'id',
			'isEnabled',
			'organizationId',
			'projectConfigs',
			'provider',
		],
		properties: {
			id: { type: 'string', description: 'ID of the data forwarder' },
			organizationId: { type: 'string', description: 'ID of the organization' },
			isEnabled: {
				type: 'boolean',
				description: 'Whether the data forwarder is on',
			},
			enrollNewProjects: {
				type: 'boolean',
				description:
					'Whether new projects are enrolled in the forwarder automatically',
			},
			enrolledProjects: {
				type: 'array',
				description: 'Projects enrolled in the forwarder',
				items: {
					type: 'object',
					required: ['id', 'platform', 'slug'],
					properties: {
						id: { type: 'string', description: 'ID of the project' },
						slug: { type: 'string', description: 'Slug of the project' },
						platform: {
							type: 'string',
							nullable: true,
							description: 'Platform of the project',
						},
					},
				},
			},
			provider: {
				type: 'string',
				description: 'Service the data is forwarded to: segment, sqs or splunk',
			},
			config: {
				type: 'object',
				nullable: true,
				description:
					'Provider settings of the forwarder. Null without org:write access',
				additionalProperties: { type: 'string' },
			},
			projectConfigs: {
				type: 'array',
				description: 'Configuration of each enrolled project',
				items: {
					type: 'object',
					required: [
						'dataForwarderId',
						'dateAdded',
						'dateUpdated',
						'effectiveConfig',
						'id',
						'isEnabled',
						'overrides',
						'project',
					],
					properties: {
						id: {
							type: 'string',
							description: "ID of the project's data forwarding configuration",
						},
						isEnabled: {
							type: 'boolean',
							description: 'Whether data forwarding is on for the project',
						},
						dataForwarderId: {
							type: 'string',
							description: 'ID of the data forwarder',
						},
						project: {
							type: 'object',
							description: 'Project the configuration applies to',
							required: ['id', 'platform', 'slug'],
							properties: {
								id: { type: 'string', description: 'ID of the project' },
								slug: { type: 'string', description: 'Slug of the project' },
								platform: {
									type: 'string',
									nullable: true,
									description: 'Platform of the project',
								},
							},
						},
						overrides: {
							type: 'object',
							description:
								"Settings that override the forwarder's config for the project. Empty without project:write or org:write access",
							additionalProperties: { type: 'string' },
						},
						effectiveConfig: {
							type: 'object',
							description:
								"Forwarder config merged with the project's overrides. Empty without org:write access",
							additionalProperties: { type: 'string' },
						},
						dateAdded: {
							type: 'string',
							description:
								'When the project configuration was created (ISO 8601)',
						},
						dateUpdated: {
							type: 'string',
							description:
								'When the project configuration was last updated (ISO 8601)',
						},
					},
				},
			},
			dateAdded: {
				type: 'string',
				description: 'When the data forwarder was created (ISO 8601)',
			},
			dateUpdated: {
				type: 'string',
				description: 'When the data forwarder was last updated (ISO 8601)',
			},
		},
	}),
	DeployResponse: () => ({
		type: 'object',
		description: 'Serializer for Deploy response objects',
		required: [
			'dateFinished',
			'dateStarted',
			'environment',
			'id',
			'name',
			'url',
		],
		properties: {
			id: { type: 'string', description: 'The ID of the deploy' },
			environment: { type: 'string', description: 'The environment name' },
			dateStarted: {
				type: 'string',
				nullable: true,
				description: 'An optional date that indicates when the deploy started',
			},
			dateFinished: {
				type: 'string',
				description: 'An optional date that indicates when the deploy ended',
			},
			name: {
				type: 'string',
				nullable: true,
				description: 'The optional name of the deploy',
			},
			url: {
				type: 'string',
				nullable: true,
				description: 'The optional URL that points to the deploy',
			},
		},
	}),
	DetailedSelfUser: () => ({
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
			'permissions',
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
				description: 'Whether the user has two-factor authentication enabled',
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
			permissions: {
				type: 'array',
				description:
					'Sentry staff permissions granted to the user, such as users.admin. Empty for most users',
				items: { type: 'string' },
			},
			options: {
				type: 'object',
				description:
					"The user's preferences. Only included for the requesting user",
				required: [
					'clock24Hours',
					'defaultIssueEvent',
					'language',
					'prefersIssueDetailsStreamlinedUI',
					'stacktraceOrder',
					'theme',
					'timezone',
				],
				properties: {
					theme: {
						type: 'string',
						description:
							'UI theme: "light", "dark" or "system". Defaults to "system"',
					},
					language: {
						type: 'string',
						description: 'UI language code, such as `en`',
					},
					stacktraceOrder: {
						type: 'integer',
						description:
							'Stack trace frame order: -1 for the default (most recent first), 1 for most recent last, 2 for most recent first',
						enum: [-1, 1, 2],
					},
					defaultIssueEvent: {
						type: 'string',
						description:
							'Event shown by default on issue details: "recommended", "latest" or "oldest"',
					},
					timezone: {
						type: 'string',
						description: 'Time zone for displayed dates, such as `UTC`',
					},
					clock24Hours: {
						type: 'boolean',
						description: 'Whether times are shown in 24-hour format',
					},
					prefersIssueDetailsStreamlinedUI: {
						type: 'boolean',
						nullable: true,
						description:
							"Whether the user prefers the streamlined issue details UI, or null if they haven't chosen",
					},
				},
			},
			flags: {
				type: 'object',
				description: 'Account flags. Only included for the requesting user',
				required: ['newsletter_consent_prompt'],
				properties: {
					newsletter_consent_prompt: {
						type: 'boolean',
						description: 'Whether to ask the user for newsletter consent',
					},
				},
			},
		},
	}),
	Detector: () => ({
		type: 'object',
		required: [
			'conditionGroup',
			'config',
			'dataSources',
			'dateCreated',
			'dateUpdated',
			'enabled',
			'id',
			'name',
			'projectId',
			'type',
			'workflowIds',
		],
		properties: {
			owner: {
				type: 'object',
				nullable: true,
				description: 'Team or user that owns the monitor',
				required: ['id', 'name', 'type'],
				properties: {
					type: {
						type: 'string',
						description: 'Whether the actor is a user or a team',
						enum: ['user', 'team'],
					},
					id: { type: 'string', description: 'ID of the user or team' },
					name: {
						type: 'string',
						description: 'Display name of the user, or slug of the team',
					},
					email: {
						type: 'string',
						description: 'Email address of the user. Only set for users',
					},
				},
			},
			createdBy: {
				type: 'string',
				nullable: true,
				description: 'ID of the user who created the monitor',
			},
			latestGroup: {
				type: 'object',
				nullable: true,
				description: 'Latest issue the monitor created',
				required: [
					'culprit',
					'firstSeen',
					'id',
					'issueCategory',
					'issueType',
					'lastSeen',
					'level',
					'metadata',
					'numComments',
					'platform',
					'project',
					'shortId',
					'status',
					'substatus',
					'title',
					'type',
				],
				properties: {
					id: {
						type: 'string',
						description: 'ID of the issue',
						pattern: '^[0-9]+$',
					},
					title: { type: 'string', description: 'Title of the issue' },
					culprit: {
						type: 'string',
						nullable: true,
						description: 'Function or module where the issue occurs',
					},
					shortId: {
						type: 'string',
						nullable: true,
						description: 'Short ID of the issue, such as PROJECT-1A',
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
					platform: {
						type: 'string',
						nullable: true,
						description: "Platform of the issue's events",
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
				},
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'Description of the monitor',
			},
			id: { type: 'string', description: 'Monitor ID' },
			projectId: {
				type: 'string',
				nullable: true,
				description: 'ID of the project the monitor belongs to',
			},
			name: { type: 'string', description: 'Monitor name' },
			type: {
				type: 'string',
				description: 'Type of the monitor, such as metric_issue or error',
			},
			workflowIds: {
				type: 'array',
				nullable: true,
				description: 'IDs of the alerts connected to the monitor',
				items: { type: 'string' },
			},
			dateCreated: {
				type: 'string',
				description: 'When the monitor was created (ISO 8601)',
			},
			dateUpdated: {
				type: 'string',
				description: 'When the monitor was last updated (ISO 8601)',
			},
			dataSources: {
				type: 'array',
				nullable: true,
				description:
					'Data sources the monitor evaluates, such as a query subscription',
				items: {
					type: 'object',
					required: ['id', 'organizationId', 'queryObj', 'sourceId', 'type'],
					properties: {
						id: { type: 'string', description: 'ID of the data source' },
						organizationId: {
							type: 'string',
							description: 'ID of the organization',
						},
						type: {
							type: 'string',
							description: 'Type of the data source',
							enum: [
								'snuba_query_subscription',
								'cron_monitor',
								'uptime_subscription',
							],
						},
						sourceId: {
							type: 'string',
							description:
								'ID of the query subscription, cron monitor or uptime subscription',
						},
						queryObj: {
							description:
								'The query subscription, cron monitor or uptime subscription, which depends on type. Null when it no longer exists',
							anyOf: [
								{
									type: 'object',
									required: ['id', 'snubaQuery', 'status', 'subscription'],
									properties: {
										id: {
											type: 'string',
											description: 'ID of the query subscription',
										},
										status: {
											type: 'integer',
											description:
												'Status of the subscription: 0 active, 1 creating, 2 updating, 3 deleting or 4 disabled',
										},
										subscription: {
											type: 'string',
											nullable: true,
											description:
												"ID of the subscription in Snuba. Null while it's being created",
										},
										snubaQuery: { $ref: 'shared_2a7935b498' },
									},
								},
								{ $ref: 'Monitor' },
								{
									type: 'object',
									required: [
										'assertion',
										'body',
										'headers',
										'intervalSeconds',
										'method',
										'responseCaptureEnabled',
										'timeoutMs',
										'traceSampling',
										'url',
									],
									properties: {
										url: {
											type: 'string',
											description: 'URL the check requests',
										},
										method: {
											type: 'string',
											description:
												'HTTP method of the check request, such as GET',
										},
										body: {
											type: 'string',
											nullable: true,
											description:
												'Body of the check request. Null when it has none',
										},
										headers: {
											type: 'array',
											description:
												'Headers of the check request, each a name and value pair',
											items: {
												type: 'array',
												minLength: 2,
												maxLength: 2,
												items: { type: 'string' },
											},
										},
										intervalSeconds: {
											type: 'integer',
											description: 'How often the check runs, in seconds',
										},
										timeoutMs: {
											type: 'integer',
											description:
												'How long the check waits for a response, in milliseconds',
										},
										traceSampling: {
											type: 'boolean',
											description: 'Whether the check request samples a trace',
										},
										responseCaptureEnabled: {
											type: 'boolean',
											description:
												'Whether failed checks capture the response body and headers',
										},
										assertion: {
											type: 'object',
											nullable: true,
											description:
												'Assertion the response must pass. Null when the check has none',
											properties: {
												root: {
													description: 'All possible assertion operations',
													anyOf: [
														{
															type: 'object',
															description: 'The boolean AND operation',
															properties: {
																op: {
																	type: 'string',
																	description: 'Operation, always and',
																	enum: ['and'],
																},
																children: {
																	type: 'array',
																	description: 'Operations that must all pass',
																	items: {
																		type: 'object',
																		description:
																			"All possible assertion operations. Its fields are the same as the one this is inside, so they're left out here.",
																	},
																},
															},
														},
														{
															type: 'object',
															description: 'The boolean OR operation',
															properties: {
																op: {
																	type: 'string',
																	description: 'Operation, always or',
																	enum: ['or'],
																},
																children: {
																	type: 'array',
																	description:
																		'Operations of which at least one must pass',
																	items: {
																		type: 'object',
																		description:
																			"All possible assertion operations. Its fields are the same as the one this is inside, so they're left out here.",
																	},
																},
															},
														},
														{
															type: 'object',
															description: 'The negation operation',
															properties: {
																op: {
																	type: 'string',
																	description: 'Operation, always not',
																	enum: ['not'],
																},
																operand: {
																	type: 'object',
																	description:
																		"All possible assertion operations. Its fields are the same as the one this is inside, so they're left out here.",
																},
															},
														},
														{
															type: 'object',
															description:
																'The HTTP status code comparison operation',
															properties: {
																value: {
																	type: 'integer',
																	description:
																		'HTTP status code to compare the response status code against',
																},
																operator: {
																	description:
																		'The kind of comparison to make.',
																	enum: [
																		'always',
																		'never',
																		'less_than',
																		'greater_than',
																		'equals',
																		'not_equals',
																		null,
																	],
																},
															},
														},
														{
															type: 'object',
															description: 'The JSONPath query operation',
															properties: {
																op: {
																	description: 'Operation, always json_path',
																	enum: ['json_path'],
																},
																value: {
																	type: 'string',
																	description:
																		'JSONPath query to run on the response body',
																},
																operator: {
																	type: 'string',
																	nullable: true,
																	description:
																		'The kind of comparison to make.',
																	enum: [
																		'always',
																		'never',
																		'less_than',
																		'greater_than',
																		'equals',
																		'not_equals',
																		null,
																	],
																},
																operand: {
																	description:
																		'An operand for comparison against json path values',
																	anyOf: [
																		{ $ref: 'shared_aff715dacf' },
																		{
																			type: 'object',
																			description:
																				'A literal value for comparison',
																			properties: {
																				jsonpath_op: {
																					type: 'string',
																					description:
																						'Kind of operand, always literal',
																					enum: ['literal'],
																				},
																				value: {
																					type: 'string',
																					description:
																						'Value to compare the query result against',
																				},
																			},
																		},
																		{
																			type: 'object',
																			description:
																				'A none operand for the comparison',
																			properties: {
																				header_op: {
																					type: 'string',
																					description:
																						'Kind of operand, always none',
																					enum: ['none'],
																				},
																			},
																		},
																		{ type: 'null' },
																	],
																},
															},
														},
														{
															type: 'object',
															description:
																'The HTTP header (key and value) comparison operation',
															properties: {
																key_op: {
																	description:
																		'The kind of comparison to make.',
																	enum: [
																		'always',
																		'never',
																		'less_than',
																		'greater_than',
																		'equals',
																		'not_equals',
																		null,
																	],
																},
																key_operand: { $ref: 'shared_669a5978b2' },
																value_op: {
																	description:
																		'The kind of comparison to make.',
																	enum: [
																		'always',
																		'never',
																		'less_than',
																		'greater_than',
																		'equals',
																		'not_equals',
																		null,
																	],
																},
																value_operand: { $ref: 'shared_669a5978b2' },
															},
														},
													],
												},
											},
										},
									},
								},
								{ type: 'null' },
							],
						},
					},
				},
			},
			conditionGroup: {
				type: 'object',
				nullable: true,
				description: "Conditions that decide the monitor's status",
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
			config: {
				description: 'Configuration of the monitor, which depends on its type',
				anyOf: [
					{
						type: 'object',
						description: 'Empty for monitor types without configuration',
					},
					{
						type: 'object',
						additionalProperties: false,
						properties: {
							'sentry:fingerprintingRules': {
								type: 'string',
								description: 'Fingerprinting rules of the project',
							},
							'sentry:resolveAge': {
								type: 'integer',
								description:
									"Hours of inactivity after which the project's issues resolve. 0 to never",
							},
						},
					},
					{
						type: 'object',
						additionalProperties: false,
						properties: {
							organizationId: {
								type: 'integer',
								description: 'ID of the organization',
							},
						},
					},
					{
						type: 'object',
						description: 'A representation of a metric detector config dict',
						required: ['detectionType'],
						additionalProperties: false,
						properties: {
							comparisonDelta: {
								type: 'integer',
								description:
									'For percent detection, how far back the compared window is, in seconds',
								enum: [300, 900, 3600, 86400, 604800, 2592000],
							},
							detectionType: {
								type: 'string',
								description:
									'How the monitor detects issues: static thresholds, percent change or dynamic anomalies',
								enum: ['static', 'percent', 'dynamic'],
							},
						},
					},
					{ $ref: 'shared_027268a2c3' },
					{
						type: 'object',
						description: 'A representation of an uptime alert',
						required: [
							'mode',
							'environment',
							'recoveryThreshold',
							'downtimeThreshold',
						],
						additionalProperties: false,
						properties: {
							mode: {
								type: 'integer',
								description:
									'How the monitor was created: 1 manually, 2 auto-detected and onboarding, 3 auto-detected and active',
								enum: [1, 2, 3],
							},
							environment: {
								type: 'string',
								nullable: true,
								description: 'Environment of the monitor. Null for none',
							},
							recoveryThreshold: {
								type: 'integer',
								description:
									'Number of consecutive successful checks required to mark monitor as recovered',
								minimum: 1,
							},
							downtimeThreshold: {
								type: 'integer',
								description:
									'Number of consecutive failed checks required to mark monitor as down',
								minimum: 1,
							},
						},
					},
				],
			},
			enabled: {
				type: 'boolean',
				description: 'Whether the monitor is enabled',
			},
		},
	}),
	DiscoverSavedQueryListResponse: () => ({
		type: 'array',
		items: { $ref: 'DiscoverSavedQueryModel' },
	}),
	DiscoverSavedQueryModel: () => ({
		type: 'object',
		required: [
			'createdBy',
			'datasetSource',
			'dateCreated',
			'dateUpdated',
			'expired',
			'id',
			'name',
			'projects',
			'queryDataset',
			'version',
		],
		properties: {
			environment: {
				type: 'array',
				description: 'Names of the environments the query filters by',
				items: { type: 'string' },
			},
			query: {
				type: 'string',
				description: 'Search query that filters the results',
			},
			fields: {
				type: 'array',
				description: 'Fields, functions or equations the query requests',
				items: { type: 'string' },
			},
			widths: {
				type: 'array',
				description:
					"Rendered column widths, in the same order as the query's fields",
				items: { type: 'string' },
			},
			conditions: {
				type: 'array',
				description:
					'Filter conditions, each as a [column, operator, value] triple',
				items: { type: 'string' },
			},
			aggregations: {
				type: 'array',
				description:
					'Aggregate functions to apply, each as a [function, column, alias] triple',
				items: { type: 'string' },
			},
			range: {
				type: 'string',
				description: 'Saved relative time range, such as 14d',
			},
			start: { type: 'string', description: 'Saved start time (ISO 8601)' },
			end: { type: 'string', description: 'Saved end time (ISO 8601)' },
			orderby: {
				type: 'string',
				description: 'How the query results are ordered',
			},
			limit: {
				type: 'string',
				description: 'Maximum number of rows to return',
			},
			yAxis: {
				type: 'array',
				description: 'Aggregate functions plotted on the chart',
				items: { type: 'string' },
			},
			display: {
				type: 'string',
				description:
					'Chart type for the saved query, such as default, top5, daily or bar',
			},
			topEvents: {
				type: 'integer',
				description: "Number of top events' time series to show",
			},
			interval: {
				type: 'string',
				description: 'Resolution of the time series',
			},
			exploreQuery: {
				type: 'object',
				nullable: true,
				description:
					"Explore query this saved query was migrated to. Null when there's none",
				required: [
					'changedReason',
					'dataset',
					'expired',
					'id',
					'isPrebuilt',
					'name',
					'projects',
				],
				properties: {
					environment: {
						type: 'array',
						description: 'Names of the environments the query filters by',
						items: { type: 'string' },
					},
					query: {
						type: 'array',
						description: 'Queries shown in Explore',
						items: {
							type: 'object',
							required: ['mode'],
							properties: {
								fields: {
									type: 'array',
									nullable: true,
									description: 'Fields shown in the samples table',
									items: { type: 'string' },
								},
								orderby: {
									type: 'string',
									nullable: true,
									description: 'Field the samples are sorted by',
								},
								groupby: {
									type: 'array',
									nullable: true,
									description: 'Fields the aggregates are grouped by',
									items: { type: 'string' },
								},
								query: {
									type: 'string',
									nullable: true,
									description: 'Search query that filters the results',
								},
								visualize: {
									type: 'array',
									nullable: true,
									description: 'Charts shown for the query',
									items: {
										type: 'object',
										required: ['yAxes'],
										properties: {
											chartType: {
												type: 'integer',
												description: 'Chart type used to plot the aggregates',
											},
											transformations: {
												type: 'array',
												description:
													'Transformations applied to the plotted series',
												items: { type: 'string' },
											},
											yAxes: {
												type: 'array',
												description: 'Aggregates to plot',
												items: { type: 'string' },
											},
										},
									},
								},
								aggregateField: {
									type: 'array',
									nullable: true,
									description:
										'Aggregates and group-by fields shown in aggregate mode',
									items: {
										type: 'object',
										properties: {
											chartType: {
												type: 'integer',
												description: 'Chart type used to plot the aggregates',
											},
											yAxes: {
												type: 'array',
												description: 'Aggregates to plot',
												items: { type: 'string' },
											},
											groupBy: {
												type: 'string',
												description: 'Field to group the aggregates by',
											},
											transformations: {
												type: 'array',
												description:
													'Transformations applied to the plotted series',
												items: { type: 'string' },
											},
										},
									},
								},
								aggregateOrderby: {
									type: 'string',
									nullable: true,
									description: 'Field the aggregate results are sorted by',
								},
								metric: {
									type: 'object',
									nullable: true,
									description: 'Metric the query reads, for metric queries',
									required: ['name', 'type'],
									properties: {
										unit: {
											type: 'string',
											nullable: true,
											description: 'Unit of the metric. Null when it has none',
										},
										name: { type: 'string', description: 'Name of the metric' },
										type: {
											type: 'string',
											description: 'Type of the metric',
											enum: ['counter', 'gauge', 'distribution'],
										},
									},
								},
								caseInsensitive: {
									type: 'boolean',
									description: 'Whether the search query ignores letter case',
								},
								mode: {
									type: 'string',
									description: 'Whether the query shows samples or aggregates',
									enum: ['samples', 'aggregate'],
								},
							},
						},
					},
					statsPeriod: {
						type: 'string',
						description: 'Relative time range of the query, such as 14d',
					},
					start: {
						type: 'string',
						description: 'Start of the absolute time range (ISO 8601)',
					},
					end: {
						type: 'string',
						description: 'End of the absolute time range (ISO 8601)',
					},
					interval: {
						type: 'string',
						description: 'Resolution of the time series',
					},
					id: { type: 'string', description: 'ID of the Explore query' },
					name: { type: 'string', description: 'Name of the Explore query' },
					projects: {
						type: 'array',
						description: 'IDs of the projects the query covers',
						items: { type: 'integer' },
					},
					dataset: {
						type: 'string',
						description: 'Dataset the query reads',
						enum: [
							'spans',
							'logs',
							'segment_spans',
							'metrics',
							'replays',
							'ai_conversations',
						],
					},
					expired: {
						type: 'boolean',
						description:
							"Whether the query's time range is outside the retention period",
					},
					isPrebuilt: {
						type: 'boolean',
						description: 'Whether Sentry provides the query',
					},
					changedReason: {
						type: 'object',
						nullable: true,
						description:
							'Parts of the Discover query dropped by the migration. Null when none were',
						required: ['columns', 'equations', 'orderby'],
						properties: {
							orderby: {
								type: 'array',
								nullable: true,
								description:
									'Sort orders dropped when the query was migrated. Null when none were',
								items: {
									type: 'object',
									additionalProperties: { type: 'string' },
								},
							},
							equations: {
								type: 'array',
								nullable: true,
								description:
									'Equations dropped when the query was migrated. Null when none were',
								items: {
									type: 'object',
									additionalProperties: {
										anyOf: [
											{ type: 'string' },
											{ type: 'array', items: { type: 'string' } },
										],
									},
								},
							},
							columns: {
								type: 'array',
								description: 'Columns dropped when the query was migrated',
								items: { type: 'string' },
							},
						},
					},
				},
			},
			lastVisited: {
				type: 'string',
				nullable: true,
				description:
					'When the requesting user last viewed the query (ISO 8601)',
			},
			starred: {
				type: 'boolean',
				description: 'Whether the requesting user starred the query',
			},
			position: {
				type: 'integer',
				nullable: true,
				description:
					"Position of the query in the requesting user's starred list. Null when it isn't starred",
			},
			id: { type: 'string', description: 'ID of the saved query' },
			name: { type: 'string', description: 'Name of the saved query' },
			projects: {
				type: 'array',
				description:
					'IDs of the projects the query filters by. [-1] means all projects',
				items: { type: 'integer' },
			},
			version: {
				type: 'integer',
				description:
					'Schema version of the saved query: 1 for the legacy shape, 2 for the current one',
			},
			queryDataset: {
				type: 'string',
				description:
					'Dataset the query runs on, such as error-events or transaction-like',
			},
			datasetSource: {
				type: 'string',
				description:
					'How the dataset was chosen: unknown, inferred, user or forced',
			},
			expired: {
				type: 'boolean',
				description: 'Whether the saved time range is outside data retention',
			},
			dateCreated: {
				type: 'string',
				description: 'When the saved query was created (ISO 8601)',
			},
			dateUpdated: {
				type: 'string',
				description: 'When the saved query was last updated (ISO 8601)',
			},
			createdBy: {
				type: 'object',
				nullable: true,
				description: 'User who created the saved query',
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
		},
	}),
	DsnLookupResponse: () => ({
		type: 'object',
		required: [
			'keyId',
			'keyLabel',
			'organizationSlug',
			'projectId',
			'projectName',
			'projectPlatform',
			'projectSlug',
		],
		properties: {
			organizationSlug: {
				type: 'string',
				description: 'Slug of the organization',
			},
			projectSlug: {
				type: 'string',
				description: 'Slug of the project the DSN belongs to',
			},
			projectId: {
				type: 'string',
				description: 'ID of the project the DSN belongs to',
			},
			projectName: {
				type: 'string',
				description: 'Name of the project the DSN belongs to',
			},
			projectPlatform: {
				type: 'string',
				nullable: true,
				description: 'Platform of the project, if set',
			},
			keyLabel: {
				type: 'string',
				nullable: true,
				description: 'Label of the client key',
			},
			keyId: { type: 'string', description: 'ID of the client key' },
		},
	}),
	DynamicSdkLoaderOption: () => ({
		type: 'object',
		description:
			'Configures multiple options for the Javascript Loader Script. - `Performance Monitoring` - `Debug Bundles & Logging` - `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. - `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. - `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5...',
		properties: {
			hasReplay: { type: 'boolean' },
			hasPerformance: { type: 'boolean' },
			hasDebug: { type: 'boolean' },
			hasFeedback: { type: 'boolean' },
			hasLogsAndMetrics: { type: 'boolean' },
		},
	}),
	EnvironmentProject: () => ({
		type: 'object',
		required: ['id', 'isHidden', 'name'],
		properties: {
			id: {
				type: 'string',
				description: 'ID of the environment',
				pattern: '^[0-9]+$',
			},
			name: { type: 'string', description: 'Name of the environment' },
			isHidden: {
				type: 'boolean',
				description: 'Whether the environment is hidden in the project',
			},
		},
	}),
	EventAttachmentDetailsResponse: () => ({
		type: 'object',
		required: [
			'dateCreated',
			'event_id',
			'headers',
			'id',
			'mimetype',
			'name',
			'sha1',
			'size',
			'type',
		],
		properties: {
			id: { type: 'string', description: 'ID of the attachment' },
			event_id: {
				type: 'string',
				description: 'ID of the event the attachment belongs to',
			},
			type: {
				type: 'string',
				description:
					'Type of the attachment, such as event.attachment or event.minidump',
			},
			name: { type: 'string', description: 'File name of the attachment' },
			mimetype: {
				type: 'string',
				nullable: true,
				description: 'MIME type of the attachment',
			},
			dateCreated: {
				type: 'string',
				description: 'When the attachment was stored (ISO 8601)',
			},
			size: { type: 'integer', description: 'Size of the attachment in bytes' },
			headers: {
				type: 'object',
				description:
					'Legacy field. Only contains Content-Type, which matches mimetype',
				additionalProperties: { type: 'string', nullable: true },
			},
			sha1: {
				type: 'string',
				nullable: true,
				description: 'Legacy field, always null',
			},
		},
	}),
	EventIdLookupResponse: () => ({
		type: 'object',
		required: [
			'event',
			'eventId',
			'groupId',
			'organizationSlug',
			'projectSlug',
		],
		properties: {
			organizationSlug: {
				type: 'string',
				description: 'Slug of the organization',
			},
			projectSlug: {
				type: 'string',
				description: "Slug of the event's project",
			},
			groupId: { type: 'string', description: "ID of the event's issue" },
			eventId: { type: 'string', description: 'ID of the event' },
			event: {
				type: 'object',
				description: 'The event',
				required: [
					'_meta',
					'context',
					'contexts',
					'dateReceived',
					'dist',
					'entries',
					'errors',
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
					'sdk',
					'size',
					'tags',
					'title',
					'type',
					'user',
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
					user: { $ref: 'shared_5b5ae60a9c' },
					tags: { $ref: 'shared_b767c970bd' },
					contexts: { $ref: 'shared_d0bbe536af' },
					sdk: { $ref: 'shared_d89ec692c4' },
					context: {
						type: 'object',
						nullable: true,
						description:
							'Additional data sent with the event in its extra field',
						additionalProperties: {},
					},
					errors: { $ref: 'shared_aa564e8644' },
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
		},
	}),
	ExternalActor: () => ({
		type: 'object',
		required: ['externalName', 'id', 'integrationId', 'provider'],
		properties: {
			externalId: {
				type: 'string',
				description: 'ID of the user or team in the provider',
			},
			userId: {
				type: 'string',
				description: 'ID of the Sentry user. Only set for user mappings',
			},
			teamId: {
				type: 'string',
				description: 'ID of the Sentry team. Only set for team mappings',
			},
			id: { type: 'string', description: 'ID of the external actor mapping' },
			provider: {
				type: 'string',
				description: 'Provider of the external actor, such as github or slack',
			},
			externalName: {
				type: 'string',
				description:
					'Name of the user or team in the provider, such as @octocat',
			},
			integrationId: {
				type: 'string',
				description: 'ID of the integration the mapping belongs to',
			},
		},
	}),
	ExternalIssueLinkResponse: () => ({
		type: 'object',
		required: ['displayName', 'id', 'integrationId', 'key', 'url'],
		properties: {
			id: {
				type: 'integer',
				description: 'ID of the link between the issue and the external issue',
			},
			key: {
				type: 'string',
				description:
					'Key of the external issue in the provider, such as PROJ-123',
			},
			url: { type: 'string', description: 'URL of the external issue' },
			integrationId: { type: 'integer', description: 'ID of the integration' },
			displayName: {
				type: 'string',
				description:
					"Name to show for the external issue, such as owner/repo#1. Empty when the integration doesn't set one",
			},
		},
	}),
	Filters: () => ({
		type: 'object',
		description:
			'Filter settings for the source. This is optional for all sources. **`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are: - `pe` - Windows executable files - `pdb` - Windows debug files - `portablepdb` - .NET portable debug files - `mach_code` - MacOS executable files - `mach_debug` - MacOS...',
		properties: {
			filetypes: {
				type: 'array',
				description: 'The file types enabled for the source.',
				items: {
					type: 'string',
					description:
						'* `pe` * `pdb` * `portablepdb` * `mach_debug` * `mach_code` * `elf_debug` * `elf_code` * `wasm_debug` * `wasm_code` * `breakpad` * `sourcebundle` * `uuidmap` * `bcsymbolmap` * `il2cpp` * `proguard` * `dartsymbolmap`',
					enum: [
						'pe',
						'pdb',
						'portablepdb',
						'mach_debug',
						'mach_code',
						'elf_debug',
						'elf_code',
						'wasm_debug',
						'wasm_code',
						'breakpad',
						'sourcebundle',
						'uuidmap',
						'bcsymbolmap',
						'il2cpp',
						'proguard',
						'dartsymbolmap',
					],
				},
			},
			path_patterns: {
				type: 'array',
				description: 'The debug and code file paths enabled for the source.',
				items: { type: 'string' },
			},
			requires_checksum: {
				type: 'boolean',
				description: 'Whether the source requires debug checksums.',
			},
		},
	}),
	GetFlagLogResponse: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'object',
				description: 'The audit log entry',
				required: [
					'action',
					'createdAt',
					'createdBy',
					'createdByType',
					'flag',
					'id',
					'provider',
					'tags',
				],
				properties: {
					id: { type: 'integer', description: 'ID of the audit log entry' },
					action: {
						type: 'string',
						description:
							'What happened to the flag: created, deleted or updated',
						enum: ['created', 'deleted', 'updated'],
					},
					createdAt: {
						type: 'string',
						description: 'When the change happened (ISO 8601)',
					},
					createdBy: {
						type: 'string',
						nullable: true,
						description: 'Who made the change, such as an email address',
					},
					createdByType: {
						type: 'string',
						nullable: true,
						description: 'Kind of value in createdBy: email, id or name',
						enum: ['email', 'id', 'name', null],
					},
					flag: { type: 'string', description: 'Name of the flag' },
					provider: {
						type: 'string',
						nullable: true,
						description:
							'Feature flag provider that sent the change: generic, flagpole, launchdarkly, unleash or statsig',
						enum: [
							'generic',
							'flagpole',
							'launchdarkly',
							'unleash',
							'statsig',
							null,
						],
					},
					tags: {
						type: 'object',
						description: 'Tags of the change, such as the environment',
						additionalProperties: {},
					},
				},
			},
		},
	}),
	GetReplay: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'object',
				description: 'The replay',
				properties: {
					id: { type: 'string', description: 'Replay ID' },
					project_id: {
						type: 'string',
						description: 'ID of the project the replay belongs to',
					},
					trace_ids: {
						type: 'array',
						description: 'IDs of traces linked to the replay',
						items: { type: 'string' },
					},
					error_ids: {
						type: 'array',
						description: 'IDs of errors linked to the replay',
						items: { type: 'string' },
					},
					environment: {
						type: 'string',
						nullable: true,
						description: 'Environment of the replay',
					},
					tags: {
						description: 'Replay tags',
						anyOf: [
							{
								type: 'object',
								additionalProperties: {
									type: 'array',
									items: { type: 'string' },
								},
							},
							{ type: 'array', items: { type: 'string' } },
						],
					},
					user: { $ref: 'shared_4d897727a6' },
					sdk: {
						type: 'object',
						description: 'SDK metadata',
						properties: {
							name: {
								type: 'string',
								nullable: true,
								description: 'Name of the SDK that recorded the replay',
							},
							version: {
								type: 'string',
								nullable: true,
								description: 'Version of the SDK that recorded the replay',
							},
						},
					},
					os: {
						type: 'object',
						description: 'Operating system metadata',
						properties: {
							name: {
								type: 'string',
								nullable: true,
								description: 'Name of the operating system',
							},
							version: {
								type: 'string',
								nullable: true,
								description: 'Version of the operating system',
							},
						},
					},
					browser: {
						type: 'object',
						description: 'Browser metadata',
						properties: {
							name: {
								type: 'string',
								nullable: true,
								description: 'Name of the browser',
							},
							version: {
								type: 'string',
								nullable: true,
								description: 'Version of the browser',
							},
						},
					},
					device: { $ref: 'shared_8b969cda4a' },
					ota_updates: { $ref: 'shared_da0045edf2' },
					is_archived: {
						type: 'boolean',
						nullable: true,
						description: 'Whether the replay is archived',
					},
					urls: {
						type: 'array',
						nullable: true,
						description: 'URLs visited during the replay',
						items: { type: 'string' },
					},
					segment_names: {
						type: 'array',
						nullable: true,
						description: "Names of the replay's segments",
						items: { type: 'string' },
					},
					clicks: { $ref: 'shared_79a53b5c7b' },
					count_dead_clicks: {
						type: 'integer',
						nullable: true,
						description: 'Number of dead clicks',
					},
					count_rage_clicks: {
						type: 'integer',
						nullable: true,
						description: 'Number of rage clicks',
					},
					count_errors: {
						type: 'integer',
						nullable: true,
						description: 'Number of errors linked to the replay',
					},
					duration: {
						type: 'integer',
						nullable: true,
						description: 'Replay duration in seconds',
					},
					finished_at: {
						type: 'string',
						nullable: true,
						description: 'When the replay finished (ISO 8601)',
					},
					started_at: {
						type: 'string',
						nullable: true,
						description: 'When the replay started (ISO 8601)',
					},
					activity: {
						type: 'integer',
						nullable: true,
						description: 'Replay activity score',
					},
					count_urls: {
						type: 'integer',
						nullable: true,
						description: 'Number of URLs visited during the replay',
					},
					replay_type: {
						type: 'string',
						description:
							'Recording mode of the replay, such as session or buffer',
					},
					count_segments: {
						type: 'integer',
						nullable: true,
						description: 'Number of recording segments',
					},
					platform: {
						type: 'string',
						nullable: true,
						description: 'Platform of the replay',
					},
					releases: {
						type: 'array',
						description: 'Releases associated with the replay',
						items: { type: 'string' },
					},
					dist: {
						type: 'string',
						nullable: true,
						description: 'Distribution of the replay',
					},
					count_warnings: {
						type: 'integer',
						nullable: true,
						description: 'Number of warning events linked to the replay',
					},
					count_infos: {
						type: 'integer',
						nullable: true,
						description: 'Number of info events linked to the replay',
					},
					has_viewed: {
						type: 'boolean',
						description: 'Whether the requesting user has viewed the replay',
					},
				},
			},
		},
	}),
	GetReplayRecordingSegment: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'object',
				description: 'Metadata of the recording segment',
				required: ['dateAdded', 'projectId', 'replayId', 'segmentId'],
				properties: {
					replayId: {
						type: 'string',
						description: 'ID of the replay the segment belongs to',
					},
					segmentId: {
						type: 'integer',
						description: 'ID of the segment within the replay',
					},
					projectId: {
						type: 'string',
						description: 'ID of the project the replay belongs to',
					},
					dateAdded: {
						type: 'string',
						nullable: true,
						description:
							'When the segment was stored (ISO 8601), or null if unknown',
					},
				},
			},
		},
	}),
	GetReplayViewedBy: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'object',
				description: 'Viewers of the replay',
				required: ['viewed_by'],
				properties: {
					viewed_by: {
						type: 'array',
						description: 'Users who have viewed the replay',
						items: {
							type: 'object',
							required: [
								'avatar',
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
								'lastActive',
								'lastLogin',
								'name',
								'type',
								'username',
							],
							properties: {
								id: {
									type: 'string',
									description: 'User ID',
									pattern: '^[0-9]+$',
								},
								name: {
									type: 'string',
									description: 'Display name of the user',
								},
								username: { type: 'string', description: 'Username' },
								email: { type: 'string', description: 'Primary email address' },
								avatarUrl: {
									type: 'string',
									description: 'Gravatar URL for the primary email address',
								},
								avatar: { $ref: 'shared_038aa9ad73' },
								isActive: {
									type: 'boolean',
									description: 'Whether the account is active',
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
									description: 'When the account was created (ISO 8601)',
								},
								lastLogin: {
									type: 'string',
									nullable: true,
									description:
										'When the user last signed in (ISO 8601), or null',
								},
								has2fa: {
									type: 'boolean',
									description:
										'Whether the user has two-factor authentication on',
								},
								lastActive: {
									type: 'string',
									nullable: true,
									description:
										'When the user was last active (ISO 8601), or null',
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
								type: {
									type: 'string',
									description: 'Kind of viewer. Always user',
									enum: ['user'],
								},
							},
						},
					},
				},
			},
		},
	}),
	GroupEventsResponseDict: () => ({
		type: 'array',
		items: { $ref: 'shared_9becd2287b' },
	}),
	GroupExternalIssueResponse: () => ({
		type: 'array',
		items: { $ref: 'PlatformExternalIssueResponse' },
	}),
	GroupHashesResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['id', 'latestEvent', 'mergedBySeer', 'seerMatchDistance'],
			properties: {
				id: { type: 'string', description: 'Fingerprint hash' },
				latestEvent: {
					description:
						"Latest event with the hash. Null when the event isn't found",
					anyOf: [
						{
							type: 'object',
							required: [
								'_meta',
								'context',
								'contexts',
								'dateReceived',
								'dist',
								'entries',
								'errors',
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
								'sdk',
								'size',
								'tags',
								'title',
								'type',
								'user',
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
									description:
										'Platform of the event, such as python or javascript',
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
									description:
										'Distribution of the release the event was sent with',
								},
								packages: {
									type: 'object',
									description:
										'Modules loaded when the event occurred, keyed by module name with their versions',
									additionalProperties: { type: 'string', nullable: true },
								},
								type: {
									type: 'string',
									description:
										'Event type, such as error, default or transaction',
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
								user: { $ref: 'shared_5b5ae60a9c' },
								tags: { $ref: 'shared_b767c970bd' },
								contexts: { $ref: 'shared_d0bbe536af' },
								sdk: { $ref: 'shared_d89ec692c4' },
								context: {
									type: 'object',
									nullable: true,
									description:
										'Additional data sent with the event in its extra field',
									additionalProperties: {},
								},
								errors: { $ref: 'shared_aa564e8644' },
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
						{ $ref: 'shared_9becd2287b' },
						{ type: 'null' },
					],
				},
				mergedBySeer: {
					type: 'boolean',
					description:
						'Whether Seer merged the hash into the issue as a similar error',
				},
				seerMatchDistance: {
					type: 'number',
					nullable: true,
					description:
						"Distance between the hash's stack trace and the issue's when Seer merged them. Null when Seer didn't merge the hash",
				},
			},
		},
	}),
	GroupSearchViewTimeFilters: () => ({
		type: 'object',
		properties: {
			start: {
				type: 'string',
				nullable: true,
				description: 'The start of the time range in ISO-8601 format.',
			},
			end: {
				type: 'string',
				nullable: true,
				description: 'The end of the time range in ISO-8601 format.',
			},
			period: {
				type: 'string',
				nullable: true,
				description: 'The relative time period, such as `14d`.',
			},
			utc: {
				type: 'boolean',
				nullable: true,
				description: 'Whether to interpret the time range as UTC.',
			},
		},
	}),
	InCommitValidator: () => ({
		type: 'object',
		required: ['commit', 'repository'],
		properties: {
			commit: {
				type: 'string',
				description: 'The SHA of the resolving commit.',
			},
			repository: {
				type: 'string',
				description: 'The name of the repository (as it appears in Sentry).',
			},
		},
	}),
	InstallInfoResponse: () => ({
		type: 'object',
		required: [
			'appInfo',
			'buildConfiguration',
			'buildId',
			'codesigningType',
			'downloadCount',
			'gitInfo',
			'installGroups',
			'installUrl',
			'installUrlExpiresAt',
			'isCodeSignatureValid',
			'isInstallable',
			'platform',
			'profileName',
			'projectId',
			'projectSlug',
			'releaseNotes',
			'state',
		],
		properties: {
			buildId: { type: 'string', description: 'ID of the build' },
			state: {
				type: 'string',
				description: 'State of the build',
				enum: ['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED'],
			},
			appInfo: { $ref: 'shared_d400d2ef92' },
			gitInfo: { $ref: 'shared_a8a4c22a80' },
			platform: {
				type: 'string',
				nullable: true,
				description: 'Platform of the build, in uppercase',
			},
			projectId: {
				type: 'string',
				description: 'ID of the project the build belongs to',
			},
			projectSlug: {
				type: 'string',
				description: 'Slug of the project the build belongs to',
			},
			buildConfiguration: {
				type: 'string',
				nullable: true,
				description: 'Name of the build configuration, such as Release',
			},
			isInstallable: {
				type: 'boolean',
				description: 'Whether the build can be installed',
			},
			installUrl: {
				type: 'string',
				nullable: true,
				description:
					"URL to install the build. Null when the build isn't installable",
			},
			installUrlExpiresAt: {
				type: 'string',
				nullable: true,
				description: 'When installUrl expires (ISO 8601)',
			},
			downloadCount: {
				type: 'integer',
				description: 'Number of times the build was downloaded',
			},
			releaseNotes: {
				type: 'string',
				nullable: true,
				description: 'Release notes uploaded with the build',
			},
			installGroups: {
				type: 'array',
				nullable: true,
				description: 'Install groups the build belongs to',
				items: { type: 'string' },
			},
			isCodeSignatureValid: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the build's code signature is valid. Only set for Apple builds",
			},
			profileName: {
				type: 'string',
				nullable: true,
				description:
					'Name of the provisioning profile. Only set for Apple builds',
			},
			codesigningType: {
				type: 'string',
				nullable: true,
				description:
					'Code signing type, such as development or app-store. Only set for Apple builds',
			},
		},
	}),
	IntegrationChannelValidationResponse: () => ({
		type: 'object',
		required: ['valid'],
		properties: {
			detail: {
				type: 'string',
				description:
					"Why the channel couldn't be validated, such as an unsupported provider",
			},
			valid: {
				type: 'boolean',
				description:
					"Whether the channel exists in the integration's workspace",
			},
		},
	}),
	IntegrationChannelsResponse: () => ({
		type: 'object',
		required: ['results'],
		properties: {
			warning: {
				type: 'string',
				description:
					"Why the channels couldn't be listed, such as an unsupported provider",
			},
			results: {
				type: 'array',
				description: "Channels of the integration's workspace",
				items: {
					type: 'object',
					required: ['display', 'id', 'name', 'type'],
					properties: {
						id: {
							type: 'string',
							description: 'ID of the channel in the provider',
						},
						name: { type: 'string', description: 'Name of the channel' },
						display: {
							type: 'string',
							description: 'Name to show for the channel, such as #general',
						},
						type: {
							type: 'string',
							description:
								'Type of the channel in the provider, such as public, private or text',
						},
					},
				},
			},
		},
	}),
	IntegrationIssueConfigResponse: () => ({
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
			linkIssueConfig: {
				type: 'array',
				description:
					'Form fields for linking an existing external issue. Only set when action is link',
				items: { $ref: 'shared_3262cddc7a' },
			},
			createIssueConfig: {
				type: 'array',
				description:
					'Form fields for creating an external issue. Only set when action is create',
				items: { $ref: 'shared_3262cddc7a' },
			},
		},
	}),
	IntegrationRepositoriesResponse: () => ({
		type: 'object',
		required: ['repos'],
		properties: {
			repos: {
				type: 'array',
				description: 'Repositories the integration can access',
				items: {
					type: 'object',
					required: [
						'defaultBranch',
						'externalId',
						'identifier',
						'isInstalled',
						'name',
						'url',
					],
					properties: {
						name: { type: 'string', description: 'Name of the repository' },
						identifier: {
							type: 'string',
							description:
								'Identifier of the repository in the provider, such as owner/name',
						},
						isInstalled: {
							type: 'boolean',
							description: 'Whether the repository is already added to Sentry',
						},
						defaultBranch: {
							type: 'string',
							nullable: true,
							description: 'Default branch of the repository',
						},
						externalId: {
							type: 'string',
							description: 'ID of the repository in the provider',
						},
						url: {
							type: 'string',
							nullable: true,
							description: 'URL of the repository',
						},
					},
				},
			},
			searchable: {
				type: 'boolean',
				description:
					'Whether the provider supports searching repositories with the search query parameter',
			},
		},
	}),
	IssueEventDetailsResponse: () => ({
		type: 'object',
		required: [
			'_meta',
			'context',
			'contexts',
			'dateReceived',
			'dist',
			'entries',
			'errors',
			'eventID',
			'groupID',
			'id',
			'location',
			'message',
			'metadata',
			'nextEventID',
			'occurrence',
			'packages',
			'platform',
			'previousEventID',
			'projectID',
			'release',
			'resolvedWith',
			'sdk',
			'sdkUpdates',
			'size',
			'tags',
			'title',
			'type',
			'user',
			'userReport',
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
			message: { type: 'string', nullable: true, description: 'Event message' },
			title: { type: 'string', description: 'Event title' },
			location: {
				type: 'string',
				nullable: true,
				description: 'Source location of the event, such as a file and line',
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
			user: { $ref: 'shared_5b5ae60a9c' },
			tags: { $ref: 'shared_b767c970bd' },
			contexts: { $ref: 'shared_d0bbe536af' },
			sdk: { $ref: 'shared_d89ec692c4' },
			context: {
				type: 'object',
				nullable: true,
				description: 'Additional data sent with the event in its extra field',
				additionalProperties: {},
			},
			errors: { $ref: 'shared_aa564e8644' },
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
			release: {
				type: 'object',
				nullable: true,
				description:
					'Release the event was sent with. Null when the event has no release',
				properties: {
					id: { type: 'integer', description: 'Release ID' },
					commitCount: {
						type: 'integer',
						description: 'Number of commits in the release',
					},
					data: {
						type: 'object',
						description: 'Extra data stored on the release',
						additionalProperties: {},
					},
					dateCreated: {
						type: 'string',
						description: 'When the release was created (ISO 8601)',
					},
					dateReleased: {
						type: 'string',
						nullable: true,
						description: 'When the release went live (ISO 8601)',
					},
					deployCount: {
						type: 'integer',
						description: 'Number of deploys of the release',
					},
					ref: {
						type: 'string',
						nullable: true,
						description:
							'Version control reference, such as a commit SHA or tag',
					},
					lastCommit: { $ref: 'shared_b3ea624b71' },
					lastDeploy: { $ref: 'shared_a8d2cd2a81' },
					status: {
						type: 'string',
						description: 'Release status',
						enum: ['open', 'archived'],
					},
					url: { type: 'string', nullable: true, description: 'Release URL' },
					userAgent: {
						type: 'string',
						nullable: true,
						description: 'User agent of the client that created the release',
					},
					version: {
						type: 'string',
						nullable: true,
						description: 'Version of the release',
					},
					versionInfo: { $ref: 'shared_f01a436bba' },
				},
			},
			userReport: {
				type: 'object',
				nullable: true,
				description:
					"User feedback submitted for the event. Null when there's none",
				required: [
					'comments',
					'dateCreated',
					'email',
					'event',
					'eventID',
					'id',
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
					comments: {
						type: 'string',
						description: 'Comments the user submitted',
					},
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
				},
			},
			sdkUpdates: {
				type: 'array',
				description: 'Suggested updates for the SDK that sent the event',
				items: {
					anyOf: [
						{
							type: 'object',
							required: [
								'enables',
								'integrationName',
								'integrationUrl',
								'type',
							],
							properties: {
								type: {
									type: 'string',
									description: 'Kind of suggestion',
									enum: ['enableIntegration'],
								},
								integrationName: {
									type: 'string',
									description: 'Name of the SDK integration to enable',
								},
								integrationUrl: {
									type: 'string',
									description: 'Documentation URL of the integration',
								},
								enables: {
									type: 'array',
									description:
										'Suggestions that become possible after this one is applied',
									items: {
										anyOf: [
											{
												type: 'object',
												description:
													"Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
											},
											{
												type: 'object',
												required: [
													'enables',
													'newSdkVersion',
													'sdkName',
													'sdkUrl',
													'type',
												],
												properties: {
													type: {
														type: 'string',
														description: 'Kind of suggestion',
														enum: ['updateSdk'],
													},
													sdkName: {
														type: 'string',
														description: 'Name of the SDK to update',
													},
													newSdkVersion: {
														type: 'string',
														nullable: true,
														description: 'SDK version to update to',
													},
													sdkUrl: {
														type: 'string',
														nullable: true,
														description:
															"Documentation URL of the SDK. Null when it isn't known",
													},
													enables: { $ref: 'shared_8e6d6eeca7' },
												},
											},
											{
												type: 'object',
												required: ['enables', 'newSdkName', 'sdkUrl', 'type'],
												properties: {
													type: {
														type: 'string',
														description: 'Kind of suggestion',
														enum: ['changeSdk'],
													},
													newSdkName: {
														type: 'string',
														description: 'Name of the SDK to switch to',
													},
													sdkUrl: {
														type: 'string',
														nullable: true,
														description:
															"Documentation URL of the SDK. Null when it isn't known",
													},
													enables: { $ref: 'shared_c682d0a83a' },
												},
											},
										],
									},
								},
							},
						},
						{
							type: 'object',
							required: [
								'enables',
								'newSdkVersion',
								'sdkName',
								'sdkUrl',
								'type',
							],
							properties: {
								type: {
									type: 'string',
									description: 'Kind of suggestion',
									enum: ['updateSdk'],
								},
								sdkName: {
									type: 'string',
									description: 'Name of the SDK to update',
								},
								newSdkVersion: {
									type: 'string',
									nullable: true,
									description: 'SDK version to update to',
								},
								sdkUrl: {
									type: 'string',
									nullable: true,
									description:
										"Documentation URL of the SDK. Null when it isn't known",
								},
								enables: {
									type: 'array',
									description:
										'Suggestions that become possible after this one is applied',
									items: {
										anyOf: [
											{
												type: 'object',
												required: [
													'enables',
													'integrationName',
													'integrationUrl',
													'type',
												],
												properties: {
													type: {
														type: 'string',
														description: 'Kind of suggestion',
														enum: ['enableIntegration'],
													},
													integrationName: {
														type: 'string',
														description:
															'Name of the SDK integration to enable',
													},
													integrationUrl: {
														type: 'string',
														description: 'Documentation URL of the integration',
													},
													enables: { $ref: 'shared_8e6d6eeca7' },
												},
											},
											{
												type: 'object',
												description:
													"Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
											},
											{
												type: 'object',
												required: ['enables', 'newSdkName', 'sdkUrl', 'type'],
												properties: {
													type: {
														type: 'string',
														description: 'Kind of suggestion',
														enum: ['changeSdk'],
													},
													newSdkName: {
														type: 'string',
														description: 'Name of the SDK to switch to',
													},
													sdkUrl: {
														type: 'string',
														nullable: true,
														description:
															"Documentation URL of the SDK. Null when it isn't known",
													},
													enables: { $ref: 'shared_5949bcd822' },
												},
											},
										],
									},
								},
							},
						},
						{
							type: 'object',
							required: ['enables', 'newSdkName', 'sdkUrl', 'type'],
							properties: {
								type: {
									type: 'string',
									description: 'Kind of suggestion',
									enum: ['changeSdk'],
								},
								newSdkName: {
									type: 'string',
									description: 'Name of the SDK to switch to',
								},
								sdkUrl: {
									type: 'string',
									nullable: true,
									description:
										"Documentation URL of the SDK. Null when it isn't known",
								},
								enables: {
									type: 'array',
									description:
										'Suggestions that become possible after this one is applied',
									items: {
										anyOf: [
											{
												type: 'object',
												required: [
													'enables',
													'integrationName',
													'integrationUrl',
													'type',
												],
												properties: {
													type: {
														type: 'string',
														description: 'Kind of suggestion',
														enum: ['enableIntegration'],
													},
													integrationName: {
														type: 'string',
														description:
															'Name of the SDK integration to enable',
													},
													integrationUrl: {
														type: 'string',
														description: 'Documentation URL of the integration',
													},
													enables: { $ref: 'shared_c682d0a83a' },
												},
											},
											{
												type: 'object',
												required: [
													'enables',
													'newSdkVersion',
													'sdkName',
													'sdkUrl',
													'type',
												],
												properties: {
													type: {
														type: 'string',
														description: 'Kind of suggestion',
														enum: ['updateSdk'],
													},
													sdkName: {
														type: 'string',
														description: 'Name of the SDK to update',
													},
													newSdkVersion: {
														type: 'string',
														nullable: true,
														description: 'SDK version to update to',
													},
													sdkUrl: {
														type: 'string',
														nullable: true,
														description:
															"Documentation URL of the SDK. Null when it isn't known",
													},
													enables: { $ref: 'shared_5949bcd822' },
												},
											},
											{
												type: 'object',
												description:
													"Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
											},
										],
									},
								},
							},
						},
					],
				},
			},
			resolvedWith: {
				type: 'array',
				description:
					"How the event's stack frames were resolved during processing, such as which source map lookup method was used",
				items: { type: 'string' },
			},
			nextEventID: {
				type: 'string',
				nullable: true,
				description:
					'ID of the next event in the issue. Null for the latest event or when adjacentEvents is collapsed',
			},
			previousEventID: {
				type: 'string',
				nullable: true,
				description:
					'ID of the previous event in the issue. Null for the first event or when adjacentEvents is collapsed',
			},
			formatted: { $ref: 'shared_8c35db3426' },
		},
	}),
	IssueIntegrationsResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'accountType',
				'domainName',
				'externalIssues',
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
				externalIssues: {
					type: 'array',
					description:
						'External issues of this integration linked to the issue',
					items: {
						type: 'object',
						required: [
							'description',
							'displayName',
							'id',
							'key',
							'title',
							'url',
						],
						properties: {
							id: {
								type: 'string',
								description:
									'ID of the link between the issue and the external issue',
							},
							key: {
								type: 'string',
								description:
									'Key of the external issue in the provider, such as PROJ-123',
							},
							url: { type: 'string', description: 'URL of the external issue' },
							title: {
								type: 'string',
								nullable: true,
								description: 'Title of the external issue',
							},
							description: {
								type: 'string',
								nullable: true,
								description: 'Description of the external issue',
							},
							displayName: {
								type: 'string',
								description:
									"Name to show for the external issue, such as owner/repo#1. Empty when the integration doesn't set one",
							},
						},
					},
				},
			},
		},
	}),
	LatestBaseSnapshotResponse: () => ({
		type: 'object',
		properties: {
			head_artifact_id: {
				type: 'string',
				description: 'ID of the build the snapshot belongs to',
			},
			project_id: { type: 'string', description: 'ID of the project' },
			project_slug: { type: 'string', description: 'Slug of the project' },
			app_id: {
				type: 'string',
				nullable: true,
				description: 'App identifier of the build',
			},
			image_count: {
				type: 'integer',
				description: 'Number of images in the snapshot',
			},
			images: {
				type: 'array',
				description: 'Images in the snapshot',
				items: {
					type: 'object',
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
						image_url: {
							type: 'string',
							description: 'API URL to download the image',
						},
					},
				},
			},
			diff_threshold: {
				type: 'number',
				nullable: true,
				description:
					'Fraction of changed pixels, from 0 to 1, above which an image counts as changed. Images can override it',
			},
			date_added: {
				type: 'string',
				description: 'When the build was uploaded (ISO 8601)',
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
						description:
							'Commit SHA of the base. Empty or null for base snapshots',
					},
					head_ref: {
						type: 'string',
						nullable: true,
						description: 'Branch or ref of the build',
						maxLength: 255,
						pattern:
							'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
					},
					base_ref: {
						type: 'string',
						nullable: true,
						description: 'Branch or ref of the base',
						maxLength: 255,
						pattern:
							'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
					},
					head_repo_name: {
						type: 'string',
						nullable: true,
						description: 'Repository name of the build',
					},
					pr_number: {
						type: 'integer',
						nullable: true,
						description: 'Pull request number',
					},
				},
			},
		},
	}),
	LatestInstallableBuildResponse: () => ({
		type: 'object',
		required: ['currentArtifact', 'latestArtifact'],
		properties: {
			latestArtifact: {
				type: 'object',
				nullable: true,
				description:
					"Latest installable build that matches the filters. Null when there's none",
				required: [
					'appInfo',
					'buildConfiguration',
					'buildId',
					'codesigningType',
					'downloadCount',
					'gitInfo',
					'installGroups',
					'installUrl',
					'installUrlExpiresAt',
					'isCodeSignatureValid',
					'isInstallable',
					'platform',
					'profileName',
					'projectId',
					'projectSlug',
					'releaseNotes',
					'state',
				],
				properties: {
					buildId: { type: 'string', description: 'ID of the build' },
					state: {
						type: 'string',
						description: 'State of the build',
						enum: ['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED'],
					},
					appInfo: { $ref: 'shared_d400d2ef92' },
					gitInfo: { $ref: 'shared_a8a4c22a80' },
					platform: {
						type: 'string',
						nullable: true,
						description: 'Platform of the build, in uppercase',
					},
					projectId: {
						type: 'string',
						description: 'ID of the project the build belongs to',
					},
					projectSlug: {
						type: 'string',
						description: 'Slug of the project the build belongs to',
					},
					buildConfiguration: {
						type: 'string',
						nullable: true,
						description: 'Name of the build configuration, such as Release',
					},
					isInstallable: {
						type: 'boolean',
						description: 'Whether the build can be installed',
					},
					installUrl: {
						type: 'string',
						nullable: true,
						description:
							"URL to install the build. Null when the build isn't installable",
					},
					installUrlExpiresAt: {
						type: 'string',
						nullable: true,
						description: 'When installUrl expires (ISO 8601)',
					},
					downloadCount: {
						type: 'integer',
						description: 'Number of times the build was downloaded',
					},
					releaseNotes: {
						type: 'string',
						nullable: true,
						description: 'Release notes uploaded with the build',
					},
					installGroups: {
						type: 'array',
						nullable: true,
						description: 'Install groups the build belongs to',
						items: { type: 'string' },
					},
					isCodeSignatureValid: {
						type: 'boolean',
						nullable: true,
						description:
							"Whether the build's code signature is valid. Only set for Apple builds",
					},
					profileName: {
						type: 'string',
						nullable: true,
						description:
							'Name of the provisioning profile. Only set for Apple builds',
					},
					codesigningType: {
						type: 'string',
						nullable: true,
						description:
							'Code signing type, such as development or app-store. Only set for Apple builds',
					},
				},
			},
			currentArtifact: {
				type: 'object',
				nullable: true,
				description:
					"Build that matches the given buildVersion. Null when buildVersion isn't given or no build matches",
				required: [
					'appInfo',
					'buildConfiguration',
					'buildId',
					'codesigningType',
					'downloadCount',
					'gitInfo',
					'installGroups',
					'installUrl',
					'installUrlExpiresAt',
					'isCodeSignatureValid',
					'isInstallable',
					'platform',
					'profileName',
					'projectId',
					'projectSlug',
					'releaseNotes',
					'state',
				],
				properties: {
					buildId: { type: 'string', description: 'ID of the build' },
					state: {
						type: 'string',
						description: 'State of the build',
						enum: ['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED'],
					},
					appInfo: { $ref: 'shared_d400d2ef92' },
					gitInfo: { $ref: 'shared_a8a4c22a80' },
					platform: {
						type: 'string',
						nullable: true,
						description: 'Platform of the build, in uppercase',
					},
					projectId: {
						type: 'string',
						description: 'ID of the project the build belongs to',
					},
					projectSlug: {
						type: 'string',
						description: 'Slug of the project the build belongs to',
					},
					buildConfiguration: {
						type: 'string',
						nullable: true,
						description: 'Name of the build configuration, such as Release',
					},
					isInstallable: {
						type: 'boolean',
						description: 'Whether the build can be installed',
					},
					installUrl: {
						type: 'string',
						nullable: true,
						description:
							"URL to install the build. Null when the build isn't installable",
					},
					installUrlExpiresAt: {
						type: 'string',
						nullable: true,
						description: 'When installUrl expires (ISO 8601)',
					},
					downloadCount: {
						type: 'integer',
						description: 'Number of times the build was downloaded',
					},
					releaseNotes: {
						type: 'string',
						nullable: true,
						description: 'Release notes uploaded with the build',
					},
					installGroups: {
						type: 'array',
						nullable: true,
						description: 'Install groups the build belongs to',
						items: { type: 'string' },
					},
					isCodeSignatureValid: {
						type: 'boolean',
						nullable: true,
						description:
							"Whether the build's code signature is valid. Only set for Apple builds",
					},
					profileName: {
						type: 'string',
						nullable: true,
						description:
							'Name of the provisioning profile. Only set for Apple builds',
					},
					codesigningType: {
						type: 'string',
						nullable: true,
						description:
							'Code signing type, such as development or app-store. Only set for Apple builds',
					},
				},
			},
		},
	}),
	Layout: () => ({
		type: 'object',
		description:
			'Layout settings for the source. This is required for HTTP, GCS, and S3 sources. **`type`** ***(string)*** - The layout of the folder structure. The options are: - `native` - Platform-Specific (SymStore / GDB / LLVM) - `symstore` - Microsoft SymStore - `symstore_index2` - Microsoft SymStore (with index2.txt) - `ssqp` - Microsoft SSQP - `unified` - Unified Symbol Server Layout - `debuginfod` -...',
		required: ['casing', 'type'],
		properties: {
			type: {
				type: 'string',
				description:
					"The source's layout type. * `native` * `symstore` * `symstore_index2` * `ssqp` * `unified` * `debuginfod` * `slashsymbols` * `nnsymstore`",
				enum: [
					'native',
					'symstore',
					'symstore_index2',
					'ssqp',
					'unified',
					'debuginfod',
					'slashsymbols',
					'nnsymstore',
				],
			},
			casing: {
				type: 'string',
				description:
					"The source's casing rules. * `lowercase` * `uppercase` * `default`",
				enum: ['lowercase', 'uppercase', 'default'],
			},
		},
	}),
	LinkedDashboard: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: ['dashboard_id', 'field'],
		properties: { field: { type: 'string' }, dashboard_id: { type: 'string' } },
	}),
};
