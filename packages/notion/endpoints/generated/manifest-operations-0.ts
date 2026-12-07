// Generated from developers.notion.com/openapi.json (Notion-Version 2026-12-01). Run the Notion generator (corsair-brain kits/plugin-gen/notion) to update.
// Entries are NotionOperation values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'agents.batch': () => ({
		id: 'agents.batch',
		method: 'POST',
		path: '/v1/agents/batch',
		request: 'json',
		fields: [['operations', 'body', 'operations']],
		input: {
			type: 'object',
			properties: {
				operations: {
					description:
						"The operations to apply, at least one and at most 100. Operations are applied in the order given, and the batch is not atomic: each operation succeeds or fails on its own, and per-operation outcomes are reported in the async task's result.",
					minItems: 1,
					maxItems: 100,
					type: 'array',
					items: {
						description:
							'One action to apply to one agent. Each operation is authorized and applied on its own.',
						oneOf: [
							{
								required: ['action', 'agent_id', 'fields'],
								additionalProperties: false,
								type: 'object',
								properties: {
									action: {
										description:
											'Enable or disable one agent, equivalent to `PATCH /v1/agents/:agent_id/status`.',
										const: 'update_status',
										type: 'string',
									},
									agent_id: {
										description:
											'The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply.',
										anyOf: [
											{ $ref: 'idRequest' },
											{
												description: 'Always `notion_ai`',
												const: 'notion_ai',
												type: 'string',
											},
										],
									},
									fields: {
										description: 'The status to apply to this agent.',
										required: ['status'],
										additionalProperties: false,
										type: 'object',
										properties: {
											status: {
												description:
													'"active" to re-enable an agent disabled through this API, or "disabled" to turn it off.',
												enum: ['active', 'disabled'],
												type: 'string',
											},
										},
									},
								},
							},
							{
								required: ['action', 'agent_id', 'fields'],
								additionalProperties: false,
								type: 'object',
								properties: {
									action: {
										description:
											"Set or clear one agent's credit limit, equivalent to `PATCH /v1/agents/:agent_id/credit_limit`. Requires a personal access token whose user has full access to the agent.",
										const: 'update_credit_limit',
										type: 'string',
									},
									agent_id: {
										description:
											'The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply.',
										anyOf: [
											{ $ref: 'idRequest' },
											{
												description: 'Always `notion_ai`',
												const: 'notion_ai',
												type: 'string',
											},
										],
									},
									fields: {
										description: 'The credit limit to apply to this agent.',
										required: ['credit_limit'],
										additionalProperties: false,
										type: 'object',
										properties: {
											credit_limit: {
												description:
													'The per-agent credit limit as a non-negative integer, or null to clear the limit.',
												oneOf: [{ type: 'integer' }, { type: 'null' }],
											},
										},
									},
								},
							},
							{
								required: ['action', 'agent_id'],
								additionalProperties: false,
								type: 'object',
								properties: {
									action: {
										description:
											'Soft-delete one agent, equivalent to `DELETE /v1/agents/:agent_id`.',
										const: 'delete',
										type: 'string',
									},
									agent_id: {
										description:
											'The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply.',
										anyOf: [
											{ $ref: 'idRequest' },
											{
												description: 'Always `notion_ai`',
												const: 'notion_ai',
												type: 'string',
											},
										],
									},
								},
							},
						],
					},
				},
			},
			required: ['operations'],
		},
		output: {
			required: [
				'object',
				'id',
				'status',
				'status_url',
				'created_time',
				'operation',
				'poll_after_seconds',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { const: 'async_task', type: 'string' },
				id: { minLength: 1, type: 'string' },
				status_url: { minLength: 1, type: 'string' },
				created_time: { type: 'string' },
				operation: {
					required: ['surface', 'name'],
					additionalProperties: false,
					type: 'object',
					properties: {
						surface: { enum: ['rest', 'mcp'], type: 'string' },
						name: { minLength: 1, type: 'string' },
					},
				},
				status: { enum: ['queued', 'running', 'retrying'], type: 'string' },
				poll_after_seconds: { minimum: 0, type: 'integer' },
			},
		},
	}),
	'agents.delete': () => ({
		id: 'agents.delete',
		method: 'DELETE',
		path: '/v1/agents/{agent_id}',
		request: 'none',
		fields: [['agent_id', 'path', 'agent_id']],
		input: {
			type: 'object',
			properties: {
				agent_id: {
					description:
						'The agent ID (a UUID), or `notion_ai` for the personal agent. The personal agent cannot be deleted.',
					anyOf: [
						{ $ref: 'idRequest' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
			},
			required: ['agent_id'],
		},
		output: {
			required: ['agent_id', 'status', 'deleted_at'],
			additionalProperties: false,
			type: 'object',
			properties: {
				agent_id: { $ref: 'idResponse' },
				status: {
					description:
						'Always "deleted": the agent has been soft-deleted (recoverable).',
					const: 'deleted',
					type: 'string',
				},
				deleted_at: {
					description: 'ISO 8601 timestamp of when the agent was deleted.',
					type: 'string',
				},
			},
		},
	}),
	'agents.get': () => ({
		id: 'agents.get',
		method: 'GET',
		path: '/v1/agents/{agent_id}',
		request: 'none',
		fields: [
			['agent_id', 'path', 'agent_id'],
			['verbose', 'query', 'verbose'],
		],
		input: {
			type: 'object',
			properties: {
				agent_id: {
					description:
						'The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply.',
					anyOf: [
						{ $ref: 'idRequest' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
				verbose: {
					description:
						"Whether to include the agent's inline instructions. Defaults to false.",
					type: 'boolean',
				},
			},
			required: ['agent_id'],
		},
		output: {
			required: [
				'object',
				'id',
				'agent_type',
				'name',
				'description',
				'instructions_page_id',
				'icon',
				'model',
				'connections',
				'status',
				'pause_reason',
				'created_by',
				'version',
				'agent_version',
				'has_unpublished_changes',
				'last_run_time',
				'last_run_at',
				'credit_limit',
				'triggers',
				'is_favorited',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: {
					description: 'Always `agent`',
					const: 'agent',
					type: 'string',
				},
				id: {
					anyOf: [
						{ $ref: 'idResponse' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
				agent_type: {
					description:
						'What kind of agent this is: "notion_ai" is the personal agent; "custom_agent" is a standalone agent you chat with; "autofill_custom_agent" fills a database property; "external" runs through an external provider.',
					enum: [
						'notion_ai',
						'custom_agent',
						'autofill_custom_agent',
						'external',
					],
					type: 'string',
				},
				name: { type: 'string' },
				description: { oneOf: [{ type: 'string' }, { type: 'null' }] },
				instructions_page_id: {
					oneOf: [{ $ref: 'idResponse' }, { type: 'null' }],
				},
				icon: {
					oneOf: [
						{ $ref: 'pageIconResponse' },
						{
							required: ['type', 'custom_agent_avatar'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description:
										'Type of icon. In this case, a custom agent avatar.',
									const: 'custom_agent_avatar',
									type: 'string',
								},
								custom_agent_avatar: {
									description:
										'The static and animated URLs for the agent avatar.',
									required: ['static_url', 'animated_url'],
									additionalProperties: false,
									type: 'object',
									properties: {
										static_url: {
											description: 'The URL of the static custom agent avatar.',
											type: 'string',
										},
										animated_url: {
											description:
												'The URL of the animated custom agent avatar.',
											type: 'string',
										},
									},
								},
							},
						},
						{ type: 'null' },
					],
				},
				model: {
					description:
						'The model the agent runs on: auto (Notion selects) or a pinned model.',
					oneOf: [
						{
							required: ['mode'],
							additionalProperties: false,
							type: 'object',
							properties: {
								mode: {
									description: 'Always `auto`',
									const: 'auto',
									type: 'string',
								},
							},
						},
						{
							required: ['mode', 'id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								mode: {
									description: 'Always `pinned`',
									const: 'pinned',
									type: 'string',
								},
								id: {
									description:
										'The public model this agent maps to (e.g. "claude-sonnet-5"), or null for a pre-release / early-access model.',
									oneOf: [{ type: 'string' }, { type: 'null' }],
								},
							},
						},
					],
				},
				connections: {
					description:
						'Integrations the agent is connected to (Notion, Slack, Discord, MCP servers, and other connectors), each with an account and per-target permissions.',
					maxItems: 100,
					type: 'array',
					items: {
						oneOf: [
							{
								required: ['type', 'name', 'account', 'permissions'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `notion`',
										const: 'notion',
										type: 'string',
									},
									name: { type: 'string' },
									account: { type: 'null' },
									permissions: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['target', 'scopes'],
											additionalProperties: false,
											type: 'object',
											properties: {
												target: {
													oneOf: [
														{
															required: ['type', 'id'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `page`',
																	const: 'page',
																	type: 'string',
																},
																id: { type: 'string' },
															},
														},
														{
															required: [
																'type',
																'data_source_id',
																'property_id',
															],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `database_property`',
																	const: 'database_property',
																	type: 'string',
																},
																data_source_id: { type: 'string' },
																property_id: { type: 'string' },
															},
														},
														{
															required: ['type', 'id'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `agent`',
																	const: 'agent',
																	type: 'string',
																},
																id: { type: 'string' },
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `workspace`',
																	const: 'workspace',
																	type: 'string',
																},
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `owner_private_pages`',
																	const: 'owner_private_pages',
																	type: 'string',
																},
															},
														},
														{
															required: ['type', 'allowed_domains'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `web_search`',
																	const: 'web_search',
																	type: 'string',
																},
																allowed_domains: {
																	description:
																		'Domains web search is restricted to, or null when unrestricted.',
																	oneOf: [
																		{
																			maxItems: 100,
																			type: 'array',
																			items: { type: 'string' },
																		},
																		{ type: 'null' },
																	],
																},
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description:
																		'Always `notion_help_docs_search`',
																	const: 'notion_help_docs_search',
																	type: 'string',
																},
															},
														},
													],
												},
												scopes: {
													description:
														'Content roles ("reader" | "comment_only" | "read_and_write" | "editor") for scoped targets, or search verbs ("allow" | "disallow") for the search targets.',
													maxItems: 100,
													type: 'array',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
							{
								required: ['type', 'name', 'account', 'permissions'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `slack`',
										const: 'slack',
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The linked Slack workspace, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												required: ['type', 'team_id'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `slack_workspace`',
														const: 'slack_workspace',
														type: 'string',
													},
													team_id: { type: 'string' },
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									permissions: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['target', 'scopes'],
											additionalProperties: false,
											type: 'object',
											properties: {
												target: {
													oneOf: [
														{
															required: ['type', 'id'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `slack_channel`',
																	const: 'slack_channel',
																	type: 'string',
																},
																id: { type: 'string' },
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description:
																		'Always `slack_all_public_channels`',
																	const: 'slack_all_public_channels',
																	type: 'string',
																},
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `slack_all_channels`',
																	const: 'slack_all_channels',
																	type: 'string',
																},
															},
														},
													],
												},
												scopes: {
													description:
														'Slack verbs granted on this target ("read" | "write" | "reply_in_thread" | "react").',
													maxItems: 100,
													type: 'array',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
							{
								required: ['type', 'name', 'account', 'permissions'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `discord`',
										const: 'discord',
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The linked Discord server, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												required: ['type', 'id'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `discord_server`',
														const: 'discord_server',
														type: 'string',
													},
													id: { type: 'string' },
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									permissions: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['target', 'scopes'],
											additionalProperties: false,
											type: 'object',
											properties: {
												target: {
													oneOf: [
														{
															required: ['type', 'id'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `discord_channel`',
																	const: 'discord_channel',
																	type: 'string',
																},
																id: { type: 'string' },
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `discord_all_channels`',
																	const: 'discord_all_channels',
																	type: 'string',
																},
															},
														},
													],
												},
												scopes: {
													description:
														'Discord verbs granted on this target ("read" | "write" | "reply_in_thread" | "react").',
													maxItems: 100,
													type: 'array',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
							{
								required: [
									'type',
									'name',
									'account',
									'enabled_tools',
									'run_tools_automatically',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `mcp_server`',
										const: 'mcp_server',
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The MCP server host, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												required: ['type', 'server_host'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `mcp_server`',
														const: 'mcp_server',
														type: 'string',
													},
													server_host: {
														description:
															'The MCP server host (never the full URL, which can carry credentials or private path components).',
														type: 'string',
													},
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									enabled_tools: {
										description:
											'The tools the agent may call, null when all tools are enabled (including any the server adds later), or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												maxItems: 100,
												type: 'array',
												items: {
													required: ['name', 'title'],
													additionalProperties: false,
													type: 'object',
													properties: {
														name: { type: 'string' },
														title: {
															oneOf: [{ type: 'string' }, { type: 'null' }],
														},
													},
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									run_tools_automatically: {
										description:
											'Whether read / write tool calls run without a confirmation step.',
										required: ['read', 'write'],
										additionalProperties: false,
										type: 'object',
										properties: {
											read: {
												description:
													'Whether read tool calls run without a confirmation step.',
												type: 'boolean',
											},
											write: {
												description:
													'Whether write tool calls run without a confirmation step.',
												type: 'boolean',
											},
										},
									},
								},
							},
							{
								required: [
									'type',
									'name',
									'account',
									'enabled_tools',
									'run_tools_automatically',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `custom_mcp_server`',
										const: 'custom_mcp_server',
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The MCP server host, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												required: ['type', 'server_host'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `mcp_server`',
														const: 'mcp_server',
														type: 'string',
													},
													server_host: {
														description:
															'The MCP server host (never the full URL, which can carry credentials or private path components).',
														type: 'string',
													},
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									enabled_tools: {
										description:
											'The tools the agent may call, null when all tools are enabled (including any the server adds later), or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												maxItems: 100,
												type: 'array',
												items: {
													required: ['name', 'title'],
													additionalProperties: false,
													type: 'object',
													properties: {
														name: { type: 'string' },
														title: {
															oneOf: [{ type: 'string' }, { type: 'null' }],
														},
													},
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									run_tools_automatically: {
										description:
											'Whether read / write tool calls run without a confirmation step.',
										required: ['read', 'write'],
										additionalProperties: false,
										type: 'object',
										properties: {
											read: {
												description:
													'Whether read tool calls run without a confirmation step.',
												type: 'boolean',
											},
											write: {
												description:
													'Whether write tool calls run without a confirmation step.',
												type: 'boolean',
											},
										},
									},
								},
							},
							{
								required: ['type', 'name', 'account', 'permissions'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description:
											'The connector\'s machine name (e.g. "github", "google_drive").',
										enum: [
											'asana',
											'box',
											'calendar',
											'computer',
											'confluence',
											'cursor',
											'feedback',
											'files',
											'fs',
											'github',
											'gmail',
											'google_calendar',
											'google_drive',
											'google_drive_oauth',
											'gtm',
											'helpdocs',
											'images',
											'jira',
											'linear',
											'mail',
											'marketplace',
											'memory',
											'microsoft_teams',
											'microsoft_teams_oauth',
											'outlook',
											'salesforce',
											'search',
											'security',
											'sharepoint',
											'sharepoint_oauth',
											'shopify',
											'skills',
											'system',
											'test',
											'web',
											'webhooks',
											'worker',
											'workers',
										],
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The provider-side account identifier, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [{ type: 'string' }, { type: 'null' }],
									},
									permissions: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['target', 'scopes'],
											additionalProperties: false,
											type: 'object',
											properties: {
												target: {
													required: ['type', 'id'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: { type: 'string' },
														id: { type: 'string' },
													},
												},
												scopes: {
													description: 'The scopes granted on this target.',
													maxItems: 100,
													type: 'array',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
						],
					},
				},
				status: {
					description:
						'"active" when the agent can run; "disabled" when it is paused (see pause_reason); "deleted" when it has been removed.',
					enum: ['active', 'disabled', 'deleted'],
					type: 'string',
				},
				pause_reason: {
					description:
						'Why the agent is paused when status is "disabled" (e.g. "credit_limit", "disabled_from_workspace_settings"); null when active.',
					oneOf: [
						{
							description:
								'One of: `run_limit`, `credit_limit`, `runaway_credit_usage`, `workspace_credit_limit`, `owner_allowance_limit`, `failure_limit`, `mark_session_failed_autopause`, `disabled_from_workspace_settings`, `disabled_from_workspace_settings_but_resumable`, `disabled_from_api`,...',
							enum: [
								'run_limit',
								'credit_limit',
								'runaway_credit_usage',
								'workspace_credit_limit',
								'owner_allowance_limit',
								'failure_limit',
								'mark_session_failed_autopause',
								'disabled_from_workspace_settings',
								'disabled_from_workspace_settings_but_resumable',
								'disabled_from_api',
								'disabled_from_agent_settings',
								'disabled_due_to_no_members_with_access',
								'disabled_due_to_lack_of_editors',
								'disabled_by_notion',
								'internal_error',
								'needs_user_review',
								'tool_unavailable',
							],
							type: 'string',
						},
						{ type: 'null' },
					],
				},
				created_by: {
					oneOf: [
						{
							required: ['object', 'type', 'id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								object: {
									description: 'Always `user`',
									const: 'user',
									type: 'string',
								},
								type: {
									description: 'Always `user`',
									const: 'user',
									type: 'string',
								},
								id: {
									description: 'The ID of the user that created this agent.',
									$ref: 'idResponse',
								},
							},
						},
						{ type: 'null' },
					],
				},
				version: {
					oneOf: [
						{
							required: ['id', 'number', 'published_at'],
							additionalProperties: false,
							type: 'object',
							properties: {
								id: {
									description: 'The ID of the published artifact.',
									$ref: 'idResponse',
								},
								number: { description: 'The version number.', type: 'number' },
								published_at: {
									description:
										'The ISO 8601 timestamp when this version was published.',
									type: 'string',
								},
							},
						},
						{ type: 'null' },
					],
				},
				agent_version: {
					oneOf: [
						{
							required: ['id', 'number', 'published_at'],
							additionalProperties: false,
							type: 'object',
							properties: {
								id: {
									description: 'The ID of the published artifact.',
									$ref: 'idResponse',
								},
								number: { description: 'The version number.', type: 'number' },
								published_at: {
									description:
										'The ISO 8601 timestamp when this version was published.',
									type: 'string',
								},
							},
						},
						{ type: 'null' },
					],
				},
				has_unpublished_changes: {
					description:
						'Whether the draft has edits not yet in the published version, or "hidden" when the caller lacks edit access to the agent.',
					oneOf: [
						{ type: 'boolean' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
					],
				},
				last_run_time: {
					description:
						'ISO 8601 timestamp of the agent\'s most recent run, null if it has never run, or "hidden" when the caller lacks edit access to the agent.',
					oneOf: [
						{ pattern: '^\\d{4}-\\d{2}-\\d{2}T', type: 'string' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
						{ type: 'null' },
					],
				},
				last_run_at: {
					description:
						'ISO 8601 timestamp of the agent\'s most recent run, null if it has never run, or "hidden" when the caller lacks edit access to the agent.',
					oneOf: [
						{ pattern: '^\\d{4}-\\d{2}-\\d{2}T', type: 'string' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
						{ type: 'null' },
					],
				},
				credit_limit: {
					description:
						'The per-agent credit limit that applies to this agent, null when uncapped, or "hidden" when the caller lacks full access to the agent. This is the effective limit computed at runtime, folding in both the agent\'s own limit and any workspace-admin default.',
					oneOf: [
						{ minimum: 0, type: 'integer' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
						{ type: 'null' },
					],
				},
				triggers: {
					description:
						"The agent's configured triggers, each with a machine type, an enabled flag, and (for recurrence triggers) a structured schedule.",
					maxItems: 100,
					type: 'array',
					items: {
						required: ['type', 'enabled'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description:
									'Machine trigger type (e.g. "notion.agent.mentioned", "recurrence", "slack.reaction.added").',
								type: 'string',
							},
							enabled: {
								description: 'Whether this trigger is currently enabled.',
								type: 'boolean',
							},
							schedule: {
								description:
									'Structured recurrence cadence. Present only for recurrence triggers.',
								required: ['frequency', 'interval'],
								additionalProperties: false,
								type: 'object',
								properties: {
									frequency: {
										description:
											'Base cadence unit ("hour" | "day" | "week" | "month" | "year").',
										type: 'string',
									},
									interval: {
										description:
											'Multiplier on the frequency (e.g. every 2 weeks).',
										minimum: 1,
										type: 'integer',
									},
									weekdays: {
										description:
											'Days of the week the schedule runs (e.g. "monday"). Present for weekly cadences and monthly weekday restrictions.',
										maxItems: 100,
										type: 'array',
										items: { type: 'string' },
									},
									monthdays: {
										description:
											'Days of the month the schedule runs. Present for monthly monthday restrictions.',
										maxItems: 100,
										type: 'array',
										items: { minimum: 1, type: 'integer' },
									},
									week_numbers: {
										description:
											'Week-of-month ordinals for a monthly weekday restriction (e.g. [2, 3] for the 2nd and 3rd occurrence); -1 means the last week.',
										maxItems: 100,
										type: 'array',
										items: { type: 'integer' },
									},
									hour: {
										description: 'Hour of day (0–23) the schedule runs.',
										minimum: 0,
										type: 'integer',
									},
									minute: {
										description: 'Minute of the hour (0–59) the schedule runs.',
										minimum: 0,
										type: 'integer',
									},
									timezone: {
										description: 'IANA timezone (e.g. "America/New_York").',
										type: 'string',
									},
									start_date: {
										description: 'ISO 8601 timestamp the schedule starts from.',
										type: 'string',
									},
									end: {
										description: 'When the schedule stops, when it is bounded.',
										oneOf: [
											{
												required: ['type', 'end_at'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `date`',
														const: 'date',
														type: 'string',
													},
													end_at: {
														description:
															'ISO 8601 timestamp when the schedule stops.',
														type: 'string',
													},
												},
											},
											{
												required: ['type', 'occurrences'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `count`',
														const: 'count',
														type: 'string',
													},
													occurrences: {
														description:
															'Number of occurrences after which the schedule stops.',
														minimum: 0,
														type: 'integer',
													},
												},
											},
										],
									},
								},
							},
							config: {
								description:
									'Remaining per-type trigger configuration (e.g. watched channel ids, reaction config), keys in snake_case. Present only when the trigger carries such state.',
								additionalProperties: {},
								type: 'object',
							},
						},
					},
				},
				is_favorited: {
					description:
						"Whether this agent is in the caller's personal favorites, or null when the caller has no personal favorites scope.",
					oneOf: [{ type: 'boolean' }, { type: 'null' }],
				},
				created_time: {
					description: 'Date and time when this agent was created.',
					type: 'string',
				},
				last_edited_time: {
					description: 'Date and time when this agent was last edited.',
					type: 'string',
				},
				instructions: {
					description:
						"The agent's inline instructions when verbose=true, or null when its instructions are stored on a page.",
					oneOf: [{ type: 'string' }, { type: 'null' }],
				},
			},
		},
	}),
	'agents.getInsights': () => ({
		id: 'agents.getInsights',
		method: 'GET',
		path: '/v1/agents/{agent_id}/insights',
		request: 'none',
		fields: [
			['agent_id', 'path', 'agent_id'],
			['start_time', 'query', 'start_time'],
			['end_time', 'query', 'end_time'],
		],
		input: {
			type: 'object',
			properties: {
				agent_id: {
					description:
						'The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply.',
					anyOf: [
						{ $ref: 'idRequest' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
				start_time: {
					description:
						'Start of the insights window, as an epoch timestamp in seconds. Must be supplied together with `end_time`; if either is omitted the window defaults to the current billing period.',
					minimum: 0,
					type: 'integer',
				},
				end_time: {
					description:
						'End of the insights window, as an epoch timestamp in seconds. Must be supplied together with `start_time`; if either is omitted the window defaults to the current billing period.',
					minimum: 0,
					type: 'integer',
				},
			},
			required: ['agent_id'],
		},
		output: {
			required: [
				'object',
				'id',
				'name',
				'agent_type',
				'status',
				'pause_reason',
				'created_by',
				'total_credits_used',
				'credit_limit',
				'runs_completed',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: {
					description: 'Always `agent_insights`',
					const: 'agent_insights',
					type: 'string',
				},
				id: {
					oneOf: [
						{ $ref: 'idResponse' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
				name: { type: 'string' },
				agent_type: {
					description:
						'One of: `notion_ai`, `custom_agent`, `autofill_custom_agent`',
					enum: ['notion_ai', 'custom_agent', 'autofill_custom_agent'],
					type: 'string',
				},
				status: {
					description: 'One of: `active`, `disabled`, `deleted`',
					enum: ['active', 'disabled', 'deleted'],
					type: 'string',
				},
				pause_reason: {
					oneOf: [
						{
							description:
								'One of: `run_limit`, `credit_limit`, `runaway_credit_usage`, `workspace_credit_limit`, `owner_allowance_limit`, `failure_limit`, `mark_session_failed_autopause`, `disabled_from_workspace_settings`, `disabled_from_workspace_settings_but_resumable`, `disabled_from_api`,...',
							enum: [
								'run_limit',
								'credit_limit',
								'runaway_credit_usage',
								'workspace_credit_limit',
								'owner_allowance_limit',
								'failure_limit',
								'mark_session_failed_autopause',
								'disabled_from_workspace_settings',
								'disabled_from_workspace_settings_but_resumable',
								'disabled_from_api',
								'disabled_from_agent_settings',
								'disabled_due_to_no_members_with_access',
								'disabled_due_to_lack_of_editors',
								'disabled_by_notion',
								'internal_error',
								'needs_user_review',
								'tool_unavailable',
							],
							type: 'string',
						},
						{ type: 'null' },
					],
				},
				created_by: {
					oneOf: [
						{
							required: ['id', 'type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								id: { type: 'string' },
								type: {
									description: 'One of: `user`, `bot`',
									enum: ['user', 'bot'],
									type: 'string',
								},
							},
						},
						{ type: 'null' },
					],
				},
				total_credits_used: {
					description:
						'Premium AI credits consumed by this agent within the window. Values of 1 or more are whole credits, and values below 1 have at most two significant figures. Both round down.',
					type: 'number',
				},
				credit_limit: {
					description:
						'Enforced per-agent credit limit; null when none is configured, and "hidden" when the caller lacks full access to the agent.',
					oneOf: [
						{ type: 'integer' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
						{ type: 'null' },
					],
				},
				runs_completed: {
					description:
						'Number of runs recorded for this agent within the window.',
					type: 'number',
				},
			},
		},
	}),
	'agents.query': () => ({
		id: 'agents.query',
		method: 'POST',
		path: '/v1/agents/query',
		request: 'json',
		fields: [
			['query', 'body', 'query'],
			['filter', 'body', 'filter'],
			['sorts', 'body', 'sorts'],
			['start_cursor', 'body', 'start_cursor'],
			['page_size', 'body', 'page_size'],
			['verbose', 'body', 'verbose'],
			['include_deleted', 'body', 'include_deleted'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					description:
						'Search agent names and descriptions using a case-insensitive substring match.',
					type: 'string',
				},
				filter: {
					description:
						'Filter agents by public properties, optionally combined with and/or.',
					oneOf: [
						{
							oneOf: [
								{
									required: ['property', 'id'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'id', type: 'string' },
										id: {
											required: ['equals'],
											additionalProperties: false,
											type: 'object',
											properties: { equals: { type: 'string' } },
										},
									},
								},
								{
									required: ['property', 'string'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'agent_type', type: 'string' },
										string: {
											required: ['equals'],
											additionalProperties: false,
											type: 'object',
											properties: {
												equals: {
													enum: [
														'notion_ai',
														'custom_agent',
														'autofill_custom_agent',
													],
													type: 'string',
												},
											},
										},
									},
								},
								{
									required: ['property', 'people'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'created_by', type: 'string' },
										people: {
											required: ['contains'],
											additionalProperties: false,
											type: 'object',
											properties: { contains: { type: 'string' } },
										},
									},
								},
								{
									required: ['property', 'date'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'created_time', type: 'string' },
										date: {
											additionalProperties: false,
											type: 'object',
											properties: {
												after: { type: 'string' },
												before: { type: 'string' },
											},
										},
									},
								},
								{
									required: ['property', 'checkbox'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'favorited', type: 'string' },
										checkbox: {
											required: ['equals'],
											additionalProperties: false,
											type: 'object',
											properties: { equals: { type: 'boolean' } },
										},
									},
								},
								{
									required: ['property', 'mcp_server'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'connections', type: 'string' },
										mcp_server: {
											required: ['contains'],
											additionalProperties: false,
											type: 'object',
											properties: { contains: { type: 'string' } },
										},
									},
								},
								{
									required: ['property', 'status'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'status', type: 'string' },
										status: {
											required: ['in'],
											additionalProperties: false,
											type: 'object',
											properties: {
												in: {
													minItems: 1,
													type: 'array',
													items: {
														enum: ['active', 'disabled', 'deleted'],
														type: 'string',
													},
												},
											},
										},
									},
								},
								{
									required: ['property', 'select'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'model_mode', type: 'string' },
										select: {
											required: ['equals'],
											additionalProperties: false,
											type: 'object',
											properties: {
												equals: { enum: ['auto', 'pinned'], type: 'string' },
											},
										},
									},
								},
								{
									required: ['property', 'number'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'agent_version', type: 'string' },
										number: {
											required: ['equals'],
											additionalProperties: false,
											type: 'object',
											properties: { equals: { minimum: 1, type: 'integer' } },
										},
									},
								},
								{
									required: ['property', 'date'],
									additionalProperties: false,
									type: 'object',
									properties: {
										property: { const: 'last_run_at', type: 'string' },
										date: {
											additionalProperties: false,
											type: 'object',
											properties: {
												after: { type: 'string' },
												before: { type: 'string' },
											},
										},
									},
								},
							],
						},
						{
							oneOf: [
								{
									required: ['and'],
									additionalProperties: false,
									type: 'object',
									properties: {
										and: {
											minItems: 1,
											type: 'array',
											items: {
												oneOf: [
													{
														oneOf: [
															{
																required: ['property', 'id'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: { const: 'id', type: 'string' },
																	id: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: { equals: { type: 'string' } },
																	},
																},
															},
															{
																required: ['property', 'string'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'agent_type',
																		type: 'string',
																	},
																	string: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			equals: {
																				enum: [
																					'notion_ai',
																					'custom_agent',
																					'autofill_custom_agent',
																				],
																				type: 'string',
																			},
																		},
																	},
																},
															},
															{
																required: ['property', 'people'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'created_by',
																		type: 'string',
																	},
																	people: {
																		required: ['contains'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			contains: { type: 'string' },
																		},
																	},
																},
															},
															{
																required: ['property', 'date'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'created_time',
																		type: 'string',
																	},
																	date: {
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			after: { type: 'string' },
																			before: { type: 'string' },
																		},
																	},
																},
															},
															{
																required: ['property', 'checkbox'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'favorited',
																		type: 'string',
																	},
																	checkbox: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: { equals: { type: 'boolean' } },
																	},
																},
															},
															{
																required: ['property', 'mcp_server'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'connections',
																		type: 'string',
																	},
																	mcp_server: {
																		required: ['contains'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			contains: { type: 'string' },
																		},
																	},
																},
															},
															{
																required: ['property', 'status'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: { const: 'status', type: 'string' },
																	status: {
																		required: ['in'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			in: {
																				minItems: 1,
																				type: 'array',
																				items: {
																					enum: [
																						'active',
																						'disabled',
																						'deleted',
																					],
																					type: 'string',
																				},
																			},
																		},
																	},
																},
															},
															{
																required: ['property', 'select'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'model_mode',
																		type: 'string',
																	},
																	select: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			equals: {
																				enum: ['auto', 'pinned'],
																				type: 'string',
																			},
																		},
																	},
																},
															},
															{
																required: ['property', 'number'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'agent_version',
																		type: 'string',
																	},
																	number: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			equals: { minimum: 1, type: 'integer' },
																		},
																	},
																},
															},
															{
																required: ['property', 'date'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'last_run_at',
																		type: 'string',
																	},
																	date: {
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			after: { type: 'string' },
																			before: { type: 'string' },
																		},
																	},
																},
															},
														],
													},
													{
														oneOf: [
															{
																required: ['and'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	and: {
																		minItems: 1,
																		type: 'array',
																		items: {
																			oneOf: [
																				{
																					required: ['property', 'id'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'id',
																							type: 'string',
																						},
																						id: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'string'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'agent_type',
																							type: 'string',
																						},
																						string: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									enum: [
																										'notion_ai',
																										'custom_agent',
																										'autofill_custom_agent',
																									],
																									type: 'string',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'people'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'created_by',
																							type: 'string',
																						},
																						people: {
																							required: ['contains'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								contains: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'date'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'created_time',
																							type: 'string',
																						},
																						date: {
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								after: { type: 'string' },
																								before: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'checkbox'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'favorited',
																							type: 'string',
																						},
																						checkbox: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: { type: 'boolean' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'mcp_server'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'connections',
																							type: 'string',
																						},
																						mcp_server: {
																							required: ['contains'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								contains: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'status'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'status',
																							type: 'string',
																						},
																						status: {
																							required: ['in'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								in: {
																									minItems: 1,
																									type: 'array',
																									items: {
																										enum: [
																											'active',
																											'disabled',
																											'deleted',
																										],
																										type: 'string',
																									},
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'select'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'model_mode',
																							type: 'string',
																						},
																						select: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									enum: ['auto', 'pinned'],
																									type: 'string',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'number'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'agent_version',
																							type: 'string',
																						},
																						number: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									minimum: 1,
																									type: 'integer',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'date'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'last_run_at',
																							type: 'string',
																						},
																						date: {
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								after: { type: 'string' },
																								before: { type: 'string' },
																							},
																						},
																					},
																				},
																			],
																		},
																	},
																},
															},
															{
																required: ['or'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	or: {
																		minItems: 1,
																		type: 'array',
																		items: {
																			oneOf: [
																				{
																					required: ['property', 'id'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'id',
																							type: 'string',
																						},
																						id: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'string'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'agent_type',
																							type: 'string',
																						},
																						string: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									enum: [
																										'notion_ai',
																										'custom_agent',
																										'autofill_custom_agent',
																									],
																									type: 'string',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'people'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'created_by',
																							type: 'string',
																						},
																						people: {
																							required: ['contains'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								contains: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'date'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'created_time',
																							type: 'string',
																						},
																						date: {
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								after: { type: 'string' },
																								before: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'checkbox'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'favorited',
																							type: 'string',
																						},
																						checkbox: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: { type: 'boolean' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'mcp_server'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'connections',
																							type: 'string',
																						},
																						mcp_server: {
																							required: ['contains'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								contains: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'status'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'status',
																							type: 'string',
																						},
																						status: {
																							required: ['in'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								in: {
																									minItems: 1,
																									type: 'array',
																									items: {
																										enum: [
																											'active',
																											'disabled',
																											'deleted',
																										],
																										type: 'string',
																									},
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'select'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'model_mode',
																							type: 'string',
																						},
																						select: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									enum: ['auto', 'pinned'],
																									type: 'string',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'number'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'agent_version',
																							type: 'string',
																						},
																						number: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									minimum: 1,
																									type: 'integer',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'date'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'last_run_at',
																							type: 'string',
																						},
																						date: {
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								after: { type: 'string' },
																								before: { type: 'string' },
																							},
																						},
																					},
																				},
																			],
																		},
																	},
																},
															},
														],
													},
												],
											},
										},
									},
								},
								{
									required: ['or'],
									additionalProperties: false,
									type: 'object',
									properties: {
										or: {
											minItems: 1,
											type: 'array',
											items: {
												oneOf: [
													{
														oneOf: [
															{
																required: ['property', 'id'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: { const: 'id', type: 'string' },
																	id: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: { equals: { type: 'string' } },
																	},
																},
															},
															{
																required: ['property', 'string'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'agent_type',
																		type: 'string',
																	},
																	string: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			equals: {
																				enum: [
																					'notion_ai',
																					'custom_agent',
																					'autofill_custom_agent',
																				],
																				type: 'string',
																			},
																		},
																	},
																},
															},
															{
																required: ['property', 'people'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'created_by',
																		type: 'string',
																	},
																	people: {
																		required: ['contains'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			contains: { type: 'string' },
																		},
																	},
																},
															},
															{
																required: ['property', 'date'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'created_time',
																		type: 'string',
																	},
																	date: {
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			after: { type: 'string' },
																			before: { type: 'string' },
																		},
																	},
																},
															},
															{
																required: ['property', 'checkbox'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'favorited',
																		type: 'string',
																	},
																	checkbox: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: { equals: { type: 'boolean' } },
																	},
																},
															},
															{
																required: ['property', 'mcp_server'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'connections',
																		type: 'string',
																	},
																	mcp_server: {
																		required: ['contains'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			contains: { type: 'string' },
																		},
																	},
																},
															},
															{
																required: ['property', 'status'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: { const: 'status', type: 'string' },
																	status: {
																		required: ['in'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			in: {
																				minItems: 1,
																				type: 'array',
																				items: {
																					enum: [
																						'active',
																						'disabled',
																						'deleted',
																					],
																					type: 'string',
																				},
																			},
																		},
																	},
																},
															},
															{
																required: ['property', 'select'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'model_mode',
																		type: 'string',
																	},
																	select: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			equals: {
																				enum: ['auto', 'pinned'],
																				type: 'string',
																			},
																		},
																	},
																},
															},
															{
																required: ['property', 'number'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'agent_version',
																		type: 'string',
																	},
																	number: {
																		required: ['equals'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			equals: { minimum: 1, type: 'integer' },
																		},
																	},
																},
															},
															{
																required: ['property', 'date'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	property: {
																		const: 'last_run_at',
																		type: 'string',
																	},
																	date: {
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			after: { type: 'string' },
																			before: { type: 'string' },
																		},
																	},
																},
															},
														],
													},
													{
														oneOf: [
															{
																required: ['and'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	and: {
																		minItems: 1,
																		type: 'array',
																		items: {
																			oneOf: [
																				{
																					required: ['property', 'id'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'id',
																							type: 'string',
																						},
																						id: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'string'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'agent_type',
																							type: 'string',
																						},
																						string: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									enum: [
																										'notion_ai',
																										'custom_agent',
																										'autofill_custom_agent',
																									],
																									type: 'string',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'people'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'created_by',
																							type: 'string',
																						},
																						people: {
																							required: ['contains'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								contains: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'date'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'created_time',
																							type: 'string',
																						},
																						date: {
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								after: { type: 'string' },
																								before: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'checkbox'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'favorited',
																							type: 'string',
																						},
																						checkbox: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: { type: 'boolean' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'mcp_server'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'connections',
																							type: 'string',
																						},
																						mcp_server: {
																							required: ['contains'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								contains: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'status'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'status',
																							type: 'string',
																						},
																						status: {
																							required: ['in'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								in: {
																									minItems: 1,
																									type: 'array',
																									items: {
																										enum: [
																											'active',
																											'disabled',
																											'deleted',
																										],
																										type: 'string',
																									},
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'select'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'model_mode',
																							type: 'string',
																						},
																						select: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									enum: ['auto', 'pinned'],
																									type: 'string',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'number'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'agent_version',
																							type: 'string',
																						},
																						number: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									minimum: 1,
																									type: 'integer',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'date'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'last_run_at',
																							type: 'string',
																						},
																						date: {
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								after: { type: 'string' },
																								before: { type: 'string' },
																							},
																						},
																					},
																				},
																			],
																		},
																	},
																},
															},
															{
																required: ['or'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	or: {
																		minItems: 1,
																		type: 'array',
																		items: {
																			oneOf: [
																				{
																					required: ['property', 'id'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'id',
																							type: 'string',
																						},
																						id: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'string'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'agent_type',
																							type: 'string',
																						},
																						string: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									enum: [
																										'notion_ai',
																										'custom_agent',
																										'autofill_custom_agent',
																									],
																									type: 'string',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'people'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'created_by',
																							type: 'string',
																						},
																						people: {
																							required: ['contains'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								contains: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'date'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'created_time',
																							type: 'string',
																						},
																						date: {
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								after: { type: 'string' },
																								before: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'checkbox'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'favorited',
																							type: 'string',
																						},
																						checkbox: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: { type: 'boolean' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'mcp_server'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'connections',
																							type: 'string',
																						},
																						mcp_server: {
																							required: ['contains'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								contains: { type: 'string' },
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'status'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'status',
																							type: 'string',
																						},
																						status: {
																							required: ['in'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								in: {
																									minItems: 1,
																									type: 'array',
																									items: {
																										enum: [
																											'active',
																											'disabled',
																											'deleted',
																										],
																										type: 'string',
																									},
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'select'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'model_mode',
																							type: 'string',
																						},
																						select: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									enum: ['auto', 'pinned'],
																									type: 'string',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'number'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'agent_version',
																							type: 'string',
																						},
																						number: {
																							required: ['equals'],
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								equals: {
																									minimum: 1,
																									type: 'integer',
																								},
																							},
																						},
																					},
																				},
																				{
																					required: ['property', 'date'],
																					additionalProperties: false,
																					type: 'object',
																					properties: {
																						property: {
																							const: 'last_run_at',
																							type: 'string',
																						},
																						date: {
																							additionalProperties: false,
																							type: 'object',
																							properties: {
																								after: { type: 'string' },
																								before: { type: 'string' },
																							},
																						},
																					},
																				},
																			],
																		},
																	},
																},
															},
														],
													},
												],
											},
										},
									},
								},
							],
						},
					],
				},
				sorts: {
					description:
						'Ordered sort precedence. Defaults to created_time descending.',
					minItems: 1,
					maxItems: 2,
					type: 'array',
					items: {
						required: ['property', 'direction'],
						additionalProperties: false,
						type: 'object',
						properties: {
							property: {
								description: 'Timestamp used to sort agents.',
								enum: ['created_time', 'last_run_at'],
								type: 'string',
							},
							direction: {
								description: 'Sort direction.',
								enum: ['ascending', 'descending'],
								type: 'string',
							},
						},
					},
				},
				start_cursor: {
					description: 'Opaque continuation cursor from the previous page.',
					type: 'string',
				},
				page_size: {
					description: 'Number of agents to return. Maximum: 100.',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
				verbose: {
					description:
						'Whether to include inline instructions for each agent. Defaults to false.',
					type: 'boolean',
				},
				include_deleted: {
					description:
						'Whether to include soft-deleted agents. Defaults to false.',
					type: 'boolean',
				},
			},
			required: [],
		},
		output: {
			required: ['object', 'type', 'results', 'has_more', 'next_cursor'],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { description: 'Always `list`', const: 'list', type: 'string' },
				type: { description: 'Always `agent`', const: 'agent', type: 'string' },
				results: {
					maxItems: 100,
					type: 'array',
					items: {
						oneOf: [
							{
								required: [
									'object',
									'id',
									'agent_type',
									'name',
									'description',
									'instructions_page_id',
									'icon',
									'model',
									'connections',
									'status',
									'pause_reason',
									'created_by',
									'agent_version',
									'created_time',
									'last_edited_time',
									'last_run_at',
									'credit_limit',
									'triggers',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									object: {
										description: 'Always `agent`',
										const: 'agent',
										type: 'string',
									},
									id: { $ref: 'idResponse' },
									agent_type: {
										description:
											'What kind of agent this is: "custom_agent" is a standalone agent you chat with; "autofill_custom_agent" fills a database property.',
										enum: ['custom_agent', 'autofill_custom_agent'],
										type: 'string',
									},
									name: { type: 'string' },
									description: {
										oneOf: [{ type: 'string' }, { type: 'null' }],
									},
									instructions_page_id: {
										oneOf: [{ $ref: 'idResponse' }, { type: 'null' }],
									},
									icon: {
										oneOf: [
											{ $ref: 'pageIconResponse' },
											{
												required: ['type', 'custom_agent_avatar'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description:
															'Type of icon. In this case, a custom agent avatar.',
														const: 'custom_agent_avatar',
														type: 'string',
													},
													custom_agent_avatar: {
														description:
															'The static and animated URLs for the agent avatar.',
														required: ['static_url', 'animated_url'],
														additionalProperties: false,
														type: 'object',
														properties: {
															static_url: {
																description:
																	'The URL of the static custom agent avatar.',
																type: 'string',
															},
															animated_url: {
																description:
																	'The URL of the animated custom agent avatar.',
																type: 'string',
															},
														},
													},
												},
											},
											{ type: 'null' },
										],
									},
									model: {
										description:
											'The model selection: automatic, or pinned to a public model ID.',
										oneOf: [
											{
												required: ['mode'],
												additionalProperties: false,
												type: 'object',
												properties: {
													mode: {
														description: 'Always `auto`',
														const: 'auto',
														type: 'string',
													},
												},
											},
											{
												required: ['mode', 'id'],
												additionalProperties: false,
												type: 'object',
												properties: {
													mode: {
														description: 'Always `pinned`',
														const: 'pinned',
														type: 'string',
													},
													id: {
														description:
															'The public model this agent maps to (e.g. "claude-sonnet-5"), or null for a pre-release / early-access model.',
														oneOf: [{ type: 'string' }, { type: 'null' }],
													},
												},
											},
										],
									},
									connections: {
										description:
											'Integrations the agent is connected to (Notion, Slack, Discord, MCP servers, and other connectors), each with an account and per-target permissions.',
										maxItems: 100,
										type: 'array',
										items: {
											oneOf: [
												{
													required: ['type', 'name', 'account', 'permissions'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `notion`',
															const: 'notion',
															type: 'string',
														},
														name: { type: 'string' },
														account: { type: 'null' },
														permissions: {
															maxItems: 100,
															type: 'array',
															items: {
																required: ['target', 'scopes'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	target: {
																		oneOf: [
																			{
																				required: ['type', 'id'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description: 'Always `page`',
																						const: 'page',
																						type: 'string',
																					},
																					id: { type: 'string' },
																				},
																			},
																			{
																				required: [
																					'type',
																					'data_source_id',
																					'property_id',
																				],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `database_property`',
																						const: 'database_property',
																						type: 'string',
																					},
																					data_source_id: { type: 'string' },
																					property_id: { type: 'string' },
																				},
																			},
																			{
																				required: ['type', 'id'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description: 'Always `agent`',
																						const: 'agent',
																						type: 'string',
																					},
																					id: { type: 'string' },
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description: 'Always `workspace`',
																						const: 'workspace',
																						type: 'string',
																					},
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `owner_private_pages`',
																						const: 'owner_private_pages',
																						type: 'string',
																					},
																				},
																			},
																			{
																				required: ['type', 'allowed_domains'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description: 'Always `web_search`',
																						const: 'web_search',
																						type: 'string',
																					},
																					allowed_domains: {
																						description:
																							'Domains web search is restricted to, or null when unrestricted.',
																						oneOf: [
																							{
																								maxItems: 100,
																								type: 'array',
																								items: { type: 'string' },
																							},
																							{ type: 'null' },
																						],
																					},
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `notion_help_docs_search`',
																						const: 'notion_help_docs_search',
																						type: 'string',
																					},
																				},
																			},
																		],
																	},
																	scopes: {
																		description:
																			'Content roles ("reader" | "comment_only" | "read_and_write" | "editor") for scoped targets, or search verbs ("allow" | "disallow") for the search targets.',
																		maxItems: 100,
																		type: 'array',
																		items: { type: 'string' },
																	},
																},
															},
														},
													},
												},
												{
													required: ['type', 'name', 'account', 'permissions'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `slack`',
															const: 'slack',
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The linked Slack workspace, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	required: ['type', 'team_id'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `slack_workspace`',
																			const: 'slack_workspace',
																			type: 'string',
																		},
																		team_id: { type: 'string' },
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														permissions: {
															maxItems: 100,
															type: 'array',
															items: {
																required: ['target', 'scopes'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	target: {
																		oneOf: [
																			{
																				required: ['type', 'id'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `slack_channel`',
																						const: 'slack_channel',
																						type: 'string',
																					},
																					id: { type: 'string' },
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `slack_all_public_channels`',
																						const: 'slack_all_public_channels',
																						type: 'string',
																					},
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `slack_all_channels`',
																						const: 'slack_all_channels',
																						type: 'string',
																					},
																				},
																			},
																		],
																	},
																	scopes: {
																		description:
																			'Slack verbs granted on this target ("read" | "write" | "reply_in_thread" | "react").',
																		maxItems: 100,
																		type: 'array',
																		items: { type: 'string' },
																	},
																},
															},
														},
													},
												},
												{
													required: ['type', 'name', 'account', 'permissions'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `discord`',
															const: 'discord',
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The linked Discord server, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	required: ['type', 'id'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `discord_server`',
																			const: 'discord_server',
																			type: 'string',
																		},
																		id: { type: 'string' },
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														permissions: {
															maxItems: 100,
															type: 'array',
															items: {
																required: ['target', 'scopes'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	target: {
																		oneOf: [
																			{
																				required: ['type', 'id'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `discord_channel`',
																						const: 'discord_channel',
																						type: 'string',
																					},
																					id: { type: 'string' },
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `discord_all_channels`',
																						const: 'discord_all_channels',
																						type: 'string',
																					},
																				},
																			},
																		],
																	},
																	scopes: {
																		description:
																			'Discord verbs granted on this target ("read" | "write" | "reply_in_thread" | "react").',
																		maxItems: 100,
																		type: 'array',
																		items: { type: 'string' },
																	},
																},
															},
														},
													},
												},
												{
													required: [
														'type',
														'name',
														'account',
														'enabled_tools',
														'run_tools_automatically',
													],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `mcp_server`',
															const: 'mcp_server',
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The MCP server host, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	required: ['type', 'server_host'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `mcp_server`',
																			const: 'mcp_server',
																			type: 'string',
																		},
																		server_host: {
																			description:
																				'The MCP server host (never the full URL, which can carry credentials or private path components).',
																			type: 'string',
																		},
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														enabled_tools: {
															description:
																'The tools the agent may call, null when all tools are enabled (including any the server adds later), or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	maxItems: 100,
																	type: 'array',
																	items: {
																		required: ['name', 'title'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			name: { type: 'string' },
																			title: {
																				oneOf: [
																					{ type: 'string' },
																					{ type: 'null' },
																				],
																			},
																		},
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														run_tools_automatically: {
															description:
																'Whether read / write tool calls run without a confirmation step.',
															required: ['read', 'write'],
															additionalProperties: false,
															type: 'object',
															properties: {
																read: {
																	description:
																		'Whether read tool calls run without a confirmation step.',
																	type: 'boolean',
																},
																write: {
																	description:
																		'Whether write tool calls run without a confirmation step.',
																	type: 'boolean',
																},
															},
														},
													},
												},
												{
													required: [
														'type',
														'name',
														'account',
														'enabled_tools',
														'run_tools_automatically',
													],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `custom_mcp_server`',
															const: 'custom_mcp_server',
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The MCP server host, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	required: ['type', 'server_host'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `mcp_server`',
																			const: 'mcp_server',
																			type: 'string',
																		},
																		server_host: {
																			description:
																				'The MCP server host (never the full URL, which can carry credentials or private path components).',
																			type: 'string',
																		},
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														enabled_tools: {
															description:
																'The tools the agent may call, null when all tools are enabled (including any the server adds later), or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	maxItems: 100,
																	type: 'array',
																	items: {
																		required: ['name', 'title'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			name: { type: 'string' },
																			title: {
																				oneOf: [
																					{ type: 'string' },
																					{ type: 'null' },
																				],
																			},
																		},
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														run_tools_automatically: {
															description:
																'Whether read / write tool calls run without a confirmation step.',
															required: ['read', 'write'],
															additionalProperties: false,
															type: 'object',
															properties: {
																read: {
																	description:
																		'Whether read tool calls run without a confirmation step.',
																	type: 'boolean',
																},
																write: {
																	description:
																		'Whether write tool calls run without a confirmation step.',
																	type: 'boolean',
																},
															},
														},
													},
												},
												{
													required: ['type', 'name', 'account', 'permissions'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description:
																'The connector\'s machine name (e.g. "github", "google_drive").',
															enum: [
																'asana',
																'box',
																'calendar',
																'computer',
																'confluence',
																'cursor',
																'feedback',
																'files',
																'fs',
																'github',
																'gmail',
																'google_calendar',
																'google_drive',
																'google_drive_oauth',
																'gtm',
																'helpdocs',
																'images',
																'jira',
																'linear',
																'mail',
																'marketplace',
																'memory',
																'microsoft_teams',
																'microsoft_teams_oauth',
																'outlook',
																'salesforce',
																'search',
																'security',
																'sharepoint',
																'sharepoint_oauth',
																'shopify',
																'skills',
																'system',
																'test',
																'web',
																'webhooks',
																'worker',
																'workers',
															],
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The provider-side account identifier, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [{ type: 'string' }, { type: 'null' }],
														},
														permissions: {
															maxItems: 100,
															type: 'array',
															items: {
																required: ['target', 'scopes'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	target: {
																		required: ['type', 'id'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			type: { type: 'string' },
																			id: { type: 'string' },
																		},
																	},
																	scopes: {
																		description:
																			'The scopes granted on this target.',
																		maxItems: 100,
																		type: 'array',
																		items: { type: 'string' },
																	},
																},
															},
														},
													},
												},
											],
										},
									},
									status: {
										description:
											'"active" when the agent can run; "disabled" when it is paused (see pause_reason); "deleted" when it has been removed.',
										enum: ['active', 'disabled', 'deleted'],
										type: 'string',
									},
									pause_reason: {
										description:
											'Why the agent is paused when status is "disabled" (e.g. "credit_limit", "disabled_from_workspace_settings"); null when active.',
										oneOf: [
											{
												description:
													'One of: `run_limit`, `credit_limit`, `runaway_credit_usage`, `workspace_credit_limit`, `owner_allowance_limit`, `failure_limit`, `mark_session_failed_autopause`, `disabled_from_workspace_settings`, `disabled_from_workspace_settings_but_resumable`, `disabled_from_api`,...',
												enum: [
													'run_limit',
													'credit_limit',
													'runaway_credit_usage',
													'workspace_credit_limit',
													'owner_allowance_limit',
													'failure_limit',
													'mark_session_failed_autopause',
													'disabled_from_workspace_settings',
													'disabled_from_workspace_settings_but_resumable',
													'disabled_from_api',
													'disabled_from_agent_settings',
													'disabled_due_to_no_members_with_access',
													'disabled_due_to_lack_of_editors',
													'disabled_by_notion',
													'internal_error',
													'needs_user_review',
													'tool_unavailable',
												],
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									created_by: {
										oneOf: [
											{
												required: ['type', 'id'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'One of: `user`, `bot`',
														enum: ['user', 'bot'],
														type: 'string',
													},
													id: {
														description:
															'The ID of the user or bot that created this agent.',
														$ref: 'idResponse',
													},
												},
											},
											{ type: 'null' },
										],
									},
									agent_version: {
										oneOf: [
											{
												required: ['id', 'number', 'published_at'],
												additionalProperties: false,
												type: 'object',
												properties: {
													id: {
														description: 'The ID of the published artifact.',
														$ref: 'idResponse',
													},
													number: {
														description: 'The version number.',
														type: 'number',
													},
													published_at: {
														description:
															'The ISO 8601 timestamp when this version was published.',
														type: 'string',
													},
												},
											},
											{ type: 'null' },
										],
									},
									created_time: {
										description: 'Date and time when this agent was created.',
										type: 'string',
									},
									last_edited_time: {
										description:
											'Date and time when this agent was last edited.',
										type: 'string',
									},
									last_run_at: {
										description:
											'ISO 8601 timestamp of the agent\'s most recent run, null if it has never run, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{ pattern: '^\\d{4}-\\d{2}-\\d{2}T', type: 'string' },
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									credit_limit: {
										description:
											'The per-agent credit limit that applies to this agent, null when uncapped, or "hidden" when the caller lacks full access to the agent. This is the effective limit computed at runtime, folding in both the agent\'s own limit and any workspace-admin default.',
										oneOf: [
											{ minimum: 0, type: 'integer' },
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									triggers: {
										description:
											"The agent's configured triggers, each with a machine type, an enabled flag, and a structured recurrence schedule when applicable.",
										maxItems: 100,
										type: 'array',
										items: {
											required: ['type', 'enabled'],
											additionalProperties: false,
											type: 'object',
											properties: {
												type: {
													description:
														'Machine trigger type (e.g. "notion.agent.mentioned", "recurrence", "slack.reaction.added").',
													type: 'string',
												},
												enabled: {
													description:
														'Whether this trigger is currently enabled.',
													type: 'boolean',
												},
												schedule: {
													description:
														'Structured recurrence cadence. Present only for recurrence triggers.',
													required: ['frequency', 'interval'],
													additionalProperties: false,
													type: 'object',
													properties: {
														frequency: {
															description:
																'Base cadence unit ("hour" | "day" | "week" | "month" | "year").',
															type: 'string',
														},
														interval: {
															description:
																'Multiplier on the frequency (e.g. every 2 weeks).',
															minimum: 1,
															type: 'integer',
														},
														weekdays: {
															description:
																'Days of the week the schedule runs (e.g. "monday"). Present for weekly cadences and monthly weekday restrictions.',
															maxItems: 100,
															type: 'array',
															items: { type: 'string' },
														},
														monthdays: {
															description:
																'Days of the month the schedule runs. Present for monthly monthday restrictions.',
															maxItems: 100,
															type: 'array',
															items: { minimum: 1, type: 'integer' },
														},
														week_numbers: {
															description:
																'Week-of-month ordinals for a monthly weekday restriction (e.g. [2, 3] for the 2nd and 3rd occurrence); -1 means the last week.',
															maxItems: 100,
															type: 'array',
															items: { type: 'integer' },
														},
														hour: {
															description:
																'Hour of day (0–23) the schedule runs.',
															minimum: 0,
															type: 'integer',
														},
														minute: {
															description:
																'Minute of the hour (0–59) the schedule runs.',
															minimum: 0,
															type: 'integer',
														},
														timezone: {
															description:
																'IANA timezone (e.g. "America/New_York").',
															type: 'string',
														},
														start_date: {
															description:
																'ISO 8601 timestamp the schedule starts from.',
															type: 'string',
														},
														end: {
															description:
																'When the schedule stops, when it is bounded.',
															oneOf: [
																{
																	required: ['type', 'end_at'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `date`',
																			const: 'date',
																			type: 'string',
																		},
																		end_at: {
																			description:
																				'ISO 8601 timestamp when the schedule stops.',
																			type: 'string',
																		},
																	},
																},
																{
																	required: ['type', 'occurrences'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `count`',
																			const: 'count',
																			type: 'string',
																		},
																		occurrences: {
																			description:
																				'Number of occurrences after which the schedule stops.',
																			minimum: 0,
																			type: 'integer',
																		},
																	},
																},
															],
														},
													},
												},
												config: {
													description:
														'Remaining per-type trigger configuration (e.g. watched channel ids, reaction config), keys in snake_case. Present only when the trigger carries such state.',
													additionalProperties: {},
													type: 'object',
												},
											},
										},
									},
									instructions: {
										description:
											"The agent's inline instructions when verbose=true, or null when its instructions are stored on a page.",
										oneOf: [{ type: 'string' }, { type: 'null' }],
									},
								},
							},
							{
								required: [
									'object',
									'id',
									'agent_type',
									'name',
									'description',
									'instructions_page_id',
									'icon',
									'model',
									'connections',
									'status',
									'pause_reason',
									'created_by',
									'agent_version',
									'created_time',
									'last_edited_time',
									'last_run_at',
									'credit_limit',
									'triggers',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									object: {
										description: 'Always `agent`',
										const: 'agent',
										type: 'string',
									},
									id: {
										description: 'Always `notion_ai`',
										const: 'notion_ai',
										type: 'string',
									},
									agent_type: {
										description: 'Always `notion_ai`',
										const: 'notion_ai',
										type: 'string',
									},
									name: { type: 'string' },
									description: { type: 'null' },
									instructions_page_id: { type: 'null' },
									icon: {
										oneOf: [
											{ $ref: 'pageIconResponse' },
											{
												required: ['type', 'custom_agent_avatar'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description:
															'Type of icon. In this case, a custom agent avatar.',
														const: 'custom_agent_avatar',
														type: 'string',
													},
													custom_agent_avatar: {
														description:
															'The static and animated URLs for the agent avatar.',
														required: ['static_url', 'animated_url'],
														additionalProperties: false,
														type: 'object',
														properties: {
															static_url: {
																description:
																	'The URL of the static custom agent avatar.',
																type: 'string',
															},
															animated_url: {
																description:
																	'The URL of the animated custom agent avatar.',
																type: 'string',
															},
														},
													},
												},
											},
										],
									},
									model: {
										oneOf: [
											{
												required: ['mode'],
												additionalProperties: false,
												type: 'object',
												properties: {
													mode: {
														description: 'Always `auto`',
														const: 'auto',
														type: 'string',
													},
												},
											},
											{
												required: ['mode', 'id'],
												additionalProperties: false,
												type: 'object',
												properties: {
													mode: {
														description: 'Always `pinned`',
														const: 'pinned',
														type: 'string',
													},
													id: {
														description:
															'The public model this agent maps to (e.g. "claude-sonnet-5"), or null for a pre-release / early-access model.',
														oneOf: [{ type: 'string' }, { type: 'null' }],
													},
												},
											},
										],
									},
									connections: {
										maxItems: 100,
										type: 'array',
										items: {
											oneOf: [
												{
													required: ['type', 'name', 'account', 'permissions'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `notion`',
															const: 'notion',
															type: 'string',
														},
														name: { type: 'string' },
														account: { type: 'null' },
														permissions: {
															maxItems: 100,
															type: 'array',
															items: {
																required: ['target', 'scopes'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	target: {
																		oneOf: [
																			{
																				required: ['type', 'id'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description: 'Always `page`',
																						const: 'page',
																						type: 'string',
																					},
																					id: { type: 'string' },
																				},
																			},
																			{
																				required: [
																					'type',
																					'data_source_id',
																					'property_id',
																				],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `database_property`',
																						const: 'database_property',
																						type: 'string',
																					},
																					data_source_id: { type: 'string' },
																					property_id: { type: 'string' },
																				},
																			},
																			{
																				required: ['type', 'id'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description: 'Always `agent`',
																						const: 'agent',
																						type: 'string',
																					},
																					id: { type: 'string' },
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description: 'Always `workspace`',
																						const: 'workspace',
																						type: 'string',
																					},
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `owner_private_pages`',
																						const: 'owner_private_pages',
																						type: 'string',
																					},
																				},
																			},
																			{
																				required: ['type', 'allowed_domains'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description: 'Always `web_search`',
																						const: 'web_search',
																						type: 'string',
																					},
																					allowed_domains: {
																						description:
																							'Domains web search is restricted to, or null when unrestricted.',
																						oneOf: [
																							{
																								maxItems: 100,
																								type: 'array',
																								items: { type: 'string' },
																							},
																							{ type: 'null' },
																						],
																					},
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `notion_help_docs_search`',
																						const: 'notion_help_docs_search',
																						type: 'string',
																					},
																				},
																			},
																		],
																	},
																	scopes: {
																		description:
																			'Content roles ("reader" | "comment_only" | "read_and_write" | "editor") for scoped targets, or search verbs ("allow" | "disallow") for the search targets.',
																		maxItems: 100,
																		type: 'array',
																		items: { type: 'string' },
																	},
																},
															},
														},
													},
												},
												{
													required: ['type', 'name', 'account', 'permissions'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `slack`',
															const: 'slack',
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The linked Slack workspace, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	required: ['type', 'team_id'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `slack_workspace`',
																			const: 'slack_workspace',
																			type: 'string',
																		},
																		team_id: { type: 'string' },
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														permissions: {
															maxItems: 100,
															type: 'array',
															items: {
																required: ['target', 'scopes'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	target: {
																		oneOf: [
																			{
																				required: ['type', 'id'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `slack_channel`',
																						const: 'slack_channel',
																						type: 'string',
																					},
																					id: { type: 'string' },
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `slack_all_public_channels`',
																						const: 'slack_all_public_channels',
																						type: 'string',
																					},
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `slack_all_channels`',
																						const: 'slack_all_channels',
																						type: 'string',
																					},
																				},
																			},
																		],
																	},
																	scopes: {
																		description:
																			'Slack verbs granted on this target ("read" | "write" | "reply_in_thread" | "react").',
																		maxItems: 100,
																		type: 'array',
																		items: { type: 'string' },
																	},
																},
															},
														},
													},
												},
												{
													required: ['type', 'name', 'account', 'permissions'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `discord`',
															const: 'discord',
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The linked Discord server, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	required: ['type', 'id'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `discord_server`',
																			const: 'discord_server',
																			type: 'string',
																		},
																		id: { type: 'string' },
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														permissions: {
															maxItems: 100,
															type: 'array',
															items: {
																required: ['target', 'scopes'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	target: {
																		oneOf: [
																			{
																				required: ['type', 'id'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `discord_channel`',
																						const: 'discord_channel',
																						type: 'string',
																					},
																					id: { type: 'string' },
																				},
																			},
																			{
																				required: ['type'],
																				additionalProperties: false,
																				type: 'object',
																				properties: {
																					type: {
																						description:
																							'Always `discord_all_channels`',
																						const: 'discord_all_channels',
																						type: 'string',
																					},
																				},
																			},
																		],
																	},
																	scopes: {
																		description:
																			'Discord verbs granted on this target ("read" | "write" | "reply_in_thread" | "react").',
																		maxItems: 100,
																		type: 'array',
																		items: { type: 'string' },
																	},
																},
															},
														},
													},
												},
												{
													required: [
														'type',
														'name',
														'account',
														'enabled_tools',
														'run_tools_automatically',
													],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `mcp_server`',
															const: 'mcp_server',
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The MCP server host, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	required: ['type', 'server_host'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `mcp_server`',
																			const: 'mcp_server',
																			type: 'string',
																		},
																		server_host: {
																			description:
																				'The MCP server host (never the full URL, which can carry credentials or private path components).',
																			type: 'string',
																		},
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														enabled_tools: {
															description:
																'The tools the agent may call, null when all tools are enabled (including any the server adds later), or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	maxItems: 100,
																	type: 'array',
																	items: {
																		required: ['name', 'title'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			name: { type: 'string' },
																			title: {
																				oneOf: [
																					{ type: 'string' },
																					{ type: 'null' },
																				],
																			},
																		},
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														run_tools_automatically: {
															description:
																'Whether read / write tool calls run without a confirmation step.',
															required: ['read', 'write'],
															additionalProperties: false,
															type: 'object',
															properties: {
																read: {
																	description:
																		'Whether read tool calls run without a confirmation step.',
																	type: 'boolean',
																},
																write: {
																	description:
																		'Whether write tool calls run without a confirmation step.',
																	type: 'boolean',
																},
															},
														},
													},
												},
												{
													required: [
														'type',
														'name',
														'account',
														'enabled_tools',
														'run_tools_automatically',
													],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `custom_mcp_server`',
															const: 'custom_mcp_server',
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The MCP server host, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	required: ['type', 'server_host'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `mcp_server`',
																			const: 'mcp_server',
																			type: 'string',
																		},
																		server_host: {
																			description:
																				'The MCP server host (never the full URL, which can carry credentials or private path components).',
																			type: 'string',
																		},
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														enabled_tools: {
															description:
																'The tools the agent may call, null when all tools are enabled (including any the server adds later), or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [
																{
																	maxItems: 100,
																	type: 'array',
																	items: {
																		required: ['name', 'title'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			name: { type: 'string' },
																			title: {
																				oneOf: [
																					{ type: 'string' },
																					{ type: 'null' },
																				],
																			},
																		},
																	},
																},
																{
																	description: 'Always `hidden`',
																	const: 'hidden',
																	type: 'string',
																},
																{ type: 'null' },
															],
														},
														run_tools_automatically: {
															description:
																'Whether read / write tool calls run without a confirmation step.',
															required: ['read', 'write'],
															additionalProperties: false,
															type: 'object',
															properties: {
																read: {
																	description:
																		'Whether read tool calls run without a confirmation step.',
																	type: 'boolean',
																},
																write: {
																	description:
																		'Whether write tool calls run without a confirmation step.',
																	type: 'boolean',
																},
															},
														},
													},
												},
												{
													required: ['type', 'name', 'account', 'permissions'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description:
																'The connector\'s machine name (e.g. "github", "google_drive").',
															enum: [
																'asana',
																'box',
																'calendar',
																'computer',
																'confluence',
																'cursor',
																'feedback',
																'files',
																'fs',
																'github',
																'gmail',
																'google_calendar',
																'google_drive',
																'google_drive_oauth',
																'gtm',
																'helpdocs',
																'images',
																'jira',
																'linear',
																'mail',
																'marketplace',
																'memory',
																'microsoft_teams',
																'microsoft_teams_oauth',
																'outlook',
																'salesforce',
																'search',
																'security',
																'sharepoint',
																'sharepoint_oauth',
																'shopify',
																'skills',
																'system',
																'test',
																'web',
																'webhooks',
																'worker',
																'workers',
															],
															type: 'string',
														},
														name: { type: 'string' },
														account: {
															description:
																'The provider-side account identifier, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
															oneOf: [{ type: 'string' }, { type: 'null' }],
														},
														permissions: {
															maxItems: 100,
															type: 'array',
															items: {
																required: ['target', 'scopes'],
																additionalProperties: false,
																type: 'object',
																properties: {
																	target: {
																		required: ['type', 'id'],
																		additionalProperties: false,
																		type: 'object',
																		properties: {
																			type: { type: 'string' },
																			id: { type: 'string' },
																		},
																	},
																	scopes: {
																		description:
																			'The scopes granted on this target.',
																		maxItems: 100,
																		type: 'array',
																		items: { type: 'string' },
																	},
																},
															},
														},
													},
												},
											],
										},
									},
									status: {
										description: 'Always `active`',
										const: 'active',
										type: 'string',
									},
									pause_reason: { type: 'null' },
									created_by: { type: 'null' },
									agent_version: { type: 'null' },
									created_time: { type: 'null' },
									last_edited_time: { type: 'null' },
									last_run_at: { type: 'null' },
									credit_limit: { type: 'null' },
									triggers: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['type', 'enabled'],
											additionalProperties: false,
											type: 'object',
											properties: {
												type: {
													description:
														'Machine trigger type (e.g. "notion.agent.mentioned", "recurrence", "slack.reaction.added").',
													type: 'string',
												},
												enabled: {
													description:
														'Whether this trigger is currently enabled.',
													type: 'boolean',
												},
												schedule: {
													description:
														'Structured recurrence cadence. Present only for recurrence triggers.',
													required: ['frequency', 'interval'],
													additionalProperties: false,
													type: 'object',
													properties: {
														frequency: {
															description:
																'Base cadence unit ("hour" | "day" | "week" | "month" | "year").',
															type: 'string',
														},
														interval: {
															description:
																'Multiplier on the frequency (e.g. every 2 weeks).',
															minimum: 1,
															type: 'integer',
														},
														weekdays: {
															description:
																'Days of the week the schedule runs (e.g. "monday"). Present for weekly cadences and monthly weekday restrictions.',
															maxItems: 100,
															type: 'array',
															items: { type: 'string' },
														},
														monthdays: {
															description:
																'Days of the month the schedule runs. Present for monthly monthday restrictions.',
															maxItems: 100,
															type: 'array',
															items: { minimum: 1, type: 'integer' },
														},
														week_numbers: {
															description:
																'Week-of-month ordinals for a monthly weekday restriction (e.g. [2, 3] for the 2nd and 3rd occurrence); -1 means the last week.',
															maxItems: 100,
															type: 'array',
															items: { type: 'integer' },
														},
														hour: {
															description:
																'Hour of day (0–23) the schedule runs.',
															minimum: 0,
															type: 'integer',
														},
														minute: {
															description:
																'Minute of the hour (0–59) the schedule runs.',
															minimum: 0,
															type: 'integer',
														},
														timezone: {
															description:
																'IANA timezone (e.g. "America/New_York").',
															type: 'string',
														},
														start_date: {
															description:
																'ISO 8601 timestamp the schedule starts from.',
															type: 'string',
														},
														end: {
															description:
																'When the schedule stops, when it is bounded.',
															oneOf: [
																{
																	required: ['type', 'end_at'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `date`',
																			const: 'date',
																			type: 'string',
																		},
																		end_at: {
																			description:
																				'ISO 8601 timestamp when the schedule stops.',
																			type: 'string',
																		},
																	},
																},
																{
																	required: ['type', 'occurrences'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		type: {
																			description: 'Always `count`',
																			const: 'count',
																			type: 'string',
																		},
																		occurrences: {
																			description:
																				'Number of occurrences after which the schedule stops.',
																			minimum: 0,
																			type: 'integer',
																		},
																	},
																},
															],
														},
													},
												},
												config: {
													description:
														'Remaining per-type trigger configuration (e.g. watched channel ids, reaction config), keys in snake_case. Present only when the trigger carries such state.',
													additionalProperties: {},
													type: 'object',
												},
											},
										},
									},
								},
							},
						],
					},
				},
				has_more: { type: 'boolean' },
				next_cursor: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			},
		},
	}),
	'agents.update': () => ({
		id: 'agents.update',
		method: 'PATCH',
		path: '/v1/agents/{agent_id}',
		request: 'json',
		fields: [
			['agent_id', 'path', 'agent_id'],
			['status', 'body', 'status'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['is_favorited', 'body', 'is_favorited'],
			['model', 'body', 'model'],
		],
		input: {
			type: 'object',
			properties: {
				agent_id: {
					description:
						'The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply.',
					anyOf: [
						{ $ref: 'idRequest' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
				status: {
					description:
						'Enable or disable the agent. Re-enabling works only for an agent an editor disabled, through the API or in agent settings.',
					enum: ['active', 'disabled'],
					type: 'string',
				},
				name: { description: "The agent's display name.", type: 'string' },
				description: {
					description:
						"The custom agent's short description. Use an empty string to clear it.",
					type: 'string',
				},
				is_favorited: {
					description:
						'Whether the personal-access-token owner has this agent in their favorites.',
					type: 'boolean',
				},
				model: {
					description:
						'The model selection. Use auto to let Notion choose, or pinned with an available public model ID.',
					oneOf: [
						{
							required: ['mode'],
							additionalProperties: false,
							type: 'object',
							properties: {
								mode: {
									description: 'Let Notion select the model for each run.',
									const: 'auto',
									type: 'string',
								},
							},
						},
						{
							required: ['mode', 'id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								mode: {
									description:
										'Use the selected model for each run after publishing the agent.',
									const: 'pinned',
									type: 'string',
								},
								id: {
									description:
										'A public model ID, such as `claude-sonnet-5`. It must currently be available to the caller in this workspace.',
									type: 'string',
								},
							},
						},
					],
				},
			},
			required: ['agent_id'],
		},
		output: {
			required: [
				'object',
				'id',
				'agent_type',
				'name',
				'description',
				'instructions_page_id',
				'icon',
				'model',
				'connections',
				'status',
				'pause_reason',
				'created_by',
				'version',
				'agent_version',
				'has_unpublished_changes',
				'last_run_time',
				'last_run_at',
				'credit_limit',
				'triggers',
				'is_favorited',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: {
					description: 'Always `agent`',
					const: 'agent',
					type: 'string',
				},
				id: {
					anyOf: [
						{ $ref: 'idResponse' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
				agent_type: {
					description:
						'What kind of agent this is: "notion_ai" is the personal agent; "custom_agent" is a standalone agent you chat with; "autofill_custom_agent" fills a database property; "external" runs through an external provider.',
					enum: [
						'notion_ai',
						'custom_agent',
						'autofill_custom_agent',
						'external',
					],
					type: 'string',
				},
				name: { type: 'string' },
				description: { oneOf: [{ type: 'string' }, { type: 'null' }] },
				instructions_page_id: {
					oneOf: [{ $ref: 'idResponse' }, { type: 'null' }],
				},
				icon: {
					oneOf: [
						{ $ref: 'pageIconResponse' },
						{
							required: ['type', 'custom_agent_avatar'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description:
										'Type of icon. In this case, a custom agent avatar.',
									const: 'custom_agent_avatar',
									type: 'string',
								},
								custom_agent_avatar: {
									description:
										'The static and animated URLs for the agent avatar.',
									required: ['static_url', 'animated_url'],
									additionalProperties: false,
									type: 'object',
									properties: {
										static_url: {
											description: 'The URL of the static custom agent avatar.',
											type: 'string',
										},
										animated_url: {
											description:
												'The URL of the animated custom agent avatar.',
											type: 'string',
										},
									},
								},
							},
						},
						{ type: 'null' },
					],
				},
				model: {
					description:
						'The model the agent runs on: auto (Notion selects) or a pinned model.',
					oneOf: [
						{
							required: ['mode'],
							additionalProperties: false,
							type: 'object',
							properties: {
								mode: {
									description: 'Always `auto`',
									const: 'auto',
									type: 'string',
								},
							},
						},
						{
							required: ['mode', 'id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								mode: {
									description: 'Always `pinned`',
									const: 'pinned',
									type: 'string',
								},
								id: {
									description:
										'The public model this agent maps to (e.g. "claude-sonnet-5"), or null for a pre-release / early-access model.',
									oneOf: [{ type: 'string' }, { type: 'null' }],
								},
							},
						},
					],
				},
				connections: {
					description:
						'Integrations the agent is connected to (Notion, Slack, Discord, MCP servers, and other connectors), each with an account and per-target permissions.',
					maxItems: 100,
					type: 'array',
					items: {
						oneOf: [
							{
								required: ['type', 'name', 'account', 'permissions'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `notion`',
										const: 'notion',
										type: 'string',
									},
									name: { type: 'string' },
									account: { type: 'null' },
									permissions: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['target', 'scopes'],
											additionalProperties: false,
											type: 'object',
											properties: {
												target: {
													oneOf: [
														{
															required: ['type', 'id'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `page`',
																	const: 'page',
																	type: 'string',
																},
																id: { type: 'string' },
															},
														},
														{
															required: [
																'type',
																'data_source_id',
																'property_id',
															],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `database_property`',
																	const: 'database_property',
																	type: 'string',
																},
																data_source_id: { type: 'string' },
																property_id: { type: 'string' },
															},
														},
														{
															required: ['type', 'id'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `agent`',
																	const: 'agent',
																	type: 'string',
																},
																id: { type: 'string' },
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `workspace`',
																	const: 'workspace',
																	type: 'string',
																},
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `owner_private_pages`',
																	const: 'owner_private_pages',
																	type: 'string',
																},
															},
														},
														{
															required: ['type', 'allowed_domains'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `web_search`',
																	const: 'web_search',
																	type: 'string',
																},
																allowed_domains: {
																	description:
																		'Domains web search is restricted to, or null when unrestricted.',
																	oneOf: [
																		{
																			maxItems: 100,
																			type: 'array',
																			items: { type: 'string' },
																		},
																		{ type: 'null' },
																	],
																},
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description:
																		'Always `notion_help_docs_search`',
																	const: 'notion_help_docs_search',
																	type: 'string',
																},
															},
														},
													],
												},
												scopes: {
													description:
														'Content roles ("reader" | "comment_only" | "read_and_write" | "editor") for scoped targets, or search verbs ("allow" | "disallow") for the search targets.',
													maxItems: 100,
													type: 'array',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
							{
								required: ['type', 'name', 'account', 'permissions'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `slack`',
										const: 'slack',
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The linked Slack workspace, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												required: ['type', 'team_id'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `slack_workspace`',
														const: 'slack_workspace',
														type: 'string',
													},
													team_id: { type: 'string' },
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									permissions: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['target', 'scopes'],
											additionalProperties: false,
											type: 'object',
											properties: {
												target: {
													oneOf: [
														{
															required: ['type', 'id'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `slack_channel`',
																	const: 'slack_channel',
																	type: 'string',
																},
																id: { type: 'string' },
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description:
																		'Always `slack_all_public_channels`',
																	const: 'slack_all_public_channels',
																	type: 'string',
																},
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `slack_all_channels`',
																	const: 'slack_all_channels',
																	type: 'string',
																},
															},
														},
													],
												},
												scopes: {
													description:
														'Slack verbs granted on this target ("read" | "write" | "reply_in_thread" | "react").',
													maxItems: 100,
													type: 'array',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
							{
								required: ['type', 'name', 'account', 'permissions'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `discord`',
										const: 'discord',
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The linked Discord server, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												required: ['type', 'id'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `discord_server`',
														const: 'discord_server',
														type: 'string',
													},
													id: { type: 'string' },
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									permissions: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['target', 'scopes'],
											additionalProperties: false,
											type: 'object',
											properties: {
												target: {
													oneOf: [
														{
															required: ['type', 'id'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `discord_channel`',
																	const: 'discord_channel',
																	type: 'string',
																},
																id: { type: 'string' },
															},
														},
														{
															required: ['type'],
															additionalProperties: false,
															type: 'object',
															properties: {
																type: {
																	description: 'Always `discord_all_channels`',
																	const: 'discord_all_channels',
																	type: 'string',
																},
															},
														},
													],
												},
												scopes: {
													description:
														'Discord verbs granted on this target ("read" | "write" | "reply_in_thread" | "react").',
													maxItems: 100,
													type: 'array',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
							{
								required: [
									'type',
									'name',
									'account',
									'enabled_tools',
									'run_tools_automatically',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `mcp_server`',
										const: 'mcp_server',
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The MCP server host, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												required: ['type', 'server_host'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `mcp_server`',
														const: 'mcp_server',
														type: 'string',
													},
													server_host: {
														description:
															'The MCP server host (never the full URL, which can carry credentials or private path components).',
														type: 'string',
													},
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									enabled_tools: {
										description:
											'The tools the agent may call, null when all tools are enabled (including any the server adds later), or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												maxItems: 100,
												type: 'array',
												items: {
													required: ['name', 'title'],
													additionalProperties: false,
													type: 'object',
													properties: {
														name: { type: 'string' },
														title: {
															oneOf: [{ type: 'string' }, { type: 'null' }],
														},
													},
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									run_tools_automatically: {
										description:
											'Whether read / write tool calls run without a confirmation step.',
										required: ['read', 'write'],
										additionalProperties: false,
										type: 'object',
										properties: {
											read: {
												description:
													'Whether read tool calls run without a confirmation step.',
												type: 'boolean',
											},
											write: {
												description:
													'Whether write tool calls run without a confirmation step.',
												type: 'boolean',
											},
										},
									},
								},
							},
							{
								required: [
									'type',
									'name',
									'account',
									'enabled_tools',
									'run_tools_automatically',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `custom_mcp_server`',
										const: 'custom_mcp_server',
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The MCP server host, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												required: ['type', 'server_host'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `mcp_server`',
														const: 'mcp_server',
														type: 'string',
													},
													server_host: {
														description:
															'The MCP server host (never the full URL, which can carry credentials or private path components).',
														type: 'string',
													},
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									enabled_tools: {
										description:
											'The tools the agent may call, null when all tools are enabled (including any the server adds later), or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [
											{
												maxItems: 100,
												type: 'array',
												items: {
													required: ['name', 'title'],
													additionalProperties: false,
													type: 'object',
													properties: {
														name: { type: 'string' },
														title: {
															oneOf: [{ type: 'string' }, { type: 'null' }],
														},
													},
												},
											},
											{
												description: 'Always `hidden`',
												const: 'hidden',
												type: 'string',
											},
											{ type: 'null' },
										],
									},
									run_tools_automatically: {
										description:
											'Whether read / write tool calls run without a confirmation step.',
										required: ['read', 'write'],
										additionalProperties: false,
										type: 'object',
										properties: {
											read: {
												description:
													'Whether read tool calls run without a confirmation step.',
												type: 'boolean',
											},
											write: {
												description:
													'Whether write tool calls run without a confirmation step.',
												type: 'boolean',
											},
										},
									},
								},
							},
							{
								required: ['type', 'name', 'account', 'permissions'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description:
											'The connector\'s machine name (e.g. "github", "google_drive").',
										enum: [
											'asana',
											'box',
											'calendar',
											'computer',
											'confluence',
											'cursor',
											'feedback',
											'files',
											'fs',
											'github',
											'gmail',
											'google_calendar',
											'google_drive',
											'google_drive_oauth',
											'gtm',
											'helpdocs',
											'images',
											'jira',
											'linear',
											'mail',
											'marketplace',
											'memory',
											'microsoft_teams',
											'microsoft_teams_oauth',
											'outlook',
											'salesforce',
											'search',
											'security',
											'sharepoint',
											'sharepoint_oauth',
											'shopify',
											'skills',
											'system',
											'test',
											'web',
											'webhooks',
											'worker',
											'workers',
										],
										type: 'string',
									},
									name: { type: 'string' },
									account: {
										description:
											'The provider-side account identifier, null when none is linked, or "hidden" when the caller lacks edit access to the agent.',
										oneOf: [{ type: 'string' }, { type: 'null' }],
									},
									permissions: {
										maxItems: 100,
										type: 'array',
										items: {
											required: ['target', 'scopes'],
											additionalProperties: false,
											type: 'object',
											properties: {
												target: {
													required: ['type', 'id'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: { type: 'string' },
														id: { type: 'string' },
													},
												},
												scopes: {
													description: 'The scopes granted on this target.',
													maxItems: 100,
													type: 'array',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
						],
					},
				},
				status: {
					description:
						'"active" when the agent can run; "disabled" when it is paused (see pause_reason); "deleted" when it has been removed.',
					enum: ['active', 'disabled', 'deleted'],
					type: 'string',
				},
				pause_reason: {
					description:
						'Why the agent is paused when status is "disabled" (e.g. "credit_limit", "disabled_from_workspace_settings"); null when active.',
					oneOf: [
						{
							description:
								'One of: `run_limit`, `credit_limit`, `runaway_credit_usage`, `workspace_credit_limit`, `owner_allowance_limit`, `failure_limit`, `mark_session_failed_autopause`, `disabled_from_workspace_settings`, `disabled_from_workspace_settings_but_resumable`, `disabled_from_api`,...',
							enum: [
								'run_limit',
								'credit_limit',
								'runaway_credit_usage',
								'workspace_credit_limit',
								'owner_allowance_limit',
								'failure_limit',
								'mark_session_failed_autopause',
								'disabled_from_workspace_settings',
								'disabled_from_workspace_settings_but_resumable',
								'disabled_from_api',
								'disabled_from_agent_settings',
								'disabled_due_to_no_members_with_access',
								'disabled_due_to_lack_of_editors',
								'disabled_by_notion',
								'internal_error',
								'needs_user_review',
								'tool_unavailable',
							],
							type: 'string',
						},
						{ type: 'null' },
					],
				},
				created_by: {
					oneOf: [
						{
							required: ['object', 'type', 'id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								object: {
									description: 'Always `user`',
									const: 'user',
									type: 'string',
								},
								type: {
									description: 'Always `user`',
									const: 'user',
									type: 'string',
								},
								id: {
									description: 'The ID of the user that created this agent.',
									$ref: 'idResponse',
								},
							},
						},
						{ type: 'null' },
					],
				},
				version: {
					oneOf: [
						{
							required: ['id', 'number', 'published_at'],
							additionalProperties: false,
							type: 'object',
							properties: {
								id: {
									description: 'The ID of the published artifact.',
									$ref: 'idResponse',
								},
								number: { description: 'The version number.', type: 'number' },
								published_at: {
									description:
										'The ISO 8601 timestamp when this version was published.',
									type: 'string',
								},
							},
						},
						{ type: 'null' },
					],
				},
				agent_version: {
					oneOf: [
						{
							required: ['id', 'number', 'published_at'],
							additionalProperties: false,
							type: 'object',
							properties: {
								id: {
									description: 'The ID of the published artifact.',
									$ref: 'idResponse',
								},
								number: { description: 'The version number.', type: 'number' },
								published_at: {
									description:
										'The ISO 8601 timestamp when this version was published.',
									type: 'string',
								},
							},
						},
						{ type: 'null' },
					],
				},
				has_unpublished_changes: {
					description:
						'Whether the draft has edits not yet in the published version, or "hidden" when the caller lacks edit access to the agent.',
					oneOf: [
						{ type: 'boolean' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
					],
				},
				last_run_time: {
					description:
						'ISO 8601 timestamp of the agent\'s most recent run, null if it has never run, or "hidden" when the caller lacks edit access to the agent.',
					oneOf: [
						{ pattern: '^\\d{4}-\\d{2}-\\d{2}T', type: 'string' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
						{ type: 'null' },
					],
				},
				last_run_at: {
					description:
						'ISO 8601 timestamp of the agent\'s most recent run, null if it has never run, or "hidden" when the caller lacks edit access to the agent.',
					oneOf: [
						{ pattern: '^\\d{4}-\\d{2}-\\d{2}T', type: 'string' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
						{ type: 'null' },
					],
				},
				credit_limit: {
					description:
						'The per-agent credit limit that applies to this agent, null when uncapped, or "hidden" when the caller lacks full access to the agent. This is the effective limit computed at runtime, folding in both the agent\'s own limit and any workspace-admin default.',
					oneOf: [
						{ minimum: 0, type: 'integer' },
						{ description: 'Always `hidden`', const: 'hidden', type: 'string' },
						{ type: 'null' },
					],
				},
				triggers: {
					description:
						"The agent's configured triggers, each with a machine type, an enabled flag, and (for recurrence triggers) a structured schedule.",
					maxItems: 100,
					type: 'array',
					items: {
						required: ['type', 'enabled'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description:
									'Machine trigger type (e.g. "notion.agent.mentioned", "recurrence", "slack.reaction.added").',
								type: 'string',
							},
							enabled: {
								description: 'Whether this trigger is currently enabled.',
								type: 'boolean',
							},
							schedule: {
								description:
									'Structured recurrence cadence. Present only for recurrence triggers.',
								required: ['frequency', 'interval'],
								additionalProperties: false,
								type: 'object',
								properties: {
									frequency: {
										description:
											'Base cadence unit ("hour" | "day" | "week" | "month" | "year").',
										type: 'string',
									},
									interval: {
										description:
											'Multiplier on the frequency (e.g. every 2 weeks).',
										minimum: 1,
										type: 'integer',
									},
									weekdays: {
										description:
											'Days of the week the schedule runs (e.g. "monday"). Present for weekly cadences and monthly weekday restrictions.',
										maxItems: 100,
										type: 'array',
										items: { type: 'string' },
									},
									monthdays: {
										description:
											'Days of the month the schedule runs. Present for monthly monthday restrictions.',
										maxItems: 100,
										type: 'array',
										items: { minimum: 1, type: 'integer' },
									},
									week_numbers: {
										description:
											'Week-of-month ordinals for a monthly weekday restriction (e.g. [2, 3] for the 2nd and 3rd occurrence); -1 means the last week.',
										maxItems: 100,
										type: 'array',
										items: { type: 'integer' },
									},
									hour: {
										description: 'Hour of day (0–23) the schedule runs.',
										minimum: 0,
										type: 'integer',
									},
									minute: {
										description: 'Minute of the hour (0–59) the schedule runs.',
										minimum: 0,
										type: 'integer',
									},
									timezone: {
										description: 'IANA timezone (e.g. "America/New_York").',
										type: 'string',
									},
									start_date: {
										description: 'ISO 8601 timestamp the schedule starts from.',
										type: 'string',
									},
									end: {
										description: 'When the schedule stops, when it is bounded.',
										oneOf: [
											{
												required: ['type', 'end_at'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `date`',
														const: 'date',
														type: 'string',
													},
													end_at: {
														description:
															'ISO 8601 timestamp when the schedule stops.',
														type: 'string',
													},
												},
											},
											{
												required: ['type', 'occurrences'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `count`',
														const: 'count',
														type: 'string',
													},
													occurrences: {
														description:
															'Number of occurrences after which the schedule stops.',
														minimum: 0,
														type: 'integer',
													},
												},
											},
										],
									},
								},
							},
							config: {
								description:
									'Remaining per-type trigger configuration (e.g. watched channel ids, reaction config), keys in snake_case. Present only when the trigger carries such state.',
								additionalProperties: {},
								type: 'object',
							},
						},
					},
				},
				is_favorited: {
					description:
						"Whether this agent is in the caller's personal favorites, or null when the caller has no personal favorites scope.",
					oneOf: [{ type: 'boolean' }, { type: 'null' }],
				},
				created_time: {
					description: 'Date and time when this agent was created.',
					type: 'string',
				},
				last_edited_time: {
					description: 'Date and time when this agent was last edited.',
					type: 'string',
				},
				instructions: {
					description:
						"The agent's inline instructions when verbose=true, or null when its instructions are stored on a page.",
					oneOf: [{ type: 'string' }, { type: 'null' }],
				},
			},
		},
	}),
	'agents.updateCreditLimit': () => ({
		id: 'agents.updateCreditLimit',
		method: 'PATCH',
		path: '/v1/agents/{agent_id}/credit_limit',
		request: 'json',
		fields: [
			['agent_id', 'path', 'agent_id'],
			['credit_limit', 'body', 'credit_limit'],
		],
		input: {
			type: 'object',
			properties: {
				agent_id: {
					description:
						'The ID of the custom agent (a UUID). The personal agent (Notion AI) is not supported by this endpoint.',
					anyOf: [
						{ $ref: 'idRequest' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
				credit_limit: {
					description:
						'The per-agent credit limit as a non-negative integer, or null to clear the limit.',
					oneOf: [{ type: 'integer' }, { type: 'null' }],
				},
			},
			required: ['agent_id', 'credit_limit'],
		},
		output: {
			required: ['agent_id', 'credit_limit', 'last_edited_time'],
			additionalProperties: false,
			type: 'object',
			properties: {
				agent_id: { $ref: 'idResponse' },
				credit_limit: {
					description:
						"The agent's editor-set per-agent credit limit; null when no limit applies.",
					oneOf: [{ type: 'integer' }, { type: 'null' }],
				},
				last_edited_time: {
					description: 'ISO 8601 timestamp of when the agent was last edited.',
					type: 'string',
				},
			},
		},
	}),
	'asyncTasks.get': () => ({
		id: 'asyncTasks.get',
		method: 'GET',
		path: '/v1/async_tasks/{task_id}',
		request: 'none',
		fields: [['task_id', 'path', 'task_id']],
		input: {
			type: 'object',
			properties: {
				task_id: {
					description: 'The ID of the async task to retrieve.',
					minLength: 1,
					type: 'string',
				},
			},
			required: ['task_id'],
		},
		output: {
			oneOf: [
				{
					required: [
						'object',
						'id',
						'status',
						'status_url',
						'created_time',
						'operation',
						'poll_after_seconds',
					],
					additionalProperties: false,
					type: 'object',
					properties: {
						object: { const: 'async_task', type: 'string' },
						id: { minLength: 1, type: 'string' },
						status_url: { minLength: 1, type: 'string' },
						created_time: { type: 'string' },
						operation: {
							required: ['surface', 'name'],
							additionalProperties: false,
							type: 'object',
							properties: {
								surface: { enum: ['rest', 'mcp'], type: 'string' },
								name: { minLength: 1, type: 'string' },
							},
						},
						status: { enum: ['queued', 'running', 'retrying'], type: 'string' },
						poll_after_seconds: { minimum: 0, type: 'integer' },
					},
				},
				{
					required: [
						'object',
						'id',
						'status',
						'status_url',
						'created_time',
						'operation',
						'result',
					],
					additionalProperties: false,
					type: 'object',
					properties: {
						object: { const: 'async_task', type: 'string' },
						id: { minLength: 1, type: 'string' },
						status_url: { minLength: 1, type: 'string' },
						created_time: { type: 'string' },
						operation: {
							required: ['surface', 'name'],
							additionalProperties: false,
							type: 'object',
							properties: {
								surface: { enum: ['rest', 'mcp'], type: 'string' },
								name: { minLength: 1, type: 'string' },
							},
						},
						status: { const: 'succeeded', type: 'string' },
						result: {
							additionalProperties: {
								$ref: 'publicApiAsyncTaskStatusResultJsonValue',
							},
							type: 'object',
						},
					},
				},
				{
					required: [
						'object',
						'id',
						'status',
						'status_url',
						'created_time',
						'operation',
						'error',
					],
					additionalProperties: false,
					type: 'object',
					properties: {
						object: { const: 'async_task', type: 'string' },
						id: { minLength: 1, type: 'string' },
						status_url: { minLength: 1, type: 'string' },
						created_time: { type: 'string' },
						operation: {
							required: ['surface', 'name'],
							additionalProperties: false,
							type: 'object',
							properties: {
								surface: { enum: ['rest', 'mcp'], type: 'string' },
								name: { minLength: 1, type: 'string' },
							},
						},
						status: { const: 'failed', type: 'string' },
						error: {
							oneOf: [
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 400, type: 'integer' },
										code: { const: 'invalid_json', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 400, type: 'integer' },
										code: { const: 'invalid_request_url', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 400, type: 'integer' },
										code: { const: 'invalid_request', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 400, type: 'integer' },
										code: { const: 'missing_version', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 400, type: 'integer' },
										code: { const: 'invalid_beta', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 400, type: 'integer' },
										code: { const: 'validation_error', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 401, type: 'integer' },
										code: { const: 'unauthorized', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 403, type: 'integer' },
										code: { const: 'restricted_resource', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 404, type: 'integer' },
										code: { const: 'object_not_found', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 404, type: 'integer' },
										code: { const: 'directory_not_found', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 429, type: 'integer' },
										code: { const: 'rate_limited', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 529, type: 'integer' },
										code: { const: 'service_overload', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 500, type: 'integer' },
										code: { const: 'internal_server_error', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 503, type: 'integer' },
										code: { const: 'service_unavailable', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 504, type: 'integer' },
										code: { const: 'gateway_timeout', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 409, type: 'integer' },
										code: { const: 'conflict_error', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 409, type: 'integer' },
										code: { const: 'idempotency_key_reused', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 406, type: 'integer' },
										code: { const: 'row_limit_exceeded', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 403, type: 'integer' },
										code: {
											const: 'status_change_not_allowed',
											type: 'string',
										},
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 409, type: 'integer' },
										code: { const: 'agent_deleted', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 400, type: 'integer' },
										code: { const: 'invalid_credit_limit', type: 'string' },
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 403, type: 'integer' },
										code: {
											const: 'workspace_credits_exhausted',
											type: 'string',
										},
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
								{
									required: ['object', 'status', 'code', 'message'],
									additionalProperties: false,
									type: 'object',
									properties: {
										object: { const: 'error', type: 'string' },
										status: { const: 403, type: 'integer' },
										code: {
											const: 'agent_credit_limit_reached',
											type: 'string',
										},
										message: { minLength: 1, type: 'string' },
										additional_data: {
											additionalProperties: {
												oneOf: [
													{ type: 'string' },
													{ type: 'array', items: { type: 'string' } },
												],
											},
											type: 'object',
										},
									},
								},
							],
						},
					},
				},
			],
		},
	}),
	'blocks.delete': () => ({
		id: 'blocks.delete',
		method: 'DELETE',
		path: '/v1/blocks/{block_id}',
		request: 'none',
		fields: [['block_id', 'path', 'block_id']],
		input: {
			type: 'object',
			properties: { block_id: { $ref: 'idRequest' } },
			required: ['block_id'],
		},
		output: {
			anyOf: [
				{ $ref: 'partialBlockObjectResponse' },
				{ $ref: 'blockObjectResponse' },
			],
		},
		persist: 'blocks',
	}),
	'blocks.get': () => ({
		id: 'blocks.get',
		method: 'GET',
		path: '/v1/blocks/{block_id}',
		request: 'none',
		fields: [['block_id', 'path', 'block_id']],
		input: {
			type: 'object',
			properties: { block_id: { $ref: 'idRequest' } },
			required: ['block_id'],
		},
		output: {
			anyOf: [
				{ $ref: 'partialBlockObjectResponse' },
				{ $ref: 'blockObjectResponse' },
			],
		},
		persist: 'blocks',
	}),
	'blocks.update': () => ({
		id: 'blocks.update',
		method: 'PATCH',
		path: '/v1/blocks/{block_id}',
		request: 'json',
		fields: [
			['block_id', 'path', 'block_id'],
			['embed', 'body', 'embed'],
			['type', 'body', 'type'],
			['in_trash', 'body', 'in_trash'],
			['bookmark', 'body', 'bookmark'],
			['image', 'body', 'image'],
			['video', 'body', 'video'],
			['pdf', 'body', 'pdf'],
			['file', 'body', 'file'],
			['audio', 'body', 'audio'],
			['code', 'body', 'code'],
			['equation', 'body', 'equation'],
			['divider', 'body', 'divider'],
			['breadcrumb', 'body', 'breadcrumb'],
			['tab', 'body', 'tab'],
			['table_of_contents', 'body', 'table_of_contents'],
			['link_to_page', 'body', 'link_to_page'],
			['table_row', 'body', 'table_row'],
			['heading_1', 'body', 'heading_1'],
			['heading_2', 'body', 'heading_2'],
			['heading_3', 'body', 'heading_3'],
			['heading_4', 'body', 'heading_4'],
			['paragraph', 'body', 'paragraph'],
			['bulleted_list_item', 'body', 'bulleted_list_item'],
			['numbered_list_item', 'body', 'numbered_list_item'],
			['quote', 'body', 'quote'],
			['to_do', 'body', 'to_do'],
			['toggle', 'body', 'toggle'],
			['template', 'body', 'template'],
			['callout', 'body', 'callout'],
			['synced_block', 'body', 'synced_block'],
			['table', 'body', 'table'],
			['column', 'body', 'column'],
		],
		input: {
			type: 'object',
			properties: {
				block_id: { $ref: 'idRequest' },
				embed: {
					anyOf: [
						{ $ref: 'updateMediaContentWithUrlAndCaptionRequest' },
						{ $ref: 'updateEmbedFileUploadRequest' },
					],
				},
				type: {
					anyOf: [
						{ const: 'embed', type: 'string' },
						{ const: 'bookmark', type: 'string' },
						{ const: 'image', type: 'string' },
						{ const: 'video', type: 'string' },
						{ const: 'pdf', type: 'string' },
						{ const: 'file', type: 'string' },
						{ const: 'audio', type: 'string' },
						{ const: 'code', type: 'string' },
						{ const: 'equation', type: 'string' },
						{ const: 'divider', type: 'string' },
						{ const: 'breadcrumb', type: 'string' },
						{ const: 'tab', type: 'string' },
						{ const: 'table_of_contents', type: 'string' },
						{ const: 'link_to_page', type: 'string' },
						{ const: 'table_row', type: 'string' },
						{ const: 'heading_1', type: 'string' },
						{ const: 'heading_2', type: 'string' },
						{ const: 'heading_3', type: 'string' },
						{ const: 'heading_4', type: 'string' },
						{ const: 'paragraph', type: 'string' },
						{ const: 'bulleted_list_item', type: 'string' },
						{ const: 'numbered_list_item', type: 'string' },
						{ const: 'quote', type: 'string' },
						{ const: 'to_do', type: 'string' },
						{ const: 'toggle', type: 'string' },
						{ const: 'template', type: 'string' },
						{ const: 'callout', type: 'string' },
						{ const: 'synced_block', type: 'string' },
						{ const: 'table', type: 'string' },
						{ const: 'column', type: 'string' },
					],
				},
				in_trash: { type: 'boolean' },
				bookmark: { $ref: 'updateMediaContentWithUrlAndCaptionRequest' },
				image: { $ref: 'updateMediaContentWithFileAndCaptionRequest' },
				video: { $ref: 'updateMediaContentWithFileAndCaptionRequest' },
				pdf: { $ref: 'updateMediaContentWithFileAndCaptionRequest' },
				file: { $ref: 'updateMediaContentWithFileNameAndCaptionRequest' },
				audio: { $ref: 'updateMediaContentWithFileAndCaptionRequest' },
				code: {
					additionalProperties: false,
					type: 'object',
					properties: {
						rich_text: {
							maxItems: 100,
							type: 'array',
							items: { $ref: 'richTextItemRequest' },
						},
						language: { $ref: 'languageRequest' },
						caption: {
							maxItems: 100,
							type: 'array',
							items: { $ref: 'richTextItemRequest' },
						},
					},
				},
				equation: { $ref: 'contentWithExpressionRequest' },
				divider: { $ref: 'emptyObject' },
				breadcrumb: { $ref: 'emptyObject' },
				tab: { $ref: 'emptyObject' },
				table_of_contents: {
					additionalProperties: false,
					type: 'object',
					properties: { color: { $ref: 'apiColor' } },
				},
				link_to_page: {
					anyOf: [
						{
							required: ['page_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								page_id: { $ref: 'idRequest' },
								type: { const: 'page_id', type: 'string' },
							},
						},
						{
							required: ['database_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								database_id: { $ref: 'idRequest' },
								type: { const: 'database_id', type: 'string' },
							},
						},
						{
							required: ['comment_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								comment_id: { $ref: 'idRequest' },
								type: { const: 'comment_id', type: 'string' },
							},
						},
					],
				},
				table_row: { $ref: 'contentWithTableRowRequest' },
				heading_1: { $ref: 'headerContentWithRichTextAndColorRequest' },
				heading_2: { $ref: 'headerContentWithRichTextAndColorRequest' },
				heading_3: { $ref: 'headerContentWithRichTextAndColorRequest' },
				heading_4: { $ref: 'headerContentWithRichTextAndColorRequest' },
				paragraph: { $ref: 'contentWithRichTextColorAndIconUpdateRequest' },
				bulleted_list_item: { $ref: 'contentWithRichTextAndColorRequest' },
				numbered_list_item: { $ref: 'contentWithRichTextAndColorRequest' },
				quote: { $ref: 'contentWithRichTextAndColorRequest' },
				to_do: {
					type: 'object',
					properties: {
						rich_text: {
							maxItems: 100,
							type: 'array',
							items: { $ref: 'richTextItemRequest' },
						},
						checked: { type: 'boolean' },
						color: { $ref: 'apiColor' },
					},
				},
				toggle: { $ref: 'contentWithRichTextAndColorRequest' },
				template: { $ref: 'contentWithRichTextRequest' },
				callout: {
					type: 'object',
					properties: {
						rich_text: {
							maxItems: 100,
							type: 'array',
							items: { $ref: 'richTextItemRequest' },
						},
						icon: { $ref: 'pageIconRequest' },
						color: { $ref: 'apiColor' },
					},
				},
				synced_block: {
					required: ['synced_from'],
					additionalProperties: false,
					type: 'object',
					properties: {
						synced_from: {
							required: ['block_id'],
							additionalProperties: false,
							nullable: true,
							type: 'object',
							properties: {
								block_id: { $ref: 'idRequest' },
								type: { const: 'block_id', type: 'string' },
							},
						},
					},
				},
				table: {
					additionalProperties: false,
					type: 'object',
					properties: {
						has_column_header: { type: 'boolean' },
						has_row_header: { type: 'boolean' },
					},
				},
				column: {
					additionalProperties: false,
					type: 'object',
					properties: {
						width_ratio: {
							description:
								'Ratio between 0 and 1 of the width of this column relative to all columns in the list. If not provided, uses an equal width.',
							type: 'number',
						},
					},
				},
			},
			required: ['block_id'],
		},
		output: {
			anyOf: [
				{ $ref: 'partialBlockObjectResponse' },
				{ $ref: 'blockObjectResponse' },
			],
		},
		persist: 'blocks',
	}),
	'customEmojis.list': () => ({
		id: 'customEmojis.list',
		method: 'GET',
		path: '/v1/custom_emojis',
		request: 'none',
		fields: [
			['start_cursor', 'query', 'start_cursor'],
			['page_size', 'query', 'page_size'],
			['name', 'query', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				start_cursor: {
					description:
						'If supplied, this endpoint will return a page of results starting after the cursor provided. If not supplied, this endpoint will return the first page of results.',
					type: 'string',
				},
				page_size: {
					description:
						'The number of items from the full list desired in the response. Maximum: 100',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
				name: {
					description:
						'If supplied, filters custom emojis by exact name match. Useful for resolving a custom emoji name to its ID.',
					type: 'string',
				},
			},
			required: [],
		},
		output: {
			required: ['object', 'type', 'results', 'has_more', 'next_cursor'],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { description: 'Always `list`', const: 'list', type: 'string' },
				type: {
					description: 'Always `custom_emoji`',
					const: 'custom_emoji',
					type: 'string',
				},
				results: {
					description: 'The list of custom emojis.',
					maxItems: 100,
					type: 'array',
					items: { $ref: 'customEmojiResponse' },
				},
				has_more: {
					description: 'Whether there are more results available.',
					type: 'boolean',
				},
				next_cursor: {
					description:
						'The cursor to use for the next page of results, or null if there are no more results.',
					oneOf: [{ $ref: 'idResponse' }, { type: 'null' }],
				},
			},
		},
	}),
	'databases.create': () => ({
		id: 'databases.create',
		method: 'POST',
		path: '/v1/databases',
		request: 'json',
		fields: [
			['parent', 'body', 'parent'],
			['title', 'body', 'title'],
			['description', 'body', 'description'],
			['is_inline', 'body', 'is_inline'],
			['initial_data_source', 'body', 'initial_data_source'],
			['database_type', 'body', 'database_type'],
			['icon', 'body', 'icon'],
			['cover', 'body', 'cover'],
			['show_data_source_title', 'body', 'show_data_source_title'],
		],
		input: {
			type: 'object',
			properties: {
				parent: {
					description:
						'The parent page or workspace where the database will be created.',
					allOf: [
						{
							required: ['type'],
							type: 'object',
							properties: {
								type: {
									description: 'The type of parent.',
									enum: ['page_id', 'workspace'],
									type: 'string',
								},
							},
						},
						{
							oneOf: [
								{
									required: ['type', 'page_id'],
									type: 'object',
									properties: {
										type: {
											description: 'Always `page_id`',
											const: 'page_id',
											type: 'string',
										},
										page_id: { $ref: 'idRequest' },
									},
								},
								{
									required: ['type', 'workspace'],
									type: 'object',
									properties: {
										type: {
											description: 'Always `workspace`',
											const: 'workspace',
											type: 'string',
										},
										workspace: {
											description: 'Always `true`',
											const: true,
											type: 'boolean',
										},
									},
								},
							],
						},
					],
				},
				title: {
					description: 'The title of the database.',
					maxItems: 100,
					type: 'array',
					items: { $ref: 'richTextItemRequest' },
				},
				description: {
					description: 'The description of the database.',
					maxItems: 100,
					type: 'array',
					items: { $ref: 'richTextItemRequest' },
				},
				is_inline: {
					description:
						'Whether the database should be displayed inline in the parent page. Defaults to false.',
					type: 'boolean',
				},
				initial_data_source: {
					description: 'Initial data source configuration for the database.',
					$ref: 'initialDataSourceRequest',
				},
				database_type: {
					description:
						"Create a typed database with Notion's canonical schema. One of `tasks`, `projects`, or `skills`. Cannot be combined with `initial_data_source`. When `title` is omitted, the database is named after the type.",
					enum: ['tasks', 'projects', 'skills'],
					type: 'string',
				},
				icon: {
					description: 'The icon for the database.',
					$ref: 'pageIconRequest',
				},
				cover: {
					description: 'The cover image for the database.',
					$ref: 'pageCoverRequest',
				},
				show_data_source_title: {
					description:
						"Whether to show the data source title above the database's views. Matches the Show data source title toggle in the Notion app. Defaults to true. Full-page databases with one data source don't show this title.",
					type: 'boolean',
				},
			},
			required: ['parent'],
		},
		output: {
			oneOf: [
				{ $ref: 'partialDatabaseObjectResponse' },
				{ $ref: 'databaseObjectResponse' },
			],
		},
		persist: 'databases',
	}),
	'databases.update': () => ({
		id: 'databases.update',
		method: 'PATCH',
		path: '/v1/databases/{database_id}',
		request: 'json',
		fields: [
			['database_id', 'path', 'database_id'],
			['parent', 'body', 'parent'],
			['title', 'body', 'title'],
			['description', 'body', 'description'],
			['is_inline', 'body', 'is_inline'],
			['icon', 'body', 'icon'],
			['cover', 'body', 'cover'],
			['in_trash', 'body', 'in_trash'],
			['is_locked', 'body', 'is_locked'],
			['show_data_source_title', 'body', 'show_data_source_title'],
		],
		input: {
			type: 'object',
			properties: {
				database_id: {
					description:
						'ID of a Notion database, a container for one or more data sources.',
					$ref: 'idRequest',
				},
				parent: {
					description:
						'The parent page or workspace to move the database to. If not provided, the database will not be moved.',
					allOf: [
						{
							required: ['type'],
							type: 'object',
							properties: {
								type: {
									description: 'The type of parent.',
									enum: ['page_id', 'workspace'],
									type: 'string',
								},
							},
						},
						{
							oneOf: [
								{
									required: ['type', 'page_id'],
									type: 'object',
									properties: {
										type: {
											description: 'Always `page_id`',
											const: 'page_id',
											type: 'string',
										},
										page_id: { $ref: 'idRequest' },
									},
								},
								{
									required: ['type', 'workspace'],
									type: 'object',
									properties: {
										type: {
											description: 'Always `workspace`',
											const: 'workspace',
											type: 'string',
										},
										workspace: {
											description: 'Always `true`',
											const: true,
											type: 'boolean',
										},
									},
								},
							],
						},
					],
				},
				title: {
					description:
						'The updated title of the database, if any. If not provided, the title will not be updated.',
					maxItems: 100,
					type: 'array',
					items: { $ref: 'richTextItemRequest' },
				},
				description: {
					description:
						'The updated description of the database, if any. If not provided, the description will not be updated.',
					maxItems: 100,
					type: 'array',
					items: { $ref: 'richTextItemRequest' },
				},
				is_inline: {
					description:
						'Whether the database should be displayed inline in the parent page. If not provided, the inline status will not be updated.',
					type: 'boolean',
				},
				icon: {
					description:
						'The updated icon for the database, if any. If not provided, the icon will not be updated.',
					$ref: 'pageIconRequest',
				},
				cover: {
					description:
						'The updated cover image for the database, if any. If not provided, the cover will not be updated.',
					$ref: 'pageCoverRequest',
				},
				in_trash: {
					description:
						'Whether the database should be moved to or from the trash. If not provided, the trash status will not be updated.',
					type: 'boolean',
				},
				is_locked: {
					description:
						'Whether the database should be locked from editing in the Notion app UI. If not provided, the locked state will not be updated.',
					type: 'boolean',
				},
				show_data_source_title: {
					description:
						"Whether to show the data source title above the database's views. Matches the Show data source title toggle in the Notion app. If not provided, the setting will not be updated.",
					type: 'boolean',
				},
			},
			required: ['database_id'],
		},
		output: {
			oneOf: [
				{ $ref: 'partialDatabaseObjectResponse' },
				{ $ref: 'databaseObjectResponse' },
			],
		},
		persist: 'databases',
	}),
	'fileUploads.complete': () => ({
		id: 'fileUploads.complete',
		method: 'POST',
		path: '/v1/file_uploads/{file_upload_id}/complete',
		request: 'none',
		fields: [['file_upload_id', 'path', 'file_upload_id']],
		input: {
			type: 'object',
			properties: {
				file_upload_id: {
					description: 'Identifier for a Notion file upload object.',
					$ref: 'idRequest',
				},
			},
			required: ['file_upload_id'],
		},
		output: { $ref: 'fileUploadObjectResponse' },
	}),
	'fileUploads.create': () => ({
		id: 'fileUploads.create',
		method: 'POST',
		path: '/v1/file_uploads',
		request: 'json',
		fields: [
			['mode', 'body', 'mode'],
			['filename', 'body', 'filename'],
			['content_type', 'body', 'content_type'],
			['number_of_parts', 'body', 'number_of_parts'],
			['external_url', 'body', 'external_url'],
		],
		input: {
			type: 'object',
			properties: {
				mode: {
					description:
						'How the file is sent. Defaults to single_part. Use multi_part for files larger than 20 MiB or external_url for a temporary public HTTPS URL.',
					enum: ['single_part', 'multi_part', 'external_url'],
					type: 'string',
				},
				filename: {
					description:
						'The filename. Required for multi_part and external_url uploads. Include an extension or provide content_type so one can be inferred.',
					type: 'string',
				},
				content_type: {
					description:
						'The MIME type. It must match the uploaded file and any filename extension.',
					type: 'string',
				},
				number_of_parts: {
					description:
						'The number of parts in a multi_part upload. Required only for multi_part uploads. This must match the number of uploaded parts and the final part_number sent.',
					minimum: 1,
					maximum: 10000,
					type: 'integer',
				},
				external_url: {
					description:
						'A public HTTPS URL to import. Required only for external_url uploads.',
					type: 'string',
				},
			},
			required: [],
		},
		output: { $ref: 'fileUploadObjectResponse' },
	}),
	'fileUploads.get': () => ({
		id: 'fileUploads.get',
		method: 'GET',
		path: '/v1/file_uploads/{file_upload_id}',
		request: 'none',
		fields: [['file_upload_id', 'path', 'file_upload_id']],
		input: {
			type: 'object',
			properties: {
				file_upload_id: {
					description: 'Identifier for a Notion file upload object.',
					$ref: 'idRequest',
				},
			},
			required: ['file_upload_id'],
		},
		output: { $ref: 'fileUploadObjectResponse' },
	}),
	'fileUploads.list': () => ({
		id: 'fileUploads.list',
		method: 'GET',
		path: '/v1/file_uploads',
		request: 'none',
		fields: [
			['status', 'query', 'status'],
			['start_cursor', 'query', 'start_cursor'],
			['page_size', 'query', 'page_size'],
		],
		input: {
			type: 'object',
			properties: {
				status: {
					description:
						'If supplied, the endpoint will return file uploads with the specified status.',
					enum: ['pending', 'uploaded', 'expired', 'failed'],
					type: 'string',
				},
				start_cursor: {
					description:
						'If supplied, this endpoint will return a page of results starting after the cursor provided. If not supplied, this endpoint will return the first page of results.',
					type: 'string',
				},
				page_size: {
					description:
						'The number of items from the full list desired in the response. Maximum: 100',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
			},
			required: [],
		},
		output: {
			required: [
				'object',
				'next_cursor',
				'has_more',
				'results',
				'type',
				'file_upload',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { description: 'Always `list`', const: 'list', type: 'string' },
				next_cursor: { oneOf: [{ $ref: 'idResponse' }, { type: 'null' }] },
				has_more: { type: 'boolean' },
				results: { type: 'array', items: { $ref: 'fileUploadObjectResponse' } },
				type: {
					description: 'Always `file_upload`',
					const: 'file_upload',
					type: 'string',
				},
				file_upload: { $ref: 'emptyObject' },
				request_status: { $ref: 'requestStatusResponse' },
			},
		},
	}),
	'fileUploads.send': () => ({
		id: 'fileUploads.send',
		method: 'POST',
		path: '/v1/file_uploads/{file_upload_id}/send',
		request: 'multipart',
		fields: [
			['file_upload_id', 'path', 'file_upload_id'],
			['file', 'form', 'file'],
			['part_number', 'form', 'part_number'],
		],
		input: {
			type: 'object',
			properties: {
				file_upload_id: {
					description: 'Identifier for a Notion file upload object.',
					$ref: 'idRequest',
				},
				file: {
					format: 'binary',
					description:
						"The raw binary file contents to upload. The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}. Its content type must match the file upload's.",
				},
				part_number: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 1000 },
						{ type: 'string', pattern: '^[0-9]+$' },
					],
					description:
						'For a multi_part upload, which part this is (1 to 1,000).',
				},
			},
			required: ['file', 'file_upload_id'],
		},
		output: { $ref: 'fileUploadObjectResponse' },
	}),
	'meetingNotes.create': () => ({
		id: 'meetingNotes.create',
		method: 'POST',
		path: '/v1/blocks/meeting_notes',
		request: 'json',
		fields: [
			['title', 'body', 'title'],
			['language', 'body', 'language'],
			['options', 'body', 'options'],
			['source', 'body', 'source'],
			['parent', 'body', 'parent'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					description: 'Title for the meeting note.',
					maxLength: 2000,
					type: 'string',
				},
				language: {
					description:
						'Language hint for transcription. Defaults to automatic detection.',
					enum: [
						'auto',
						'en',
						'zh-CN',
						'zh-TW',
						'es',
						'fr',
						'de',
						'ja',
						'ko',
						'pt',
						'ru',
						'th',
						'vi',
						'id',
						'da',
						'fi',
						'no',
						'nl',
						'it',
						'sv',
						'ar',
						'he',
						'pl',
					],
					type: 'string',
				},
				options: {
					description: 'Optional processing settings.',
					additionalProperties: false,
					type: 'object',
					properties: {
						kickoff_summary: {
							description:
								'Whether to start summary generation after transcription.',
							type: 'boolean',
						},
					},
				},
				source: {
					anyOf: [
						{
							description: 'Audio or video source for the meeting note.',
							required: ['type', 'file_upload_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description: 'Always "file_upload".',
									const: 'file_upload',
									type: 'string',
								},
								file_upload_id: {
									description: 'ID of a completed public API file upload.',
									$ref: 'idRequest',
								},
							},
						},
						{
							description: 'Audio or video source for the meeting note.',
							required: ['type', 'block_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description: 'Always "block".',
									const: 'block',
									type: 'string',
								},
								block_id: {
									description: 'ID of an existing audio, video, or file block.',
									$ref: 'idRequest',
								},
							},
						},
					],
				},
				parent: {
					anyOf: [
						{
							description: 'Parent page for the new meeting note.',
							required: ['type', 'page_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description: 'Always "page_id".',
									const: 'page_id',
									type: 'string',
								},
								page_id: {
									description:
										'Page ID where the meeting note should be created. Required for file_upload sources.',
									$ref: 'idRequest',
								},
							},
						},
						{ description: 'Not accepted for block sources.' },
					],
				},
			},
			required: ['source'],
		},
		output: {
			oneOf: [
				{
					required: ['object', 'id'],
					additionalProperties: false,
					type: 'object',
					properties: {
						object: {
							description: 'Always "block".',
							const: 'block',
							type: 'string',
						},
						id: {
							description: 'The ID of the meeting note block.',
							$ref: 'idResponse',
						},
					},
				},
				{
					required: [
						'object',
						'id',
						'type',
						'meeting_notes',
						'created_time',
						'last_edited_time',
						'created_by',
						'last_edited_by',
						'has_children',
						'in_trash',
					],
					additionalProperties: false,
					type: 'object',
					properties: {
						object: {
							description: 'Always "block".',
							const: 'block',
							type: 'string',
						},
						id: {
							description: 'The ID of the meeting note block.',
							$ref: 'idResponse',
						},
						type: {
							description: 'Always "meeting_notes".',
							const: 'meeting_notes',
							type: 'string',
						},
						meeting_notes: {
							description: 'Meeting note content fields.',
							required: ['is_full_page'],
							additionalProperties: false,
							type: 'object',
							properties: {
								is_full_page: {
									description: 'Whether this is a full-page meeting note.',
									type: 'boolean',
								},
								title: {
									description: 'Title of the meeting note as rich text.',
									maxItems: 100,
									type: 'array',
									items: { $ref: 'richTextItemResponse' },
								},
								status: {
									description:
										'Current processing status of the meeting note transcription.',
									enum: [
										'transcription_not_started',
										'transcription_paused',
										'transcription_in_progress',
										'transcription_failed',
										'summary_in_progress',
										'notes_ready',
									],
									type: 'string',
								},
								children: {
									description:
										'Block IDs for each tab (summary, notes, transcript).',
									additionalProperties: false,
									type: 'object',
									properties: {
										summary_block_id: {
											description: 'Block ID of the AI summary tab.',
											$ref: 'idResponse',
										},
										notes_block_id: {
											description: 'Block ID of the meeting notes tab.',
											$ref: 'idResponse',
										},
										transcript_block_id: {
											description: 'Block ID of the transcript tab.',
											$ref: 'idResponse',
										},
									},
								},
								calendar_event: {
									description:
										'Calendar event metadata associated with this meeting note.',
									required: ['start_time', 'end_time'],
									additionalProperties: false,
									type: 'object',
									properties: {
										start_time: {
											description: 'ISO-8601 start time of the calendar event.',
											type: 'string',
										},
										end_time: {
											description: 'ISO-8601 end time of the calendar event.',
											type: 'string',
										},
										event_id: {
											description:
												'ID of the calendar event, as returned by the calendar tools.',
											type: 'string',
										},
										attendees: {
											description: 'List of attendee user IDs.',
											maxItems: 100,
											type: 'array',
											items: { $ref: 'idResponse' },
										},
									},
								},
								recording: {
									description: 'Start and end times of the actual recording.',
									additionalProperties: false,
									type: 'object',
									properties: {
										start_time: {
											description:
												'ISO-8601 timestamp when the recording started.',
											type: 'string',
										},
										end_time: {
											description:
												'ISO-8601 timestamp when the recording ended.',
											type: 'string',
										},
									},
								},
							},
						},
						created_time: {
							description:
								'ISO-8601 timestamp when this meeting note was created.',
							type: 'string',
						},
						last_edited_time: {
							description:
								'ISO-8601 timestamp when this meeting note was last edited.',
							type: 'string',
						},
						created_by: {
							description: 'User who created this meeting note.',
							$ref: 'partialUserObjectResponse',
						},
						last_edited_by: {
							description: 'User who last edited this meeting note.',
							$ref: 'partialUserObjectResponse',
						},
						has_children: {
							description: 'Whether this block has child blocks.',
							type: 'boolean',
						},
						in_trash: {
							description: 'Whether this meeting note is in the trash.',
							type: 'boolean',
						},
					},
				},
			],
		},
		persist: 'blocks',
	}),
};
