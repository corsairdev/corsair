// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData5: Record<string, () => unknown> = {
	'agentAutomations.listRepoAutomations': () => ({
		id: 'agentAutomations.listRepoAutomations',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automations',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['type', 'query', 'type'],
			['tag_id', 'query', 'tag_id'],
			['is_tag_membership_included', 'query', 'is_tag_membership_included'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description: 'The page number of the results to fetch.',
				},
				per_page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'The number of results per page (max 100).',
				},
				type: {
					type: 'string',
					enum: ['personal', 'shared'],
					description:
						'Filter automations by type. `personal` returns automations owned by their creator, `shared` returns automations owned by the repository. Omit to return both.',
				},
				tag_id: {
					type: 'string',
					description:
						'Filter automations by one active tag ID. Tag membership fields are included. Authorization and tag filtering precede totals and pagination. Omit to include both tagged and untagged automations. Names and special Untagged values are not supported.',
				},
				is_tag_membership_included: {
					type: 'boolean',
					description:
						'Opt into tag membership fields: tag_ids, unavailable_tag_ids and tag_membership_version. Unavailable tag storage or policy returns an error, not an empty membership. Omit to preserve the legacy response.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			description:
				'A page of automations for a repository and the complete filtered result count.',
			required: ['automations', 'total_count'],
			properties: {
				automations: {
					type: 'array',
					description: 'List of automations in the repository',
					items: {
						type: 'object',
						description:
							'A summary representation of an automation (used in list responses).',
						required: ['id', 'name', 'created_at', 'updated_at', 'created_by'],
						properties: {
							tools: {
								type: 'array',
								description:
									'The tools available to the automation. Omitted when no tools are configured.',
								items: { type: 'string' },
							},
							id: {
								type: 'string',
								description: 'The unique identifier of the automation.',
							},
							tag_ids: {
								type: 'array',
								description:
									'Active tag IDs when tag membership fields are included. Empty means no active tags, not necessarily no stored references; unavailable_tag_ids lists the others. Absent means membership was not requested or is unavailable in a legacy response.',
								uniqueItems: true,
								items: { type: 'string' },
							},
							unavailable_tag_ids: {
								type: 'array',
								description:
									'Stored IDs with no active same-scope catalog entry, returned alongside tag_ids. They count toward the one-group limit and can be explicitly detached. No names or other catalog metadata are returned. Absent means membership was not requested or is unavailable in a legacy response.',
								uniqueItems: true,
								items: { type: 'string' },
							},
							tag_membership_version: {
								type: 'string',
								description:
									'Opaque membership version accompanying tag_ids. Catalog changes can change active IDs without changing this token.',
							},
							name: {
								type: 'string',
								description: 'The name of the automation.',
							},
							enabled: {
								type: 'boolean',
								description: 'Whether the automation is currently enabled.',
							},
							type: {
								type: 'string',
								description:
									'The type of automation. `personal` keeps it private to its creator and its runs act as that user. `shared` makes it belong to the repository, visible to anyone with read access to the repository, and its runs act as the Copilot app rather than as a person.',
								enum: ['personal', 'shared'],
							},
							require_actor_write_permission: {
								type: 'boolean',
								description:
									"When true, event-triggered runs require the event actor to have repo write permission, even when the org's allow_read_access_triggers policy is enabled. Does not apply to interval-scheduled runs, which always run as the automation owner.",
							},
							model: {
								type: 'string',
								description:
									'The model override for sessions triggered by this automation. Absent when the platform selects the model.',
							},
							reasoning_effort: {
								type: 'string',
								description:
									"The reasoning effort override for sessions triggered by this automation. Absent when the model's default is used.",
							},
							triggers: {
								type: 'object',
								description: 'Trigger configuration for the automation.',
								additionalProperties: false,
								properties: {
									interval: {
										type: 'object',
										required: ['cadence'],
										additionalProperties: false,
										properties: {
											cadence: {
												type: 'array',
												description:
													'One or more schedules on which the Automation runs.',
												minItems: 1,
												uniqueItems: true,
												items: {
													type: 'string',
													enum: ['hourly', 'daily', 'weekly'],
												},
											},
											hour_utc: {
												type: 'integer',
												description:
													'UTC hour anchor (0 through 23) for daily and weekly schedules. Omitted daily and weekly values default to `0` (midnight UTC).',
												minimum: 0,
												maximum: 23,
											},
											day_of_week: {
												type: 'integer',
												description:
													'UTC weekday anchor for weekly schedules, where `0` is Sunday and `6` is Saturday. Omitted weekly values default to Monday (`1`).',
												minimum: 0,
												maximum: 6,
											},
											minute_utc: {
												type: 'integer',
												description:
													'UTC minute anchor for daily and weekly schedules. Omitted daily and weekly values default to `0`. Must be omitted whenever `cadence` includes `hourly`.',
												enum: [0, 15, 30, 45],
											},
											write_scope: {
												type: 'string',
												description:
													'Has no effect: scheduled runs can change any resource in the repository, and an organization or repository policy requiring trigger-scoped writes does not apply to them.',
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									issue_opened: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									issue_labeled: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											labels: {
												type: 'array',
												description:
													'Label names matched case-insensitively against the label added by the event. Omit or use an empty array to match every added label.',
												uniqueItems: true,
												items: { type: 'string' },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									workflow_run: {
										type: 'object',
										required: ['workflows', 'conclusions'],
										additionalProperties: false,
										properties: {
											workflows: {
												type: 'array',
												description:
													'Workflow names matched against the name in each workflow YAML file.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											conclusions: {
												type: 'array',
												description:
													'Workflow conclusions to match. The current trigger supports failure.',
												minItems: 1,
												maxItems: 1,
												items: { type: 'string', enum: ['failure'] },
											},
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_opened: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_synchronize: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_merged: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									issue_comment: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											body_substring: {
												type: 'string',
												description:
													'A case-insensitive substring matched against the event body.',
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_comment: {
										type: 'object',
										required: ['comment_types'],
										additionalProperties: false,
										properties: {
											comment_types: {
												type: 'array',
												description:
													'Pull request conversation and inline review comment types to match.',
												minItems: 1,
												maxItems: 2,
												uniqueItems: true,
												items: {
													type: 'string',
													enum: ['timeline_comment', 'review_comment'],
												},
											},
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											body_substring: {
												type: 'string',
												description:
													'A case-insensitive substring matched against the event body.',
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									discussion_opened: {
										type: 'object',
										additionalProperties: false,
										properties: {
											categories: {
												type: 'array',
												description:
													'Discussion category names matched case-insensitively.',
												minItems: 1,
												uniqueItems: true,
												items: { type: 'string' },
											},
											body_substring: {
												type: 'string',
												description:
													'A case-insensitive substring matched against the event body.',
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									discussion_updated: {
										type: 'object',
										additionalProperties: false,
										properties: {
											categories: {
												type: 'array',
												description:
													'Discussion category names matched case-insensitively.',
												minItems: 1,
												uniqueItems: true,
												items: { type: 'string' },
											},
											body_substring: {
												type: 'string',
												description:
													'A case-insensitive substring matched against the event body.',
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									discussion_comment: {
										type: 'object',
										additionalProperties: false,
										properties: {
											comment_types: {
												type: 'array',
												description:
													'Top-level discussion comments and replies to match. Omit to match both.',
												minItems: 1,
												maxItems: 2,
												uniqueItems: true,
												items: { type: 'string', enum: ['comment', 'reply'] },
											},
											categories: {
												type: 'array',
												description:
													'Discussion category names matched case-insensitively.',
												minItems: 1,
												uniqueItems: true,
												items: { type: 'string' },
											},
											body_substring: {
												type: 'string',
												description:
													'A case-insensitive substring matched against the event body.',
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									issue_assigned: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											assignees: {
												type: 'array',
												description:
													'Affected assignee logins matched case-insensitively.',
												minItems: 1,
												uniqueItems: true,
												items: { type: 'string' },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_assigned: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											assignees: {
												type: 'array',
												description:
													'Affected assignee logins matched case-insensitively.',
												minItems: 1,
												uniqueItems: true,
												items: { type: 'string' },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									sub_issue_added: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_ready_for_review: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_labeled: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											labels: {
												type: 'array',
												description:
													'Label names matched case-insensitively against the label added by the event. Omit or use an empty array to match every added label.',
												uniqueItems: true,
												items: { type: 'string' },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_merge_conflict: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_review_submitted: {
										type: 'object',
										required: ['states'],
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											states: {
												type: 'array',
												description: 'Submitted review states to match.',
												minItems: 1,
												maxItems: 3,
												uniqueItems: true,
												items: {
													type: 'string',
													enum: ['approved', 'changes_requested', 'commented'],
												},
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_review_requested: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									issue_closed: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									issue_reopened: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_closed: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_reopened: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_converted_to_draft: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_review_dismissed: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_review_thread_resolved: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									pull_request_review_thread_unresolved: {
										type: 'object',
										additionalProperties: false,
										properties: {
											query: {
												type: 'string',
												description:
													'A GitHub issue or pull request search query.',
												minLength: 1,
											},
											paths: {
												type: 'array',
												description: 'Gitignore-style changed-file path globs.',
												minItems: 1,
												items: { type: 'string', minLength: 1 },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									automation_completed: {
										type: 'object',
										required: ['automation_ids'],
										additionalProperties: false,
										properties: {
											automation_ids: {
												type: 'array',
												description:
													'Upstream Automation IDs in the same repository.',
												minItems: 1,
												maxItems: 3,
												uniqueItems: true,
												items: { type: 'string' },
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									automation_failed: {
										type: 'object',
										required: ['automation_ids'],
										additionalProperties: false,
										properties: {
											automation_ids: {
												type: 'array',
												description:
													"Upstream Automation IDs in the same repository. An Automation cannot list itself, and a user-owned Automation can only be listed by its creator's user-owned Automations.",
												minItems: 1,
												maxItems: 3,
												uniqueItems: true,
												items: { type: 'string' },
											},
											reasons: {
												type: 'array',
												description:
													'Failure reasons to match. Omit to match only reported failures.',
												minItems: 1,
												maxItems: 3,
												uniqueItems: true,
												items: {
													type: 'string',
													enum: ['reported', 'crashed', 'timed_out'],
												},
											},
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									code_scanning_alert: {
										type: 'object',
										description:
											'Runs on the default branch when a security alert of this kind is created in the repository. These are system events without an issue, pull request, or human actor, and cannot be run manually.',
										additionalProperties: false,
										properties: {
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									secret_scanning_alert: {
										type: 'object',
										description:
											'Runs on the default branch when a security alert of this kind is created in the repository. These are system events without an issue, pull request, or human actor, and cannot be run manually.',
										additionalProperties: false,
										properties: {
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
									dependabot_alert: {
										type: 'object',
										description:
											'Runs on the default branch when a security alert of this kind is created in the repository. These are system events without an issue, pull request, or human actor, and cannot be run manually.',
										additionalProperties: false,
										properties: {
											write_scope: {
												type: 'string',
												description:
													"Sets the write scope for this trigger's runs. Omit to inherit the automation's effective scope (default `trigger`). Organization or repository policy may restrict the effective scope to `trigger`. Explicitly setting `repository` on create or edit returns 422 when policy validation is enabled and that policy applies.",
												enum: ['trigger', 'repository'],
											},
											allow_copilot_triggers: {
												type: 'boolean',
												description:
													'When true, events Copilot creates, including from other automations and Copilot sessions, can start this automation through this trigger. Defaults to false. The Copilot coding agent app cannot turn it on: creating a trigger with true, or changing it from false to true, returns 422.',
											},
										},
									},
								},
							},
							created_at: {
								type: 'string',
								format: 'date-time',
								description: 'When the automation was created.',
							},
							updated_at: {
								type: 'string',
								format: 'date-time',
								description: 'When the automation was last updated.',
							},
							created_by: {
								type: 'object',
								description: 'A GitHub user',
								properties: {
									id: {
										type: 'integer',
										format: 'int64',
										description: 'The unique identifier of the user',
									},
								},
							},
						},
					},
				},
				total_count: {
					type: 'integer',
					format: 'int32',
					description:
						'Total count of caller-visible automations matching the supplied filters (across all pages)',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.updateRepoAutomationTag': () => ({
		id: 'agentAutomations.updateRepoAutomationTag',
		method: 'PATCH',
		path: '/agents/repos/{owner}/{repo}/automation-tags/{tag_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tag_id', 'path', 'tag_id'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['expected_tag_version', 'body', 'expected_tag_version'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				tag_id: {
					type: 'string',
					minLength: 1,
					description:
						'Stable opaque tag ID in the repository authoring scope, not a display name.',
				},
				name: { type: 'string', description: 'Replacement display name.' },
				description: {
					type: 'string',
					description:
						'Replacement description. An empty string clears the description.',
				},
				expected_tag_version: {
					type: 'string',
					description:
						"The version from the caller's tag read, copied unchanged. Missing versions return 422; empty or stale versions return 409 without a write.",
				},
			},
			required: ['expected_tag_version', 'owner', 'repo', 'tag_id'],
		},
		output: {
			type: 'object',
			description:
				'An automation tag in a repository. Identity is stable; display names are not durable references.',
			required: [
				'id',
				'name',
				'description',
				'version',
				'created_at',
				'updated_at',
			],
			properties: {
				id: {
					type: 'string',
					description:
						'Stable opaque identity, unchanged by rename or deletion.',
				},
				name: {
					type: 'string',
					description: 'Mutable display name, not a lookup key.',
				},
				description: { type: 'string', description: 'Description of the tag.' },
				version: {
					type: 'string',
					description:
						'Opaque catalog version for a subsequent update or deletion.',
				},
				created_at: {
					type: 'string',
					format: 'date-time',
					description: 'Time the tag was created.',
				},
				updated_at: {
					type: 'string',
					format: 'date-time',
					description: 'Time the tag was last changed.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentMerge.deleteAgentMergeEnrollment': () => ({
		id: 'agentMerge.deleteAgentMergeEnrollment',
		method: 'DELETE',
		path: '/agents/repos/{owner}/{repo}/pulls/{pull_number}/agent-merge',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				pull_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request.',
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agentMerge.getAgentMergeEnrollment': () => ({
		id: 'agentMerge.getAgentMergeEnrollment',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/pulls/{pull_number}/agent-merge',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				pull_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request.',
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: {
			type: 'object',
			description:
				'The Agent Merge configuration for an enrolled pull request.',
			required: ['allowed_actions', 'created_at', 'updated_at', 'user'],
			additionalProperties: false,
			properties: {
				allowed_actions: {
					type: 'array',
					description:
						'The set of actions which Copilot may perform on the pull request.',
					minItems: 1,
					uniqueItems: true,
					items: {
						type: 'string',
						description:
							'An action that Agent Merge is explicitly allowed to perform.',
						enum: ['fix_ci', 'resolve_merge_conflicts'],
					},
				},
				created_at: {
					type: 'string',
					format: 'date-time',
					description:
						'Timestamp when the pull request was enrolled for Agent Merge.',
				},
				updated_at: {
					type: 'string',
					format: 'date-time',
					description:
						'Timestamp when the Agent Merge enrollment was last updated.',
				},
				user: {
					type: 'object',
					description:
						'The user who most recently enabled Agent Merge for the pull request',
					required: ['id'],
					additionalProperties: false,
					properties: {
						id: {
							type: 'integer',
							format: 'int64',
							description: 'The unique identifier of the user',
							minimum: 1,
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentMerge.putAgentMergeEnrollment': () => ({
		id: 'agentMerge.putAgentMergeEnrollment',
		method: 'PUT',
		path: '/agents/repos/{owner}/{repo}/pulls/{pull_number}/agent-merge',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['allowed_actions', 'body', 'allowed_actions'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				pull_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request.',
				},
				allowed_actions: {
					type: 'array',
					description:
						'The set of actions that Copilot may perform on the pull request.',
					minItems: 1,
					uniqueItems: true,
					items: {
						type: 'string',
						description:
							'An action that Agent Merge is explicitly allowed to perform.',
						enum: ['fix_ci', 'resolve_merge_conflicts'],
					},
				},
			},
			required: ['allowed_actions', 'owner', 'pull_number', 'repo'],
		},
		output: {
			type: 'object',
			description:
				'The Agent Merge configuration for an enrolled pull request.',
			required: ['allowed_actions', 'created_at', 'updated_at', 'user'],
			additionalProperties: false,
			properties: {
				allowed_actions: {
					type: 'array',
					description:
						'The set of actions which Copilot may perform on the pull request.',
					minItems: 1,
					uniqueItems: true,
					items: {
						type: 'string',
						description:
							'An action that Agent Merge is explicitly allowed to perform.',
						enum: ['fix_ci', 'resolve_merge_conflicts'],
					},
				},
				created_at: {
					type: 'string',
					format: 'date-time',
					description:
						'Timestamp when the pull request was enrolled for Agent Merge.',
				},
				updated_at: {
					type: 'string',
					format: 'date-time',
					description:
						'Timestamp when the Agent Merge enrollment was last updated.',
				},
				user: {
					type: 'object',
					description:
						'The user who most recently enabled Agent Merge for the pull request',
					required: ['id'],
					additionalProperties: false,
					properties: {
						id: {
							type: 'integer',
							format: 'int64',
							description: 'The unique identifier of the user',
							minimum: 1,
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentTasks.createTaskInRepo': () => ({
		id: 'agentTasks.createTaskInRepo',
		method: 'POST',
		path: '/agents/repos/{owner}/{repo}/tasks',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['prompt', 'body', 'prompt'],
			['model', 'body', 'model'],
			['custom_agent', 'body', 'custom_agent'],
			['create_pull_request', 'body', 'create_pull_request'],
			['base_ref', 'body', 'base_ref'],
			['head_ref', 'body', 'head_ref'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				prompt: {
					type: 'string',
					description: "The user's prompt for the agent",
				},
				model: {
					type: 'string',
					description:
						"The model to use for this task. The allowed models may change over time and depend on the user's GitHub Copilot plan and organization policies. Currently supported values: `claude-sonnet-4.6`, `claude-opus-4.6`, `gpt-5.2-codex`, `gpt-5.3-codex`, `gpt-5.4`, `claude-sonnet-4.5`, `claude-opus-4.5`",
				},
				custom_agent: {
					type: 'string',
					description:
						"Optional identifier for a custom agent to use for this task. Use the custom agent's filename without the extension - for example, for a `.github/agents/performance-optimizer.agent.md` custom agent, use `performance-optimizer`.",
				},
				create_pull_request: {
					type: 'boolean',
					description: 'Whether to create a PR.',
				},
				base_ref: { type: 'string', description: 'Base ref for new branch/PR' },
				head_ref: {
					type: 'string',
					description:
						'Head ref for existing branch/PR. If provided with `base_ref`, the agent looks up open PR context for `head_ref` targeting `base_ref` and commits to `head_ref` instead of creating a new branch.',
				},
			},
			required: ['owner', 'prompt', 'repo'],
		},
		output: {
			type: 'object',
			required: ['id', 'state', 'created_at'],
			properties: {
				id: { type: 'string', description: 'Unique task identifier' },
				url: { type: 'string', description: 'API URL for this task' },
				html_url: { type: 'string', description: 'Web URL for this task' },
				name: {
					type: 'string',
					description: 'Human-readable name derived from the task prompt',
				},
				creator: {
					description: 'The entity who created this task',
					oneOf: [
						{
							type: 'object',
							description: 'A GitHub user',
							properties: {
								id: {
									type: 'integer',
									format: 'int64',
									description: 'The unique identifier of the user',
								},
							},
						},
					],
				},
				creator_type: {
					type: 'string',
					description: 'Type of the task creator',
					enum: ['user', 'organization'],
				},
				user_collaborators: {
					type: 'array',
					description: 'User objects of collaborators on this task',
					items: {
						type: 'object',
						description: 'A GitHub user',
						properties: {
							id: {
								type: 'integer',
								format: 'int64',
								description: 'The unique identifier of the user',
							},
						},
					},
				},
				owner: {
					type: 'object',
					description: 'The owner of the repository',
					properties: {
						id: {
							type: 'integer',
							format: 'int64',
							description: 'The unique identifier of the user',
						},
					},
				},
				repository: {
					type: 'object',
					description: 'The repository this task belongs to',
					properties: {
						id: {
							type: 'integer',
							format: 'int64',
							description: 'The unique identifier of the repository',
						},
					},
				},
				state: {
					type: 'string',
					description:
						'Current state of the task, derived from its most recent session',
					enum: [
						'queued',
						'in_progress',
						'completed',
						'failed',
						'idle',
						'waiting_for_user',
						'timed_out',
						'cancelled',
					],
				},
				session_count: {
					type: 'integer',
					format: 'int32',
					description: 'Number of sessions in this task',
				},
				artifacts: {
					type: 'array',
					description: 'Resources created by this task (PRs, branches, etc.)',
					items: {
						type: 'object',
						description: 'A resource generated by the task',
						required: ['provider', 'type', 'data'],
						properties: {
							provider: {
								type: 'string',
								description: 'Provider namespace',
								enum: ['github'],
							},
							type: {
								type: 'string',
								description:
									'Type of artifact. Available Values: `pull`, `branch`.',
								enum: ['pull', 'branch'],
							},
							data: {
								description: 'Resource data (shape depends on type)',
								oneOf: [
									{
										type: 'object',
										description:
											'A GitHub resource (pull request, issue, etc.)',
										required: ['id'],
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'GitHub resource ID',
											},
											global_id: {
												type: 'string',
												description: 'GraphQL global ID',
											},
										},
									},
									{
										type: 'object',
										description: 'A Git branch reference',
										required: ['head_ref', 'base_ref'],
										properties: {
											head_ref: {
												type: 'string',
												description: 'Head branch name',
											},
											base_ref: {
												type: 'string',
												description: 'Base branch name',
											},
										},
									},
								],
							},
						},
					},
				},
				archived_at: {
					type: 'string',
					format: 'date-time',
					nullable: true,
					description:
						'Timestamp when the task was archived, null if not archived',
				},
				updated_at: {
					type: 'string',
					format: 'date-time',
					description: 'Timestamp of the most recent update',
				},
				created_at: {
					type: 'string',
					format: 'date-time',
					description: 'Timestamp when the task was created',
				},
				custom_agent: {
					type: 'object',
					description: 'Custom agent metadata associated with this task',
					properties: {
						id: {
							type: 'string',
							description:
								"The custom agent's filename without the extension - for example, `performance-optimizer` for a `.github/agents/performance-optimizer.agent.md` custom agent.",
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentTasks.getTaskById': () => ({
		id: 'agentTasks.getTaskById',
		method: 'GET',
		path: '/agents/tasks/{task_id}',
		request: 'none',
		response: 'json',
		fields: [['task_id', 'path', 'task_id']],
		input: {
			type: 'object',
			properties: {
				task_id: {
					type: 'string',
					description: 'The unique identifier of the task.',
				},
			},
			required: ['task_id'],
		},
		output: {
			allOf: [
				{
					type: 'object',
					required: ['id', 'state', 'created_at'],
					properties: {
						id: { type: 'string', description: 'Unique task identifier' },
						url: { type: 'string', description: 'API URL for this task' },
						html_url: { type: 'string', description: 'Web URL for this task' },
						name: {
							type: 'string',
							description: 'Human-readable name derived from the task prompt',
						},
						creator: {
							description: 'The entity who created this task',
							oneOf: [
								{
									type: 'object',
									description: 'A GitHub user',
									properties: {
										id: {
											type: 'integer',
											format: 'int64',
											description: 'The unique identifier of the user',
										},
									},
								},
							],
						},
						creator_type: {
							type: 'string',
							description: 'Type of the task creator',
							enum: ['user', 'organization'],
						},
						user_collaborators: {
							type: 'array',
							description: 'User objects of collaborators on this task',
							items: {
								type: 'object',
								description: 'A GitHub user',
								properties: {
									id: {
										type: 'integer',
										format: 'int64',
										description: 'The unique identifier of the user',
									},
								},
							},
						},
						owner: {
							type: 'object',
							description: 'The owner of the repository',
							properties: {
								id: {
									type: 'integer',
									format: 'int64',
									description: 'The unique identifier of the user',
								},
							},
						},
						repository: {
							type: 'object',
							description: 'The repository this task belongs to',
							properties: {
								id: {
									type: 'integer',
									format: 'int64',
									description: 'The unique identifier of the repository',
								},
							},
						},
						state: {
							type: 'string',
							description:
								'Current state of the task, derived from its most recent session',
							enum: [
								'queued',
								'in_progress',
								'completed',
								'failed',
								'idle',
								'waiting_for_user',
								'timed_out',
								'cancelled',
							],
						},
						session_count: {
							type: 'integer',
							format: 'int32',
							description: 'Number of sessions in this task',
						},
						artifacts: {
							type: 'array',
							description:
								'Resources created by this task (PRs, branches, etc.)',
							items: {
								type: 'object',
								description: 'A resource generated by the task',
								required: ['provider', 'type', 'data'],
								properties: {
									provider: {
										type: 'string',
										description: 'Provider namespace',
										enum: ['github'],
									},
									type: {
										type: 'string',
										description:
											'Type of artifact. Available Values: `pull`, `branch`.',
										enum: ['pull', 'branch'],
									},
									data: {
										description: 'Resource data (shape depends on type)',
										oneOf: [
											{
												type: 'object',
												description:
													'A GitHub resource (pull request, issue, etc.)',
												required: ['id'],
												properties: {
													id: {
														type: 'integer',
														format: 'int64',
														description: 'GitHub resource ID',
													},
													global_id: {
														type: 'string',
														description: 'GraphQL global ID',
													},
												},
											},
											{
												type: 'object',
												description: 'A Git branch reference',
												required: ['head_ref', 'base_ref'],
												properties: {
													head_ref: {
														type: 'string',
														description: 'Head branch name',
													},
													base_ref: {
														type: 'string',
														description: 'Base branch name',
													},
												},
											},
										],
									},
								},
							},
						},
						archived_at: {
							type: 'string',
							format: 'date-time',
							nullable: true,
							description:
								'Timestamp when the task was archived, null if not archived',
						},
						updated_at: {
							type: 'string',
							format: 'date-time',
							description: 'Timestamp of the most recent update',
						},
						created_at: {
							type: 'string',
							format: 'date-time',
							description: 'Timestamp when the task was created',
						},
						custom_agent: {
							type: 'object',
							description: 'Custom agent metadata associated with this task',
							properties: {
								id: {
									type: 'string',
									description:
										"The custom agent's filename without the extension - for example, `performance-optimizer` for a `.github/agents/performance-optimizer.agent.md` custom agent.",
								},
							},
						},
					},
				},
				{
					type: 'object',
					properties: {
						sessions: {
							type: 'array',
							description: 'Sessions associated with this task',
							items: {
								type: 'object',
								description: 'Full session details within a task',
								required: ['id', 'state', 'created_at'],
								properties: {
									id: { type: 'string', description: 'Session ID' },
									name: { type: 'string', description: 'Session name' },
									user: {
										type: 'object',
										description: 'The user who created this session',
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'The unique identifier of the user',
											},
										},
									},
									owner: {
										type: 'object',
										description: 'The owner of the repository',
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'The unique identifier of the user',
											},
										},
									},
									repository: {
										type: 'object',
										description: 'The repository this session belongs to',
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'The unique identifier of the repository',
											},
										},
									},
									task_id: {
										type: 'string',
										description: 'Task ID this session belongs to',
									},
									state: {
										type: 'string',
										description: 'Current state of a session',
										enum: [
											'queued',
											'in_progress',
											'completed',
											'failed',
											'idle',
											'waiting_for_user',
											'timed_out',
											'cancelled',
										],
									},
									created_at: {
										type: 'string',
										format: 'date-time',
										description: 'Creation timestamp',
									},
									updated_at: {
										type: 'string',
										format: 'date-time',
										description: 'Last update timestamp',
									},
									completed_at: {
										type: 'string',
										format: 'date-time',
										description: 'Completion timestamp',
									},
									prompt: {
										type: 'string',
										description: 'Content of the triggering event',
									},
									head_ref: { type: 'string', description: 'Head branch name' },
									base_ref: { type: 'string', description: 'Base branch name' },
									model: {
										type: 'string',
										description: 'Model used for this session',
									},
									usage: {
										type: 'object',
										description:
											'Structured information about billing units consumed by the session.',
										required: ['type', 'amount'],
										properties: {
											type: {
												type: 'string',
												description:
													'Billing unit used for this session. New sessions since June 1, 2026 use `ai_credits`, but older sessions use `premium_requests`.',
												enum: ['ai_credits', 'premium_requests'],
											},
											amount: {
												type: 'number',
												format: 'double',
												description:
													'Number of billing units used by this session. When the `type` is `ai_credits`, the value is a whole number, expressed in nano units. When presenting this to a human, divide by 1,000,000,000 and round to one decimal place. When aggregating (for example, summing usage across sessions), sum the nano values first, and divide once at the end before presenting to a human to avoid losing precision. When the `type` is `premium_requests`, the value may be fractional (for example `1.5`).',
											},
										},
									},
									error: {
										type: 'object',
										description: 'Error details for a failed session',
										properties: {
											message: { type: 'string', description: 'Error message' },
										},
									},
								},
							},
						},
					},
				},
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentTasks.getTaskByRepoAndId': () => ({
		id: 'agentTasks.getTaskByRepoAndId',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/tasks/{task_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['task_id', 'path', 'task_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				task_id: {
					type: 'string',
					description: 'The unique identifier of the task.',
				},
			},
			required: ['owner', 'repo', 'task_id'],
		},
		output: {
			allOf: [
				{
					type: 'object',
					required: ['id', 'state', 'created_at'],
					properties: {
						id: { type: 'string', description: 'Unique task identifier' },
						url: { type: 'string', description: 'API URL for this task' },
						html_url: { type: 'string', description: 'Web URL for this task' },
						name: {
							type: 'string',
							description: 'Human-readable name derived from the task prompt',
						},
						creator: {
							description: 'The entity who created this task',
							oneOf: [
								{
									type: 'object',
									description: 'A GitHub user',
									properties: {
										id: {
											type: 'integer',
											format: 'int64',
											description: 'The unique identifier of the user',
										},
									},
								},
							],
						},
						creator_type: {
							type: 'string',
							description: 'Type of the task creator',
							enum: ['user', 'organization'],
						},
						user_collaborators: {
							type: 'array',
							description: 'User objects of collaborators on this task',
							items: {
								type: 'object',
								description: 'A GitHub user',
								properties: {
									id: {
										type: 'integer',
										format: 'int64',
										description: 'The unique identifier of the user',
									},
								},
							},
						},
						owner: {
							type: 'object',
							description: 'The owner of the repository',
							properties: {
								id: {
									type: 'integer',
									format: 'int64',
									description: 'The unique identifier of the user',
								},
							},
						},
						repository: {
							type: 'object',
							description: 'The repository this task belongs to',
							properties: {
								id: {
									type: 'integer',
									format: 'int64',
									description: 'The unique identifier of the repository',
								},
							},
						},
						state: {
							type: 'string',
							description:
								'Current state of the task, derived from its most recent session',
							enum: [
								'queued',
								'in_progress',
								'completed',
								'failed',
								'idle',
								'waiting_for_user',
								'timed_out',
								'cancelled',
							],
						},
						session_count: {
							type: 'integer',
							format: 'int32',
							description: 'Number of sessions in this task',
						},
						artifacts: {
							type: 'array',
							description:
								'Resources created by this task (PRs, branches, etc.)',
							items: {
								type: 'object',
								description: 'A resource generated by the task',
								required: ['provider', 'type', 'data'],
								properties: {
									provider: {
										type: 'string',
										description: 'Provider namespace',
										enum: ['github'],
									},
									type: {
										type: 'string',
										description:
											'Type of artifact. Available Values: `pull`, `branch`.',
										enum: ['pull', 'branch'],
									},
									data: {
										description: 'Resource data (shape depends on type)',
										oneOf: [
											{
												type: 'object',
												description:
													'A GitHub resource (pull request, issue, etc.)',
												required: ['id'],
												properties: {
													id: {
														type: 'integer',
														format: 'int64',
														description: 'GitHub resource ID',
													},
													global_id: {
														type: 'string',
														description: 'GraphQL global ID',
													},
												},
											},
											{
												type: 'object',
												description: 'A Git branch reference',
												required: ['head_ref', 'base_ref'],
												properties: {
													head_ref: {
														type: 'string',
														description: 'Head branch name',
													},
													base_ref: {
														type: 'string',
														description: 'Base branch name',
													},
												},
											},
										],
									},
								},
							},
						},
						archived_at: {
							type: 'string',
							format: 'date-time',
							nullable: true,
							description:
								'Timestamp when the task was archived, null if not archived',
						},
						updated_at: {
							type: 'string',
							format: 'date-time',
							description: 'Timestamp of the most recent update',
						},
						created_at: {
							type: 'string',
							format: 'date-time',
							description: 'Timestamp when the task was created',
						},
						custom_agent: {
							type: 'object',
							description: 'Custom agent metadata associated with this task',
							properties: {
								id: {
									type: 'string',
									description:
										"The custom agent's filename without the extension - for example, `performance-optimizer` for a `.github/agents/performance-optimizer.agent.md` custom agent.",
								},
							},
						},
					},
				},
				{
					type: 'object',
					properties: {
						sessions: {
							type: 'array',
							description: 'Sessions associated with this task',
							items: {
								type: 'object',
								description: 'Full session details within a task',
								required: ['id', 'state', 'created_at'],
								properties: {
									id: { type: 'string', description: 'Session ID' },
									name: { type: 'string', description: 'Session name' },
									user: {
										type: 'object',
										description: 'The user who created this session',
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'The unique identifier of the user',
											},
										},
									},
									owner: {
										type: 'object',
										description: 'The owner of the repository',
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'The unique identifier of the user',
											},
										},
									},
									repository: {
										type: 'object',
										description: 'The repository this session belongs to',
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'The unique identifier of the repository',
											},
										},
									},
									task_id: {
										type: 'string',
										description: 'Task ID this session belongs to',
									},
									state: {
										type: 'string',
										description: 'Current state of a session',
										enum: [
											'queued',
											'in_progress',
											'completed',
											'failed',
											'idle',
											'waiting_for_user',
											'timed_out',
											'cancelled',
										],
									},
									created_at: {
										type: 'string',
										format: 'date-time',
										description: 'Creation timestamp',
									},
									updated_at: {
										type: 'string',
										format: 'date-time',
										description: 'Last update timestamp',
									},
									completed_at: {
										type: 'string',
										format: 'date-time',
										description: 'Completion timestamp',
									},
									prompt: {
										type: 'string',
										description: 'Content of the triggering event',
									},
									head_ref: { type: 'string', description: 'Head branch name' },
									base_ref: { type: 'string', description: 'Base branch name' },
									model: {
										type: 'string',
										description: 'Model used for this session',
									},
									usage: {
										type: 'object',
										description:
											'Structured information about billing units consumed by the session.',
										required: ['type', 'amount'],
										properties: {
											type: {
												type: 'string',
												description:
													'Billing unit used for this session. New sessions since June 1, 2026 use `ai_credits`, but older sessions use `premium_requests`.',
												enum: ['ai_credits', 'premium_requests'],
											},
											amount: {
												type: 'number',
												format: 'double',
												description:
													'Number of billing units used by this session. When the `type` is `ai_credits`, the value is a whole number, expressed in nano units. When presenting this to a human, divide by 1,000,000,000 and round to one decimal place. When aggregating (for example, summing usage across sessions), sum the nano values first, and divide once at the end before presenting to a human to avoid losing precision. When the `type` is `premium_requests`, the value may be fractional (for example `1.5`).',
											},
										},
									},
									error: {
										type: 'object',
										description: 'Error details for a failed session',
										properties: {
											message: { type: 'string', description: 'Error message' },
										},
									},
								},
							},
						},
					},
				},
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentTasks.listTasks': () => ({
		id: 'agentTasks.listTasks',
		method: 'GET',
		path: '/agents/tasks',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['state', 'query', 'state'],
			['is_archived', 'query', 'is_archived'],
			['since', 'query', 'since'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'The number of results per page (max 100).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description: 'The page number of the results to fetch.',
				},
				sort: {
					type: 'string',
					enum: ['updated_at', 'created_at'],
					description:
						'The field to sort results by. Can be `updated_at` or `created_at`.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort results. Can be `asc` or `desc`.',
				},
				state: {
					type: 'string',
					description:
						'Comma-separated list of task states to filter by. Can be any combination of: `queued`, `in_progress`, `completed`, `failed`, `idle`, `waiting_for_user`, `timed_out`, `cancelled`.',
				},
				is_archived: {
					type: 'boolean',
					description:
						'Filter by archived status. When `true`, returns only archived tasks. When `false` or omitted, returns only non-archived tasks. Defaults to `false`.',
				},
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show tasks updated at or after this time (ISO 8601 timestamp)',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			required: ['tasks'],
			properties: {
				tasks: {
					type: 'array',
					description: 'List of tasks',
					items: {
						type: 'object',
						required: ['id', 'state', 'created_at'],
						properties: {
							id: { type: 'string', description: 'Unique task identifier' },
							url: { type: 'string', description: 'API URL for this task' },
							html_url: {
								type: 'string',
								description: 'Web URL for this task',
							},
							name: {
								type: 'string',
								description: 'Human-readable name derived from the task prompt',
							},
							creator: {
								description: 'The entity who created this task',
								oneOf: [
									{
										type: 'object',
										description: 'A GitHub user',
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'The unique identifier of the user',
											},
										},
									},
								],
							},
							creator_type: {
								type: 'string',
								description: 'Type of the task creator',
								enum: ['user', 'organization'],
							},
							user_collaborators: {
								type: 'array',
								description: 'User objects of collaborators on this task',
								items: {
									type: 'object',
									description: 'A GitHub user',
									properties: {
										id: {
											type: 'integer',
											format: 'int64',
											description: 'The unique identifier of the user',
										},
									},
								},
							},
							owner: {
								type: 'object',
								description: 'The owner of the repository',
								properties: {
									id: {
										type: 'integer',
										format: 'int64',
										description: 'The unique identifier of the user',
									},
								},
							},
							repository: {
								type: 'object',
								description: 'The repository this task belongs to',
								properties: {
									id: {
										type: 'integer',
										format: 'int64',
										description: 'The unique identifier of the repository',
									},
								},
							},
							state: {
								type: 'string',
								description:
									'Current state of the task, derived from its most recent session',
								enum: [
									'queued',
									'in_progress',
									'completed',
									'failed',
									'idle',
									'waiting_for_user',
									'timed_out',
									'cancelled',
								],
							},
							session_count: {
								type: 'integer',
								format: 'int32',
								description: 'Number of sessions in this task',
							},
							artifacts: {
								type: 'array',
								description:
									'Resources created by this task (PRs, branches, etc.)',
								items: {
									type: 'object',
									description: 'A resource generated by the task',
									required: ['provider', 'type', 'data'],
									properties: {
										provider: {
											type: 'string',
											description: 'Provider namespace',
											enum: ['github'],
										},
										type: {
											type: 'string',
											description:
												'Type of artifact. Available Values: `pull`, `branch`.',
											enum: ['pull', 'branch'],
										},
										data: {
											description: 'Resource data (shape depends on type)',
											oneOf: [
												{
													type: 'object',
													description:
														'A GitHub resource (pull request, issue, etc.)',
													required: ['id'],
													properties: {
														id: {
															type: 'integer',
															format: 'int64',
															description: 'GitHub resource ID',
														},
														global_id: {
															type: 'string',
															description: 'GraphQL global ID',
														},
													},
												},
												{
													type: 'object',
													description: 'A Git branch reference',
													required: ['head_ref', 'base_ref'],
													properties: {
														head_ref: {
															type: 'string',
															description: 'Head branch name',
														},
														base_ref: {
															type: 'string',
															description: 'Base branch name',
														},
													},
												},
											],
										},
									},
								},
							},
							archived_at: {
								type: 'string',
								format: 'date-time',
								nullable: true,
								description:
									'Timestamp when the task was archived, null if not archived',
							},
							updated_at: {
								type: 'string',
								format: 'date-time',
								description: 'Timestamp of the most recent update',
							},
							created_at: {
								type: 'string',
								format: 'date-time',
								description: 'Timestamp when the task was created',
							},
							custom_agent: {
								type: 'object',
								description: 'Custom agent metadata associated with this task',
								properties: {
									id: {
										type: 'string',
										description:
											"The custom agent's filename without the extension - for example, `performance-optimizer` for a `.github/agents/performance-optimizer.agent.md` custom agent.",
									},
								},
							},
						},
					},
				},
				total_active_count: {
					type: 'integer',
					format: 'int32',
					description: 'Total count of active (non-archived) tasks',
				},
				total_archived_count: {
					type: 'integer',
					format: 'int32',
					description: 'Total count of archived tasks',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentTasks.listTasksForRepo': () => ({
		id: 'agentTasks.listTasksForRepo',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/tasks',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['state', 'query', 'state'],
			['is_archived', 'query', 'is_archived'],
			['since', 'query', 'since'],
			['creator_id', 'query', 'creator_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'The number of results per page (max 100).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description: 'The page number of the results to fetch.',
				},
				sort: {
					type: 'string',
					enum: ['updated_at', 'created_at'],
					description:
						'The field to sort results by. Can be `updated_at` or `created_at`.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort results. Can be `asc` or `desc`.',
				},
				state: {
					type: 'string',
					description:
						'Comma-separated list of task states to filter by. Can be any combination of: `queued`, `in_progress`, `completed`, `failed`, `idle`, `waiting_for_user`, `timed_out`, `cancelled`.',
				},
				is_archived: {
					type: 'boolean',
					description:
						'Filter by archived status. When `true`, returns only archived tasks. When `false` or omitted, returns only non-archived tasks. Defaults to `false`.',
				},
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show tasks updated at or after this time (ISO 8601 timestamp)',
				},
				creator_id: {
					type: 'array',
					items: { type: 'integer' },
					description:
						'Filter tasks by creator user ID. Accepts one or more user IDs.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['tasks'],
			properties: {
				tasks: {
					type: 'array',
					description: 'List of tasks',
					items: {
						type: 'object',
						required: ['id', 'state', 'created_at'],
						properties: {
							id: { type: 'string', description: 'Unique task identifier' },
							url: { type: 'string', description: 'API URL for this task' },
							html_url: {
								type: 'string',
								description: 'Web URL for this task',
							},
							name: {
								type: 'string',
								description: 'Human-readable name derived from the task prompt',
							},
							creator: {
								description: 'The entity who created this task',
								oneOf: [
									{
										type: 'object',
										description: 'A GitHub user',
										properties: {
											id: {
												type: 'integer',
												format: 'int64',
												description: 'The unique identifier of the user',
											},
										},
									},
								],
							},
							creator_type: {
								type: 'string',
								description: 'Type of the task creator',
								enum: ['user', 'organization'],
							},
							user_collaborators: {
								type: 'array',
								description: 'User objects of collaborators on this task',
								items: {
									type: 'object',
									description: 'A GitHub user',
									properties: {
										id: {
											type: 'integer',
											format: 'int64',
											description: 'The unique identifier of the user',
										},
									},
								},
							},
							owner: {
								type: 'object',
								description: 'The owner of the repository',
								properties: {
									id: {
										type: 'integer',
										format: 'int64',
										description: 'The unique identifier of the user',
									},
								},
							},
							repository: {
								type: 'object',
								description: 'The repository this task belongs to',
								properties: {
									id: {
										type: 'integer',
										format: 'int64',
										description: 'The unique identifier of the repository',
									},
								},
							},
							state: {
								type: 'string',
								description:
									'Current state of the task, derived from its most recent session',
								enum: [
									'queued',
									'in_progress',
									'completed',
									'failed',
									'idle',
									'waiting_for_user',
									'timed_out',
									'cancelled',
								],
							},
							session_count: {
								type: 'integer',
								format: 'int32',
								description: 'Number of sessions in this task',
							},
							artifacts: {
								type: 'array',
								description:
									'Resources created by this task (PRs, branches, etc.)',
								items: {
									type: 'object',
									description: 'A resource generated by the task',
									required: ['provider', 'type', 'data'],
									properties: {
										provider: {
											type: 'string',
											description: 'Provider namespace',
											enum: ['github'],
										},
										type: {
											type: 'string',
											description:
												'Type of artifact. Available Values: `pull`, `branch`.',
											enum: ['pull', 'branch'],
										},
										data: {
											description: 'Resource data (shape depends on type)',
											oneOf: [
												{
													type: 'object',
													description:
														'A GitHub resource (pull request, issue, etc.)',
													required: ['id'],
													properties: {
														id: {
															type: 'integer',
															format: 'int64',
															description: 'GitHub resource ID',
														},
														global_id: {
															type: 'string',
															description: 'GraphQL global ID',
														},
													},
												},
												{
													type: 'object',
													description: 'A Git branch reference',
													required: ['head_ref', 'base_ref'],
													properties: {
														head_ref: {
															type: 'string',
															description: 'Head branch name',
														},
														base_ref: {
															type: 'string',
															description: 'Base branch name',
														},
													},
												},
											],
										},
									},
								},
							},
							archived_at: {
								type: 'string',
								format: 'date-time',
								nullable: true,
								description:
									'Timestamp when the task was archived, null if not archived',
							},
							updated_at: {
								type: 'string',
								format: 'date-time',
								description: 'Timestamp of the most recent update',
							},
							created_at: {
								type: 'string',
								format: 'date-time',
								description: 'Timestamp when the task was created',
							},
							custom_agent: {
								type: 'object',
								description: 'Custom agent metadata associated with this task',
								properties: {
									id: {
										type: 'string',
										description:
											"The custom agent's filename without the extension - for example, `performance-optimizer` for a `.github/agents/performance-optimizer.agent.md` custom agent.",
									},
								},
							},
						},
					},
				},
				total_active_count: {
					type: 'integer',
					format: 'int32',
					description: 'Total count of active (non-archived) tasks',
				},
				total_archived_count: {
					type: 'integer',
					format: 'int32',
					description: 'Total count of archived tasks',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.addSelectedRepoToOrgSecret': () => ({
		id: 'agents.addSelectedRepoToOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/agents/secrets/{secret_name}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['org', 'repository_id', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.addSelectedRepoToOrgVariable': () => ({
		id: 'agents.addSelectedRepoToOrgVariable',
		method: 'PUT',
		path: '/orgs/{org}/agents/variables/{name}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['name', 'org', 'repository_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.createOrUpdateOrgSecret': () => ({
		id: 'agents.createOrUpdateOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/agents/secrets/{secret_name}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
			['visibility', 'body', 'visibility'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				encrypted_value: {
					type: 'string',
					description:
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get an organization public key](https://docs.github.com/rest/agents/secrets#get-an-organization-public-key) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'ID of the key you used to encrypt the secret.',
				},
				visibility: {
					type: 'string',
					description:
						'Which type of organization repositories have access to the organization secret. `selected` means only the repositories specified by `selected_repository_ids` can access the secret.',
					enum: ['all', 'private', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids that can access the organization secret. You can only provide a list of repository ids when the `visibility` is set to `selected`. You can manage the list of selected repositories using the [List selected repositories for an organization secret](https://docs.github.com/rest/agents/secrets#list-selected-repositories-for-an-organization-secret), [Set selected repositories for an organization secret](https://docs.github.com/rest/agents/secrets#set-selected-repositories-for-an-organization-secret), and [Remove selected repository from an organization...',
					items: { type: 'integer' },
				},
			},
			required: [
				'encrypted_value',
				'key_id',
				'org',
				'secret_name',
				'visibility',
			],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.createOrUpdateRepoSecret': () => ({
		id: 'agents.createOrUpdateRepoSecret',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/agents/secrets/{secret_name}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['secret_name', 'path', 'secret_name'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				encrypted_value: {
					type: 'string',
					description:
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get a repository public key](https://docs.github.com/rest/agents/secrets#get-a-repository-public-key) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'ID of the key you used to encrypt the secret.',
				},
			},
			required: ['encrypted_value', 'key_id', 'owner', 'repo', 'secret_name'],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.createOrgVariable': () => ({
		id: 'agents.createOrgVariable',
		method: 'POST',
		path: '/orgs/{org}/agents/variables',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['value', 'body', 'value'],
			['visibility', 'body', 'visibility'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				value: { type: 'string', description: 'The value of the variable.' },
				visibility: {
					type: 'string',
					description:
						'The type of repositories in the organization that can access the variable. `selected` means only the repositories specified by `selected_repository_ids` can access the variable.',
					enum: ['all', 'private', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids that can access the organization variable. You can only provide a list of repository ids when the `visibility` is set to `selected`.',
					items: { type: 'integer' },
				},
			},
			required: ['name', 'org', 'value', 'visibility'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.createRepoVariable': () => ({
		id: 'agents.createRepoVariable',
		method: 'POST',
		path: '/repos/{owner}/{repo}/agents/variables',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
			['value', 'body', 'value'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				value: { type: 'string', description: 'The value of the variable.' },
			},
			required: ['name', 'owner', 'repo', 'value'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.deleteOrgSecret': () => ({
		id: 'agents.deleteOrgSecret',
		method: 'DELETE',
		path: '/orgs/{org}/agents/secrets/{secret_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['org', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.deleteOrgVariable': () => ({
		id: 'agents.deleteOrgVariable',
		method: 'DELETE',
		path: '/orgs/{org}/agents/variables/{name}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['name', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.deleteRepoSecret': () => ({
		id: 'agents.deleteRepoSecret',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/agents/secrets/{secret_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['secret_name', 'path', 'secret_name'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['owner', 'repo', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.deleteRepoVariable': () => ({
		id: 'agents.deleteRepoVariable',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/agents/variables/{name}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['name', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.getOrgPublicKey': () => ({
		id: 'agents.getOrgPublicKey',
		method: 'GET',
		path: '/orgs/{org}/agents/secrets/public-key',
		request: 'none',
		response: 'json',
		fields: [['org', 'path', 'org']],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'actions-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.getOrgSecret': () => ({
		id: 'agents.getOrgSecret',
		method: 'GET',
		path: '/orgs/{org}/agents/secrets/{secret_name}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['org', 'secret_name'],
		},
		output: { $ref: 'organization-actions-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.getOrgVariable': () => ({
		id: 'agents.getOrgVariable',
		method: 'GET',
		path: '/orgs/{org}/agents/variables/{name}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['name', 'org'],
		},
		output: { $ref: 'organization-actions-variable' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.getRepoPublicKey': () => ({
		id: 'agents.getRepoPublicKey',
		method: 'GET',
		path: '/repos/{owner}/{repo}/agents/secrets/public-key',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'actions-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.getRepoSecret': () => ({
		id: 'agents.getRepoSecret',
		method: 'GET',
		path: '/repos/{owner}/{repo}/agents/secrets/{secret_name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['secret_name', 'path', 'secret_name'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['owner', 'repo', 'secret_name'],
		},
		output: { $ref: 'actions-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.getRepoVariable': () => ({
		id: 'agents.getRepoVariable',
		method: 'GET',
		path: '/repos/{owner}/{repo}/agents/variables/{name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['name', 'owner', 'repo'],
		},
		output: { $ref: 'actions-variable' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.listOrgSecrets': () => ({
		id: 'agents.listOrgSecrets',
		method: 'GET',
		path: '/orgs/{org}/agents/secrets',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'secrets'],
			properties: {
				total_count: { type: 'integer' },
				secrets: {
					type: 'array',
					items: { $ref: 'organization-actions-secret' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.listOrgVariables': () => ({
		id: 'agents.listOrgVariables',
		method: 'GET',
		path: '/orgs/{org}/agents/variables',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'variables'],
			properties: {
				total_count: { type: 'integer' },
				variables: {
					type: 'array',
					items: { $ref: 'organization-actions-variable' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.listRepoOrganizationSecrets': () => ({
		id: 'agents.listRepoOrganizationSecrets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/agents/organization-secrets',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'secrets'],
			properties: {
				total_count: { type: 'integer' },
				secrets: { type: 'array', items: { $ref: 'actions-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.listRepoOrganizationVariables': () => ({
		id: 'agents.listRepoOrganizationVariables',
		method: 'GET',
		path: '/repos/{owner}/{repo}/agents/organization-variables',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'variables'],
			properties: {
				total_count: { type: 'integer' },
				variables: { type: 'array', items: { $ref: 'actions-variable' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.listRepoSecrets': () => ({
		id: 'agents.listRepoSecrets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/agents/secrets',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'secrets'],
			properties: {
				total_count: { type: 'integer' },
				secrets: { type: 'array', items: { $ref: 'actions-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.listRepoVariables': () => ({
		id: 'agents.listRepoVariables',
		method: 'GET',
		path: '/repos/{owner}/{repo}/agents/variables',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'variables'],
			properties: {
				total_count: { type: 'integer' },
				variables: { type: 'array', items: { $ref: 'actions-variable' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.listSelectedReposForOrgSecret': () => ({
		id: 'agents.listSelectedReposForOrgSecret',
		method: 'GET',
		path: '/orgs/{org}/agents/secrets/{secret_name}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['org', 'secret_name'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'repositories'],
			properties: {
				total_count: { type: 'integer' },
				repositories: { type: 'array', items: { $ref: 'minimal-repository' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.listSelectedReposForOrgVariable': () => ({
		id: 'agents.listSelectedReposForOrgVariable',
		method: 'GET',
		path: '/orgs/{org}/agents/variables/{name}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['name', 'org'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'repositories'],
			properties: {
				total_count: { type: 'integer' },
				repositories: { type: 'array', items: { $ref: 'minimal-repository' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agents.removeSelectedRepoFromOrgSecret': () => ({
		id: 'agents.removeSelectedRepoFromOrgSecret',
		method: 'DELETE',
		path: '/orgs/{org}/agents/secrets/{secret_name}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['org', 'repository_id', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.removeSelectedRepoFromOrgVariable': () => ({
		id: 'agents.removeSelectedRepoFromOrgVariable',
		method: 'DELETE',
		path: '/orgs/{org}/agents/variables/{name}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['name', 'org', 'repository_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.setSelectedReposForOrgSecret': () => ({
		id: 'agents.setSelectedReposForOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/agents/secrets/{secret_name}/repositories',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids that can access the organization secret. You can only provide a list of repository ids when the `visibility` is set to `selected`. You can add and remove individual repositories using the [Add selected repository to an organization secret](https://docs.github.com/rest/agents/secrets#add-selected-repository-to-an-organization-secret) and [Remove selected repository from an organization secret](https://docs.github.com/rest/agents/secrets#remove-selected-repository-from-an-organization-secret) endpoints.',
					items: { type: 'integer' },
				},
			},
			required: ['org', 'secret_name', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.setSelectedReposForOrgVariable': () => ({
		id: 'agents.setSelectedReposForOrgVariable',
		method: 'PUT',
		path: '/orgs/{org}/agents/variables/{name}/repositories',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				selected_repository_ids: {
					type: 'array',
					description:
						'The IDs of the repositories that can access the organization variable.',
					items: { type: 'integer' },
				},
			},
			required: ['name', 'org', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.updateOrgVariable': () => ({
		id: 'agents.updateOrgVariable',
		method: 'PATCH',
		path: '/orgs/{org}/agents/variables/{name}',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
			['new_name', 'body', 'name'],
			['value', 'body', 'value'],
			['visibility', 'body', 'visibility'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				new_name: { type: 'string', description: 'The name of the variable.' },
				value: { type: 'string', description: 'The value of the variable.' },
				visibility: {
					type: 'string',
					description:
						'The type of repositories in the organization that can access the variable. `selected` means only the repositories specified by `selected_repository_ids` can access the variable.',
					enum: ['all', 'private', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids that can access the organization variable. You can only provide a list of repository ids when the `visibility` is set to `selected`.',
					items: { type: 'integer' },
				},
			},
			required: ['name', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agents.updateRepoVariable': () => ({
		id: 'agents.updateRepoVariable',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/agents/variables/{name}',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'path', 'name'],
			['new_name', 'body', 'name'],
			['value', 'body', 'value'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				new_name: { type: 'string', description: 'The name of the variable.' },
				value: { type: 'string', description: 'The value of the variable.' },
			},
			required: ['name', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'apiInsights.getRouteStatsByActor': () => ({
		id: 'apiInsights.getRouteStatsByActor',
		method: 'GET',
		path: '/orgs/{org}/insights/api/route-stats/{actor_type}/{actor_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['actor_type', 'path', 'actor_type'],
			['actor_id', 'path', 'actor_id'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['direction', 'query', 'direction'],
			['sort', 'query', 'sort'],
			['api_route_substring', 'query', 'api_route_substring'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				actor_type: {
					type: 'string',
					enum: [
						'installation',
						'classic_pat',
						'fine_grained_pat',
						'oauth_app',
						'github_app_user_to_server',
					],
					description: 'The type of the actor',
				},
				actor_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the actor',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				sort: {
					type: 'array',
					items: {
						type: 'string',
						enum: [
							'last_rate_limited_timestamp',
							'last_request_timestamp',
							'rate_limited_request_count',
							'http_method',
							'api_route',
							'total_request_count',
						],
					},
					description: 'The property to sort the results by.',
				},
				api_route_substring: {
					type: 'string',
					description:
						'Providing a substring will filter results where the API route contains the substring. This is a case-insensitive search.',
				},
			},
			required: ['actor_id', 'actor_type', 'min_timestamp', 'org'],
		},
		output: { $ref: 'api-insights-route-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apiInsights.getSubjectStats': () => ({
		id: 'apiInsights.getSubjectStats',
		method: 'GET',
		path: '/orgs/{org}/insights/api/subject-stats',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['direction', 'query', 'direction'],
			['sort', 'query', 'sort'],
			['subject_name_substring', 'query', 'subject_name_substring'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				sort: {
					type: 'array',
					items: {
						type: 'string',
						enum: [
							'last_rate_limited_timestamp',
							'last_request_timestamp',
							'rate_limited_request_count',
							'subject_name',
							'total_request_count',
						],
					},
					description: 'The property to sort the results by.',
				},
				subject_name_substring: {
					type: 'string',
					description:
						'Providing a substring will filter results where the subject name contains the substring. This is a case-insensitive search.',
				},
			},
			required: ['min_timestamp', 'org'],
		},
		output: { $ref: 'api-insights-subject-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apiInsights.getSummaryStats': () => ({
		id: 'apiInsights.getSummaryStats',
		method: 'GET',
		path: '/orgs/{org}/insights/api/summary-stats',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
			},
			required: ['min_timestamp', 'org'],
		},
		output: { $ref: 'api-insights-summary-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apiInsights.getSummaryStatsByActor': () => ({
		id: 'apiInsights.getSummaryStatsByActor',
		method: 'GET',
		path: '/orgs/{org}/insights/api/summary-stats/{actor_type}/{actor_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
			['actor_type', 'path', 'actor_type'],
			['actor_id', 'path', 'actor_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				actor_type: {
					type: 'string',
					enum: [
						'installation',
						'classic_pat',
						'fine_grained_pat',
						'oauth_app',
						'github_app_user_to_server',
					],
					description: 'The type of the actor',
				},
				actor_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the actor',
				},
			},
			required: ['actor_id', 'actor_type', 'min_timestamp', 'org'],
		},
		output: { $ref: 'api-insights-summary-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apiInsights.getSummaryStatsByUser': () => ({
		id: 'apiInsights.getSummaryStatsByUser',
		method: 'GET',
		path: '/orgs/{org}/insights/api/summary-stats/users/{user_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['user_id', 'path', 'user_id'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				user_id: {
					type: 'string',
					description: 'The ID of the user to query for stats',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
			},
			required: ['min_timestamp', 'org', 'user_id'],
		},
		output: { $ref: 'api-insights-summary-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apiInsights.getTimeStats': () => ({
		id: 'apiInsights.getTimeStats',
		method: 'GET',
		path: '/orgs/{org}/insights/api/time-stats',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
			['timestamp_increment', 'query', 'timestamp_increment'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				timestamp_increment: {
					type: 'string',
					description:
						'The increment of time used to breakdown the query results (5m, 10m, 1h, etc.)',
				},
			},
			required: ['min_timestamp', 'org', 'timestamp_increment'],
		},
		output: { $ref: 'api-insights-time-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apiInsights.getTimeStatsByActor': () => ({
		id: 'apiInsights.getTimeStatsByActor',
		method: 'GET',
		path: '/orgs/{org}/insights/api/time-stats/{actor_type}/{actor_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['actor_type', 'path', 'actor_type'],
			['actor_id', 'path', 'actor_id'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
			['timestamp_increment', 'query', 'timestamp_increment'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				actor_type: {
					type: 'string',
					enum: [
						'installation',
						'classic_pat',
						'fine_grained_pat',
						'oauth_app',
						'github_app_user_to_server',
					],
					description: 'The type of the actor',
				},
				actor_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the actor',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				timestamp_increment: {
					type: 'string',
					description:
						'The increment of time used to breakdown the query results (5m, 10m, 1h, etc.)',
				},
			},
			required: [
				'actor_id',
				'actor_type',
				'min_timestamp',
				'org',
				'timestamp_increment',
			],
		},
		output: { $ref: 'api-insights-time-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apiInsights.getTimeStatsByUser': () => ({
		id: 'apiInsights.getTimeStatsByUser',
		method: 'GET',
		path: '/orgs/{org}/insights/api/time-stats/users/{user_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['user_id', 'path', 'user_id'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
			['timestamp_increment', 'query', 'timestamp_increment'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				user_id: {
					type: 'string',
					description: 'The ID of the user to query for stats',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				timestamp_increment: {
					type: 'string',
					description:
						'The increment of time used to breakdown the query results (5m, 10m, 1h, etc.)',
				},
			},
			required: ['min_timestamp', 'org', 'timestamp_increment', 'user_id'],
		},
		output: { $ref: 'api-insights-time-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apiInsights.getUserStats': () => ({
		id: 'apiInsights.getUserStats',
		method: 'GET',
		path: '/orgs/{org}/insights/api/user-stats/{user_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['user_id', 'path', 'user_id'],
			['min_timestamp', 'query', 'min_timestamp'],
			['max_timestamp', 'query', 'max_timestamp'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['direction', 'query', 'direction'],
			['sort', 'query', 'sort'],
			['actor_name_substring', 'query', 'actor_name_substring'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				user_id: {
					type: 'string',
					description: 'The ID of the user to query for stats',
				},
				min_timestamp: {
					type: 'string',
					description:
						'The minimum timestamp to query for stats. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				max_timestamp: {
					type: 'string',
					description:
						'The maximum timestamp to query for stats. Defaults to the time 30 days ago. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				sort: {
					type: 'array',
					items: {
						type: 'string',
						enum: [
							'last_rate_limited_timestamp',
							'last_request_timestamp',
							'rate_limited_request_count',
							'subject_name',
							'total_request_count',
						],
					},
					description: 'The property to sort the results by.',
				},
				actor_name_substring: {
					type: 'string',
					description:
						'Providing a substring will filter results where the actor name contains the substring. This is a case-insensitive search.',
				},
			},
			required: ['min_timestamp', 'org', 'user_id'],
		},
		output: { $ref: 'api-insights-user-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.addRepoToInstallationForAuthenticatedUser': () => ({
		id: 'apps.addRepoToInstallationForAuthenticatedUser',
		method: 'PUT',
		path: '/user/installations/{installation_id}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['installation_id', 'path', 'installation_id'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				installation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the installation.',
				},
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the repository.',
				},
			},
			required: ['installation_id', 'repository_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'apps.checkToken': () => ({
		id: 'apps.checkToken',
		method: 'POST',
		path: '/applications/{client_id}/token',
		request: 'json',
		response: 'json',
		fields: [
			['client_id', 'path', 'client_id'],
			['access_token', 'body', 'access_token'],
		],
		input: {
			type: 'object',
			properties: {
				client_id: {
					type: 'string',
					description: 'The client ID of the GitHub app.',
				},
				access_token: {
					type: 'string',
					description: 'The access_token of the OAuth or GitHub application.',
				},
			},
			required: ['access_token', 'client_id'],
		},
		output: { $ref: 'authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.createFromManifest': () => ({
		id: 'apps.createFromManifest',
		method: 'POST',
		path: '/app-manifests/{code}/conversions',
		request: 'none',
		response: 'json',
		fields: [['code', 'path', 'code']],
		input: {
			type: 'object',
			properties: { code: { type: 'string' } },
			required: ['code'],
		},
		output: {
			allOf: [
				{ $ref: 'integration' },
				{
					type: 'object',
					required: ['client_id', 'client_secret', 'webhook_secret', 'pem'],
					additionalProperties: true,
					properties: {
						client_id: { type: 'string' },
						client_secret: { type: 'string' },
						webhook_secret: { type: 'string', nullable: true },
						pem: { type: 'string' },
					},
				},
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.createInstallationAccessToken': () => ({
		id: 'apps.createInstallationAccessToken',
		method: 'POST',
		path: '/app/installations/{installation_id}/access_tokens',
		request: 'json',
		response: 'json',
		fields: [
			['installation_id', 'path', 'installation_id'],
			['repositories', 'body', 'repositories'],
			['repository_ids', 'body', 'repository_ids'],
			['permissions', 'body', 'permissions'],
		],
		input: {
			type: 'object',
			properties: {
				installation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the installation.',
				},
				repositories: {
					type: 'array',
					description:
						'List of repository names that the token should have access to',
					items: { type: 'string' },
				},
				repository_ids: {
					type: 'array',
					description:
						'List of repository IDs that the token should have access to',
					items: { type: 'integer' },
				},
				permissions: { $ref: 'app-permissions' },
			},
			required: ['installation_id'],
		},
		output: { $ref: 'installation-token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.deleteAuthorization': () => ({
		id: 'apps.deleteAuthorization',
		method: 'DELETE',
		path: '/applications/{client_id}/grant',
		request: 'json',
		response: 'empty',
		fields: [
			['client_id', 'path', 'client_id'],
			['access_token', 'body', 'access_token'],
		],
		input: {
			type: 'object',
			properties: {
				client_id: {
					type: 'string',
					description: 'The client ID of the GitHub app.',
				},
				access_token: {
					type: 'string',
					description:
						'The OAuth access token used to authenticate to the GitHub API.',
				},
			},
			required: ['access_token', 'client_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'apps.deleteInstallation': () => ({
		id: 'apps.deleteInstallation',
		method: 'DELETE',
		path: '/app/installations/{installation_id}',
		request: 'none',
		response: 'empty',
		fields: [['installation_id', 'path', 'installation_id']],
		input: {
			type: 'object',
			properties: {
				installation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the installation.',
				},
			},
			required: ['installation_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'apps.deleteToken': () => ({
		id: 'apps.deleteToken',
		method: 'DELETE',
		path: '/applications/{client_id}/token',
		request: 'json',
		response: 'empty',
		fields: [
			['client_id', 'path', 'client_id'],
			['access_token', 'body', 'access_token'],
		],
		input: {
			type: 'object',
			properties: {
				client_id: {
					type: 'string',
					description: 'The client ID of the GitHub app.',
				},
				access_token: {
					type: 'string',
					description:
						'The OAuth access token used to authenticate to the GitHub API.',
				},
			},
			required: ['access_token', 'client_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'apps.getAuthenticated': () => ({
		id: 'apps.getAuthenticated',
		method: 'GET',
		path: '/app',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'integration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getBySlug': () => ({
		id: 'apps.getBySlug',
		method: 'GET',
		path: '/apps/{app_slug}',
		request: 'none',
		response: 'json',
		fields: [['app_slug', 'path', 'app_slug']],
		input: {
			type: 'object',
			properties: { app_slug: { type: 'string' } },
			required: ['app_slug'],
		},
		output: { $ref: 'integration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getInstallation': () => ({
		id: 'apps.getInstallation',
		method: 'GET',
		path: '/app/installations/{installation_id}',
		request: 'none',
		response: 'json',
		fields: [['installation_id', 'path', 'installation_id']],
		input: {
			type: 'object',
			properties: {
				installation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the installation.',
				},
			},
			required: ['installation_id'],
		},
		output: { $ref: 'installation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getOrgInstallation': () => ({
		id: 'apps.getOrgInstallation',
		method: 'GET',
		path: '/orgs/{org}/installation',
		request: 'none',
		response: 'json',
		fields: [['org', 'path', 'org']],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'installation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getRepoInstallation': () => ({
		id: 'apps.getRepoInstallation',
		method: 'GET',
		path: '/repos/{owner}/{repo}/installation',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'installation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getSubscriptionPlanForAccount': () => ({
		id: 'apps.getSubscriptionPlanForAccount',
		method: 'GET',
		path: '/marketplace_listing/accounts/{account_id}',
		request: 'none',
		response: 'json',
		fields: [['account_id', 'path', 'account_id']],
		input: {
			type: 'object',
			properties: {
				account_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'account_id parameter',
				},
			},
			required: ['account_id'],
		},
		output: { $ref: 'marketplace-purchase' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getSubscriptionPlanForAccountStubbed': () => ({
		id: 'apps.getSubscriptionPlanForAccountStubbed',
		method: 'GET',
		path: '/marketplace_listing/stubbed/accounts/{account_id}',
		request: 'none',
		response: 'json',
		fields: [['account_id', 'path', 'account_id']],
		input: {
			type: 'object',
			properties: {
				account_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'account_id parameter',
				},
			},
			required: ['account_id'],
		},
		output: { $ref: 'marketplace-purchase' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getUserInstallation': () => ({
		id: 'apps.getUserInstallation',
		method: 'GET',
		path: '/users/{username}/installation',
		request: 'none',
		response: 'json',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['username'],
		},
		output: { $ref: 'installation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getWebhookConfigForApp': () => ({
		id: 'apps.getWebhookConfigForApp',
		method: 'GET',
		path: '/app/hook/config',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'webhook-config' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.getWebhookDelivery': () => ({
		id: 'apps.getWebhookDelivery',
		method: 'GET',
		path: '/app/hook/deliveries/{delivery_id}',
		request: 'none',
		response: 'json',
		fields: [['delivery_id', 'path', 'delivery_id']],
		input: {
			type: 'object',
			properties: {
				delivery_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['delivery_id'],
		},
		output: { $ref: 'hook-delivery' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listAccountsForPlan': () => ({
		id: 'apps.listAccountsForPlan',
		method: 'GET',
		path: '/marketplace_listing/plans/{plan_id}/accounts',
		request: 'none',
		response: 'json',
		fields: [
			['plan_id', 'path', 'plan_id'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				plan_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the plan.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description: 'The property to sort the results by.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'To return the oldest accounts first, set to `asc`. Ignored without the `sort` parameter.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['plan_id'],
		},
		output: { type: 'array', items: { $ref: 'marketplace-purchase' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listAccountsForPlanStubbed': () => ({
		id: 'apps.listAccountsForPlanStubbed',
		method: 'GET',
		path: '/marketplace_listing/stubbed/plans/{plan_id}/accounts',
		request: 'none',
		response: 'json',
		fields: [
			['plan_id', 'path', 'plan_id'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				plan_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the plan.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description: 'The property to sort the results by.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'To return the oldest accounts first, set to `asc`. Ignored without the `sort` parameter.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['plan_id'],
		},
		output: { type: 'array', items: { $ref: 'marketplace-purchase' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listInstallationReposForAuthenticatedUser': () => ({
		id: 'apps.listInstallationReposForAuthenticatedUser',
		method: 'GET',
		path: '/user/installations/{installation_id}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['installation_id', 'path', 'installation_id'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				installation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the installation.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['installation_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'repositories'],
			properties: {
				total_count: { type: 'integer' },
				repository_selection: { type: 'string' },
				repositories: {
					type: 'array',
					items: {
						allOf: [
							{ $ref: 'repository' },
							{
								type: 'object',
								properties: {
									custom_properties: {
										type: 'object',
										description:
											'The custom properties that were defined for the repository. The keys are the custom property names, and the values are the corresponding custom property values. Present for org repos only.',
										additionalProperties: true,
									},
								},
							},
						],
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listInstallationRequestsForAuthenticatedApp': () => ({
		id: 'apps.listInstallationRequestsForAuthenticatedApp',
		method: 'GET',
		path: '/app/installation-requests',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: {
			type: 'array',
			items: { $ref: 'integration-installation-request' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listInstallations': () => ({
		id: 'apps.listInstallations',
		method: 'GET',
		path: '/app/installations',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['since', 'query', 'since'],
			['outdated', 'query', 'outdated'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				outdated: { type: 'string' },
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'installation' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listInstallationsForAuthenticatedUser': () => ({
		id: 'apps.listInstallationsForAuthenticatedUser',
		method: 'GET',
		path: '/user/installations',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			required: ['total_count', 'installations'],
			properties: {
				total_count: { type: 'integer' },
				installations: { type: 'array', items: { $ref: 'installation' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listPlans': () => ({
		id: 'apps.listPlans',
		method: 'GET',
		path: '/marketplace_listing/plans',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'marketplace-listing-plan' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listPlansStubbed': () => ({
		id: 'apps.listPlansStubbed',
		method: 'GET',
		path: '/marketplace_listing/stubbed/plans',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'marketplace-listing-plan' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listReposAccessibleToInstallation': () => ({
		id: 'apps.listReposAccessibleToInstallation',
		method: 'GET',
		path: '/installation/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			required: ['total_count', 'repositories'],
			properties: {
				total_count: { type: 'integer' },
				repositories: {
					type: 'array',
					items: {
						allOf: [
							{ $ref: 'repository' },
							{
								type: 'object',
								properties: {
									custom_properties: {
										type: 'object',
										description:
											'The custom properties that were defined for the repository. The keys are the custom property names, and the values are the corresponding custom property values. Present for org repos only.',
										additionalProperties: true,
									},
								},
							},
						],
					},
				},
				repository_selection: { type: 'string' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
