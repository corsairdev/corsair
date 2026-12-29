// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
// Entries are SentryOperation values; manifest.ts reads them.
export const operationData1: Record<string, () => unknown> = {
	'issues.bulkUpdate': () => ({
		id: 'issues.bulkUpdate',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/issues/',
		auth: 'token',
		request: 'json',
		response: 'json',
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
			['inbox', 'body', 'inbox'],
			['status', 'body', 'status'],
			['statusDetails', 'body', 'statusDetails'],
			['substatus', 'body', 'substatus'],
			['hasSeen', 'body', 'hasSeen'],
			['isBookmarked', 'body', 'isBookmarked'],
			['isPublic', 'body', 'isPublic'],
			['isSubscribed', 'body', 'isSubscribed'],
			['merge', 'body', 'merge'],
			['discard', 'body', 'discard'],
			['assignedTo', 'body', 'assignedTo'],
			['priority', 'body', 'priority'],
			['ignoreDuration', 'body', 'ignoreDuration'],
			['ignoreCount', 'body', 'ignoreCount'],
			['ignoreWindow', 'body', 'ignoreWindow'],
			['ignoreUserCount', 'body', 'ignoreUserCount'],
			['ignoreUserWindow', 'body', 'ignoreUserWindow'],
			['snoozeDuration', 'body', 'snoozeDuration'],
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
						'The list of issue IDs to mutate. It is optional for status updates, in which an implicit `update all` is assumed.',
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
				inbox: {
					type: 'boolean',
					description: 'If true, marks the issue as reviewed by the requestor.',
				},
				status: {
					type: 'string',
					description:
						'The new status for the issues. * `resolved` * `unresolved` * `ignored` * `resolvedInNextRelease` * `muted`',
					enum: [
						'resolved',
						'unresolved',
						'ignored',
						'resolvedInNextRelease',
						'muted',
					],
				},
				statusDetails: {
					description:
						'Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project.',
					allOf: [{ $ref: 'StatusDetailsValidator' }],
				},
				substatus: {
					type: 'string',
					nullable: true,
					description:
						'The new substatus of the issue. * `archived_until_escalating` * `archived_until_condition_met` * `archived_forever` * `escalating` * `ongoing` * `regressed` * `new`',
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
				hasSeen: {
					type: 'boolean',
					description: 'If true, marks the issue as seen by the requestor.',
				},
				isBookmarked: {
					type: 'boolean',
					description: 'If true, bookmarks the issue for the requestor.',
				},
				isPublic: {
					type: 'boolean',
					description: 'If true, publishes the issue.',
				},
				isSubscribed: {
					type: 'boolean',
					description: 'If true, subscribes the requestor to the issue.',
				},
				merge: {
					type: 'boolean',
					description: 'If true, merges the issues together.',
				},
				discard: {
					type: 'boolean',
					description: 'If true, discards the issues instead of updating them.',
				},
				assignedTo: {
					type: 'string',
					description:
						'The user or team that should be assigned to the issues. Values take the form of ``, `user:`, `, `, or `team:`.',
				},
				priority: {
					type: 'string',
					description:
						'The priority that should be set for the issues * `low` * `medium` * `high`',
					enum: ['low', 'medium', 'high'],
				},
				ignoreDuration: {
					type: 'integer',
					description: 'Ignore the issue for this many minutes.',
					minimum: 0,
				},
				ignoreCount: {
					type: 'integer',
					description:
						'Ignore the issue until it is seen this many more times.',
					minimum: 0,
				},
				ignoreWindow: {
					type: 'integer',
					description:
						'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
					minimum: 0,
					maximum: 10080,
				},
				ignoreUserCount: {
					type: 'integer',
					description:
						'Ignore the issue until it affects this many more users.',
					minimum: 0,
				},
				ignoreUserWindow: {
					type: 'integer',
					description:
						'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
					minimum: 0,
					maximum: 10080,
				},
				snoozeDuration: {
					type: 'integer',
					nullable: true,
					description: 'Snooze the issue for this many minutes.',
					minimum: 0,
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationGroupIndexPutResponse' },
		empty: true,
	}),
	'issues.bulkUpdateForProject': () => ({
		id: 'issues.bulkUpdateForProject',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['id', 'query', 'id'],
			['query', 'query', 'query'],
			['status', 'body', 'status'],
			['statusDetails', 'body', 'statusDetails'],
			['ignoreDuration', 'body', 'ignoreDuration'],
			['isPublic', 'body', 'isPublic'],
			['merge', 'body', 'merge'],
			['assignedTo', 'body', 'assignedTo'],
			['hasSeen', 'body', 'hasSeen'],
			['isBookmarked', 'body', 'isBookmarked'],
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
						'A list of IDs of the issues to be mutated. This parameter shall be repeated for each issue. It is optional only if a status is mutated in which case an implicit update all is assumed.',
				},
				query: {
					type: 'string',
					description:
						'An optional Sentry structured search query that selects the issues to update when `id` is not provided. If not provided an implied `"is:unresolved"` is assumed. Use `is:` (e.g. `is:resolved`) to limit it to issues with that status.',
				},
				status: {
					type: 'string',
					description:
						'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
				},
				statusDetails: {
					type: 'object',
					description:
						'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
					properties: {
						inRelease: { type: 'string' },
						inNextRelease: { type: 'boolean' },
						inCommit: { type: 'string' },
						ignoreDuration: { type: 'integer' },
						ignoreCount: { type: 'integer' },
						ignoreWindow: { type: 'integer' },
						ignoreUserCount: { type: 'integer' },
						ignoreUserWindow: { type: 'integer' },
					},
				},
				ignoreDuration: {
					type: 'integer',
					description: 'The number of minutes to ignore this issue.',
				},
				isPublic: {
					type: 'boolean',
					description: 'Sets the issue to public or private.',
				},
				merge: {
					type: 'boolean',
					description: 'Allows to merge or unmerge different issues.',
				},
				assignedTo: {
					type: 'string',
					description:
						'The actor ID (or username) of the user or team that should be assigned to this issue.',
				},
				hasSeen: {
					type: 'boolean',
					description:
						'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
				},
				isBookmarked: {
					type: 'boolean',
					description:
						'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['isPublic', 'status', 'statusDetails'],
			properties: {
				isPublic: {
					type: 'boolean',
					description: 'Whether the issues are shared publicly.',
				},
				status: {
					type: 'string',
					description: 'The new status of the issues.',
					enum: ['resolved', 'unresolved', 'ignored'],
				},
				statusDetails: {
					type: 'object',
					description:
						'Details of the new status, such as the release that resolves the issues or when an ignore expires. Empty when the new status has no details.',
					properties: {
						ignoreCount: {
							type: 'integer',
							nullable: true,
							description:
								'Number of additional events after which the issues stop being ignored.',
						},
						ignoreUntil: {
							type: 'string',
							nullable: true,
							description: 'When the issues stop being ignored.',
						},
						ignoreUserCount: {
							type: 'integer',
							nullable: true,
							description:
								'Number of additional affected users after which the issues stop being ignored.',
						},
						ignoreUserWindow: {
							type: 'integer',
							nullable: true,
							description: 'Time window in minutes for ignoreUserCount.',
						},
						ignoreWindow: {
							type: 'integer',
							nullable: true,
							description: 'Time window in minutes for ignoreCount.',
						},
						ignoreUntilEscalating: {
							type: 'boolean',
							description:
								'Whether the issues stay ignored until they escalate.',
						},
						actor: {
							type: 'object',
							nullable: true,
							description: 'User who ignored or resolved the issues.',
							properties: {
								id: { type: 'string', description: 'ID of the user.' },
								name: { type: 'string', description: 'Name of the user.' },
								username: {
									type: 'string',
									description: 'Username of the user.',
								},
								email: {
									type: 'string',
									description: 'Email address of the user.',
								},
							},
						},
						inNextRelease: {
							type: 'boolean',
							description:
								'Whether the issues are resolved in the next release.',
						},
						inRelease: {
							type: 'string',
							description: 'Version of the release the issues are resolved in.',
						},
						inCommit: {
							type: 'object',
							description: 'Commit the issues are resolved in.',
							properties: {
								id: { type: 'string', description: 'Commit SHA.' },
								message: {
									type: 'string',
									nullable: true,
									description: 'Commit message.',
								},
								dateCreated: {
									type: 'string',
									description: 'When the commit was made.',
								},
							},
						},
					},
				},
			},
		},
		empty: false,
	}),
	'issues.createExternalIssue': () => ({
		id: 'issues.createExternalIssue',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/{integration_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['integration_id', 'path', 'integration_id'],
			['title', 'body', 'title'],
			['description', 'body', 'description'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
				title: {
					type: 'string',
					description: 'The title of the external issue to create.',
				},
				description: {
					type: 'string',
					description:
						'The description (body) of the external issue to create.',
				},
			},
			required: [
				'integration_id',
				'issue_id',
				'organization_id_or_slug',
				'title',
			],
		},
		output: { $ref: 'ExternalIssueLinkResponse' },
		empty: false,
	}),
	'issues.deleteExternalIssue': () => ({
		id: 'issues.deleteExternalIssue',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/external-issues/{external_issue_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['external_issue_id', 'path', 'external_issue_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				external_issue_id: {
					type: 'string',
					description: 'The ID of the custom integration issue link to remove.',
				},
			},
			required: ['external_issue_id', 'issue_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'issues.getAutofix': () => ({
		id: 'issues.getAutofix',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/autofix/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['llmFormat', 'query', 'llmFormat'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				llmFormat: {
					type: 'string',
					enum: ['json', 'markdown', 'xml'],
					description:
						'If set, adds a `formatted` field to the response with the autofix rendered as the requested format for LLM consumption.',
				},
			},
			required: ['issue_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'AutofixStateResponse' },
		empty: false,
	}),
	'issues.getEvent': () => ({
		id: 'issues.getEvent',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/events/{event_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['event_id', 'path', 'event_id'],
			['environment', 'query', 'environment'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['statsPeriod', 'query', 'statsPeriod'],
			['statsPeriodStart', 'query', 'statsPeriodStart'],
			['statsPeriodEnd', 'query', 'statsPeriodEnd'],
			['collapse', 'query', 'collapse'],
			['llmFormat', 'query', 'llmFormat'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				event_id: {
					type: 'string',
					description:
						"The ID of the event to retrieve, or 'latest', 'oldest', or 'recommended'.",
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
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
				collapse: {
					anyOf: [
						{
							type: 'array',
							items: { type: 'string', enum: ['adjacentEvents'] },
						},
						{ type: 'string', enum: ['adjacentEvents'] },
					],
					description:
						'Parts of the response to skip computing. Specify `adjacentEvents` to skip looking up the neighboring events in the issue; `nextEventID` and `previousEventID` are then always `null`. Unknown values are ignored.',
				},
				llmFormat: {
					type: 'string',
					enum: ['json', 'markdown', 'xml'],
					description:
						'If set, adds a `formatted` field to the response with the event rendered as the requested format for LLM consumption.',
				},
			},
			required: ['event_id', 'issue_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'IssueEventDetailsResponse' },
		empty: false,
	}),
	'issues.getIntegrationConfig': () => ({
		id: 'issues.getIntegrationConfig',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/{integration_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['integration_id', 'path', 'integration_id'],
			['action', 'query', 'action'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
				action: {
					type: 'string',
					enum: ['create', 'link'],
					description:
						'Whether to fetch the config for linking an existing external issue (`link`) or creating a new one (`create`).',
				},
			},
			required: [
				'action',
				'integration_id',
				'issue_id',
				'organization_id_or_slug',
			],
		},
		output: { $ref: 'IntegrationIssueConfigResponse' },
		empty: false,
	}),
	'issues.getShared': () => ({
		id: 'issues.getShared',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/shared/issues/{share_id}/',
		auth: 'none',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['share_id', 'path', 'share_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				share_id: {
					type: 'string',
					description: 'The share ID of the issue, from its public share link.',
				},
			},
			required: ['organization_id_or_slug', 'share_id'],
		},
		output: { $ref: 'SharedIssueResponse' },
		empty: false,
	}),
	'issues.getTag': () => ({
		id: 'issues.getTag',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/tags/{key}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['issue_id', 'path', 'issue_id'],
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['key', 'path', 'key'],
			['environment', 'query', 'environment'],
		],
		input: {
			type: 'object',
			properties: {
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				key: {
					type: 'string',
					description: 'The tag key to look the values up for.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
			},
			required: ['issue_id', 'key', 'organization_id_or_slug'],
		},
		output: { $ref: 'TagKeyDetailsDict' },
		empty: false,
	}),
	'issues.linkExternalIssue': () => ({
		id: 'issues.linkExternalIssue',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/{integration_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['integration_id', 'path', 'integration_id'],
			['externalIssue', 'body', 'externalIssue'],
			['repo', 'body', 'repo'],
			['comment', 'body', 'comment'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
				externalIssue: {
					type: 'string',
					description:
						'The identifier or full URL of the existing external issue to link. URL support depends on the selected integration.',
				},
				repo: {
					type: 'string',
					description:
						'The repository containing the external issue, in owner/name format. Required by GitHub, GitHub Enterprise, and Bitbucket integrations.',
				},
				comment: {
					type: 'string',
					description:
						'An optional comment to post to the external issue when linking, if supported by the integration.',
				},
			},
			required: [
				'externalIssue',
				'integration_id',
				'issue_id',
				'organization_id_or_slug',
			],
		},
		output: { $ref: 'ExternalIssueLinkResponse' },
		empty: false,
	}),
	'issues.listEvents': () => ({
		id: 'issues.listEvents',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/events/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['statsPeriod', 'query', 'statsPeriod'],
			['statsPeriodStart', 'query', 'statsPeriodStart'],
			['statsPeriodEnd', 'query', 'statsPeriodEnd'],
			['environment', 'query', 'environment'],
			['full', 'query', 'full'],
			['sample', 'query', 'sample'],
			['query', 'query', 'query'],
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
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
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
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				full: {
					type: 'boolean',
					description:
						'Specify true to include the full event body, including the stacktrace, in the event payload. When true, the page size is capped at 10.',
				},
				sample: {
					type: 'boolean',
					description:
						'Return events in pseudo-random order. This is deterministic so an identical query will always return the same events in the same order.',
				},
				query: {
					type: 'string',
					description:
						'An optional search query for filtering events. See search syntax (https://docs.sentry.io/concepts/search/) and queryable event properties at Sentry Search Documentation (https://docs.sentry.io/concepts/search/searchable-properties/events/) for more information. An example query might be `query=transaction:foo AND release:abc`',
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
			required: ['issue_id', 'organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'GroupEventsResponseDict' },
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
	'issues.listExternalIssues': () => ({
		id: 'issues.listExternalIssues',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/external-issues/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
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
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['issue_id', 'organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'GroupExternalIssueResponse' },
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
	'issues.listForOrganization': () => ({
		id: 'issues.listForOrganization',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['environment', 'query', 'environment'],
			['project', 'query', 'project'],
			['statsPeriod', 'query', 'statsPeriod'],
			['statsPeriodStart', 'query', 'statsPeriodStart'],
			['statsPeriodEnd', 'query', 'statsPeriodEnd'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['groupStatsPeriod', 'query', 'groupStatsPeriod'],
			['shortIdLookup', 'query', 'shortIdLookup'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['expand', 'query', 'expand'],
			['collapse', 'query', 'collapse'],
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
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				project: { $ref: 'shared_40df67cc8a' },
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
				groupStatsPeriod: {
					type: 'string',
					enum: ['', '14d', '24h', 'auto'],
					description:
						'The timeline on which stats for the groups should be presented.',
				},
				shortIdLookup: {
					type: 'string',
					enum: ['0', '1'],
					description:
						'If this is set to `1` then the query will be parsed for issue short IDs. These may ignore other filters (e.g. projects), which is why it is an opt-in.',
				},
				query: {
					type: 'string',
					description:
						'An optional search query for filtering issues. A default query will apply if no query is set. For all results use this parameter with an empty string.',
				},
				sort: { $ref: 'shared_7ed221c2b3' },
				limit: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'The maximum number of issues to return. The maximum is 100.',
				},
				expand: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'inbox',
									'integrationIssues',
									'latestEventHasAttachments',
									'owners',
									'sentryAppIssues',
									'sessions',
								],
							},
						},
						{
							type: 'string',
							enum: [
								'inbox',
								'integrationIssues',
								'latestEventHasAttachments',
								'owners',
								'sentryAppIssues',
								'sessions',
							],
						},
					],
					description: 'Additional data to include in the response.',
				},
				collapse: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: ['base', 'filtered', 'lifetime', 'stats', 'unhandled'],
							},
						},
						{
							type: 'string',
							enum: ['base', 'filtered', 'lifetime', 'stats', 'unhandled'],
						},
					],
					description:
						'Fields to remove from the response to improve query performance.',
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
				items: { $ref: 'OrganizationGroupIndexGetResponse' },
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
	'issues.listHashes': () => ({
		id: 'issues.listHashes',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/hashes/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['full', 'query', 'full'],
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
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				full: {
					type: 'boolean',
					description:
						'Specify true to include the full event body, including the stacktrace, in the event payload. When true, the page size is capped at 10.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['issue_id', 'organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'GroupHashesResponse' },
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
	'issues.listIntegrations': () => ({
		id: 'issues.listIntegrations',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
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
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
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
						'The maximum number of integrations to return per page (1–100).',
				},
			},
			required: ['issue_id', 'organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'IssueIntegrationsResponse' },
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
	'issues.listTagValues': () => ({
		id: 'issues.listTagValues',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/tags/{key}/values/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['issue_id', 'path', 'issue_id'],
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['key', 'path', 'key'],
			['sort', 'query', 'sort'],
			['environment', 'query', 'environment'],
		],
		input: {
			type: 'object',
			properties: {
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				key: {
					type: 'string',
					description: 'The tag key to look the values up for.',
				},
				sort: {
					type: 'string',
					enum: ['age', 'count', 'date', 'id'],
					description:
						'Sort order of the resulting tag values. Default is `id`.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
			},
			required: ['issue_id', 'key', 'organization_id_or_slug'],
		},
		output: { $ref: 'TagKeyValuesDict' },
		empty: false,
	}),
	'issues.resolveShortId': () => ({
		id: 'issues.resolveShortId',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/shortids/{issue_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['collapse', 'query', 'collapse'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: 'The short ID of the issue to resolve.',
				},
				collapse: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: ['base', 'filtered', 'lifetime', 'stats', 'unhandled'],
							},
						},
						{
							type: 'string',
							enum: ['base', 'filtered', 'lifetime', 'stats', 'unhandled'],
						},
					],
					description:
						'Fields to remove from the response to improve query performance.',
				},
			},
			required: ['issue_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'ShortIdLookupResponse' },
		empty: false,
	}),
	'issues.startAutofix': () => ({
		id: 'issues.startAutofix',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/autofix/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['step', 'body', 'step'],
			['stopping_point', 'body', 'stopping_point'],
			['run_id', 'body', 'run_id'],
			['sentry_run_id', 'body', 'sentry_run_id'],
			['integration_id', 'body', 'integration_id'],
			['provider', 'body', 'provider'],
			['user_context', 'body', 'user_context'],
			['repo_name', 'body', 'repo_name'],
			['insert_index', 'body', 'insert_index'],
			['referrer', 'body', 'referrer'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				step: {
					type: 'string',
					description:
						'Which autofix step to run. * `root_cause` * `solution` * `code_changes` * `pr_iteration` * `open_pr` * `coding_agent_handoff`',
					enum: [
						'root_cause',
						'solution',
						'code_changes',
						'pr_iteration',
						'open_pr',
						'coding_agent_handoff',
					],
				},
				stopping_point: {
					type: 'string',
					description:
						'Where the issue fix process should stop. If not provided, will run to root cause. * `root_cause` * `solution` * `code_changes` * `open_pr`',
					enum: ['root_cause', 'solution', 'code_changes', 'open_pr'],
				},
				run_id: {
					type: 'integer',
					description:
						"**Deprecated** in favor of sentry_run_id; retained for backward compatibility. The existing run's numeric Seer id to continue. If neither run_id nor sentry_run_id is provided, starts a new run.",
				},
				sentry_run_id: {
					type: 'string',
					description:
						"Existing run's UUID to continue. Preferred over run_id, and takes precedence when both are given.",
				},
				integration_id: {
					type: 'integer',
					description:
						'Coding agent integration ID. Required for coding_agent_handoff step (unless provider is specified).',
				},
				provider: {
					type: 'string',
					description:
						"Coding agent provider (e.g., 'github_copilot'). Alternative to integration_id for user-authenticated providers.",
				},
				user_context: {
					type: 'string',
					description: 'Optional user context to append to the step prompt.',
					maxLength: 10000,
				},
				repo_name: {
					type: 'string',
					description:
						'Optional repository name for which to create the pull request. Do not pass a repository name to create pull requests in all relevant repositories.',
				},
				insert_index: {
					type: 'integer',
					description:
						'Block index to insert at. When provided, truncates blocks after this point for retry-from-step.',
				},
				referrer: {
					type: 'string',
					description:
						'Referrer identifying where the issue fix was triggered from.',
				},
			},
			required: ['issue_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'AutofixPostResponse' },
		empty: false,
	}),
	'issues.unlinkExternalIssue': () => ({
		id: 'issues.unlinkExternalIssue',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/issues/{issue_id}/integrations/{integration_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['issue_id', 'path', 'issue_id'],
			['integration_id', 'path', 'integration_id'],
			['externalIssue', 'query', 'externalIssue'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				issue_id: {
					type: 'string',
					description: "The ID of the issue you'd like to query.",
				},
				integration_id: {
					type: 'string',
					description:
						'The ID of the integration installed on the organization.',
				},
				externalIssue: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'The ID of the `ExternalIssue` link to remove.',
				},
			},
			required: [
				'externalIssue',
				'integration_id',
				'issue_id',
				'organization_id_or_slug',
			],
		},
		empty: true,
	}),
	'members.add': () => ({
		id: 'members.add',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/members/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['email', 'body', 'email'],
			['role', 'body', 'role'],
			['orgRole', 'body', 'orgRole'],
			['teams', 'body', 'teams'],
			['teamRoles', 'body', 'teamRoles'],
			['sendInvite', 'body', 'sendInvite'],
			['reinvite', 'body', 'reinvite'],
			['regenerate', 'body', 'regenerate'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				email: {
					type: 'string',
					description: 'The email address to send the invitation to.',
					maxLength: 75,
				},
				role: {
					type: 'string',
					description:
						'Deprecated, use `orgRole`. The organization-level role to assign. * `member` - Member * `admin` - Admin * `manager` - Manager * `owner` - Owner',
					enum: ['member', 'admin', 'manager', 'owner'],
				},
				orgRole: {
					type: 'string',
					description:
						"The organization-level role of the new member. Roles include: * `billing` - Can manage payment and compliance details. * `member` - Can view and act on events, as well as view most other data within the organization. * `manager` - Has full management access to all teams and projects. Can also manage the organization's membership. * `owner` - Has unrestricted access to the organization, its...",
					enum: ['billing', 'member', 'manager', 'owner', 'admin'],
				},
				teams: {
					type: 'array',
					description:
						'Deprecated, use `teamRoles`. Slugs of teams to add the member to.',
					items: {},
				},
				teamRoles: {
					type: 'array',
					nullable: true,
					description:
						"The team and team-roles assigned to the member. Team roles can be either: - `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members. - `admin` - Has full management access to their team's membership and projects.",
					items: { type: 'object', additionalProperties: {} },
				},
				sendInvite: {
					type: 'boolean',
					description:
						'Whether or not to send an invite notification through email. Defaults to True.',
				},
				reinvite: {
					type: 'boolean',
					description:
						'Whether or not to re-invite a user who has already been invited to the organization. Defaults to True.',
				},
				regenerate: {
					type: 'boolean',
					description:
						'Reissue the invite token, invalidating any previously sent invite link.',
				},
			},
			required: ['email', 'organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationMember' },
		empty: false,
	}),
	'members.addToTeam': () => ({
		id: 'members.addToTeam',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description: 'The ID of the organization member to add to the team',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
			},
			required: ['member_id', 'organization_id_or_slug', 'team_id_or_slug'],
		},
		output: { $ref: 'BaseTeam' },
		empty: true,
	}),
	'members.delete': () => ({
		id: 'members.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/members/{member_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description: 'The ID of the member to delete.',
				},
			},
			required: ['member_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'members.get': () => ({
		id: 'members.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/members/{member_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description: 'The ID of the organization member.',
				},
			},
			required: ['member_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationMemberWithRoles' },
		empty: false,
	}),
	'members.list': () => ({
		id: 'members.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/members/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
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
				query: {
					type: 'string',
					description:
						'Limit results to members matching the given query. `id, `user.id`, ... are supported prefixes match on: `id`, `user.id`, `email`, `role`, `scope`, `isInvited`, `ssoLinked`, `has2fa`, `hasExternalUsers`. For example, `query=user.id:1234`. An unrecognized field returns no results.',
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
				items: { $ref: 'ListOrgMembersResponse' },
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
	'members.removeFromTeam': () => ({
		id: 'members.removeFromTeam',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description:
						'The ID of the organization member to delete from the team',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
			},
			required: ['member_id', 'organization_id_or_slug', 'team_id_or_slug'],
		},
		output: { $ref: 'BaseTeam' },
		empty: false,
	}),
	'members.update': () => ({
		id: 'members.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/members/{member_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
			['orgRole', 'body', 'orgRole'],
			['teamRoles', 'body', 'teamRoles'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description: 'The ID of the member to update.',
				},
				orgRole: {
					type: 'string',
					description:
						"The organization role of the member. The options are: * `billing` - Can manage payment and compliance details. * `member` - Can view and act on events, as well as view most other data within the organization. * `manager` - Has full management access to all teams and projects. Can also manage the organization's membership. * `owner` - Has unrestricted access to the organization, its data, and...",
					enum: ['billing', 'member', 'manager', 'owner', 'admin'],
				},
				teamRoles: {
					type: 'array',
					nullable: true,
					description:
						'Configures the team role of the member. The two roles are: - `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members. - `admin` - Has full management access to their team\'s membership and projects. ``json { "teamRoles": [ { "teamSlug": "ancient-gabelers", "role": "admin" }, { "teamSlug": "powerful-abolitionist", "role": "contributor" } ] } ``',
					items: { type: 'object', additionalProperties: {} },
				},
			},
			required: ['member_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationMemberWithRoles' },
		empty: false,
	}),
	'members.updateTeamRole': () => ({
		id: 'members.updateTeamRole',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/members/{member_id}/teams/{team_id_or_slug}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
			['teamRole', 'body', 'teamRole'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description: 'The ID of the organization member to change',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
				teamRole: {
					type: 'string',
					description:
						"The team-level role to switch to. Valid roles include: * `contributor` - Contributors can view and act on events, as well as view most other data within the team's projects. * `admin` - Admin privileges on the team. They can create and remove projects, and can manage the team's memberships.",
					enum: ['contributor', 'admin'],
				},
			},
			required: ['member_id', 'organization_id_or_slug', 'team_id_or_slug'],
		},
		output: { $ref: 'OrganizationMemberTeamDetails' },
		empty: false,
	}),
	'monitors.create': () => ({
		id: 'monitors.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/monitors/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'body', 'project'],
			['name', 'body', 'name'],
			['config', 'body', 'config'],
			['slug', 'body', 'slug'],
			['status', 'body', 'status'],
			['owner', 'body', 'owner'],
			['is_muted', 'body', 'is_muted'],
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
					type: 'string',
					description: 'The project ID or slug to associate the monitor to.',
				},
				name: {
					type: 'string',
					description:
						'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
					maxLength: 128,
				},
				config: {
					description: 'The configuration for the monitor.',
					allOf: [{ $ref: 'ConfigValidator' }],
				},
				slug: {
					type: 'string',
					description:
						'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
					maxLength: 50,
					pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
				},
				status: {
					type: 'string',
					description:
						'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota. * `active` * `disabled`',
					enum: ['active', 'disabled'],
				},
				owner: {
					type: 'string',
					nullable: true,
					description:
						'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
				},
				is_muted: {
					type: 'boolean',
					description: 'Disable creation of monitor incidents',
				},
			},
			required: ['config', 'name', 'organization_id_or_slug', 'project'],
		},
		output: { $ref: 'Monitor' },
		empty: false,
	}),
	'monitors.delete': () => ({
		id: 'monitors.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['monitor_id_or_slug', 'path', 'monitor_id_or_slug'],
			['environment', 'query', 'environment'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				monitor_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the monitor.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
			},
			required: ['monitor_id_or_slug', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'monitors.deleteForProject': () => ({
		id: 'monitors.deleteForProject',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['monitor_id_or_slug', 'path', 'monitor_id_or_slug'],
			['environment', 'query', 'environment'],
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
				monitor_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the monitor.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
			},
			required: [
				'monitor_id_or_slug',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		empty: true,
	}),
	'monitors.get': () => ({
		id: 'monitors.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['monitor_id_or_slug', 'path', 'monitor_id_or_slug'],
			['environment', 'query', 'environment'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				monitor_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the monitor.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
			},
			required: ['monitor_id_or_slug', 'organization_id_or_slug'],
		},
		output: { $ref: 'Monitor' },
		empty: false,
	}),
	'monitors.getForProject': () => ({
		id: 'monitors.getForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['monitor_id_or_slug', 'path', 'monitor_id_or_slug'],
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
				monitor_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the monitor.',
				},
			},
			required: [
				'monitor_id_or_slug',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'Monitor' },
		empty: false,
	}),
	'monitors.list': () => ({
		id: 'monitors.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/monitors/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['environment', 'query', 'environment'],
			['owner', 'query', 'owner'],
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
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				owner: {
					type: 'string',
					description:
						'The owner of the monitor, in the format `user:id` or `team:id`. May be specified multiple times.',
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
				items: { $ref: 'MonitorList' },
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
	'monitors.listCheckins': () => ({
		id: 'monitors.listCheckins',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/checkins/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['monitor_id_or_slug', 'path', 'monitor_id_or_slug'],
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
				monitor_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the monitor.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['monitor_id_or_slug', 'organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'CheckInList' },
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
	'monitors.listCheckinsForProject': () => ({
		id: 'monitors.listCheckinsForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/checkins/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['monitor_id_or_slug', 'path', 'monitor_id_or_slug'],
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
				monitor_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the monitor.',
				},
			},
			required: [
				'monitor_id_or_slug',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'CheckInList' },
		empty: false,
	}),
	'monitors.update': () => ({
		id: 'monitors.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/monitors/{monitor_id_or_slug}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['monitor_id_or_slug', 'path', 'monitor_id_or_slug'],
			['project', 'body', 'project'],
			['name', 'body', 'name'],
			['config', 'body', 'config'],
			['slug', 'body', 'slug'],
			['status', 'body', 'status'],
			['owner', 'body', 'owner'],
			['is_muted', 'body', 'is_muted'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				monitor_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the monitor.',
				},
				project: {
					type: 'string',
					description: 'The project ID or slug to associate the monitor to.',
				},
				name: {
					type: 'string',
					description:
						'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
					maxLength: 128,
				},
				config: {
					description: 'The configuration for the monitor.',
					allOf: [{ $ref: 'ConfigValidator' }],
				},
				slug: {
					type: 'string',
					description:
						'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
					maxLength: 50,
					pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
				},
				status: {
					type: 'string',
					description:
						'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota. * `active` * `disabled`',
					enum: ['active', 'disabled'],
				},
				owner: {
					type: 'string',
					nullable: true,
					description:
						'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
				},
				is_muted: {
					type: 'boolean',
					description: 'Disable creation of monitor incidents',
				},
			},
			required: [
				'config',
				'monitor_id_or_slug',
				'name',
				'organization_id_or_slug',
				'project',
			],
		},
		output: { $ref: 'Monitor' },
		empty: false,
	}),
	'monitors.updateForProject': () => ({
		id: 'monitors.updateForProject',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['monitor_id_or_slug', 'path', 'monitor_id_or_slug'],
			['project', 'body', 'project'],
			['name', 'body', 'name'],
			['config', 'body', 'config'],
			['slug', 'body', 'slug'],
			['status', 'body', 'status'],
			['owner', 'body', 'owner'],
			['is_muted', 'body', 'is_muted'],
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
				monitor_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the monitor.',
				},
				project: {
					type: 'string',
					description: 'The project ID or slug to associate the monitor to.',
				},
				name: {
					type: 'string',
					description:
						'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
					maxLength: 128,
				},
				config: {
					description: 'The configuration for the monitor.',
					allOf: [{ $ref: 'ConfigValidator' }],
				},
				slug: {
					type: 'string',
					description:
						'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
					maxLength: 50,
					pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
				},
				status: {
					type: 'string',
					description:
						'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota. * `active` * `disabled`',
					enum: ['active', 'disabled'],
				},
				owner: {
					type: 'string',
					nullable: true,
					description:
						'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
				},
				is_muted: {
					type: 'boolean',
					description: 'Disable creation of monitor incidents',
				},
			},
			required: [
				'config',
				'monitor_id_or_slug',
				'name',
				'organization_id_or_slug',
				'project',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'Monitor' },
		empty: false,
	}),
	'notebooks.create': () => ({
		id: 'notebooks.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/notebooks/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['title', 'body', 'title'],
			['projectIds', 'body', 'projectIds'],
			['filters', 'body', 'filters'],
			['source', 'body', 'source'],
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
					description: 'Investigation title.',
					maxLength: 255,
				},
				projectIds: {
					type: 'array',
					description:
						'Unique IDs of accessible projects to include. Defaults to an empty list.',
					items: { type: 'integer', minimum: 1 },
				},
				filters: {
					type: 'object',
					description:
						'Investigation filter object, stored with its original keys.',
					additionalProperties: {},
				},
				source: {
					type: 'object',
					description:
						'What a producer writes this notebook about. type names a registered producer source type, and the other fields depend on it. Projects come from the source, so omit projectIds. An active notebook for the same source is returned instead of a new one.',
					required: ['type'],
					additionalProperties: true,
					properties: { type: { type: 'string' } },
				},
			},
			required: ['organization_id_or_slug', 'title'],
		},
		output: { $ref: 'NotebookDetailsResponse' },
		empty: false,
	}),
	'notebooks.createBlock': () => ({
		id: 'notebooks.createBlock',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/blocks/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['notebook_id', 'path', 'notebook_id'],
			['kind', 'body', 'kind'],
			['notebookVersion', 'body', 'notebookVersion'],
			['key', 'body', 'key'],
			['revision', 'body', 'revision'],
			['position', 'body', 'position'],
			['title', 'body', 'title'],
			['content', 'body', 'content'],
			['generationPrompt', 'body', 'generationPrompt'],
			['config', 'body', 'config'],
			['display', 'body', 'display'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				notebook_id: {
					type: 'string',
					description: 'The ID of an investigation in this organization.',
				},
				kind: {
					type: 'string',
					description:
						"Block kind: text for Markdown or query for an agent-generated data query. A producer's block must be text. * `text` - Text * `query` - Query",
					enum: ['text', 'query'],
				},
				notebookVersion: {
					type: 'integer',
					description:
						'Current notebook version from the latest detail response. Stale versions return 409. Send this, or key and revision.',
					minimum: 1,
				},
				key: {
					type: 'string',
					description:
						"The producer's stable key for the block. Writing the same key again updates the block, even if a user edited or deleted it. Send with revision instead of notebookVersion. Only service accounts and Seer agents can send it.",
					maxLength: 128,
				},
				revision: {
					type: 'integer',
					description:
						"The producer's revision for the block. A block with a newer revision returns 409, and a write can raise it by at most 100.",
					minimum: 1,
					maximum: 2147483647,
				},
				position: {
					type: 'integer',
					description:
						"Index among the notebook's blocks where a producer's block goes. Later blocks shift down, and a larger index puts it last. A new block goes last when omitted, and an existing block stays put.",
					minimum: 0,
					maximum: 2147483647,
				},
				title: {
					type: 'string',
					description: 'Block title. May be empty.',
					maxLength: 255,
				},
				content: {
					type: 'string',
					description:
						"Markdown content. May be empty, except in a producer's block.",
				},
				generationPrompt: {
					type: 'string',
					description:
						'Instructions used when executing the block. May be empty.',
				},
				config: {
					type: 'object',
					description: 'Block configuration object. Nested keys are preserved.',
					additionalProperties: {},
				},
				display: {
					type: 'object',
					description:
						'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
					additionalProperties: {},
				},
			},
			required: ['kind', 'notebook_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'NotebookBlockResponse' },
		empty: false,
	}),
	'notebooks.deleteBlock': () => ({
		id: 'notebooks.deleteBlock',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/blocks/{block_id}/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['notebook_id', 'path', 'notebook_id'],
			['block_id', 'path', 'block_id'],
			['notebookVersion', 'body', 'notebookVersion'],
			['version', 'body', 'version'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				notebook_id: {
					type: 'string',
					description: 'The ID of an investigation in this organization.',
				},
				block_id: {
					type: 'string',
					description: 'The ID of an active block in this investigation.',
				},
				notebookVersion: {
					type: 'integer',
					description:
						'Current notebook version from the latest detail response. Stale versions return 409.',
					minimum: 1,
				},
				version: {
					type: 'integer',
					description:
						'Current block version from the latest block response. Stale versions return 409.',
					minimum: 1,
				},
			},
			required: [
				'block_id',
				'notebookVersion',
				'notebook_id',
				'organization_id_or_slug',
				'version',
			],
		},
		empty: true,
	}),
	'notebooks.get': () => ({
		id: 'notebooks.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['notebook_id', 'path', 'notebook_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				notebook_id: {
					type: 'string',
					description: 'The ID of an investigation in this organization.',
				},
			},
			required: ['notebook_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'NotebookDetailsResponse' },
		empty: false,
	}),
	'notebooks.reorderBlocks': () => ({
		id: 'notebooks.reorderBlocks',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/blocks/order/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['notebook_id', 'path', 'notebook_id'],
			['notebookVersion', 'body', 'notebookVersion'],
			['blockIds', 'body', 'blockIds'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				notebook_id: {
					type: 'string',
					description: 'The ID of an investigation in this organization.',
				},
				notebookVersion: {
					type: 'integer',
					description:
						'Current notebook version from the latest detail response. Stale versions return 409.',
					minimum: 1,
				},
				blockIds: {
					type: 'array',
					description:
						'Every active block ID exactly once, in the desired order.',
					items: { type: 'integer', minimum: 1 },
				},
			},
			required: [
				'blockIds',
				'notebookVersion',
				'notebook_id',
				'organization_id_or_slug',
			],
		},
		output: { $ref: 'NotebookDetailsResponse' },
		empty: false,
	}),
	'notebooks.updateBlock': () => ({
		id: 'notebooks.updateBlock',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/notebooks/{notebook_id}/blocks/{block_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['notebook_id', 'path', 'notebook_id'],
			['block_id', 'path', 'block_id'],
			['notebookVersion', 'body', 'notebookVersion'],
			['version', 'body', 'version'],
			['title', 'body', 'title'],
			['content', 'body', 'content'],
			['generationPrompt', 'body', 'generationPrompt'],
			['config', 'body', 'config'],
			['display', 'body', 'display'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				notebook_id: {
					type: 'string',
					description: 'The ID of an investigation in this organization.',
				},
				block_id: {
					type: 'string',
					description: 'The ID of an active block in this investigation.',
				},
				notebookVersion: {
					type: 'integer',
					description:
						'Current notebook version from the latest detail response. Stale versions return 409.',
					minimum: 1,
				},
				version: {
					type: 'integer',
					description:
						'Current block version from the latest block response. Stale versions return 409.',
					minimum: 1,
				},
				title: {
					type: 'string',
					description: 'Block title. May be empty.',
					maxLength: 255,
				},
				content: {
					type: 'string',
					description: 'User-authored content. May be empty.',
				},
				generationPrompt: {
					type: 'string',
					description:
						'Instructions used when executing the block. May be empty.',
				},
				config: {
					type: 'object',
					description: 'Block configuration object. Nested keys are preserved.',
					additionalProperties: {},
				},
				display: {
					type: 'object',
					description:
						'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
					additionalProperties: {},
				},
			},
			required: [
				'block_id',
				'notebookVersion',
				'notebook_id',
				'organization_id_or_slug',
				'version',
			],
		},
		output: { $ref: 'NotebookBlockResponse' },
		empty: false,
	}),
	'notificationActions.create': () => ({
		id: 'notificationActions.create',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/notifications/actions/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['trigger_type', 'body', 'trigger_type'],
			['service_type', 'body', 'service_type'],
			['integration_id', 'body', 'integration_id'],
			['target_identifier', 'body', 'target_identifier'],
			['target_display', 'body', 'target_display'],
			['projects', 'body', 'projects'],
			['sentry_app_id', 'body', 'sentry_app_id'],
			['target_type', 'body', 'target_type'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				trigger_type: {
					type: 'string',
					description:
						'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
				},
				service_type: {
					type: 'string',
					description:
						'Service that is used for sending the notification. - `email` - `slack` - `sentry_notification` - `pagerduty` - `opsgenie`',
				},
				integration_id: { $ref: 'shared_402247f6c0' },
				target_identifier: {
					type: 'string',
					description:
						'ID of the notification target, like a Slack channel ID. Required if **service_type** is `slack` or `opsgenie`.',
				},
				target_display: {
					type: 'string',
					description:
						'Name of the notification target, like a Slack channel name. Required if **service_type** is `slack` or `opsgenie`.',
				},
				projects: {
					type: 'array',
					description:
						'List of project IDs or slugs that the Notification Action is created for.',
					items: { type: 'string' },
				},
				sentry_app_id: {
					type: 'integer',
					description:
						'ID of the custom integration to notify, when the target is a Sentry app.',
				},
				target_type: {
					type: 'string',
					description: 'How the notification target is addressed.',
				},
			},
			required: ['organization_id_or_slug', 'service_type', 'trigger_type'],
		},
		output: { $ref: 'OutgoingNotificationAction' },
		empty: false,
	}),
	'notificationActions.delete': () => ({
		id: 'notificationActions.delete',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['action_id', 'path', 'action_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				action_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'ID of the notification action to retrieve',
				},
			},
			required: ['action_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'notificationActions.get': () => ({
		id: 'notificationActions.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['action_id', 'path', 'action_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				action_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'ID of the notification action to retrieve',
				},
			},
			required: ['action_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'OutgoingNotificationAction' },
		empty: false,
	}),
	'notificationActions.list': () => ({
		id: 'notificationActions.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/notifications/actions/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['project_id_or_slug', 'query', 'project_id_or_slug'],
			['triggerType', 'query', 'triggerType'],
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
				project_id_or_slug: { $ref: 'shared_8b68f085b0' },
				triggerType: {
					type: 'string',
					description:
						'Type of the trigger that causes the notification. The only supported value right now is: `spike-protection`',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { type: 'array', items: { $ref: 'OutgoingNotificationAction' } },
		empty: false,
	}),
	'notificationActions.update': () => ({
		id: 'notificationActions.update',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/notifications/actions/{action_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['action_id', 'path', 'action_id'],
			['trigger_type', 'body', 'trigger_type'],
			['service_type', 'body', 'service_type'],
			['integration_id', 'body', 'integration_id'],
			['target_identifier', 'body', 'target_identifier'],
			['target_display', 'body', 'target_display'],
			['projects', 'body', 'projects'],
			['sentry_app_id', 'body', 'sentry_app_id'],
			['target_type', 'body', 'target_type'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				action_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'ID of the notification action to retrieve',
				},
				trigger_type: {
					type: 'string',
					description:
						'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
				},
				service_type: {
					type: 'string',
					description:
						'Service that is used for sending the notification. - `email` - `slack` - `sentry_notification` - `pagerduty` - `opsgenie`',
				},
				integration_id: { $ref: 'shared_402247f6c0' },
				target_identifier: {
					type: 'string',
					description:
						'ID of the notification target, like a Slack channel ID. Required if **service_type** is `slack` or `opsgenie`.',
				},
				target_display: {
					type: 'string',
					description:
						'Name of the notification target, like a Slack channel name. Required if **service_type** is `slack` or `opsgenie`.',
				},
				projects: {
					type: 'array',
					description:
						'List of project IDs or slugs that the Notification Action is created for.',
					items: { type: 'string' },
				},
				sentry_app_id: {
					type: 'integer',
					description:
						'ID of the custom integration to notify, when the target is a Sentry app.',
				},
				target_type: {
					type: 'string',
					description: 'How the notification target is addressed.',
				},
			},
			required: [
				'action_id',
				'organization_id_or_slug',
				'service_type',
				'trigger_type',
			],
		},
		output: { $ref: 'OutgoingNotificationAction' },
		empty: false,
	}),
	'ownership.update': () => ({
		id: 'ownership.update',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/ownership/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['raw', 'body', 'raw'],
			['fallthrough', 'body', 'fallthrough'],
			['autoAssignment', 'body', 'autoAssignment'],
			['codeownersAutoSync', 'body', 'codeownersAutoSync'],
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
					description:
						'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
				},
				fallthrough: {
					type: 'boolean',
					description:
						'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
				},
				autoAssignment: {
					type: 'string',
					description:
						'Auto-assignment settings. The available options are: - Auto Assign to Issue Owner - Auto Assign to Suspect Commits - Turn off Auto-Assignment',
				},
				codeownersAutoSync: {
					type: 'boolean',
					description:
						'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'ProjectOwnership' },
		empty: false,
	}),
	'preprod.assembleArtifact': () => ({
		id: 'preprod.assembleArtifact',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/preprodartifacts/assemble/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['checksum', 'body', 'checksum'],
			['chunks', 'body', 'chunks'],
			['build_configuration', 'body', 'build_configuration'],
			['release_notes', 'body', 'release_notes'],
			['install_groups', 'body', 'install_groups'],
			['head_sha', 'body', 'head_sha'],
			['base_sha', 'body', 'base_sha'],
			['provider', 'body', 'provider'],
			['head_repo_name', 'body', 'head_repo_name'],
			['base_repo_name', 'body', 'base_repo_name'],
			['head_ref', 'body', 'head_ref'],
			['base_ref', 'body', 'base_ref'],
			['pr_number', 'body', 'pr_number'],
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
				checksum: {
					type: 'string',
					description: 'SHA-1 checksum of the whole build file.',
					pattern: '^[0-9a-f]{40}$',
				},
				chunks: {
					type: 'array',
					description:
						"SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
					items: { type: 'string', pattern: '^[0-9a-f]{40}$' },
				},
				build_configuration: {
					type: 'string',
					description:
						'Name of the build configuration, such as `Release` or `Debug`.',
				},
				release_notes: {
					type: 'string',
					description: 'Release notes to show with the build.',
				},
				install_groups: {
					type: 'array',
					description: 'Install groups that can install the build.',
					minItems: 1,
					maxItems: 16,
					uniqueItems: true,
					items: { type: 'string', minLength: 1, maxLength: 255 },
				},
				head_sha: {
					type: 'string',
					description: 'SHA of the commit the build was made from.',
					pattern: '^(|[0-9a-f]{40})$',
				},
				base_sha: {
					type: 'string',
					description:
						'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
					pattern: '^(|[0-9a-f]{40})$',
				},
				provider: {
					type: 'string',
					description: 'VCS provider of the repository, such as `github`.',
					maxLength: 255,
				},
				head_repo_name: {
					type: 'string',
					description:
						'Name of the repository the build was made from, such as `owner/repo`.',
					maxLength: 255,
				},
				base_repo_name: {
					type: 'string',
					description:
						'Name of the repository of the base commit, such as `owner/repo`.',
					maxLength: 255,
				},
				head_ref: {
					type: 'string',
					description:
						'Branch or ref the build was made from, such as `feature/xyz`.',
					maxLength: 255,
					pattern:
						'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
				},
				base_ref: {
					type: 'string',
					description: 'Branch or ref of the base commit, such as `main`.',
					maxLength: 255,
					pattern:
						'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
				},
				pr_number: {
					type: 'integer',
					description: 'Number of the pull request the build belongs to.',
					minimum: 1,
				},
			},
			required: [
				'checksum',
				'chunks',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'PreprodArtifactAssembleResponse' },
		empty: false,
	}),
	'preprod.deleteSnapshot': () => ({
		id: 'preprod.deleteSnapshot',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['snapshot_id', 'path', 'snapshot_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				snapshot_id: {
					type: 'string',
					description: 'The ID of the snapshot to delete.',
				},
			},
			required: ['organization_id_or_slug', 'snapshot_id'],
		},
		empty: true,
	}),
	'preprod.getInstallDetails': () => ({
		id: 'preprod.getInstallDetails',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/preprodartifacts/{artifact_id}/install-details/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['artifact_id', 'path', 'artifact_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				artifact_id: {
					type: 'string',
					description: 'The ID of the build artifact.',
				},
			},
			required: ['artifact_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'InstallInfoResponse' },
		empty: false,
	}),
	'preprod.getLatestBaseSnapshot': () => ({
		id: 'preprod.getLatestBaseSnapshot',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/latest-base/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['app_id', 'query', 'app_id'],
			['branch', 'query', 'branch'],
			['project', 'query', 'project'],
			['compact_metadata', 'query', 'compact_metadata'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				app_id: { type: 'string', description: 'App identifier to match.' },
				branch: {
					type: 'string',
					description: 'Git branch name to filter on.',
				},
				project: {
					anyOf: [{ type: 'integer' }, { type: 'string' }],
					description: 'Project ID or slug to scope the lookup.',
				},
				compact_metadata: {
					type: 'string',
					description:
						"Set to '1' or 'true' to strip image metadata to display_name, image_file_name, group, description, and image_url only.",
				},
			},
			required: ['app_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'LatestBaseSnapshotResponse' },
		empty: false,
	}),
	'preprod.getLatestInstallableBuild': () => ({
		id: 'preprod.getLatestInstallableBuild',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprodartifacts/build-distribution/latest/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['appId', 'query', 'appId'],
			['platform', 'query', 'platform'],
			['buildVersion', 'query', 'buildVersion'],
			['buildNumber', 'query', 'buildNumber'],
			['mainBinaryIdentifier', 'query', 'mainBinaryIdentifier'],
			['buildConfiguration', 'query', 'buildConfiguration'],
			['codesigningType', 'query', 'codesigningType'],
			['installGroups', 'query', 'installGroups'],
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
				appId: {
					type: 'string',
					minLength: 1,
					description: 'App identifier (exact match).',
				},
				platform: {
					type: 'string',
					enum: ['apple', 'android'],
					minLength: 1,
					description:
						'Platform: "apple" or "android". * `apple` - Apple * `android` - Android',
				},
				buildVersion: {
					type: 'string',
					minLength: 1,
					description:
						'Current build version. When provided, enables check-for-updates mode.',
				},
				buildNumber: {
					oneOf: [{ type: 'integer' }, { type: 'string' }],
					description:
						'Current build number. Accepts a plain integer (e.g. 42) or a version string of two or more period-separated integers (e.g. 1.2.3), each up to 6 digits. Groups beyond the third are dropped. Either this or mainBinaryIdentifier must be provided when buildVersion is set.',
				},
				mainBinaryIdentifier: {
					type: 'string',
					minLength: 1,
					description:
						'UUID of the main binary (e.g. Mach-O UUID for Apple builds). Either this or buildNumber must be provided when buildVersion is set.',
				},
				buildConfiguration: {
					type: 'string',
					minLength: 1,
					description: 'Filter by build configuration name (exact match).',
				},
				codesigningType: {
					type: 'string',
					minLength: 1,
					description: 'Filter by code signing type.',
				},
				installGroups: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Filter by install group name (repeatable for multiple groups).',
				},
			},
			required: [
				'appId',
				'organization_id_or_slug',
				'platform',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'LatestInstallableBuildResponse' },
		empty: false,
	}),
	'preprod.getSizeAnalysis': () => ({
		id: 'preprod.getSizeAnalysis',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/preprodartifacts/{artifact_id}/size-analysis/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['artifact_id', 'path', 'artifact_id'],
			['baseArtifactId', 'query', 'baseArtifactId'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				artifact_id: {
					type: 'string',
					description: 'The ID of the build artifact.',
				},
				baseArtifactId: {
					type: 'string',
					description:
						'Optional ID of the base artifact to compare against. If not provided, uses the default base head artifact.',
				},
			},
			required: ['artifact_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'SizeAnalysisResponse' },
		empty: false,
	}),
	'preprod.getSizeAnalysisStatusCheckRules': () => ({
		id: 'preprod.getSizeAnalysisStatusCheckRules',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/size-analysis/status-check-rules/',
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
		output: { $ref: 'ProjectSizeStatusCheckRulesResponse' },
		empty: false,
	}),
	'preprod.getSnapshot': () => ({
		id: 'preprod.getSnapshot',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['snapshot_id', 'path', 'snapshot_id'],
			['compact_metadata', 'query', 'compact_metadata'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				snapshot_id: { type: 'string', description: 'The ID of the snapshot.' },
				compact_metadata: {
					type: 'string',
					description:
						"Set to '1' or 'true' to strip image metadata to display_name, image_file_name, group, and description only.",
				},
			},
			required: ['organization_id_or_slug', 'snapshot_id'],
		},
		output: { $ref: 'SnapshotDetailsResponse' },
		empty: false,
	}),
	'preprod.getSnapshotArchiveStatus': () => ({
		id: 'preprod.getSnapshotArchiveStatus',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/archive/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['snapshot_id', 'path', 'snapshot_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				snapshot_id: { type: 'string', description: 'The ID of the snapshot.' },
			},
			required: ['organization_id_or_slug', 'snapshot_id'],
		},
		output: { $ref: 'SnapshotArchiveStatusResponse' },
		empty: false,
	}),
	'preprod.getSnapshotImage': () => ({
		id: 'preprod.getSnapshotImage',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/images/{image_identifier}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['snapshot_id', 'path', 'snapshot_id'],
			['image_identifier', 'path', 'image_identifier'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				snapshot_id: { type: 'string', description: 'The ID of the snapshot.' },
				image_identifier: {
					type: 'string',
					description: 'The image filename or content hash.',
				},
			},
			required: ['image_identifier', 'organization_id_or_slug', 'snapshot_id'],
		},
		output: { $ref: 'SnapshotImageDetailResponse' },
		empty: false,
	}),
	'preprod.getSnapshotStatusCheckRules': () => ({
		id: 'preprod.getSnapshotStatusCheckRules',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/snapshots/status-check-rules/',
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
		output: { $ref: 'ProjectSnapshotStatusCheckRulesResponse' },
		empty: false,
	}),
	'preprod.skipSizeAnalysisStatusCheck': () => ({
		id: 'preprod.skipSizeAnalysisStatusCheck',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/size-analysis/status-checks/skip/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['sha', 'body', 'sha'],
			['repository', 'body', 'repository'],
			['provider', 'body', 'provider'],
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
				sha: {
					type: 'string',
					description: 'The full 40-character lowercase commit SHA.',
					maxLength: 40,
					pattern: '^[0-9a-f]{40}$',
				},
				repository: {
					type: 'string',
					description: 'The repository name in `owner/name` format.',
					maxLength: 255,
				},
				provider: {
					type: 'string',
					description:
						'The repository integration provider. * `github` * `github_enterprise`',
					enum: ['github', 'github_enterprise'],
				},
			},
			required: [
				'organization_id_or_slug',
				'project_id_or_slug',
				'provider',
				'repository',
				'sha',
			],
		},
		empty: true,
	}),
	'preprod.skipSnapshotStatusCheck': () => ({
		id: 'preprod.skipSnapshotStatusCheck',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/snapshots/status-checks/skip/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['sha', 'body', 'sha'],
			['repository', 'body', 'repository'],
			['provider', 'body', 'provider'],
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
				sha: {
					type: 'string',
					description: 'The full 40-character lowercase commit SHA.',
					maxLength: 40,
					pattern: '^[0-9a-f]{40}$',
				},
				repository: {
					type: 'string',
					description: 'The repository name in `owner/name` format.',
					maxLength: 255,
				},
				provider: {
					type: 'string',
					description:
						'The repository integration provider. * `github` * `github_enterprise`',
					enum: ['github', 'github_enterprise'],
				},
			},
			required: [
				'organization_id_or_slug',
				'project_id_or_slug',
				'provider',
				'repository',
				'sha',
			],
		},
		empty: true,
	}),
	'preprod.startSnapshotArchive': () => ({
		id: 'preprod.startSnapshotArchive',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/preprodartifacts/snapshots/{snapshot_id}/archive/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['snapshot_id', 'path', 'snapshot_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				snapshot_id: { type: 'string', description: 'The ID of the snapshot.' },
			},
			required: ['organization_id_or_slug', 'snapshot_id'],
		},
		output: { $ref: 'SnapshotArchiveBuildResponse' },
		empty: false,
	}),
	'preprod.uploadSnapshot': () => ({
		id: 'preprod.uploadSnapshot',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprodartifacts/snapshots/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['app_id', 'body', 'app_id'],
			['images', 'body', 'images'],
			['diff_threshold', 'body', 'diff_threshold'],
			['selective', 'body', 'selective'],
			['all_image_file_names', 'body', 'all_image_file_names'],
			['head_sha', 'body', 'head_sha'],
			['base_sha', 'body', 'base_sha'],
			['provider', 'body', 'provider'],
			['head_repo_name', 'body', 'head_repo_name'],
			['base_repo_name', 'body', 'base_repo_name'],
			['head_ref', 'body', 'head_ref'],
			['base_ref', 'body', 'base_ref'],
			['pr_number', 'body', 'pr_number'],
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
				app_id: {
					type: 'string',
					description:
						'ID of the app the snapshot belongs to, such as `com.example.app`.',
					maxLength: 255,
				},
				images: {
					type: 'object',
					description:
						"Metadata of the snapshot's images, keyed by image file name.",
					additionalProperties: {
						type: 'object',
						required: ['content_hash', 'width', 'height'],
						additionalProperties: true,
						properties: {
							content_hash: {
								type: 'string',
								description:
									'Hash of the uploaded image file, which identifies the image.',
							},
							display_name: {
								type: 'string',
								nullable: true,
								description: 'Name to show for the image.',
							},
							group: {
								type: 'string',
								nullable: true,
								description:
									'Group to show the image in, such as a device name.',
							},
							width: {
								type: 'integer',
								description: 'Width in pixels.',
								minimum: 0,
							},
							height: {
								type: 'integer',
								description: 'Height in pixels.',
								minimum: 0,
							},
							diff_threshold: {
								type: 'number',
								nullable: true,
								description:
									"Overrides the snapshot's `diff_threshold` for this image.",
								minimum: 0,
								maximum: 1,
							},
							description: {
								type: 'string',
								nullable: true,
								description: 'Description of the image.',
							},
							tags: {
								nullable: true,
								description:
									'Tags of the image, as an object of names to values or a list of names.',
								oneOf: [
									{ type: 'object', additionalProperties: { type: 'string' } },
									{ type: 'array', items: { type: 'string' } },
								],
							},
							canvas_theme: {
								type: 'string',
								nullable: true,
								description:
									'Theme the image was rendered in. Other values count as not set.',
								enum: ['light', 'dark', null],
							},
						},
					},
				},
				diff_threshold: {
					type: 'number',
					description:
						'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
					minimum: 0,
					maximum: 1,
				},
				selective: {
					type: 'boolean',
					description:
						"Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
				},
				all_image_file_names: {
					type: 'array',
					description:
						"File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
					maxItems: 100000,
					items: { type: 'string' },
				},
				head_sha: {
					type: 'string',
					description: 'SHA of the commit the build was made from.',
					pattern: '^(|[0-9a-f]{40})$',
				},
				base_sha: {
					type: 'string',
					description:
						'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
					pattern: '^(|[0-9a-f]{40})$',
				},
				provider: {
					type: 'string',
					description: 'VCS provider of the repository, such as `github`.',
					maxLength: 255,
				},
				head_repo_name: {
					type: 'string',
					description:
						'Name of the repository the build was made from, such as `owner/repo`.',
					maxLength: 255,
				},
				base_repo_name: {
					type: 'string',
					description:
						'Name of the repository of the base commit, such as `owner/repo`.',
					maxLength: 255,
				},
				head_ref: {
					type: 'string',
					description:
						'Branch or ref the build was made from, such as `feature/xyz`.',
					maxLength: 255,
					pattern:
						'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
				},
				base_ref: {
					type: 'string',
					description: 'Branch or ref of the base commit, such as `main`.',
					maxLength: 255,
					pattern:
						'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
				},
				pr_number: {
					type: 'integer',
					description: 'Number of the pull request the build belongs to.',
					minimum: 1,
				},
			},
			required: [
				'app_id',
				'images',
				'organization_id_or_slug',
				'project_id_or_slug',
			],
		},
		output: { $ref: 'SnapshotCreateResponse' },
		empty: false,
	}),
	'profiling.getFlamegraph': () => ({
		id: 'profiling.getFlamegraph',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/profiling/flamegraph/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['environment', 'query', 'environment'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['fingerprint', 'query', 'fingerprint'],
			['dataSource', 'query', 'dataSource'],
			['query', 'query', 'query'],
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
				fingerprint: {
					anyOf: [
						{ type: 'integer', minimum: 0, maximum: 4294967295 },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'A UInt32 function fingerprint. Only valid when `dataSource=functions`.',
				},
				dataSource: {
					type: 'string',
					enum: ['transactions', 'profiles', 'functions', 'spans'],
					minLength: 1,
					description:
						'Source dataset to build the flamegraph from. Defaults to `functions` when `fingerprint` is set and `transactions` otherwise. * `transactions` * `profiles` * `functions` * `spans`',
				},
				query: {
					type: 'string',
					minLength: 1,
					description:
						'Sentry search syntax (https://docs.sentry.io/concepts/search/) to filter the candidate profiles.',
				},
				expand: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								description: '* `metrics`',
								enum: ['metrics'],
							},
						},
						{ type: 'string', description: '* `metrics`', enum: ['metrics'] },
					],
					description:
						'Optional expansions. Pass `metrics` to include flamegraph metric aggregates in the response.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { type: 'object', additionalProperties: {} },
		empty: false,
	}),
	'profiling.getProfile': () => ({
		id: 'profiling.getProfile',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/profiling/profiles/{profile_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['profile_id', 'path', 'profile_id'],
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
				profile_id: {
					type: 'string',
					description:
						'The ID of the profile. Either a numeric ID or a 32-character hexadecimal string.',
				},
			},
			required: ['organization_id_or_slug', 'profile_id', 'project_id_or_slug'],
		},
		output: { type: 'object', additionalProperties: {} },
		empty: false,
	}),
	'profiling.listChunks': () => ({
		id: 'profiling.listChunks',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/profiling/chunks/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['profiler_id', 'query', 'profiler_id'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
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
					type: 'string',
					description:
						'The ID or slug of the project to fetch chunks for. Exactly one project must be specified.',
				},
				profiler_id: {
					type: 'string',
					description: 'The continuous-profiler ID to fetch chunks for.',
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
			},
			required: ['organization_id_or_slug', 'profiler_id', 'project'],
		},
		output: { type: 'object', additionalProperties: {} },
		empty: false,
	}),
	'projects.addTeam': () => ({
		id: 'projects.addTeam',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/{team_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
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
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
			},
			required: [
				'organization_id_or_slug',
				'project_id_or_slug',
				'team_id_or_slug',
			],
		},
		output: { $ref: 'ProjectWithTeam' },
		empty: false,
	}),
	'projects.createInOrganization': () => ({
		id: 'projects.createInOrganization',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/projects/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['name', 'body', 'name'],
			['slug', 'body', 'slug'],
			['platform', 'body', 'platform'],
			['default_rules', 'body', 'default_rules'],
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
					description: 'The name for the project.',
					maxLength: 50,
				},
				slug: {
					type: 'string',
					nullable: true,
					description:
						'Uniquely identifies a project and is used for the interface. If not provided, it is automatically generated from the name.',
					maxLength: 100,
					pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
				},
				platform: {
					type: 'string',
					nullable: true,
					description: 'The platform for the project.',
				},
				default_rules: {
					type: 'boolean',
					description:
						'Defaults to true where the behavior is to alert the user on every new issue. Setting this to false will turn this off and the user must create their own alerts to be notified of new issues.',
				},
			},
			required: ['name', 'organization_id_or_slug'],
		},
		output: { $ref: 'ProjectSummary' },
		empty: false,
	}),
	'projects.listMembers': () => ({
		id: 'projects.listMembers',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/members/',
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
		output: { $ref: 'ListOrgMembersResponse' },
		empty: false,
	}),
	'projects.listTeams': () => ({
		id: 'projects.listTeams',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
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
				items: { $ref: 'ProjectTeamsResponse' },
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
	'projects.listUsers': () => ({
		id: 'projects.listUsers',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/users/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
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
				query: {
					type: 'string',
					description:
						'Limit results to users matching the given query. Prefixes should be used to suggest the field to match on: `id`, `email`, `username`, `ip`. For example, `query=email:foo@example.com`.',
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
				items: { $ref: 'ListProjectUsersResponse' },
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
	'projects.removeTeam': () => ({
		id: 'projects.removeTeam',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/{team_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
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
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
			},
			required: [
				'organization_id_or_slug',
				'project_id_or_slug',
				'team_id_or_slug',
			],
		},
		output: { $ref: 'ProjectWithTeam' },
		empty: false,
	}),
	'releases.assembleArtifactBundle': () => ({
		id: 'releases.assembleArtifactBundle',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/artifactbundle/assemble/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['projects', 'body', 'projects'],
			['checksum', 'body', 'checksum'],
			['chunks', 'body', 'chunks'],
			['version', 'body', 'version'],
			['dist', 'body', 'dist'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				projects: {
					type: 'array',
					description:
						'The IDs or slugs of the projects the bundle belongs to.',
					items: { type: 'string' },
				},
				checksum: {
					type: 'string',
					description: 'The SHA-1 checksum of the whole bundle.',
					pattern: '^[0-9a-f]{40}$',
				},
				chunks: {
					type: 'array',
					description:
						"The SHA-1 checksums of the bundle's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the bundle's state.",
					items: { type: 'string', pattern: '^[0-9a-f]{40}$' },
				},
				version: {
					type: 'string',
					description: 'The release to associate the bundle with.',
					pattern: '^[^/]+$',
				},
				dist: {
					type: 'string',
					description:
						'The distribution to associate the bundle with. Requires `version`.',
				},
			},
			required: ['checksum', 'chunks', 'organization_id_or_slug', 'projects'],
		},
		output: { $ref: 'ArtifactBundleAssembleResponse' },
		empty: false,
	}),
	'releases.deleteFile': () => ({
		id: 'releases.deleteFile',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
			['file_id', 'path', 'file_id'],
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
				file_id: { type: 'string', description: 'The ID of the release file.' },
			},
			required: ['file_id', 'organization_id_or_slug', 'version'],
		},
		empty: true,
	}),
	'releases.deleteFileForProject': () => ({
		id: 'releases.deleteFileForProject',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['version', 'path', 'version'],
			['file_id', 'path', 'file_id'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				file_id: { type: 'string', description: 'The ID of the release file.' },
			},
			required: [
				'file_id',
				'organization_id_or_slug',
				'project_id_or_slug',
				'version',
			],
		},
		empty: true,
	}),
	'releases.getFile': () => ({
		id: 'releases.getFile',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/',
		auth: 'token',
		request: 'none',
		response: 'jsonOrFile',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
			['file_id', 'path', 'file_id'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				file_id: { type: 'string', description: 'The ID of the release file.' },
				download: {
					type: 'string',
					description:
						'If set, download the file contents instead of returning metadata.',
				},
			},
			required: ['file_id', 'organization_id_or_slug', 'version'],
		},
		output: { $ref: 'ReleaseFileResponse' },
		empty: false,
	}),
	'releases.getFileForProject': () => ({
		id: 'releases.getFileForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
		auth: 'token',
		request: 'none',
		response: 'jsonOrFile',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['version', 'path', 'version'],
			['file_id', 'path', 'file_id'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				file_id: { type: 'string', description: 'The ID of the release file.' },
				download: {
					type: 'string',
					description:
						'If set, download the file contents instead of returning metadata.',
				},
			},
			required: [
				'file_id',
				'organization_id_or_slug',
				'project_id_or_slug',
				'version',
			],
		},
		output: { $ref: 'ReleaseFileResponse' },
		empty: false,
	}),
	'releases.getPreviousWithCommits': () => ({
		id: 'releases.getPreviousWithCommits',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/previous-with-commits/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				project: { $ref: 'shared_40df67cc8a' },
			},
			required: ['organization_id_or_slug', 'version'],
		},
		output: { $ref: 'PreviousReleaseWithCommitsResponse' },
		empty: false,
	}),
	'releases.getSetupCompletion': () => ({
		id: 'releases.getSetupCompletion',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/completion/',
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
		output: { $ref: 'ListReleaseSetupSteps' },
		empty: false,
	}),
	'releases.listCommitFiles': () => ({
		id: 'releases.listCommitFiles',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/commitfiles/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the release belongs to.',
				},
				version: {
					type: 'string',
					description: 'The version identifier of the release.',
				},
			},
			required: ['organization_id_or_slug', 'version'],
		},
		output: {
			type: 'array',
			items: { type: 'object', additionalProperties: {} },
		},
		empty: false,
	}),
	'releases.listCommits': () => ({
		id: 'releases.listCommits',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/commits/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'version'],
		},
		output: { $ref: 'shared_1d9e5bd566' },
		empty: false,
	}),
	'releases.listCommitsForProject': () => ({
		id: 'releases.listCommitsForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/commits/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['version', 'path', 'version'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug', 'version'],
		},
		output: { $ref: 'shared_1d9e5bd566' },
		empty: false,
	}),
	'releases.listFiles': () => ({
		id: 'releases.listFiles',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/files/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
			['query', 'query', 'query'],
			['checksum', 'query', 'checksum'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				query: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'If set, only files with these partial names will be returned.',
				},
				checksum: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'If set, only files with these exact checksums will be returned.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'version'],
		},
		output: { $ref: 'shared_8b85eef872' },
		empty: false,
	}),
	'releases.listFilesForProject': () => ({
		id: 'releases.listFilesForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['version', 'path', 'version'],
			['query', 'query', 'query'],
			['checksum', 'query', 'checksum'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				query: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'If set, only files with these partial names will be returned.',
				},
				checksum: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'If set, only files with these exact checksums will be returned.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug', 'version'],
		},
		output: { $ref: 'shared_8b85eef872' },
		empty: false,
	}),
	'releases.listForProject': () => ({
		id: 'releases.listForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['environment', 'query', 'environment'],
			['query', 'query', 'query'],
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
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				query: {
					type: 'string',
					description:
						'Case-insensitive substring match against the release version.',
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
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListOrganizationReleasesResponse' },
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
	'releases.listThresholdStatuses': () => ({
		id: 'releases.listThresholdStatuses',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/release-threshold-statuses/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['environment', 'query', 'environment'],
			['projectSlug', 'query', 'projectSlug'],
			['release', 'query', 'release'],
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
				start: {
					type: 'string',
					description:
						'The start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end`.',
				},
				end: {
					type: 'string',
					description:
						'The inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start`.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'A list of environment names to filter your results by.',
				},
				projectSlug: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'A list of project slugs to filter your results by.',
				},
				release: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'A list of release versions to filter your results by.',
				},
				project: {
					anyOf: [
						{
							type: 'array',
							items: { anyOf: [{ type: 'integer' }, { type: 'string' }] },
						},
						{ anyOf: [{ type: 'integer' }, { type: 'string' }] },
					],
					description:
						'A list of project IDs or slugs to filter your results by.',
				},
			},
			required: ['end', 'organization_id_or_slug', 'start'],
		},
		output: { $ref: 'ReleaseThresholdStatusResponse' },
		empty: false,
	}),
	'releases.updateFile': () => ({
		id: 'releases.updateFile',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/files/{file_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
			['file_id', 'path', 'file_id'],
			['name', 'body', 'name'],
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
				file_id: { type: 'string', description: 'The ID of the release file.' },
				name: {
					type: 'string',
					description: 'The new name (full path) of the file.',
					maxLength: 200,
				},
			},
			required: ['file_id', 'name', 'organization_id_or_slug', 'version'],
		},
		output: { $ref: 'ReleaseFileResponse' },
		empty: false,
	}),
	'releases.updateFileForProject': () => ({
		id: 'releases.updateFileForProject',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['version', 'path', 'version'],
			['file_id', 'path', 'file_id'],
			['name', 'body', 'name'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				file_id: { type: 'string', description: 'The ID of the release file.' },
				name: {
					type: 'string',
					description: 'The new name (full path) of the file.',
					maxLength: 200,
				},
			},
			required: [
				'file_id',
				'name',
				'organization_id_or_slug',
				'project_id_or_slug',
				'version',
			],
		},
		output: { $ref: 'ReleaseFileResponse' },
		empty: false,
	}),
	'releases.uploadFile': () => ({
		id: 'releases.uploadFile',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/releases/{version}/files/',
		auth: 'token',
		request: 'multipart',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['version', 'path', 'version'],
			['file', 'form', 'file'],
			['name', 'form', 'name'],
			['dist', 'form', 'dist'],
			['header', 'form', 'header'],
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
				file: {
					format: 'binary',
					description: 'The multipart-encoded file contents to upload.',
				},
				name: {
					type: 'string',
					description:
						"The name (full path) the file will be referenced as, e.g. the full web URI of a JavaScript file. Defaults to the uploaded file's name.",
				},
				dist: {
					type: 'string',
					description:
						'The name of the distribution to associate the file with.',
				},
				header: {
					type: 'array',
					description:
						'Headers to attach to the file, each formatted as a `"key:value"` string (for example, to define a content type). May be supplied multiple times.',
					items: { type: 'string' },
				},
			},
			required: ['file', 'organization_id_or_slug', 'version'],
		},
		output: { $ref: 'ReleaseFileResponse' },
		empty: false,
	}),
	'releases.uploadFileForProject': () => ({
		id: 'releases.uploadFileForProject',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/',
		auth: 'token',
		request: 'multipart',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['version', 'path', 'version'],
			['file', 'form', 'file'],
			['name', 'form', 'name'],
			['dist', 'form', 'dist'],
			['header', 'form', 'header'],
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
				version: {
					type: 'string',
					description: 'The version identifier of the release',
				},
				file: {
					format: 'binary',
					description: 'The multipart-encoded file contents to upload.',
				},
				name: {
					type: 'string',
					description:
						"The name (full path) the file will be referenced as, e.g. the full web URI of a JavaScript file. Defaults to the uploaded file's name.",
				},
				dist: {
					type: 'string',
					description:
						'The name of the distribution to associate the file with.',
				},
				header: {
					type: 'array',
					description:
						'Headers to attach to the file, each formatted as a `"key:value"` string (for example, to define a content type). May be supplied multiple times.',
					items: { type: 'string' },
				},
			},
			required: [
				'file',
				'organization_id_or_slug',
				'project_id_or_slug',
				'version',
			],
		},
		output: { $ref: 'ReleaseFileResponse' },
		empty: false,
	}),
	'replays.count': () => ({
		id: 'replays.count',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/replay-count/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['query', 'query', 'query'],
			['data_source', 'query', 'data_source'],
			['environment', 'query', 'environment'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['statsPeriod', 'query', 'statsPeriod'],
			['project', 'query', 'project'],
			['project_id_or_slug', 'query', 'project_id_or_slug'],
			['returnIds', 'query', 'returnIds'],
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
					minLength: 1,
					description:
						'Filters results by using [query syntax](/product/sentry-basics/search/). Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`',
				},
				data_source: {
					type: 'string',
					enum: ['errors', 'search_issues', 'spans'],
					minLength: 1,
					description:
						'The data source to query replays from. * `errors` * `search_issues` * `spans`',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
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
				project: { $ref: 'shared_40df67cc8a' },
				project_id_or_slug: { $ref: 'shared_8b68f085b0' },
				returnIds: {
					type: 'boolean',
					description: 'If true, return issue IDs rather than counts.',
				},
			},
			required: ['data_source', 'organization_id_or_slug', 'query'],
		},
		output: { type: 'object', additionalProperties: { type: 'integer' } },
		empty: false,
	}),
	'replays.createDeletionJob': () => ({
		id: 'replays.createDeletionJob',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['data', 'body', 'data'],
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
				data: { $ref: 'ReplayDeletionJobCreateData' },
			},
			required: ['data', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'CreateReplayDeletionJob' },
		empty: false,
	}),
	'replays.delete': () => ({
		id: 'replays.delete',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['replay_id', 'path', 'replay_id'],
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
				replay_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						"The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug', 'replay_id'],
		},
		empty: true,
	}),
};
