// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData4: Record<string, () => unknown> = {
	'agentAutomations.getRepoAutomation': () => ({
		id: 'agentAutomations.getRepoAutomation',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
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
				automation_id: {
					type: 'string',
					description: 'The unique identifier of the automation.',
				},
				is_tag_membership_included: {
					type: 'boolean',
					description:
						'Opt into tag membership fields: tag_ids, unavailable_tag_ids and tag_membership_version. Unavailable tag storage or policy returns an error, not an empty membership. Omit to preserve the legacy response.',
				},
			},
			required: ['automation_id', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			description:
				'A full representation of an automation including all configuration fields.',
			required: [
				'id',
				'name',
				'prompt',
				'created_at',
				'updated_at',
				'created_by',
			],
			properties: {
				id: {
					type: 'string',
					description: 'The unique identifier of the automation.',
				},
				tag_ids: {
					type: 'array',
					description:
						'Active tag IDs on a repository read that includes tag membership fields. Empty does not exclude unavailable stored references; unavailable_tag_ids lists those references. Absent is not evidence that the automation is untagged.',
					uniqueItems: true,
					items: { type: 'string' },
				},
				unavailable_tag_ids: {
					type: 'array',
					description:
						'Stored IDs with no active same-scope catalog entry, returned alongside tag_ids on a repository read that includes tag membership fields. These references count toward the one-group limit and can be explicitly detached. No names or other catalog metadata are returned. Absent means membership was not requested or is unavailable in a legacy response.',
					uniqueItems: true,
					items: { type: 'string' },
				},
				tag_membership_version: {
					type: 'string',
					description:
						'Opaque membership version, separate from catalog and automation revision versions.',
				},
				name: { type: 'string', description: 'The name of the automation.' },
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
				continuous_history: {
					type: 'boolean',
					description:
						'When true, runs of this automation build on the session history of its previous runs, and runs of the same automation are serialized. Not tracked in revision history.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
									description: 'A GitHub issue or pull request search query.',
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
				prompt: {
					type: 'string',
					description: 'The prompt for the automation.',
				},
				tools: {
					type: 'array',
					description: 'The tools available to the automation.',
					items: { type: 'string' },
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
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.getRepoAutomationTag': () => ({
		id: 'agentAutomations.getRepoAutomationTag',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automation-tags/{tag_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tag_id', 'path', 'tag_id'],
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
			},
			required: ['owner', 'repo', 'tag_id'],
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
	'agentAutomations.listAutomationRevisions': () => ({
		id: 'agentAutomations.listAutomationRevisions',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}/revisions',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
			['cursor', 'query', 'cursor'],
			['per_page', 'query', 'per_page'],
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
				automation_id: {
					type: 'string',
					description: 'The unique identifier of the automation.',
				},
				cursor: {
					type: 'string',
					description:
						'Opaque cursor identifying where to continue reading revision history, taken from the `next` link of a previous response. Omit to start from the most recent revision.',
				},
				per_page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'The number of results per page (max 100).',
				},
			},
			required: ['automation_id', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			description: "A page of an automation's revision history, newest first.",
			required: ['revisions'],
			properties: {
				revisions: {
					type: 'array',
					description: 'Revisions ordered by revision number descending.',
					items: {
						type: 'object',
						description:
							"An immutable snapshot of an automation's public definition after one configuration save, with the attribution needed to understand who made the change. Legacy history may also contain lifecycle-only snapshots.",
						required: [
							'id',
							'automation_id',
							'revision_number',
							'change_type',
							'changed_at',
						],
						properties: {
							id: {
								type: 'string',
								description: 'The unique identifier of this revision.',
							},
							automation_id: {
								type: 'string',
								description: 'The automation this revision belongs to.',
							},
							revision_number: {
								type: 'integer',
								format: 'int64',
								description:
									"Position of this revision in the automation's history, starting at 1.",
							},
							change_type: {
								type: 'string',
								description: 'The kind of change recorded by the revision.',
								enum: [
									'created',
									'edited',
									'enabled',
									'disabled',
									'deleted',
									'rolled_back',
									'unknown',
								],
							},
							creator: {
								description:
									"The automation's original creator. Omitted when not recorded.",
								allOf: [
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
							editor: {
								description:
									'The person who made this change. Omitted for system changes and legacy records.',
								allOf: [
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
							editor_type: {
								type: 'string',
								description: 'The kind of actor that made the change.',
								enum: ['user', 'system', 'unknown'],
							},
							changed_at: {
								type: 'string',
								format: 'date-time',
								description: 'When the change was applied.',
							},
							restored_from_revision_id: {
								type: 'string',
								description:
									'The revision a rollback restored. Present only when `change_type` is `rolled_back`.',
							},
							snapshot: {
								type: 'object',
								description:
									"The automation's public detail representation after the change, including its enabled state at configuration-save time, not its current lifecycle state. Legacy deleted revisions are identified by `change_type`.",
								required: [
									'id',
									'name',
									'prompt',
									'created_at',
									'updated_at',
									'created_by',
								],
								additionalProperties: false,
								properties: {
									id: {
										type: 'string',
										description: 'The unique identifier of the automation.',
									},
									name: {
										type: 'string',
										description: 'The name of the automation.',
									},
									enabled: {
										type: 'boolean',
										description:
											'Whether the automation was enabled when this configuration was saved.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														items: {
															type: 'string',
															enum: ['comment', 'reply'],
														},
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
															enum: [
																'approved',
																'changes_requested',
																'commented',
															],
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
														description:
															'Gitignore-style changed-file path globs.',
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
									prompt: {
										type: 'string',
										description: 'The prompt for the automation.',
									},
									tools: {
										type: 'array',
										description: 'The tools available to the automation.',
										items: { type: 'string' },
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
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.listAutomations': () => ({
		id: 'agentAutomations.listAutomations',
		method: 'GET',
		path: '/agents/automations',
		request: 'none',
		response: 'json',
		fields: [
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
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
			},
			required: [],
		},
		output: {
			type: 'array',
			items: {
				type: 'object',
				description:
					'A summary representation of an automation including repository identity (used in cross-repository list responses).',
				required: [
					'id',
					'repository',
					'name',
					'created_at',
					'updated_at',
					'created_by',
				],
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
					repository: {
						type: 'object',
						description:
							'Repository identity for an automation in cross-repository list responses.',
						required: ['id', 'owner', 'name'],
						properties: {
							id: {
								type: 'integer',
								format: 'int64',
								description: 'The unique identifier of the repository.',
							},
							owner: {
								type: 'string',
								description: 'The repository owner login.',
							},
							name: { type: 'string', description: 'The repository name.' },
						},
					},
					name: { type: 'string', description: 'The name of the automation.' },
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
										description: 'A GitHub issue or pull request search query.',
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
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.listAvailableRepoAutomationTools': () => ({
		id: 'agentAutomations.listAvailableRepoAutomationTools',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automations/available-tools',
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
						'The name of the repository. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			description:
				'Tools available to the authenticated caller for configuring automations in a repository.',
			required: ['tool_groups', 'mcp_servers'],
			properties: {
				tool_groups: {
					type: 'array',
					description: 'Caller-filtered built-in automation tool groups.',
					items: {
						type: 'object',
						description: 'A group of tools available for use in automations',
						required: ['id', 'title', 'tools'],
						additionalProperties: false,
						properties: {
							id: {
								type: 'string',
								description: 'The unique identifier of the group.',
							},
							title: {
								type: 'string',
								description: 'The human-readable name of the group.',
							},
							tools: {
								type: 'array',
								description: 'The tools currently available in this group.',
								items: {
									type: 'object',
									description:
										'A tool that can be selected for use in an automation.',
									required: ['id', 'title', 'description'],
									additionalProperties: false,
									properties: {
										id: {
											type: 'string',
											description:
												'The unique identifier of the tool accepted when creating or updating an automation.',
										},
										title: {
											type: 'string',
											description: 'The human-readable name of the tool.',
										},
										description: {
											type: 'string',
											description: 'A short description of what the tool does.',
										},
										scope: {
											type: 'string',
											description:
												"The tool's behavior level. `read` tools only retrieve data. `write` tools can change data. This is not a GitHub token permission.",
											enum: ['read', 'write'],
										},
									},
								},
							},
						},
					},
				},
				mcp_servers: {
					type: 'array',
					description:
						'Configured repository MCP servers, sorted by name. Empty when repository MCP is disabled or unconfigured.',
					items: {
						type: 'object',
						description:
							"A projection of a repository MCP server's configured tool allowlist, not live tool discovery or a guarantee of runtime availability.",
						required: ['name', 'tools', 'supports_wildcard'],
						properties: {
							name: {
								type: 'string',
								description:
									'The server name from the repository MCP configuration.',
							},
							tools: {
								type: 'array',
								description:
									'Explicitly configured tools with server-qualified IDs, in configuration order. Empty when the server\'s allowlist is ["*"].',
								items: {
									type: 'object',
									description:
										'An explicitly configured MCP tool with a server-qualified ID. Descriptions and input schemas are not discovered.',
									required: ['id'],
									properties: {
										id: {
											type: 'string',
											description:
												'The tool identifier in `/` format, for example `sentry/list_issues`.',
										},
									},
								},
							},
							supports_wildcard: {
								type: 'boolean',
								description:
									'Whether the effective repository configuration permits selecting all tools on this server using ["*"], including future tools. Mutually exclusive with a non-empty tools list.',
							},
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.listAvailableRepoAutomationTriggers': () => ({
		id: 'agentAutomations.listAvailableRepoAutomationTriggers',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automations/available-triggers',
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
						'The name of the repository. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'array',
			items: {
				type: 'object',
				description: 'An available trigger for automations',
				required: ['id', 'title', 'description', 'fields'],
				additionalProperties: false,
				properties: {
					id: {
						type: 'string',
						description: 'The unique identifier of the trigger.',
					},
					title: {
						type: 'string',
						description: 'The human-readable name of the trigger.',
					},
					description: {
						type: 'string',
						description: 'A short description of when the trigger fires.',
					},
					fields: {
						type: 'array',
						description:
							'The fields that can be specified to configure this trigger.',
						items: {
							type: 'object',
							description:
								'A filter that can be configured when using a trigger in an automation.',
							required: ['id', 'label', 'required', 'schema'],
							additionalProperties: false,
							properties: {
								id: {
									type: 'string',
									description: 'The stable identifier of the field.',
								},
								label: {
									type: 'string',
									description: 'The human-readable name of the field.',
								},
								required: {
									type: 'boolean',
									description: 'Whether the field must be provided.',
								},
								description: {
									type: 'string',
									description: 'The human-readable description of the field.',
								},
								schema: {
									description:
										'A JSON Schema fragment describing the expected structure of the field value.',
									oneOf: [
										{
											type: 'object',
											required: ['type'],
											additionalProperties: false,
											properties: {
												type: { type: 'string', enum: ['string'] },
												enum: {
													type: 'array',
													description: 'The allowed string values.',
													items: { type: 'string' },
												},
												minLength: {
													type: 'integer',
													description: 'The minimum accepted string length.',
													minimum: 0,
												},
											},
										},
										{
											type: 'object',
											required: ['type', 'items'],
											additionalProperties: false,
											properties: {
												type: { type: 'string', enum: ['array'] },
												items: {
													type: 'object',
													required: ['type'],
													additionalProperties: false,
													properties: {
														type: { type: 'string', enum: ['string'] },
														enum: {
															type: 'array',
															description: 'The allowed string item values.',
															items: { type: 'string' },
														},
														minLength: {
															type: 'integer',
															description:
																'The minimum accepted string item length.',
															minimum: 0,
														},
													},
												},
												minItems: {
													type: 'integer',
													description:
														'The minimum accepted number of array items.',
													minimum: 0,
												},
												maxItems: {
													type: 'integer',
													description:
														'The maximum accepted number of array items.',
													minimum: 0,
												},
												uniqueItems: {
													type: 'boolean',
													description:
														'Whether duplicate array items are rejected.',
												},
											},
										},
										{
											type: 'object',
											required: ['type'],
											additionalProperties: false,
											properties: {
												type: { type: 'string', enum: ['integer'] },
												enum: {
													type: 'array',
													description: 'The allowed integer values.',
													items: { type: 'integer' },
												},
												minimum: {
													type: 'integer',
													description: 'The minimum accepted integer value.',
												},
												maximum: {
													type: 'integer',
													description: 'The maximum accepted integer value.',
												},
											},
										},
									],
								},
							},
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.listRepoAutomationTags': () => ({
		id: 'agentAutomations.listRepoAutomationTags',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automation-tags',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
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
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			description:
				'Caller-visible active tags, filtered before counting and pagination.',
			required: ['tags', 'total_count'],
			properties: {
				tags: {
					type: 'array',
					description: 'Tags on this page, ordered by stable ID.',
					items: {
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
							description: {
								type: 'string',
								description: 'Description of the tag.',
							},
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
				},
				total_count: {
					type: 'integer',
					format: 'int32',
					description:
						'Total caller-visible tags before pagination, not the raw catalog count.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.listRepoAutomationTasks': () => ({
		id: 'agentAutomations.listRepoAutomationTasks',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}/tasks',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['state', 'query', 'state'],
			['is_archived', 'query', 'is_archived'],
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
				automation_id: {
					type: 'string',
					description: 'The unique identifier of the automation.',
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
			},
			required: ['automation_id', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			description: 'A page of tasks created by an automation.',
			required: ['tasks'],
			properties: {
				tasks: {
					type: 'array',
					description: 'Tasks created by the automation.',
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
							clients: {
								type: 'array',
								description:
									'Known client products that created or participated in this task, independent of its executing agents. Omitted when no client identity is known.',
								items: {
									type: 'object',
									required: ['integration_id', 'slug', 'creator'],
									properties: {
										integration_id: {
											type: 'string',
											description:
												'Server-resolved integration identity for the client product.',
										},
										slug: {
											type: 'string',
											description:
												'Stable client product identifier, not an agent or host identifier. Clients must tolerate unknown future slugs.',
										},
										creator: {
											type: 'boolean',
											description:
												'True only when the service has explicit evidence this client created the containing session or task. False does not imply the original client is known.',
										},
									},
								},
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
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
