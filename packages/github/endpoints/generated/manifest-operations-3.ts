// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData3: Record<string, () => unknown> = {
	'agentAutomations.editRepoAutomation': () => ({
		id: 'agentAutomations.editRepoAutomation',
		method: 'PATCH',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
			['name', 'body', 'name'],
			['enabled', 'body', 'enabled'],
			[
				'require_actor_write_permission',
				'body',
				'require_actor_write_permission',
			],
			['continuous_history', 'body', 'continuous_history'],
			['model', 'body', 'model'],
			['reasoning_effort', 'body', 'reasoning_effort'],
			['triggers', 'body', 'triggers'],
			['prompt', 'body', 'prompt'],
			['tools', 'body', 'tools'],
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
				name: { type: 'string', description: 'The name of the automation.' },
				enabled: {
					type: 'boolean',
					description:
						'Set to true to enable, false to disable. Omit to leave unchanged.',
				},
				require_actor_write_permission: {
					type: 'boolean',
					description:
						"When true, event-triggered runs require the event actor to have repo write permission, even when the org's allow_read_access_triggers policy is enabled. When policy validation is enabled, explicitly setting false returns 422 if effective organization or repository policy disallows read-access triggers. The actor requirement does not apply to interval-scheduled runs, which always run as the automation owner. Omit to leave unchanged.",
				},
				continuous_history: {
					type: 'boolean',
					description:
						'When true, runs of this automation build on the session history of its previous runs, and runs of the same automation are serialized. Not tracked in revision history. Omit to leave unchanged.',
				},
				model: {
					type: 'string',
					description:
						'The model to use for sessions triggered by this automation. Omit to leave unchanged. Send an empty string to clear the override and let the platform select the model.',
				},
				reasoning_effort: {
					description:
						"The reasoning effort to use for sessions triggered by this automation. Omit to leave unchanged. Send an empty string to clear the override and use the model's default.",
					oneOf: [
						{ type: 'string', maxLength: 0 },
						{
							type: 'string',
							enum: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
						},
					],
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
					maxLength: 10000,
				},
				tools: {
					type: 'array',
					description:
						'The tools available to the automation. Send an empty array to clear all tools.',
					items: { type: 'string' },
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
	'agentAutomations.getAutomationRevision': () => ({
		id: 'agentAutomations.getAutomationRevision',
		method: 'GET',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}/revisions/{revision_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
			['revision_id', 'path', 'revision_id'],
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
				revision_id: {
					type: 'string',
					description: 'The unique identifier of the automation revision.',
				},
			},
			required: ['automation_id', 'owner', 'repo', 'revision_id'],
		},
		output: {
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
		empty: false,
		bodyAlternatives: [],
	}),
};
