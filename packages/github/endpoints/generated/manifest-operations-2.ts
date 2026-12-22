// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData2: Record<string, () => unknown> = {
	'agentAutomations.createRepoAutomation': () => ({
		id: 'agentAutomations.createRepoAutomation',
		method: 'POST',
		path: '/agents/repos/{owner}/{repo}/automations',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
			['triggers', 'body', 'triggers'],
			['prompt', 'body', 'prompt'],
			['model', 'body', 'model'],
			['reasoning_effort', 'body', 'reasoning_effort'],
			['tools', 'body', 'tools'],
			['enabled', 'body', 'enabled'],
			['type', 'body', 'type'],
			[
				'require_actor_write_permission',
				'body',
				'require_actor_write_permission',
			],
			['continuous_history', 'body', 'continuous_history'],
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
				name: { type: 'string', description: 'The name of the automation.' },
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
					maxLength: 10000,
				},
				model: {
					type: 'string',
					description:
						'The model to use for sessions triggered by this automation. Omit or leave empty to let the platform select the model.',
				},
				reasoning_effort: {
					description:
						"The reasoning effort to use for sessions triggered by this automation. Omit or leave empty to use the model's default.",
					oneOf: [
						{ type: 'string', maxLength: 0 },
						{
							type: 'string',
							enum: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
						},
					],
				},
				tools: {
					type: 'array',
					description: 'The tools available to the automation.',
					items: { type: 'string' },
				},
				enabled: {
					type: 'boolean',
					description:
						'Whether the automation should be created enabled. Defaults to true when omitted.',
				},
				type: {
					type: 'string',
					description:
						'The type of automation, fixed at creation. `personal` keeps it private to its creator and its runs act as that user. `shared` makes it belong to the repository, visible to anyone with read access to the repository and maintainable by anyone with write access to the repository, and its runs act as the Copilot app rather than as a person. `shared` is rejected when repository ownership is not available for the repository. Supported values: `personal`, `shared`. Defaults to `personal`.',
					enum: ['personal', 'shared'],
				},
				require_actor_write_permission: {
					type: 'boolean',
					description:
						"When true, event-triggered runs require the event actor to have repo write permission, even when the org's allow_read_access_triggers policy is enabled. When policy validation is enabled, explicitly setting false returns 422 if effective organization or repository policy disallows read-access triggers. If omitted, defaults to false when policy permits read-access triggers, otherwise true. The actor requirement does not apply to interval-scheduled runs, which always run as the automation owner.",
				},
				continuous_history: {
					type: 'boolean',
					description:
						'When true, runs of this automation build on the session history of its previous runs, and runs of the same automation are serialized. Not tracked in revision history. Defaults to false.',
				},
			},
			required: ['name', 'owner', 'prompt', 'repo'],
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
	'agentAutomations.createRepoAutomationTag': () => ({
		id: 'agentAutomations.createRepoAutomationTag',
		method: 'POST',
		path: '/agents/repos/{owner}/{repo}/automation-tags',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['idempotency_key', 'body', 'idempotency_key'],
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
				name: { type: 'string', description: 'Display name for the new tag.' },
				description: {
					type: 'string',
					description:
						'Description of the new tag. Omit for an empty description.',
				},
				idempotency_key: {
					type: 'string',
					description:
						"Caller-generated key, 1-256 bytes of UTF-8, that names one logical create, such as a random UUID. When a create's outcome is unknown, retry with the same key: the retry returns the stored tag with its current display fields, even if the retry supplies a different name or description. It does not update the tag. Keys are scoped to the caller and repository. A new key creates a new tag, even when the name matches an existing one. Reusing a key after its tag was deleted returns 409.",
					minLength: 1,
				},
			},
			required: ['idempotency_key', 'name', 'owner', 'repo'],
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
	'agentAutomations.createRepoAutomationTask': () => ({
		id: 'agentAutomations.createRepoAutomationTask',
		method: 'POST',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}/tasks',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
			['event', 'body', 'event'],
			['context', 'body', 'context'],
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
				event: {
					type: 'string',
					description: 'The event to trigger. Only `manual` is supported.',
					enum: ['manual'],
				},
				context: {
					type: 'string',
					description:
						"Additional context for this automation run, up to 10,000 characters. Supported only when `event` is `manual`. The context supplements the automation's configured instructions.",
					maxLength: 10000,
				},
			},
			required: ['automation_id', 'event', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			description: 'Response from accepting an automation run request.',
			required: ['task_id', 'automation_id', 'event'],
			properties: {
				task_id: {
					type: 'string',
					description:
						'The preallocated ID of the accepted run. The task may not yet be readable, and downstream skips or failures can prevent its creation.',
				},
				automation_id: {
					type: 'string',
					description: 'The ID of the automation that was triggered.',
				},
				event: {
					type: 'string',
					description:
						'The trigger event name, always "manual" for public API runs.',
					enum: ['manual'],
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.deleteRepoAutomation': () => ({
		id: 'agentAutomations.deleteRepoAutomation',
		method: 'DELETE',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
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
			},
			required: ['automation_id', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agentAutomations.deleteRepoAutomationTag': () => ({
		id: 'agentAutomations.deleteRepoAutomationTag',
		method: 'DELETE',
		path: '/agents/repos/{owner}/{repo}/automation-tags/{tag_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tag_id', 'path', 'tag_id'],
			['expected_tag_version', 'query', 'expected_tag_version'],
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
				expected_tag_version: {
					type: 'string',
					description:
						"The version from the caller's tag read, copied unchanged. Empty or stale versions return 409 without a write.",
				},
			},
			required: ['expected_tag_version', 'owner', 'repo', 'tag_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'agentAutomations.detachAutomationTag': () => ({
		id: 'agentAutomations.detachAutomationTag',
		method: 'DELETE',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}/tags/{tag_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
			['tag_id', 'path', 'tag_id'],
			[
				'expected_tag_membership_version',
				'query',
				'expected_tag_membership_version',
			],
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
				tag_id: {
					type: 'string',
					minLength: 1,
					description:
						'Stable opaque tag ID in the repository authoring scope, not a display name.',
				},
				expected_tag_membership_version: {
					type: 'string',
					description:
						"The tag_membership_version from the caller's automation read, or version from its membership read, copied unchanged. Empty or stale versions return 409 without a write.",
				},
			},
			required: [
				'automation_id',
				'expected_tag_membership_version',
				'owner',
				'repo',
				'tag_id',
			],
		},
		output: {
			type: 'object',
			description:
				'Stored membership for an accessible automation, split into active and unavailable IDs. Missing stored membership makes both arrays empty. The version covers membership writes only: catalog changes can move IDs between the arrays without changing this version. Reads are not cross-record snapshots. Unavailable IDs disclose only references already stored on this accessible automation, not names or catalog existence.',
			required: ['automation_id', 'tag_ids', 'unavailable_tag_ids', 'version'],
			properties: {
				automation_id: { type: 'string', description: 'Stable automation ID.' },
				tag_ids: {
					type: 'array',
					description:
						'Active stable tag IDs. An empty array does not exclude unavailable stored references.',
					uniqueItems: true,
					items: { type: 'string' },
				},
				unavailable_tag_ids: {
					type: 'array',
					description:
						'Stored IDs with no active same-scope catalog entry. These references still count toward the one-group limit and can be explicitly detached. No names or other catalog metadata are returned.',
					uniqueItems: true,
					items: { type: 'string' },
				},
				version: {
					type: 'string',
					description:
						'Opaque membership version for the next attach or detach.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
