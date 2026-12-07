// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearJsonSchema values; manifest.ts reads them (generated.test.ts checks every one).
export const definitionData2: Record<string, () => unknown> = {
	InitiativeUpdateArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'InitiativeUpdate',
				description:
					"The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result.",
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of archiving or restoring a resource.',
	}),
	InitiativeUpdateConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'InitiativeUpdate' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	InitiativeUpdateCreateInput: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description:
					'Update body in Markdown. Required when creating an update through the public API.',
			},
			health: {
				$ref: 'InitiativeUpdateHealthType',
				description:
					'Initiative health reported by this update. Defaults to onTrack.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			initiativeId: {
				type: 'string',
				description: 'UUID of the initiative to post the update to.',
			},
			isDiffHidden: {
				type: 'boolean',
				description:
					'Whether the diff between the current update and the previous one should be hidden.',
			},
		},
		required: ['initiativeId'],
		additionalProperties: false,
		description:
			'The initiative, Markdown message, and optional health for a new status report. The current user becomes the author and the initiative’s projects are captured automatically. Provide body when using the public API.',
	}),
	InitiativeUpdateFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'InitiativeUpdateFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			initiative: {
				$ref: 'InitiativeFilter',
				description:
					'Filters that the initiative update initiative must satisfy.',
			},
			or: {
				type: 'array',
				items: { $ref: 'InitiativeUpdateFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description:
					'Filters that the initiative updates reactions must satisfy.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description: 'Filters that the initiative update creator must satisfy.',
			},
		},
		additionalProperties: false,
		description:
			'Filters initiative updates by author, initiative, or reactions. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	InitiativeUpdateHealthType: () => ({
		type: 'string',
		enum: ['atRisk', 'offTrack', 'onTrack'],
		description: 'The health type when the update is created.',
	}),
	InitiativeUpdateInput: () => ({
		type: 'object',
		properties: {
			color: { type: 'string', description: "The initiative's color." },
			content: {
				type: 'string',
				description:
					'Replacement initiative overview in Markdown. Empty strings, null, and omission leave the existing content unchanged.',
			},
			description: {
				type: 'string',
				description:
					'The short plain-text summary. Use content for the full Markdown overview.',
			},
			frequencyResolution: {
				$ref: 'FrequencyResolutionType',
				description: 'The unit of updateReminderFrequency: daily or weekly.',
			},
			icon: { type: 'string', description: "The initiative's icon." },
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The replacement list of initiative label UUIDs. Use [] to remove all labels, or omit to leave them unchanged. Use initiativeAddLabel or initiativeRemoveLabel when changing one label at a time.',
			},
			leadTeamId: {
				type: 'string',
				description:
					'The UUID of the new lead team, which also determines the initiative’s visibility. The owner must be able to access a private or restricted team. Use null to make this a workspace initiative, or omit to keep its current lead team.',
			},
			name: { type: 'string', description: 'The name of the initiative.' },
			ownerId: {
				type: 'string',
				description:
					'The UUID of the new initiative owner. The user must be a workspace member, not a guest, and must be able to access a private or restricted lead team. Use null to remove the owner, or omit to keep the current owner.',
			},
			priority: {
				type: 'integer',
				description:
					'The priority of the initiative. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
			prioritySortOrder: {
				type: 'number',
				description:
					'The sort order of the initiative within the workspace, when ordered by priority.',
			},
			sortOrder: {
				type: 'number',
				description: 'The sort order of the initiative within the workspace.',
			},
			status: {
				$ref: 'InitiativeStatus',
				description: "The initiative's status.",
			},
			targetDate: {
				type: 'string',
				description:
					'Planned completion date in YYYY-MM-DD format. Pass null to clear it.',
			},
			targetDateResolution: {
				$ref: 'DateResolutionType',
				description:
					'The precision of targetDate: month, quarter, halfYear, or year. Null uses an exact date.',
			},
			trashed: {
				type: 'boolean',
				description:
					'The stored trash flag. This field does not archive or restore the initiative. Use initiativeDelete to move it to the trash and initiativeUnarchive to restore it.',
			},
			updateReminderFrequency: {
				type: 'number',
				description:
					'The interval between update reminders, in the unit given by frequencyResolution. Null inherits the workspace setting; omit to leave unchanged.',
			},
			updateReminderFrequencyInWeeks: {
				type: 'number',
				description:
					'The interval between update reminders in weeks. Null inherits the workspace setting; omit to leave unchanged.',
			},
			updateRemindersDay: {
				$ref: 'Day',
				description:
					'The day of the week on which to prompt for initiative updates.',
			},
			updateRemindersHour: {
				type: 'integer',
				description:
					'The hour of the day (0-23) at which to prompt for initiative updates.',
			},
		},
		additionalProperties: false,
		description:
			'Initiative fields to change. Omitted fields remain unchanged.',
	}),
	InitiativeUpdatePayload: () => ({
		type: 'object',
		properties: {
			initiativeUpdate: {
				$ref: 'InitiativeUpdate',
				description: 'The initiative update that was created or updated.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of an initiative update mutation.',
	}),
	InitiativeUpdateReminderPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of an initiative update reminder mutation.',
	}),
	InitiativeUpdateSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A published status report for an initiative. It combines a written message and reported health with a snapshot of the initiative’s projects, so readers can see what changed since the previous update.',
	}),
	InitiativeUpdateUpdateInput: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description:
					'Replacement update body in Markdown. Pass an empty string to clear it.',
			},
			health: {
				$ref: 'InitiativeUpdateHealthType',
				description: 'The health of the initiative at the time of the update.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an initiative update. Omitted fields remain unchanged. Only the author or a user with workspace entity management permission can edit it.',
	}),
	InitiativeUpdatedAtSort: () => ({
		type: 'object',
		properties: {
			nulls: {
				$ref: 'PaginationNulls',
				description: 'Whether nulls should be sorted first or last',
			},
			order: {
				$ref: 'PaginationSortOrder',
				description: 'The order for the individual sort',
			},
		},
		additionalProperties: false,
		description: 'Initiative update date sorting options.',
	}),
	InitiativeUpdatesCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'InitiativeUpdatesCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			every: {
				$ref: 'InitiativeUpdatesFilter',
				description:
					'Filters that needs to be matched by all initiative updates.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection.',
			},
			or: {
				type: 'array',
				items: { $ref: 'InitiativeUpdatesCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			some: {
				$ref: 'InitiativeUpdatesFilter',
				description:
					'Filters that needs to be matched by some initiative updates.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of initiative updates. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	InitiativeUpdatesFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'InitiativeUpdatesFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			or: {
				type: 'array',
				items: { $ref: 'InitiativeUpdatesFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters initiative updates by ID or creation and update timestamps. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	InitiativeVisibility: () => ({
		type: 'string',
		enum: ['private', 'public', 'restricted'],
		description:
			'The visibility of an initiative. Derived from its lead team; public when no lead team is assigned.',
	}),
	Integration: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description: 'The user that added the integration.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the integration is associated with.',
			},
			service: {
				type: 'string',
				description:
					'Service and connection type, such as slack, slackPersonal, github, or jira.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'Team that owns the connection. Null for connections scoped to the workspace, a user, or another resource.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A configured connection between Linear and an external service. The service value distinguishes workspace connections, personal account connections, and destinations such as Slack notification channels. Connections can belong to a workspace, user, team, project, initiative, or view; the same provider can therefore have several integration records with different purposes.',
	}),
	IntegrationConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Integration' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	IntegrationGithubRemoveCodeAccessPayload: () => ({
		type: 'object',
		properties: {
			action: {
				$ref: 'GitHubRemoveCodeAccessAction',
				description:
					'Done if code access was removed; InstallBasicApp if the caller must complete the basic GitHub App installation flow.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
		},
		description: 'Next step after removing GitHub code access.',
	}),
	IntegrationHasScopesPayload: () => ({
		type: 'object',
		properties: {
			hasAllScopes: {
				type: 'boolean',
				description: 'Whether the integration has the required scopes.',
			},
			missingScopes: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Requested scopes not recorded on the integration. Empty when all requested scopes are present.',
			},
		},
		description:
			'Result of comparing requested scopes with the scopes stored for an integration. This does not contact the provider or test whether its token is still valid.',
	}),
	IntegrationPayload: () => ({
		type: 'object',
		properties: {
			gitHub: {
				$ref: 'GitHubIntegrationConnectDetails',
				description:
					'GitHub-specific details for the operation. Populated by GitHub-related mutations only.',
			},
			integration: {
				$ref: 'Integration',
				description: 'The integration that was created or updated.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'Result of an integration operation. Check success and any service-specific details before continuing setup. The integration can be absent on success, for example when the operation only disconnects a service or schedules work.',
	}),
	IntegrationRequestInput: () => ({
		type: 'object',
		properties: {
			email: {
				type: 'string',
				description: 'Optional email address. Currently unused.',
			},
			name: {
				type: 'string',
				description: 'Name of the requested integration.',
			},
		},
		required: ['name'],
		additionalProperties: false,
		description: 'Input for requesting a currently unavailable integration.',
	}),
	IntegrationRequestPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of an integration request mutation.',
	}),
	IntegrationService: () => ({
		type: 'string',
		enum: [
			'airbyte',
			'asksWeb',
			'claudeSecurity',
			'datadog',
			'discord',
			'email',
			'figma',
			'figmaPlugin',
			'front',
			'github',
			'githubCodeAccessPersonal',
			'githubCommit',
			'githubEnterpriseServer',
			'githubImport',
			'githubPersonal',
			'gitlab',
			'gitlabPersonal',
			'gong',
			'googleCalendarPersonal',
			'googleSheets',
			'intercom',
			'jira',
			'jiraPersonal',
			'launchDarkly',
			'launchDarklyPersonal',
			'loom',
			'mcpServer',
			'mcpServerPersonal',
			'microsoftPersonal',
			'microsoftTeams',
			'microsoftTeamsProjectPost',
			'notion',
			'opsgenie',
			'origin',
			'pagerDuty',
			'salesforce',
			'sentry',
			'slack',
			'slackAsks',
			'slackCustomViewNotifications',
			'slackInitiativePost',
			'slackOrgInitiativeUpdatesPost',
			'slackOrgProjectUpdatesPost',
			'slackPersonal',
			'slackPost',
			'slackProjectPost',
			'slackProjectUpdatesPost',
			'zendesk',
		],
		description: 'Linear supported integration services.',
	}),
	IntegrationSlackWorkspaceNamePayload: () => ({
		type: 'object',
		properties: {
			name: {
				type: 'string',
				description: 'The current name of the Slack workspace.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Slack workspace name refreshed from Slack.',
	}),
	IntegrationSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A configured connection between Linear and an external service. The service value distinguishes workspace connections, personal account connections, and destinations such as Slack notification channels. Connections can belong to a workspace, user, team, project, initiative, or view; the same provider can therefore have several integration records with different purposes.',
	}),
	IntegrationTemplate: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			foreignEntityId: {
				type: 'string',
				description:
					'External resource that can use the template, such as a Slack channel ID. Null when the link has no resource scope.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			integration: {
				$ref: 'IntegrationSummary',
				description: 'The integration that the template is associated with.',
			},
			template: {
				$ref: 'TemplateSummary',
				description:
					'Issue template used when the integration creates an issue.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A link that makes an existing issue template available through an integration. foreignEntityId can restrict the link to a provider resource such as a Slack channel. This record does not copy the template; removing the link leaves the template and integration in place.',
	}),
	IntegrationTemplateConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'IntegrationTemplate' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	IntegrationTemplateCreateInput: () => ({
		type: 'object',
		properties: {
			foreignEntityId: {
				type: 'string',
				description:
					'External resource ID, from 1 to 255 characters. Slack Asks requires a channel already connected to the integration.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			integrationId: {
				type: 'string',
				description: 'The identifier of the integration.',
			},
			templateId: {
				type: 'string',
				description: 'The identifier of the template.',
			},
		},
		required: ['integrationId', 'templateId'],
		additionalProperties: false,
		description:
			'Links an existing issue template to an integration. Slack Asks requires foreignEntityId to identify a configured intake destination and only accepts team templates. Intercom, Slack, Zendesk, and Salesforce also accept workspace templates, with up to ten linked templates per integration.',
	}),
	IntegrationTemplatePayload: () => ({
		type: 'object',
		properties: {
			integrationTemplate: {
				$ref: 'IntegrationTemplate',
				description: 'The link created between the template and integration.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of an integration template mutation.',
	}),
	IntegrationsSettings: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			contextViewType: {
				$ref: 'ContextViewType',
				description:
					'The team view these preferences apply to. Null for settings without a specific team view.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiative: {
				$ref: 'InitiativeSummary',
				description:
					'The initiative these settings apply to. Null for another destination type.',
			},
			microsoftTeamsProjectUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Microsoft Teams message when a project update is created.',
			},
			project: {
				$ref: 'ProjectSummary',
				description:
					'The project these settings apply to. Null for another destination type.',
			},
			slackInitiativeCommentCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a top-level initiative comment is created. New settings default to true. Existing unset settings inherit the initiative update preference until first edited.',
			},
			slackInitiativeUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an initiative update is created.',
			},
			slackIssueAddedToTriage: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a new issue is added to triage.',
			},
			slackIssueAddedToView: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an issue enters the associated team or custom view.',
			},
			slackIssueNewComment: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when a comment is created on any of the project or team's issues.",
			},
			slackIssueSlaBreached: {
				type: 'boolean',
				description: 'Whether to send a Slack message when an SLA is breached.',
			},
			slackIssueSlaHighRisk: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an SLA is at high risk.',
			},
			slackIssueStatusChangedAll: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when any of the project or team's issues has a change in status.",
			},
			slackIssueStatusChangedDone: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when any of the project or team's issues change to completed or canceled.",
			},
			slackProjectCommentCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a top-level project comment is created. New settings default to true. Existing unset settings inherit the project update preference until first edited.',
			},
			slackProjectUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a project update is created.',
			},
			slackProjectUpdateCreatedToTeam: {
				type: 'boolean',
				description:
					'Whether to send a new project update to team Slack channels.',
			},
			slackProjectUpdateCreatedToWorkspace: {
				type: 'boolean',
				description:
					'Whether to send a new project update to workspace Slack channel.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team these settings apply to. Null for another destination type.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			"Notification preferences for one team, project, initiative, or custom view. These settings decide which events are sent through that destination's Slack or Microsoft Teams connection; they do not establish the connection themselves. A team can also have separate preferences for a particular context view.",
	}),
	IntegrationsSettingsCreateInput: () => ({
		type: 'object',
		properties: {
			contextViewType: {
				$ref: 'ContextViewType',
				description:
					'The team view these settings apply to. Requires teamId; omit for general team settings.',
			},
			customViewId: {
				type: 'string',
				description:
					'The identifier of the custom view to create settings for.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			initiativeId: {
				type: 'string',
				description: 'The identifier of the initiative to create settings for.',
			},
			microsoftTeamsProjectUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Microsoft Teams message when a project update is created.',
			},
			projectId: {
				type: 'string',
				description: 'The identifier of the project to create settings for.',
			},
			slackInitiativeCommentCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a top-level initiative comment is created.',
			},
			slackInitiativeUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an initiative update is created.',
			},
			slackIssueAddedToTriage: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a new issue is added to triage.',
			},
			slackIssueAddedToView: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an issue is added to a view.',
			},
			slackIssueCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a new issue is created for the project or the team.',
			},
			slackIssueNewComment: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when a comment is created on any of the project or team's issues.",
			},
			slackIssueSlaBreached: {
				type: 'boolean',
				description: 'Whether to send a Slack message when an SLA is breached.',
			},
			slackIssueSlaHighRisk: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an SLA is at high risk.',
			},
			slackIssueStatusChangedAll: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when any of the project or team's issues has a change in status.",
			},
			slackIssueStatusChangedDone: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when any of the project or team's issues change to completed or canceled.",
			},
			slackProjectCommentCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a top-level project comment is created.',
			},
			slackProjectUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a project update is created.',
			},
			slackProjectUpdateCreatedToTeam: {
				type: 'boolean',
				description:
					'Whether to send new project updates to the linked team Slack channels.',
			},
			slackProjectUpdateCreatedToWorkspace: {
				type: 'boolean',
				description:
					'Whether to send new project updates to the linked workspace Slack channel.',
			},
			teamId: {
				type: 'string',
				description: 'The identifier of the team to create settings for.',
			},
		},
		additionalProperties: false,
		description:
			'Creates notification preferences for exactly one destination: teamId, projectId, initiativeId, or customViewId. Supply booleans for the events you want to enable; null is not accepted. contextViewType can further scope team settings. These preferences need a connected integration to deliver messages and do not create a Slack or Microsoft Teams connection.',
	}),
	IntegrationsSettingsPayload: () => ({
		type: 'object',
		properties: {
			integrationsSettings: {
				$ref: 'IntegrationsSettings',
				description: 'The settings that were created or updated.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The created or updated integration notification preferences.',
	}),
	IntegrationsSettingsSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			"Notification preferences for one team, project, initiative, or custom view. These settings decide which events are sent through that destination's Slack or Microsoft Teams connection; they do not establish the connection themselves. A team can also have separate preferences for a particular context view.",
	}),
	IntegrationsSettingsUpdateInput: () => ({
		type: 'object',
		properties: {
			microsoftTeamsProjectUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Microsoft Teams message when a project update is created.',
			},
			slackInitiativeCommentCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a top-level initiative comment is created.',
			},
			slackInitiativeUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an initiative update is created.',
			},
			slackIssueAddedToTriage: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a new issue is added to triage.',
			},
			slackIssueAddedToView: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an issue is added to a view.',
			},
			slackIssueCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a new issue is created for the project or the team.',
			},
			slackIssueNewComment: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when a comment is created on any of the project or team's issues.",
			},
			slackIssueSlaBreached: {
				type: 'boolean',
				description: 'Whether to send a Slack message when an SLA is breached.',
			},
			slackIssueSlaHighRisk: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when an SLA is at high risk.',
			},
			slackIssueStatusChangedAll: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when any of the project or team's issues has a change in status.",
			},
			slackIssueStatusChangedDone: {
				type: 'boolean',
				description:
					"Whether to send a Slack message when any of the project or team's issues change to completed or canceled.",
			},
			slackProjectCommentCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a top-level project comment is created.',
			},
			slackProjectUpdateCreated: {
				type: 'boolean',
				description:
					'Whether to send a Slack message when a project update is created.',
			},
			slackProjectUpdateCreatedToTeam: {
				type: 'boolean',
				description:
					'Whether to send new project updates to the linked team Slack channels.',
			},
			slackProjectUpdateCreatedToWorkspace: {
				type: 'boolean',
				description:
					'Whether to send new project updates to the linked workspace Slack channel.',
			},
		},
		additionalProperties: false,
		description:
			'Changes selected notification preferences on an existing settings record. Send true to enable an event or false to disable it; omitted fields keep their current values and null is not accepted. The destination cannot be changed through this input.',
	}),
	Issue: () => ({
		type: 'object',
		properties: {
			addedToCycleAt: {
				type: 'string',
				description:
					'The time the issue was added to its current cycle. Changes when the cycle changes, and is null when the issue has no cycle.',
			},
			addedToProjectAt: {
				type: 'string',
				description:
					'The time the issue was added to its current project. Changes when the project changes, and is null when the issue has no project.',
			},
			addedToTeamAt: {
				type: 'string',
				description:
					'The time the issue was created in or moved to its current team. Use this to distinguish a team move from the issue’s original creation time.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			asksExternalUserRequester: {
				$ref: 'ExternalUserSummary',
				description:
					'The external user who requested creation of the Asks issue on behalf of the creator.',
			},
			asksRequester: {
				$ref: 'UserSummary',
				description:
					'The internal user who requested creation of the Asks issue on behalf of the creator.',
			},
			assignee: {
				$ref: 'UserSummary',
				description:
					'The user to whom the issue is assigned. Null if the issue is unassigned.',
			},
			autoArchivedAt: {
				type: 'string',
				description:
					'The time the issue was automatically archived under the team’s inactivity settings. Null if it was not auto-archived or has since been restored.',
			},
			autoClosedAt: {
				type: 'string',
				description:
					'The time the issue was automatically closed after inactivity. Null if it has not been auto-closed or its status has changed since then.',
			},
			botActor: {
				$ref: 'ActorBotSummary',
				description: 'The bot that created the issue, if applicable.',
			},
			branchName: {
				type: 'string',
				description:
					'A suggested Git branch name based on the issue’s identifier and title and your branch naming preferences. This generates a name; it does not create a branch in a repository.',
			},
			canceledAt: {
				type: 'string',
				description:
					'Time the issue entered a canceled or duplicate status. Cleared when it leaves those status types.',
			},
			completedAt: {
				type: 'string',
				description:
					'Time the issue entered a completed status. Null when it is not completed.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					"The user who created the issue. Null if the creator's account has been deleted or if the issue was created by an integration or system process.",
			},
			customerTicketCount: {
				type: 'integer',
				description:
					'Number of linked attachments from supported customer support ticket systems.',
			},
			cycle: {
				$ref: 'CycleSummary',
				description:
					'The cycle that the issue is associated with. Null if the issue is not part of any cycle.',
			},
			delegate: {
				$ref: 'UserSummary',
				description:
					'The agent delegated to work on the issue. Null if no agent is delegated.',
			},
			description: {
				type: 'string',
				description:
					'The issue’s description as Markdown, or null if no description is stored. Use this field to read the content and IssueUpdateInput.description to replace it.',
			},
			documentContent: {
				$ref: 'DocumentContentSummary',
				description:
					'[ALPHA] The document content representing this issue description.',
			},
			dueDate: {
				type: 'string',
				description:
					'Due date in YYYY-MM-DD format, without a time or time zone. Null if no due date is set.',
			},
			estimate: {
				type: 'number',
				description:
					'The numeric estimate in the team’s configured scale. For T-shirt estimates, the stored values 1, 2, 3, 5, and 8 correspond to XS through XL, with 13 and 21 for extended sizes. Zero is an explicit estimate; null means the issue has not been estimated.',
			},
			externalUserCreator: {
				$ref: 'ExternalUserSummary',
				description:
					'The external user who created the issue. Set when the issue was created via an integration (e.g., Slack, Intercom) on behalf of a non-Linear user. Null if the issue was created by a Linear user.',
			},
			favorite: {
				$ref: 'FavoriteSummary',
				description:
					'The caller’s favorite for this issue. Null if the caller has not favorited it.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			identifier: {
				type: 'string',
				description:
					'The issue’s current human-readable identifier, such as ENG-123. It changes when the issue moves to another team; use id when you need a stable identifier.',
			},
			inheritsSharedAccess: {
				type: 'boolean',
				description:
					'Whether this issue inherits shared access from its parent issue.',
			},
			integrationSourceType: {
				$ref: 'IntegrationService',
				description:
					'The integration service recorded as the source of this issue. Null when no integration source is recorded; this does not indicate whether the issue is currently syncing with an external service.',
			},
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The UUIDs of labels assigned to the issue. Use labels to read their names, colors, and groups, or use these IDs when comparing or updating label assignments.',
			},
			lastAppliedTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The most recently applied issue template. This records where the issue’s defaults came from; subsequent edits to the template do not replace the issue’s current values. Null if no template is recorded or it was deleted.',
			},
			number: {
				type: 'number',
				description:
					'The issue’s number within its current team. Combine it with the team key to form an identifier such as ENG-123, or read the identifier field directly. Numbers are not necessarily consecutive.',
			},
			parent: {
				$ref: 'IssueSummary',
				description:
					'The parent issue. Null if this is a top-level issue or the parent is inaccessible.',
			},
			previousIdentifiers: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Identifiers the issue used before it moved between teams. Use identifier for its current identifier and id for a UUID that remains stable across team moves.',
			},
			priority: {
				type: 'number',
				description:
					'The priority of the issue. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
			priorityLabel: {
				type: 'string',
				description:
					'Display name for priority: No priority, Urgent, High, Medium, or Low.',
			},
			prioritySortOrder: {
				type: 'number',
				description:
					'The issue’s position within its priority group, with lower values first. This order is separate from sortOrder, which is used for other manually sorted lists.',
			},
			project: {
				$ref: 'ProjectSummary',
				description:
					'The project that the issue is associated with. Null if the issue is not part of any project.',
			},
			projectMilestone: {
				$ref: 'ProjectMilestoneSummary',
				description:
					'Milestone within the issue’s project. Null if no milestone is assigned.',
			},
			reactionData: {
				description:
					'Emoji reaction summary for the issue, grouped by emoji type. Contains the count and reacting user information for each emoji.',
			},
			reactions: {
				type: 'array',
				items: { $ref: 'ReactionSummary' },
				description: 'Reactions associated with the issue.',
			},
			recurringIssueTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The recurring template that created the issue. Null if none is recorded or the template was deleted.',
			},
			sharedAccess: {
				$ref: 'IssueSharedAccessSummary',
				description: 'Shared access metadata for this issue.',
			},
			slaBreachesAt: {
				type: 'string',
				description:
					'Deadline after which the current SLA is breached. Null if no SLA is set.',
			},
			slaHighRiskAt: {
				type: 'string',
				description:
					'Time the current SLA enters high risk. Null if no SLA is set.',
			},
			slaMediumRiskAt: {
				type: 'string',
				description:
					'Time the current SLA enters medium risk. Null if no SLA is set.',
			},
			slaStartedAt: {
				type: 'string',
				description: 'Time the current SLA started. Null if no SLA is set.',
			},
			slaType: {
				type: 'string',
				description:
					'How SLA days are counted: all for calendar days, or onlyBusinessDays for the team’s working days.',
			},
			snoozedBy: {
				$ref: 'UserSummary',
				description:
					'The user who last snoozed the issue in triage. Null if no snoozing user is recorded, the snooze was cleared, or the user was deleted.',
			},
			snoozedUntilAt: {
				type: 'string',
				description:
					'Time until which the issue is hidden from triage. Null if it is not snoozed.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The issue’s position in manually sorted lists, with lower values first. Use a value between two neighboring issues to place it between them; Linear may adjust positions to avoid collisions.',
			},
			sourceComment: {
				$ref: 'CommentSummary',
				description:
					'The comment from which this issue was created. Null if none is recorded or the comment was deleted.',
			},
			startedAt: {
				type: 'string',
				description:
					'Time the issue entered a started status. Cleared when moved back to triage, backlog, or an unstarted status.',
			},
			startedTriageAt: {
				type: 'string',
				description:
					'Time the issue most recently entered triage. Null if it has never entered triage.',
			},
			state: {
				$ref: 'WorkflowStateSummary',
				description:
					'The issue’s current status in its team’s workflow. The status name is customizable; its type identifies the workflow category, such as started or completed.',
			},
			subIssueSortOrder: {
				type: 'number',
				description:
					'The issue’s position among its parent’s direct sub-issues, with lower values first. Null for top-level issues. This order is independent of the issue’s position in team lists.',
			},
			syncedWith: {
				type: 'array',
				items: { $ref: 'ExternalEntityInfoSummary' },
				description: 'The external services the issue is synced with.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that owns the issue. Its settings determine the available statuses, estimation scale, and cycle schedule.',
			},
			title: { type: 'string', description: 'The issue title.' },
			trashed: {
				type: 'boolean',
				description:
					'Whether the issue is in the trash: true for a trashed issue, null otherwise. Trashed issues are also archived and are scheduled for permanent deletion after the grace period.',
			},
			triagedAt: {
				type: 'string',
				description:
					'Time the issue last left triage. Null before triage is completed or after re-entering triage.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					'The URL for opening this issue in Linear. Access to the page still depends on the viewer’s workspace and issue permissions.',
			},
		},
		description:
			'An issue is a work item owned by a team, with a title and a status in that team’s workflow. Use projects to group related work, cycles to plan when to work on it, and parent issues to organize sub-issues. The UUID stays the same when an issue moves between teams; its human-readable identifier changes.',
	}),
	IssueArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'Issue',
				description:
					"The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result.",
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of archiving or restoring a resource.',
	}),
	IssueBatchCreateInput: () => ({
		type: 'object',
		properties: {
			issues: {
				type: 'array',
				items: { $ref: 'IssueCreateInput' },
				description:
					'The issues to create, in creation order. Put parents before their sub-issues so each parent exists when its children are created.',
			},
		},
		required: ['issues'],
		additionalProperties: false,
		description:
			'The issues to create together in one request, from one to 50 issues. If one creation fails, the entire batch is rolled back. To create a parent and its sub-issues together, give the parent an id and place it before inputs that reference that id.',
	}),
	IssueBatchPayload: () => ({
		type: 'object',
		properties: {
			issues: {
				type: 'array',
				items: { $ref: 'Issue' },
				description: 'The issues created or updated by the operation.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'The result of creating or updating a batch of issues. The issues array contains the resulting issues, so you can read assigned identifiers and any values set by team defaults.',
	}),
	IssueCollectionFilter: () => ({
		type: 'object',
		properties: {
			accumulatedStateUpdatedAt: {
				$ref: 'NullableDateComparator',
				description:
					"Comparator for the issue's accumulatedStateUpdatedAt date.",
			},
			activity: {
				$ref: 'ActivityCollectionFilter',
				description: "Filters that the issue's activities must satisfy.",
			},
			addedToCycleAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue joined its current cycle. Changing cycles resets this time; removing the cycle clears it.',
			},
			addedToCyclePeriod: {
				$ref: 'CyclePeriodComparator',
				description:
					'Conditions on when the issue joined its cycle. before includes the cycle’s first 24 hours; during covers the remaining time before closure, and after covers times at or after closure.',
			},
			addedToProjectAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue joined its current project. Changing projects resets this time; removing the project clears it. Issues added to a project before this time was recorded have none.',
			},
			ageTime: {
				$ref: 'NullableDurationComparator',
				description:
					"Compares the elapsed time from creation to the start of the query's database transaction. The duration is null for completed or canceled issues. Accepts ISO 8601 durations or milliseconds.",
			},
			and: {
				type: 'array',
				items: { $ref: 'IssueCollectionFilter' },
				description:
					'Collection conditions that must all match. Different some branches can be satisfied by different issues.',
			},
			archivedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was archived. Also set includeArchived on the query; a filter alone does not include records excluded by the query’s archive setting.',
			},
			assignee: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the assigned user. For example, null: true finds unassigned issues, while id: { eq: "user-uuid" } selects one assignee.',
			},
			attachments: {
				$ref: 'AttachmentCollectionFilter',
				description:
					'Conditions on the issue’s external links. For example, some with a URL or sourceType condition finds issues with at least one matching attachment.',
			},
			autoArchivedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was automatically archived. Include archived issues in the query to find them; restoring an issue clears this value.',
			},
			autoClosedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was automatically closed after inactivity. The value is cleared when its status changes.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue entered a canceled or duplicate status. The value is cleared when the issue leaves those status types.',
			},
			children: {
				$ref: 'IssueCollectionFilter',
				description:
					'Conditions on direct sub-issues. Use some for a matching child, every for all children, or length to count them. This does not search all descendants recursively.',
			},
			comments: {
				$ref: 'CommentCollectionFilter',
				description:
					'Conditions on comments linked directly to the issue, including replies. Inline comments on the issue description are linked through documentContent and are not included by this filter.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on the recorded completion time. Use null: false to require a completion time, or a date range to find issues completed during that period.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the issues creator must satisfy.',
			},
			customerCount: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the number of distinct customers with active requests linked to the issue. Requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerCount conditions in and.',
			},
			customerImportantCount: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the number of distinct customers with active, important requests linked to the issue. Important requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerImportantCount conditions in and.',
			},
			cycle: {
				$ref: 'NullableCycleFilter',
				description:
					'Conditions on the assigned cycle. Use null: true for issues without a cycle or whose team has cycles disabled. Use null: false to require an assigned cycle on a team with cycles enabled. Other cycle comparisons do not require cycles to be enabled.',
			},
			cycleTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from work starting to completion. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds.',
			},
			delegate: {
				$ref: 'NullableUserFilter',
				description: "Filters that the issue's delegated agent must satisfy.",
			},
			description: {
				$ref: 'NullableStringComparator',
				description:
					'Conditions on the issue’s stored description text. Use null to find issues without a stored description, or text comparisons to match its contents.',
			},
			dueDate: {
				$ref: 'NullableTimelessDateComparator',
				description:
					'Conditions on the due date, without a time of day. Use null: true for issues without a due date.',
			},
			estimate: {
				$ref: 'EstimateComparator',
				description:
					'Conditions on the stored numeric estimate in the team’s scale. Use null to find unestimated issues; zero is a separate, explicit estimate.',
			},
			every: {
				$ref: 'IssueFilter',
				description:
					'Requires at least one related issue and requires every related issue to match these conditions. Use length: { eq: 0 } to find an empty collection.',
			},
			hasActiveAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having active agent sessions, no closed agent pull requests, and no merged agent pull requests.',
			},
			hasBlockedByRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether another issue blocks this issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead.',
			},
			hasBlockingRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether this issue blocks another issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead.',
			},
			hasDismissedAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having all agent sessions dismissed or closed, and no merged agent pull requests.',
			},
			hasDuplicateRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether other issues have been marked as duplicates of this issue. This checks incoming duplicate links, not whether this issue is itself a duplicate.',
			},
			hasErroredAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having an errored agent session, no active sessions, and no merged agent pull requests.',
			},
			hasMergedAgentPullRequests: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have agent-session-linked pull requests that were merged.',
			},
			hasRelatedRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether the issue has a related link in either direction. Blocking links also count as related when either issue is closed; open blocking relationships are covered by hasBlockingRelations and hasBlockedByRelations.',
			},
			hasSharedUsers: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have been shared with users outside of the team.',
			},
			hasSuggestedAssignees: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested assignees.',
			},
			hasSuggestedLabels: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested labels.',
			},
			hasSuggestedProjects: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested projects.',
			},
			hasSuggestedRelatedIssues: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested related issues.',
			},
			hasSuggestedSimilarIssues: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested similar issues.',
			},
			hasSuggestedTeams: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested teams.',
			},
			id: {
				$ref: 'IssueIDComparator',
				description:
					'Matches the issue UUID or human-readable identifier, such as ENG-123. Use number with a team filter when matching only the numeric portion.',
			},
			labels: {
				$ref: 'IssueLabelCollectionFilter',
				description:
					'Conditions on assigned labels. Use some for at least one matching label, every to constrain all labels, or length: { eq: 0 } for unlabeled issues. Separate some conditions in and can require different labels on the same issue.',
			},
			lastAppliedTemplate: {
				$ref: 'NullableTemplateFilter',
				description: 'Filters that the last applied template must satisfy.',
			},
			leadTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from creation to completion. The duration is null for issues without a completion time. Accepts ISO 8601 durations or milliseconds.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the total number of related issues, independent of some or every. Use eq: 0 to find an empty collection.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description:
					'Conditions on customer requests linked to the issue. Use some to require a matching request or length to count linked requests.',
			},
			number: {
				$ref: 'NumberComparator',
				description:
					'Matches the issue number within its team. Numbers are not unique across teams, so combine this with team when looking for a specific issue.',
			},
			or: {
				type: 'array',
				items: { $ref: 'IssueCollectionFilter' },
				description:
					'Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition.',
			},
			parent: {
				$ref: 'NullableIssueFilter',
				description:
					'Conditions on the immediate parent issue. Use null: true to find top-level issues, or an ID condition to find direct sub-issues of one parent.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description:
					'Conditions on the numeric priority: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. Lower nonzero values mean higher priority.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description:
					'Conditions on the assigned project. Use null: true for issues without a project; otherwise the project must match the supplied conditions.',
			},
			projectMilestone: {
				$ref: 'NullableProjectMilestoneFilter',
				description: 'Filters that the issues project milestone must satisfy.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description:
					'Conditions on emoji reactions added directly to the issue. Reactions on its comments are filtered through comments.reactions.',
			},
			recurringIssueTemplate: {
				$ref: 'NullableTemplateFilter',
				description:
					'[ALPHA] Filters that the recurring issue template must satisfy.',
			},
			releases: {
				$ref: 'ReleaseCollectionFilter',
				description:
					'Conditions on releases linked to the issue. An issue can belong to several releases; use some to require a matching release or length to count them.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: 'Comparator for the issues content.',
			},
			sharedWith: {
				$ref: 'UserCollectionFilter',
				description:
					'Filters that users the issue has been shared with must satisfy.',
			},
			slaBreachesAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on the SLA deadline. A deadline before now does not by itself mean the SLA was missed; use slaStatus to distinguish unfinished breaches from completed outcomes.',
			},
			slaStatus: {
				$ref: 'SlaStatusComparator',
				description:
					'Conditions on the current SLA risk or outcome. Use null: true for issues without an SLA status, including canceled issues and issues without an SLA.',
			},
			snoozedBy: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the issues snoozer must satisfy.',
			},
			snoozedUntilAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue’s triage snooze ends. Use null: true for issues without a recorded snooze time.',
			},
			some: {
				$ref: 'IssueFilter',
				description:
					'Requires at least one related issue to match these conditions. An empty collection does not match.',
			},
			sourceMetadata: {
				$ref: 'SourceMetadataComparator',
				description: 'Filters that the source must satisfy.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when work started. Use null: true for issues with no recorded start time; moving back to triage, backlog, or an unstarted status clears it.',
			},
			state: {
				$ref: 'WorkflowStateFilter',
				description:
					'Conditions on the issue’s current status. Filter by type, such as started or completed, to match the same workflow category across teams with different status names and IDs.',
			},
			subscribers: {
				$ref: 'UserCollectionFilter',
				description: 'Filters that issue subscribers must satisfy.',
			},
			suggestions: {
				$ref: 'IssueSuggestionCollectionFilter',
				description: "Filters that the issue's suggestions must satisfy.",
			},
			team: {
				$ref: 'TeamFilter',
				description: 'Filters that the issues team must satisfy.',
			},
			title: {
				$ref: 'StringComparator',
				description:
					'Conditions on the issue title. This does not search descriptions or comments.',
			},
			triageTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from entering triage to leaving triage. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds.',
			},
			triagedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue last left triage. The value is unset before triage is completed and after re-entering triage.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on a collection of issues. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct issue fields act as some only when no and, or, some, every, or length clause is supplied.',
	}),
	IssueConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Issue' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	IssueCreateInput: () => ({
		type: 'object',
		properties: {
			assigneeId: {
				type: 'string',
				description:
					'The UUID of the user responsible for the issue. Omit it to use the template’s assignee, if any, or pass null to leave that default unset. Team triage rules can still assign an unassigned issue.',
			},
			completedAt: {
				type: 'string',
				description:
					'Completion time for an imported issue. Requires createdAt and a completed status; must be in the past and not before createdAt.',
			},
			createAsUser: {
				type: 'string',
				description:
					'Display name credited with creating the issue. Available only to OAuth applications using actor=app.',
			},
			createdAt: {
				type: 'string',
				description:
					'Creation time for imported issues. Must be in the past. Defaults to the current time.',
			},
			cycleId: {
				type: 'string',
				description:
					'The UUID of a cycle in the issue’s team. When a cycle is supplied without a status, the issue starts in the team’s default unstarted status. Team cycle settings can also assign a cycle automatically when you leave this unset.',
			},
			delegateId: {
				type: 'string',
				description:
					'The UUID of an agent user to delegate work to. Delegation can start an agent session on the issue and requires permission to invoke that agent.',
			},
			description: {
				type: 'string',
				description:
					'The issue’s description in Markdown. Use it for the context, requirements, and links that do not belong in the title. When creating from a template, a supplied description replaces the template’s description.',
			},
			displayIconUrl: {
				type: 'string',
				description:
					'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
			},
			dueDate: {
				type: 'string',
				description:
					'Due date in YYYY-MM-DD format, without a time or time zone.',
			},
			estimate: {
				type: 'integer',
				description:
					'The numeric estimate, from 0 to 64. Linear maps it to the nearest value in the team’s configured scale; use numeric values even for T-shirt sizes. Zero is accepted only when the team allows it. Omit to use the template’s estimate, if any, or pass null for no estimate.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The UUIDs of labels to apply. Labels must be available to the issue’s team, and a single-select group can contribute at most one label. When using a template, these labels are combined with its labels, with your choice taking precedence within a single-select group.',
			},
			lastAppliedTemplateId: {
				type: 'string',
				description:
					'UUID of the template to record as last applied. Use templateId to apply its values.',
			},
			parentId: {
				type: 'string',
				description:
					'The UUID or identifier of an existing parent issue, such as ENG-123. Setting this makes the new issue a sub-issue; the parent can belong to another team if you can access it.',
			},
			preserveSortOrderOnCreate: {
				type: 'boolean',
				description:
					'Keep the supplied sortOrder instead of placing the issue first in its status. Defaults to false.',
			},
			priority: {
				type: 'integer',
				description:
					'The priority of the issue. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
			prioritySortOrder: {
				type: 'number',
				description:
					'Position among issues with the same priority. Lower values appear first.',
			},
			projectId: {
				type: 'string',
				description:
					'UUID or identifier of the project, such as P-LIN-123. The project must include the issue’s team. If omitted for a sub-issue, the parent’s project is used when it includes that team; null leaves the issue without a project.',
			},
			projectMilestoneId: {
				type: 'string',
				description:
					'The UUID of a milestone in the project supplied in projectId. A milestone cannot be assigned without its project.',
			},
			referenceCommentId: {
				type: 'string',
				description:
					'The UUID of a comment whose issue should be linked to the new issue. If the comment belongs to an issue, Linear creates a related-issue relation between that issue and the new one.',
			},
			releaseIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The UUIDs of releases to associate with the new issue. Requires release management to be available in the workspace; the releases must exist and be accessible to you.',
			},
			slaType: {
				$ref: 'SLADayCountType',
				description:
					'The SLA day count type for the issue. Whether SLA should be business days only or calendar days (default).',
			},
			sortOrder: {
				type: 'number',
				description:
					'Position in manually sorted lists. Lower values appear first. Set preserveSortOrderOnCreate to keep this position.',
			},
			sourceCommentId: {
				type: 'string',
				description:
					'The UUID of the comment from which this issue was created. Records the source comment on the issue; use referenceCommentId to also link to the comment’s issue.',
			},
			stateId: {
				type: 'string',
				description:
					'UUID of a status in the issue’s team. Defaults to the team’s initial status, or an unstarted status when cycleId is set.',
			},
			subIssueSortOrder: {
				type: 'number',
				description:
					'The position among the parent’s direct sub-issues, with lower values first. Requires parentId. If omitted, the new sub-issue is placed last; conflicting positions are adjusted.',
			},
			subscriberIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The UUIDs of users to subscribe to issue updates. Linear may also subscribe people involved in the issue, such as its assignee and users mentioned in the description.',
			},
			teamId: {
				type: 'string',
				description: 'UUID of the team that will own the issue.',
			},
			templateId: {
				type: 'string',
				description:
					'The UUID of an issue template to use. Linear applies its defaults and creates any sub-issues it defines, returning the root issue. Supplied values override the template’s defaults; labelIds are combined with its labels.',
			},
			title: {
				type: 'string',
				description:
					'The title shown in issue lists and at the top of the issue. Required unless templateId is provided; when supplied with a template, it replaces the template’s title.',
			},
			useDefaultTemplate: {
				type: 'boolean',
				description:
					'Whether to apply the team’s default template. Linear selects the member or non-member default based on your team membership; if no matching default is set, creation proceeds without a template. Cannot be combined with templateId.',
			},
		},
		required: ['teamId'],
		additionalProperties: false,
		description:
			'The details for a new issue. Choose a team and provide a title, or use templateId to take the title and other defaults from a template. A template can also create sub-issues; supplied field values override its defaults, while supplied labels are combined with the template’s labels.',
	}),
	IssueFilter: () => ({
		type: 'object',
		properties: {
			accumulatedStateUpdatedAt: {
				$ref: 'NullableDateComparator',
				description:
					"Comparator for the issue's accumulatedStateUpdatedAt date.",
			},
			activity: {
				$ref: 'ActivityCollectionFilter',
				description: "Filters that the issue's activities must satisfy.",
			},
			addedToCycleAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue joined its current cycle. Changing cycles resets this time; removing the cycle clears it.',
			},
			addedToCyclePeriod: {
				$ref: 'CyclePeriodComparator',
				description:
					'Conditions on when the issue joined its cycle. before includes the cycle’s first 24 hours; during covers the remaining time before closure, and after covers times at or after closure.',
			},
			addedToProjectAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue joined its current project. Changing projects resets this time; removing the project clears it. Issues added to a project before this time was recorded have none.',
			},
			ageTime: {
				$ref: 'NullableDurationComparator',
				description:
					"Compares the elapsed time from creation to the start of the query's database transaction. The duration is null for completed or canceled issues. Accepts ISO 8601 durations or milliseconds.",
			},
			and: {
				type: 'array',
				items: { $ref: 'IssueFilter' },
				description:
					'Conditions that the issue must all match. These are combined with the other fields in this filter.',
			},
			archivedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was archived. Also set includeArchived on the query; a filter alone does not include records excluded by the query’s archive setting.',
			},
			assignee: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the assigned user. For example, null: true finds unassigned issues, while id: { eq: "user-uuid" } selects one assignee.',
			},
			attachments: {
				$ref: 'AttachmentCollectionFilter',
				description:
					'Conditions on the issue’s external links. For example, some with a URL or sourceType condition finds issues with at least one matching attachment.',
			},
			autoArchivedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was automatically archived. Include archived issues in the query to find them; restoring an issue clears this value.',
			},
			autoClosedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was automatically closed after inactivity. The value is cleared when its status changes.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue entered a canceled or duplicate status. The value is cleared when the issue leaves those status types.',
			},
			children: {
				$ref: 'IssueCollectionFilter',
				description:
					'Conditions on direct sub-issues. Use some for a matching child, every for all children, or length to count them. This does not search all descendants recursively.',
			},
			comments: {
				$ref: 'CommentCollectionFilter',
				description:
					'Conditions on comments linked directly to the issue, including replies. Inline comments on the issue description are linked through documentContent and are not included by this filter.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on the recorded completion time. Use null: false to require a completion time, or a date range to find issues completed during that period.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the issues creator must satisfy.',
			},
			customerCount: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the number of distinct customers with active requests linked to the issue. Requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerCount conditions in and.',
			},
			customerImportantCount: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the number of distinct customers with active, important requests linked to the issue. Important requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerImportantCount conditions in and.',
			},
			cycle: {
				$ref: 'NullableCycleFilter',
				description:
					'Conditions on the assigned cycle. Use null: true for issues without a cycle or whose team has cycles disabled. Use null: false to require an assigned cycle on a team with cycles enabled. Other cycle comparisons do not require cycles to be enabled.',
			},
			cycleTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from work starting to completion. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds.',
			},
			delegate: {
				$ref: 'NullableUserFilter',
				description: "Filters that the issue's delegated agent must satisfy.",
			},
			description: {
				$ref: 'NullableStringComparator',
				description:
					'Conditions on the issue’s stored description text. Use null to find issues without a stored description, or text comparisons to match its contents.',
			},
			dueDate: {
				$ref: 'NullableTimelessDateComparator',
				description:
					'Conditions on the due date, without a time of day. Use null: true for issues without a due date.',
			},
			estimate: {
				$ref: 'EstimateComparator',
				description:
					'Conditions on the stored numeric estimate in the team’s scale. Use null to find unestimated issues; zero is a separate, explicit estimate.',
			},
			hasActiveAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having active agent sessions, no closed agent pull requests, and no merged agent pull requests.',
			},
			hasBlockedByRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether another issue blocks this issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead.',
			},
			hasBlockingRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether this issue blocks another issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead.',
			},
			hasDismissedAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having all agent sessions dismissed or closed, and no merged agent pull requests.',
			},
			hasDuplicateRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether other issues have been marked as duplicates of this issue. This checks incoming duplicate links, not whether this issue is itself a duplicate.',
			},
			hasErroredAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having an errored agent session, no active sessions, and no merged agent pull requests.',
			},
			hasMergedAgentPullRequests: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have agent-session-linked pull requests that were merged.',
			},
			hasRelatedRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether the issue has a related link in either direction. Blocking links also count as related when either issue is closed; open blocking relationships are covered by hasBlockingRelations and hasBlockedByRelations.',
			},
			hasSharedUsers: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have been shared with users outside of the team.',
			},
			hasSuggestedAssignees: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested assignees.',
			},
			hasSuggestedLabels: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested labels.',
			},
			hasSuggestedProjects: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested projects.',
			},
			hasSuggestedRelatedIssues: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested related issues.',
			},
			hasSuggestedSimilarIssues: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested similar issues.',
			},
			hasSuggestedTeams: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested teams.',
			},
			id: {
				$ref: 'IssueIDComparator',
				description:
					'Matches the issue UUID or human-readable identifier, such as ENG-123. Use number with a team filter when matching only the numeric portion.',
			},
			labels: {
				$ref: 'IssueLabelCollectionFilter',
				description:
					'Conditions on assigned labels. Use some for at least one matching label, every to constrain all labels, or length: { eq: 0 } for unlabeled issues. Separate some conditions in and can require different labels on the same issue.',
			},
			lastAppliedTemplate: {
				$ref: 'NullableTemplateFilter',
				description: 'Filters that the last applied template must satisfy.',
			},
			leadTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from creation to completion. The duration is null for issues without a completion time. Accepts ISO 8601 durations or milliseconds.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description:
					'Conditions on customer requests linked to the issue. Use some to require a matching request or length to count linked requests.',
			},
			number: {
				$ref: 'NumberComparator',
				description:
					'Matches the issue number within its team. Numbers are not unique across teams, so combine this with team when looking for a specific issue.',
			},
			or: {
				type: 'array',
				items: { $ref: 'IssueFilter' },
				description:
					'Alternative conditions; the issue must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			parent: {
				$ref: 'NullableIssueFilter',
				description:
					'Conditions on the immediate parent issue. Use null: true to find top-level issues, or an ID condition to find direct sub-issues of one parent.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description:
					'Conditions on the numeric priority: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. Lower nonzero values mean higher priority.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description:
					'Conditions on the assigned project. Use null: true for issues without a project; otherwise the project must match the supplied conditions.',
			},
			projectMilestone: {
				$ref: 'NullableProjectMilestoneFilter',
				description: 'Filters that the issues project milestone must satisfy.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description:
					'Conditions on emoji reactions added directly to the issue. Reactions on its comments are filtered through comments.reactions.',
			},
			recurringIssueTemplate: {
				$ref: 'NullableTemplateFilter',
				description:
					'[ALPHA] Filters that the recurring issue template must satisfy.',
			},
			releases: {
				$ref: 'ReleaseCollectionFilter',
				description:
					'Conditions on releases linked to the issue. An issue can belong to several releases; use some to require a matching release or length to count them.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: 'Comparator for the issues content.',
			},
			sharedWith: {
				$ref: 'UserCollectionFilter',
				description:
					'Filters that users the issue has been shared with must satisfy.',
			},
			slaBreachesAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on the SLA deadline. A deadline before now does not by itself mean the SLA was missed; use slaStatus to distinguish unfinished breaches from completed outcomes.',
			},
			slaStatus: {
				$ref: 'SlaStatusComparator',
				description:
					'Conditions on the current SLA risk or outcome. Use null: true for issues without an SLA status, including canceled issues and issues without an SLA.',
			},
			snoozedBy: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the issues snoozer must satisfy.',
			},
			snoozedUntilAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue’s triage snooze ends. Use null: true for issues without a recorded snooze time.',
			},
			sourceMetadata: {
				$ref: 'SourceMetadataComparator',
				description: 'Filters that the source must satisfy.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when work started. Use null: true for issues with no recorded start time; moving back to triage, backlog, or an unstarted status clears it.',
			},
			state: {
				$ref: 'WorkflowStateFilter',
				description:
					'Conditions on the issue’s current status. Filter by type, such as started or completed, to match the same workflow category across teams with different status names and IDs.',
			},
			subscribers: {
				$ref: 'UserCollectionFilter',
				description: 'Filters that issue subscribers must satisfy.',
			},
			suggestions: {
				$ref: 'IssueSuggestionCollectionFilter',
				description: "Filters that the issue's suggestions must satisfy.",
			},
			team: {
				$ref: 'TeamFilter',
				description: 'Filters that the issues team must satisfy.',
			},
			title: {
				$ref: 'StringComparator',
				description:
					'Conditions on the issue title. This does not search descriptions or comments.',
			},
			triageTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from entering triage to leaving triage. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds.',
			},
			triagedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue last left triage. The value is unset before triage is completed and after re-entering triage.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select issues. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	IssueFilterSuggestionPayload: () => ({
		type: 'object',
		properties: {
			filter: {
				description:
					'The suggested filter configuration as JSON. Null if no filter was generated; inspect the suggestion before using it to change a saved view.',
			},
			logId: {
				type: 'string',
				description:
					'The identifier of the prompt execution that generated the suggestion. Null if no execution identifier is returned.',
			},
		},
		description:
			'Suggested issue-view filters generated from a natural-language prompt. A suggestion can be absent when the prompt does not produce a filter.',
	}),
	IssueIDComparator: () => ({
		type: 'object',
		properties: {
			eq: { type: 'string', description: 'Matches the given value.' },
			in: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			neq: { type: 'string', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Excludes every value in the list. An empty list adds no restriction.',
			},
		},
		additionalProperties: false,
		description:
			'Compares issue UUIDs or full identifiers such as `ENG-123` in the current workspace. Use the complete team prefix and number, not the number alone. Unresolved identifiers match nothing in `eq` or `in` and are ignored in `neq` or `nin`. All supplied conditions must match.',
	}),
	IssueImport: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creatorId: {
				type: 'string',
				description:
					'Identifier of the user who started the import job. Can be used to query the user directly. Null if the user has been deleted.',
			},
			csvFileUrl: {
				type: 'string',
				description:
					'File URL for the uploaded CSV for the import, if there is one.',
			},
			displayName: {
				type: 'string',
				description: 'The display name of the import service.',
			},
			error: {
				type: 'string',
				description:
					'User readable error message, if one has occurred during the import.',
			},
			errorMetadata: {
				description:
					'Structured import error with a code and optional messages and details. Null if no error is recorded.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			mapping: {
				description:
					'The source-to-Linear mappings and import options, such as which users, statuses, or epics to use. The shape depends on the source service. Mapping data may be cleared after processing, so do not rely on it as a permanent record of imported entities.',
			},
			progress: {
				type: 'number',
				description:
					'Progress of the current import step, from 0 to 100. This is not an overall percentage across every stage and can reset as the job advances. Null when progress is not available.',
			},
			service: {
				type: 'string',
				description:
					'Source service: asana, clubhouse (Shortcut), github, jira, linear (legacy), or linearV2.',
			},
			serviceMetadata: {
				description:
					'Source-specific details such as the Jira site and project, or Asana and Shortcut team names.',
			},
			status: {
				type: 'string',
				description:
					'The current stage of the import. inProgress covers fetching and configuration; inProcess means Linear records are being created; complete means processing finished. notStarted, error, expired, and deleting describe the other lifecycle states. Read error or errorMetadata when the status is error.',
			},
			teamName: {
				type: 'string',
				description:
					'Name of the team to create when importing into a new team. Null when importing into an existing team.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A job that brings issues and related data from another service into Linear. Import creation fetches the source data; mappings then choose how to create the Linear records. Processing continues asynchronously, so use status, progress, and error to follow the job rather than treating a mutation’s success flag as completion.',
	}),
	IssueImportCheckPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'The result of checking whether an import from an external service can proceed.',
	}),
	IssueImportDeletePayload: () => ({
		type: 'object',
		properties: {
			issueImport: {
				$ref: 'IssueImport',
				description:
					'The import job with status deleting. Deletion continues asynchronously.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'The import job scheduled for deletion, including removal of the data it created.',
	}),
	IssueImportJqlCheckPayload: () => ({
		type: 'object',
		properties: {
			count: {
				type: 'number',
				description:
					'An approximate number of issues matching the JQL query. Null when the query is invalid or the count is unavailable.',
			},
			error: {
				type: 'string',
				description:
					'An error message returned by Jira when validating the JQL query.',
			},
			success: {
				type: 'boolean',
				description:
					'Returns true if the JQL query has been validated successfully, false otherwise',
			},
		},
		description:
			'The result of validating a custom JQL query for a Jira import.',
	}),
	IssueImportPayload: () => ({
		type: 'object',
		properties: {
			issueImport: {
				$ref: 'IssueImport',
				description: 'The import job that was created or updated.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description:
					'Whether the requested step was accepted. A true value does not mean the asynchronous import has finished.',
			},
		},
		description:
			'The result of an issue import mutation, containing the import job and a success indicator.',
	}),
	IssueImportSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A job that brings issues and related data from another service into Linear. Import creation fetches the source data; mappings then choose how to create the Linear records. Processing continues asynchronously, so use status, progress, and error to follow the job rather than treating a mutation’s success flag as completion.',
	}),
	IssueImportSyncCheckPayload: () => ({
		type: 'object',
		properties: {
			canSync: {
				type: 'boolean',
				description:
					'Returns true if the import can be synced, false otherwise',
			},
			error: {
				type: 'string',
				description:
					'An error message explaining why the import cannot be synced. Null when canSync is true.',
			},
		},
		description:
			'The result of checking whether an issue import can be synced with its source service after import completes.',
	}),
	IssueImportUpdateInput: () => ({
		type: 'object',
		properties: {
			mapping: {
				type: ['object', 'array', 'string', 'number', 'boolean'],
				description:
					'Replacement mapping configuration. Include existing mappings that should be kept.',
			},
		},
		required: ['mapping'],
		additionalProperties: false,
		description:
			'The mapping choices to save on an import without starting processing. For external-service imports, mapping replaces the existing configuration, so include the choices you want to retain.',
	}),
	IssueLabel: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			color: {
				type: 'string',
				description: 'Hex color of the label, such as #EB5757.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					'The user who created the label. Null if no creator is recorded or the account was deleted.',
			},
			description: { type: 'string', description: "The label's description." },
			groupType: {
				$ref: 'LabelGroupType',
				description:
					'How labels in this group can be selected: singleSelect permits one child label per issue, while multiSelect permits several. Null for regular labels; a group without an explicit type behaves as singleSelect.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			inheritedFrom: {
				$ref: 'IssueLabelSummary',
				description:
					'The original workspace or parent-team label that this label was inherited from. Null if the label is not inherited.',
			},
			isGroup: {
				type: 'boolean',
				description:
					'Whether this is a group of child labels. Groups cannot be applied directly to issues, projects, or initiatives.',
			},
			lastAppliedAt: {
				type: 'string',
				description:
					'Time the label was last applied to an issue, project, or initiative. Null if it has never been applied.',
			},
			name: { type: 'string', description: "The label's name." },
			parent: {
				$ref: 'IssueLabelSummary',
				description:
					'The group containing this label. Null if the label is not in a group.',
			},
			retiredBy: {
				$ref: 'UserSummary',
				description:
					'The user who retired the label. Null if none is recorded or the account was deleted.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that can use this label. Null for a workspace label available to all teams.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A label for categorizing issues, such as Bug or Customer request. Labels can be available across the workspace or limited to a team, and can belong to groups that control whether one or several labels may be selected. Inherited labels are managed at their workspace or parent-team source.',
	}),
	IssueLabelCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'IssueLabelCollectionFilter' },
				description:
					'Collection conditions that must all match. Different some branches can be satisfied by different labels.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the user who created the label. Use null: true for labels without a recorded creator.',
			},
			every: {
				$ref: 'IssueLabelFilter',
				description:
					'Requires all assigned labels to match these conditions. A filter made only of exclusions, such as id.nin, also matches an empty label list; a positive condition normally requires labels. Use length to make any nonempty requirement explicit.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			isGroup: {
				$ref: 'BooleanComparator',
				description:
					'Whether the label is a group rather than an assignable child or standalone label. Group records organize their child labels and define the selection mode.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the total number of related labels, independent of some or every. Use eq: 0 to find an empty collection.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Conditions on the label or label-group name.',
			},
			null: {
				type: 'boolean',
				description:
					'Tests whether the stored label-ID list is null. An empty list is not null; use length: { eq: 0 } to find issues without labels.',
			},
			or: {
				type: 'array',
				items: { $ref: 'IssueLabelCollectionFilter' },
				description:
					'Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition.',
			},
			parent: {
				$ref: 'IssueLabelFilter',
				description:
					'Conditions on the label group that contains this label. For example, parent: { id: { eq: "group-uuid" } } selects the group’s child labels.',
			},
			some: {
				$ref: 'IssueLabelFilter',
				description:
					'Matches at least one assigned label against these conditions. A filter made only of exclusions, such as id.nin, also matches an empty label list. Add length: { gt: 0 } when a label must be present.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the team that owns the label. Use null: true for workspace labels, or a team ID to find labels scoped to that team.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on a collection of labels. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct label fields act as some only when no and, or, some, every, or length clause is supplied.',
	}),
	IssueLabelCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					"Hex color, such as #EB5757. Defaults to the parent group's color, or #4EA7FC without a parent. Null is not accepted.",
			},
			description: {
				type: 'string',
				description:
					'Description of the label’s purpose, up to 255 characters.',
			},
			groupType: {
				$ref: 'LabelGroupType',
				description:
					'The selection mode of the label group. Defaults to singleSelect for groups and null for regular labels.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			isGroup: {
				type: 'boolean',
				description:
					'Create a group to hold child labels. Groups cannot be applied directly. Defaults to false.',
			},
			name: {
				type: 'string',
				description:
					'Label name, from 1 to 80 characters. Emoji are not allowed.',
			},
			parentId: {
				type: 'string',
				description:
					'UUID of an existing label group. Groups cannot be nested inside other groups.',
			},
			retiredAt: {
				type: 'string',
				description:
					'Retirement time. Set to create a retired label; omit or pass null for an active label.',
			},
			teamId: {
				type: 'string',
				description:
					'UUID of the team whose issues can use the label. Omit for a workspace label.',
			},
		},
		required: ['name'],
		additionalProperties: false,
		description:
			'The details for a new label or label group. Omit teamId to create a workspace label, or supply a team UUID to limit its scope. Set isGroup for a group and groupType for its selection behavior; regular labels can join a group through parentId.',
	}),
	IssueLabelFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'IssueLabelFilter' },
				description:
					'Conditions that the label must all match. These are combined with the other fields in this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the user who created the label. Use null: true for labels without a recorded creator.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			isGroup: {
				$ref: 'BooleanComparator',
				description:
					'Whether the label is a group rather than an assignable child or standalone label. Group records organize their child labels and define the selection mode.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Conditions on the label or label-group name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'IssueLabelFilter' },
				description:
					'Alternative conditions; the label must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			parent: {
				$ref: 'IssueLabelFilter',
				description:
					'Conditions on the label group that contains this label. For example, parent: { id: { eq: "group-uuid" } } selects the group’s child labels.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the team that owns the label. Use null: true for workspace labels, or a team ID to find labels scoped to that team.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select labels. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	IssueLabelPayload: () => ({
		type: 'object',
		properties: {
			issueLabel: {
				$ref: 'IssueLabel',
				description: 'The label that was created or updated.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'The result of a label mutation, containing the created or updated label and a success indicator.',
	}),
	IssueLabelSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: "The label's name." },
		},
		description:
			'A label for categorizing issues, such as Bug or Customer request. Labels can be available across the workspace or limited to a team, and can belong to groups that control whether one or several labels may be selected. Inherited labels are managed at their workspace or parent-team source.',
	}),
	IssueLabelUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					"Hex color, such as #EB5757. Changing a group's color also updates children that shared its previous color. Null is not accepted.",
			},
			description: {
				type: 'string',
				description:
					'Description of the label’s purpose, up to 255 characters. Null clears the description.',
			},
			groupType: {
				$ref: 'LabelGroupType',
				description:
					'The selection mode of the label group. Omit to keep the current value. Null resets groups to singleSelect. Regular labels always use null.',
			},
			isGroup: {
				type: 'boolean',
				description:
					'Whether the label is a group of child labels. Changing this requires an unused label with no parent or children. Groups cannot be applied directly.',
			},
			name: {
				type: 'string',
				description:
					'Label name, from 1 to 80 characters. Emoji and null are not accepted.',
			},
			parentId: {
				type: 'string',
				description:
					'UUID of an existing label group. Null removes the label from its group. Groups cannot be nested.',
			},
			retiredAt: {
				type: 'string',
				description:
					"Retirement time. Set to null to restore the label. Changing a group's retirement state also changes its children; a child cannot be restored while its group is retired.",
			},
		},
		additionalProperties: false,
		description:
			'The changes to a label or label group. Omitted fields keep their values. Update an inherited label at its source; changing a group’s selection mode affects which combinations of child labels issues can use.',
	}),
	IssuePayload: () => ({
		type: 'object',
		properties: {
			issue: {
				$ref: 'Issue',
				description:
					'The issue returned by the mutation, with its resulting values. Null for operations that only return a success flag, such as issueReminder.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'The result of an issue mutation. Read issue for the resulting values when the operation returns an issue; reminder creation can return success without an issue.',
	}),
	IssuePriorityValue: () => ({
		type: 'object',
		properties: {
			label: {
				type: 'string',
				description: 'Display name for the priority value.',
			},
			priority: {
				type: 'integer',
				description:
					'Priority value: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
		},
		description:
			'A mapping of an issue priority value to its human-readable label.',
	}),
	IssueReferenceInput: () => ({
		type: 'object',
		properties: {
			commitSha: {
				type: 'string',
				description: 'The commit SHA where this issue reference was found.',
			},
			identifier: {
				type: 'string',
				description: 'The issue identifier (e.g. ENG-123).',
			},
		},
		required: ['commitSha', 'identifier'],
		additionalProperties: false,
		description:
			'A reference to an issue discovered during release sync, linking the issue identifier to the commit SHA where the reference was found.',
	}),
	IssueRelation: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			issue: {
				$ref: 'IssueSummary',
				description:
					'The source issue. It blocks or duplicates relatedIssue when the relation has that type.',
			},
			relatedIssue: {
				$ref: 'IssueSummary',
				description:
					'The target issue. It is blocked by the source for blocks, or is the original issue for duplicate.',
			},
			type: {
				type: 'string',
				description:
					'Relation type: blocks, duplicate, related, or the deprecated similar.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A relationship between two issues, with issue as the source and relatedIssue as the target. For blocks, the source blocks the target; for duplicate, the source is a duplicate of the target. Related links have no meaningful direction, so read both an issue’s relations and inverseRelations to find all its links.',
	}),
	IssueRelationConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'IssueRelation' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	IssueRelationPayload: () => ({
		type: 'object',
		properties: {
			issueRelation: {
				$ref: 'IssueRelation',
				description: 'The issue relation that was created or updated.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'The issue relation created, updated, or reused by a mutation.',
	}),
	IssueRelationUpdateInput: () => ({
		type: 'object',
		properties: {
			issueId: {
				type: 'string',
				description:
					"The identifier of the issue that is related to another issue. Can be a UUID or issue identifier (e.g., 'LIN-123').",
			},
			relatedIssueId: {
				type: 'string',
				description:
					"The identifier of the related issue. Can be a UUID or issue identifier (e.g., 'LIN-123').",
			},
			type: {
				type: 'string',
				description:
					'Relation type: blocks, duplicate, related, or the deprecated similar. Omit to keep the current type.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing relation’s type or either end. Omit fields you want to keep. The resulting source and target must be distinct, and changing a duplicate relation can undo or trigger duplicate-merge behavior.',
	}),
	IssueSearchPayload: () => ({
		type: 'object',
		properties: {
			archivePayload: {
				$ref: 'ArchiveResponse',
				description:
					'Serialized archived issues on this page and related archived records needed by Linear’s client. For normal API reads, select the issue fields you need from nodes instead.',
			},
			nodes: {
				type: 'array',
				items: { $ref: 'IssueSearchResult' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
			totalCount: {
				type: 'number',
				description:
					'Number of candidates retrieved before filtering and pagination. Search caps candidates, so this is not an exact count of all matching issues.',
			},
		},
		description:
			'A page of issue search results. Read nodes for the matched issues and pageInfo to continue paging. totalCount describes the retrieved candidate set and can be larger than the results remaining after an issue filter is applied.',
	}),
	IssueSearchResult: () => ({
		type: 'object',
		properties: {
			addedToCycleAt: {
				type: 'string',
				description:
					'The time the issue was added to its current cycle. Changes when the cycle changes, and is null when the issue has no cycle.',
			},
			addedToProjectAt: {
				type: 'string',
				description:
					'The time the issue was added to its current project. Changes when the project changes, and is null when the issue has no project.',
			},
			addedToTeamAt: {
				type: 'string',
				description:
					'The time the issue was created in or moved to its current team. Use this to distinguish a team move from the issue’s original creation time.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			asksExternalUserRequester: {
				$ref: 'ExternalUserSummary',
				description:
					'The external user who requested creation of the Asks issue on behalf of the creator.',
			},
			asksRequester: {
				$ref: 'UserSummary',
				description:
					'The internal user who requested creation of the Asks issue on behalf of the creator.',
			},
			assignee: {
				$ref: 'UserSummary',
				description:
					'The user to whom the issue is assigned. Null if the issue is unassigned.',
			},
			autoArchivedAt: {
				type: 'string',
				description:
					'The time the issue was automatically archived under the team’s inactivity settings. Null if it was not auto-archived or has since been restored.',
			},
			autoClosedAt: {
				type: 'string',
				description:
					'The time the issue was automatically closed after inactivity. Null if it has not been auto-closed or its status has changed since then.',
			},
			botActor: {
				$ref: 'ActorBotSummary',
				description: 'The bot that created the issue, if applicable.',
			},
			branchName: {
				type: 'string',
				description:
					'A suggested Git branch name based on the issue’s identifier and title and your branch naming preferences. This generates a name; it does not create a branch in a repository.',
			},
			canceledAt: {
				type: 'string',
				description:
					'Time the issue entered a canceled or duplicate status. Cleared when it leaves those status types.',
			},
			completedAt: {
				type: 'string',
				description:
					'Time the issue entered a completed status. Null when it is not completed.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					"The user who created the issue. Null if the creator's account has been deleted or if the issue was created by an integration or system process.",
			},
			customerTicketCount: {
				type: 'integer',
				description:
					'Number of linked attachments from supported customer support ticket systems.',
			},
			cycle: {
				$ref: 'CycleSummary',
				description:
					'The cycle that the issue is associated with. Null if the issue is not part of any cycle.',
			},
			delegate: {
				$ref: 'UserSummary',
				description:
					'The agent delegated to work on the issue. Null if no agent is delegated.',
			},
			description: {
				type: 'string',
				description:
					'The issue’s description as Markdown, or null if no description is stored. Use this field to read the content and IssueUpdateInput.description to replace it.',
			},
			documentContent: {
				$ref: 'DocumentContentSummary',
				description:
					'[ALPHA] The document content representing this issue description.',
			},
			dueDate: {
				type: 'string',
				description:
					'Due date in YYYY-MM-DD format, without a time or time zone. Null if no due date is set.',
			},
			estimate: {
				type: 'number',
				description:
					'The numeric estimate in the team’s configured scale. For T-shirt estimates, the stored values 1, 2, 3, 5, and 8 correspond to XS through XL, with 13 and 21 for extended sizes. Zero is an explicit estimate; null means the issue has not been estimated.',
			},
			externalUserCreator: {
				$ref: 'ExternalUserSummary',
				description:
					'The external user who created the issue. Set when the issue was created via an integration (e.g., Slack, Intercom) on behalf of a non-Linear user. Null if the issue was created by a Linear user.',
			},
			favorite: {
				$ref: 'FavoriteSummary',
				description:
					'The caller’s favorite for this issue. Null if the caller has not favorited it.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			identifier: {
				type: 'string',
				description:
					'The issue’s current human-readable identifier, such as ENG-123. It changes when the issue moves to another team; use id when you need a stable identifier.',
			},
			inheritsSharedAccess: {
				type: 'boolean',
				description:
					'Whether this issue inherits shared access from its parent issue.',
			},
			integrationSourceType: {
				$ref: 'IntegrationService',
				description:
					'The integration service recorded as the source of this issue. Null when no integration source is recorded; this does not indicate whether the issue is currently syncing with an external service.',
			},
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The UUIDs of labels assigned to the issue. Use labels to read their names, colors, and groups, or use these IDs when comparing or updating label assignments.',
			},
			lastAppliedTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The most recently applied issue template. This records where the issue’s defaults came from; subsequent edits to the template do not replace the issue’s current values. Null if no template is recorded or it was deleted.',
			},
			metadata: {
				description:
					'score reflects relevance by default, or can contain timestamp milliseconds when orderBy selects createdAt or updatedAt. Compare scores only within the same query and ordering. context is an empty object retained for compatibility.',
			},
			number: {
				type: 'number',
				description:
					'The issue’s number within its current team. Combine it with the team key to form an identifier such as ENG-123, or read the identifier field directly. Numbers are not necessarily consecutive.',
			},
			parent: {
				$ref: 'IssueSummary',
				description:
					'The parent issue. Null if this is a top-level issue or the parent is inaccessible.',
			},
			previousIdentifiers: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Identifiers the issue used before it moved between teams. Use identifier for its current identifier and id for a UUID that remains stable across team moves.',
			},
			priority: {
				type: 'number',
				description:
					'The priority of the issue. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
			priorityLabel: {
				type: 'string',
				description:
					'Display name for priority: No priority, Urgent, High, Medium, or Low.',
			},
			prioritySortOrder: {
				type: 'number',
				description:
					'The issue’s position within its priority group, with lower values first. This order is separate from sortOrder, which is used for other manually sorted lists.',
			},
			project: {
				$ref: 'ProjectSummary',
				description:
					'The project that the issue is associated with. Null if the issue is not part of any project.',
			},
			projectMilestone: {
				$ref: 'ProjectMilestoneSummary',
				description:
					'Milestone within the issue’s project. Null if no milestone is assigned.',
			},
			reactionData: {
				description:
					'Emoji reaction summary for the issue, grouped by emoji type. Contains the count and reacting user information for each emoji.',
			},
			reactions: {
				type: 'array',
				items: { $ref: 'ReactionSummary' },
				description: 'Reactions associated with the issue.',
			},
			recurringIssueTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The recurring template that created the issue. Null if none is recorded or the template was deleted.',
			},
			sharedAccess: {
				$ref: 'IssueSharedAccessSummary',
				description: 'Shared access metadata for this issue.',
			},
			slaBreachesAt: {
				type: 'string',
				description:
					'Deadline after which the current SLA is breached. Null if no SLA is set.',
			},
			slaHighRiskAt: {
				type: 'string',
				description:
					'Time the current SLA enters high risk. Null if no SLA is set.',
			},
			slaMediumRiskAt: {
				type: 'string',
				description:
					'Time the current SLA enters medium risk. Null if no SLA is set.',
			},
			slaStartedAt: {
				type: 'string',
				description: 'Time the current SLA started. Null if no SLA is set.',
			},
			slaType: {
				type: 'string',
				description:
					'How SLA days are counted: all for calendar days, or onlyBusinessDays for the team’s working days.',
			},
			snoozedBy: {
				$ref: 'UserSummary',
				description:
					'The user who last snoozed the issue in triage. Null if no snoozing user is recorded, the snooze was cleared, or the user was deleted.',
			},
			snoozedUntilAt: {
				type: 'string',
				description:
					'Time until which the issue is hidden from triage. Null if it is not snoozed.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The issue’s position in manually sorted lists, with lower values first. Use a value between two neighboring issues to place it between them; Linear may adjust positions to avoid collisions.',
			},
			sourceComment: {
				$ref: 'CommentSummary',
				description:
					'The comment from which this issue was created. Null if none is recorded or the comment was deleted.',
			},
			startedAt: {
				type: 'string',
				description:
					'Time the issue entered a started status. Cleared when moved back to triage, backlog, or an unstarted status.',
			},
			startedTriageAt: {
				type: 'string',
				description:
					'Time the issue most recently entered triage. Null if it has never entered triage.',
			},
			state: {
				$ref: 'WorkflowStateSummary',
				description:
					'The issue’s current status in its team’s workflow. The status name is customizable; its type identifies the workflow category, such as started or completed.',
			},
			subIssueSortOrder: {
				type: 'number',
				description:
					'The issue’s position among its parent’s direct sub-issues, with lower values first. Null for top-level issues. This order is independent of the issue’s position in team lists.',
			},
			syncedWith: {
				type: 'array',
				items: { $ref: 'ExternalEntityInfoSummary' },
				description: 'The external services the issue is synced with.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that owns the issue. Its settings determine the available statuses, estimation scale, and cycle schedule.',
			},
			title: { type: 'string', description: 'The issue title.' },
			trashed: {
				type: 'boolean',
				description:
					'Whether the issue is in the trash: true for a trashed issue, null otherwise. Trashed issues are also archived and are scheduled for permanent deletion after the grace period.',
			},
			triagedAt: {
				type: 'string',
				description:
					'Time the issue last left triage. Null before triage is completed or after re-entering triage.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					'The URL for opening this issue in Linear. Access to the page still depends on the viewer’s workspace and issue permissions.',
			},
		},
		description:
			'An issue returned by search, with the same fields as Issue plus search metadata. The meaning of metadata.score depends on the query’s ordering.',
	}),
	IssueSharedAccessDisallowedField: () => ({
		type: 'string',
		enum: ['cycleId', 'projectId', 'projectMilestoneId', 'teamId'],
		description:
			'Issue update fields that are disallowed for users with only shared access.',
	}),
	IssueSharedAccessSummary: () => ({
		type: 'object',
		properties: {
			disallowedIssueFields: {
				type: 'array',
				items: { $ref: 'IssueSharedAccessDisallowedField' },
				description:
					'Issue update fields the viewer cannot modify due to shared-only access.',
			},
			isShared: {
				type: 'boolean',
				description:
					'Whether this issue has been shared with users outside the team.',
			},
			sharedWithCount: {
				type: 'integer',
				description: 'The number of users this issue is shared with.',
			},
			viewerHasOnlySharedAccess: {
				type: 'boolean',
				description:
					'Whether the viewer can access this issue only through issue sharing.',
			},
		},
		description:
			"Metadata about an issue's shared access state, including which users the issue is shared with and any field restrictions for shared-only viewers.",
	}),
	IssueSuggestionCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'IssueSuggestionCollectionFilter' },
				description:
					'Compound filters, all of which need to be matched by the suggestion.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			every: {
				$ref: 'IssueSuggestionFilter',
				description: 'Filters that needs to be matched by all suggestions.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			length: {
				$ref: 'NumberComparator',
				description: 'Comparator for the collection length.',
			},
			or: {
				type: 'array',
				items: { $ref: 'IssueSuggestionCollectionFilter' },
				description:
					'Compound filters, one of which need to be matched by the suggestion.',
			},
			some: {
				$ref: 'IssueSuggestionFilter',
				description: 'Filters that needs to be matched by some suggestions.',
			},
			state: {
				$ref: 'StringComparator',
				description: 'Comparator for the suggestion state.',
			},
			suggestedLabel: {
				$ref: 'IssueLabelFilter',
				description: 'Filters that the suggested label must satisfy.',
			},
			suggestedProject: {
				$ref: 'NullableProjectFilter',
				description: 'Filters that the suggested project must satisfy.',
			},
			suggestedTeam: {
				$ref: 'NullableTeamFilter',
				description: 'Filters that the suggested team must satisfy.',
			},
			suggestedUser: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the suggested user must satisfy.',
			},
			type: {
				$ref: 'StringComparator',
				description: 'Comparator for the suggestion type.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description: 'IssueSuggestion collection filtering options.',
	}),
	IssueSuggestionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'IssueSuggestionFilter' },
				description:
					'Compound filters, all of which need to be matched by the suggestion.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			or: {
				type: 'array',
				items: { $ref: 'IssueSuggestionFilter' },
				description:
					'Compound filters, one of which need to be matched by the suggestion.',
			},
			state: {
				$ref: 'StringComparator',
				description: 'Comparator for the suggestion state.',
			},
			suggestedLabel: {
				$ref: 'IssueLabelFilter',
				description: 'Filters that the suggested label must satisfy.',
			},
			suggestedProject: {
				$ref: 'NullableProjectFilter',
				description: 'Filters that the suggested project must satisfy.',
			},
			suggestedTeam: {
				$ref: 'NullableTeamFilter',
				description: 'Filters that the suggested team must satisfy.',
			},
			suggestedUser: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the suggested user must satisfy.',
			},
			type: {
				$ref: 'StringComparator',
				description: 'Comparator for the suggestion type.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description: 'IssueSuggestion filtering options.',
	}),
	IssueSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			identifier: {
				type: 'string',
				description:
					'The issue’s current human-readable identifier, such as ENG-123. It changes when the issue moves to another team; use id when you need a stable identifier.',
			},
			title: { type: 'string', description: 'The issue title.' },
		},
		description:
			'An issue is a work item owned by a team, with a title and a status in that team’s workflow. Use projects to group related work, cycles to plan when to work on it, and parent issues to organize sub-issues. The UUID stays the same when an issue moves between teams; its human-readable identifier changes.',
	}),
	IssueTitleSuggestionFromCustomerRequestPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			title: {
				type: 'string',
				description:
					'The AI-suggested issue title based on the customer request content.',
			},
		},
		description:
			'Return type for AI-generated issue title suggestions based on customer request content.',
	}),
	IssueToRelease: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			issue: {
				$ref: 'IssueSummary',
				description: 'The issue that is linked to the release.',
			},
			release: {
				$ref: 'ReleaseSummary',
				description: 'The release that the issue is linked to.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'The association between one issue and one release. An issue can belong to several releases, with a separate link for each pair. The link’s UUID is distinct from both the issue and release UUIDs.',
	}),
	IssueToReleaseConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'IssueToRelease' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	IssueToReleaseCreateInput: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			issueId: {
				type: 'string',
				description:
					"The identifier of the issue. Can be a UUID or issue identifier (e.g., 'LIN-123').",
			},
			releaseId: { type: 'string', description: 'UUID of the release.' },
		},
		required: ['issueId', 'releaseId'],
		additionalProperties: false,
		description:
			'The issue and release to connect. Supply an issue UUID or human-readable identifier and the release UUID. Each pair can have only one active association.',
	}),
	IssueToReleasePayload: () => ({
		type: 'object',
		properties: {
			issueToRelease: {
				$ref: 'IssueToRelease',
				description: 'The link that was created.',
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The created link between an issue and a release.',
	}),
	IssueUpdateInput: () => ({
		type: 'object',
		properties: {
			addedLabelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Label UUIDs to add without replacing the full list. Cannot be combined with labelIds.',
			},
			addedReleaseIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Release UUIDs to add without replacing the full list. Cannot be combined with releaseIds.',
			},
			assigneeId: {
				type: 'string',
				description: 'UUID of the new assignee. Null unassigns the issue.',
			},
			autoClosedByParentClosing: {
				type: 'boolean',
				description:
					'Record that this status change was caused by closing the parent issue. Requires stateId.',
			},
			cycleId: {
				type: 'string',
				description:
					'UUID of a cycle in the issue’s team. Null removes the cycle, subject to the team’s automatic cycle assignment settings.',
			},
			delegateId: {
				type: 'string',
				description:
					'The UUID of the agent to delegate work to. Changing the delegate can start an agent session; pass null to remove the delegate, or omit this field to keep the current one.',
			},
			description: {
				type: 'string',
				description:
					'The replacement issue description in Markdown. Send an empty string to clear it, or omit this field to keep the current description. Null also leaves it unchanged. This replaces the full description rather than appending to it.',
			},
			dueDate: {
				type: 'string',
				description:
					'Due date in YYYY-MM-DD format, without a time or time zone. Null clears it.',
			},
			estimate: {
				type: 'integer',
				description:
					'The numeric estimate, from 0 to 64, mapped to the nearest value in the team’s configured scale. Zero is accepted only when the team allows it. Pass null to clear the estimate, or omit it to keep the current value.',
			},
			inheritsSharedAccess: {
				type: 'boolean',
				description:
					'Whether people with shared access to the parent also receive access to this issue. Setting true requires a parent issue. Omit this field to keep the current setting.',
			},
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Replacement list of label UUIDs. An empty list removes all labels. Cannot be combined with addedLabelIds or removedLabelIds.',
			},
			lastAppliedTemplateId: {
				type: 'string',
				description:
					'UUID of the template to record as last applied. Does not apply template values. Pass null to clear the recorded template, or omit to keep it.',
			},
			parentId: {
				type: 'string',
				description:
					'The UUID or identifier of the new parent issue, such as ENG-123. Pass null to make this a top-level issue, or omit it to keep the current parent. An issue cannot be its own ancestor.',
			},
			priority: {
				type: 'integer',
				description:
					'The priority of the issue. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
			prioritySortOrder: {
				type: 'number',
				description:
					'Position among issues with the same priority. Lower values appear first.',
			},
			projectId: {
				type: 'string',
				description:
					'UUID or identifier of a project that includes the issue’s team. Null removes the project and milestone.',
			},
			projectMilestoneId: {
				type: 'string',
				description:
					'UUID of a milestone in the issue’s project. Null removes the milestone.',
			},
			releaseIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Replacement list of release UUIDs. An empty list removes all release links. Cannot be combined with addedReleaseIds or removedReleaseIds.',
			},
			removedLabelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Label UUIDs to remove without replacing the full list. Cannot be combined with labelIds.',
			},
			removedReleaseIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Release UUIDs to remove without replacing the full list. Cannot be combined with releaseIds.',
			},
			slaType: {
				$ref: 'SLADayCountType',
				description:
					'How to count time for the issue’s SLA: all for calendar days, or onlyBusinessDays for the team’s working days. Omit it to keep the current setting. Changing it recalculates the risk thresholds for an existing SLA.',
			},
			snoozedById: {
				type: 'string',
				description:
					'The UUID of the user recorded as snoozing the issue. For API requests, Linear sets this from the acting user when snoozedUntilAt changes; you cannot change it independently.',
			},
			snoozedUntilAt: {
				type: 'string',
				description:
					'The time until which to hide the issue from triage. Pass null to clear the snooze. Linear records the acting user as snoozedBy when a snooze is set.',
			},
			sortOrder: {
				type: 'number',
				description:
					'Position in manually sorted lists. Lower values appear first.',
			},
			stateId: {
				type: 'string',
				description:
					'UUID of a status in the issue’s team. A status change updates lifecycle times and may change cycle membership. Moving to the reserved duplicate status requires an existing duplicate relation; use issueRelationCreate to mark an issue as a duplicate.',
			},
			subIssueSortOrder: {
				type: 'number',
				description:
					'Position among the parent’s sub-issues. Lower values appear first.',
			},
			subscriberIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The complete replacement list of subscriber UUIDs. An empty list removes the current subscribers; omitting the field keeps them. Assignee, delegate, or mention changes can add subscribers as part of the same update.',
			},
			teamId: {
				type: 'string',
				description:
					'The UUID of the destination team. Moving an issue gives it a new team identifier and maps team-specific values, such as status and labels, to the destination team. Its UUID and previous identifiers are preserved.',
			},
			title: {
				type: 'string',
				description:
					'The replacement issue title. Omit to keep the current title; an empty string or null is not accepted.',
			},
			trashed: {
				type: 'boolean',
				description:
					'The trash marker for an already archived issue. Set true to mark it as trashed, or null to remove that marker while keeping it archived. Use issueDelete to trash an active issue and issueUnarchive to restore it to normal issue lists.',
			},
		},
		additionalProperties: false,
		description:
			'The changes to make to an existing issue. Omit a field to keep its current value; each nullable field describes how to clear it. Lists such as labelIds and subscriberIds replace existing assignments, while addedLabelIds and removedLabelIds change only the specified labels.',
	}),
	JiraProject: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			configurationError: {
				type: 'string',
				description:
					'The last reported error reading the project’s issue types and fields from Jira. Null when no error is recorded.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					'The user who linked the project or first imported it. For a link made by a background job, the user who connected the Jira site. Null if the user has been deleted.',
			},
			externalId: {
				type: 'string',
				description:
					'The Jira project ID, such as 10016. Unique only within one Jira site.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			importStatus: {
				$ref: 'JiraProjectImportStatus',
				description: 'Progress of the project’s latest import.',
			},
			importedIssueCount: {
				type: 'integer',
				description:
					"The number of issues the project's latest import created. Null until that import completes.",
			},
			integration: {
				$ref: 'IntegrationSummary',
				description: 'The Jira integration of the site that hosts the project.',
			},
			isDefault: {
				type: 'boolean',
				description:
					'Whether issues created in the team go to this Jira project. A team has at most one default project, and only a two-way sync can be it.',
			},
			key: {
				type: 'string',
				description:
					'The Jira project key, such as ENG. Jira admins can change it, and Linear then updates it.',
			},
			latestImport: {
				$ref: 'IssueImportSummary',
				description:
					"The project's newest import that the user can see, with its status, progress, and error. Null when the project has none.",
			},
			linearTeam: {
				$ref: 'TeamSummary',
				description:
					'The synced team, or the destination of the latest import if not syncing. Null if the team has not been created yet or the caller cannot access it.',
			},
			name: { type: 'string', description: 'The Jira project name.' },
			syncDirection: {
				$ref: 'JiraSyncDirection',
				description:
					'The direction in which the project syncs with its team. Null when the project does not sync.',
			},
			syncEnabledAt: {
				type: 'string',
				description:
					'The time at which sync last turned on for the project. Null if the project never synced.',
			},
			syncStatus: {
				$ref: 'JiraProjectSyncStatus',
				description:
					'Current sync state. afterImport means syncing will start after the running import completes.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The Linear team the project syncs with. Null when the project does not sync with a team.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A Linear record of a project on a connected Jira site that has been imported, synced with a team, or both. id is the Linear UUID; externalId and key identify the project in Jira. team describes the active sync destination, while linearTeam can also identify the destination of the latest import. Projects never imported or synced are not listed.',
	}),
	JiraProjectBatchMigrateInput: () => ({
		type: 'object',
		properties: {
			integrationId: {
				type: 'string',
				description:
					'The identifier of the Jira integration of the site that hosts every project.',
			},
			projects: {
				type: 'array',
				items: { $ref: 'JiraProjectBatchMigrateProjectInput' },
				description: 'The projects to migrate: 1 to 50, each at most once.',
			},
		},
		required: ['integrationId', 'projects'],
		additionalProperties: false,
		description:
			'The Jira projects of one connected Jira site to migrate to Linear.',
	}),
	JiraProjectBatchMigratePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			projects: {
				type: 'array',
				items: { $ref: 'JiraProjectMigrationResultSummary' },
				description: 'One result per project, in input order.',
			},
			success: {
				type: 'boolean',
				description:
					'Whether every project is migrating. False when a project failed its checks; the projects that passed still started.',
			},
		},
		description:
			"Results of starting a batch of Jira project migrations. Each project is checked independently, so successful projects can start even when success is false for the batch. Follow each project's jiraProject and issueImport to track the background work; retry only the failed projects.",
	}),
	JiraProjectBatchMigrateProjectInput: () => ({
		type: 'object',
		properties: {
			externalId: {
				type: 'string',
				description: 'The Jira project ID, such as 10016.',
			},
			import: {
				$ref: 'JiraProjectMigrateImportInput',
				description:
					"The import of the project's existing issues. Omit to only sync. Several imports into one team run one at a time.",
			},
			key: {
				type: 'string',
				description: 'The Jira project key, such as ENG. Case-insensitive.',
			},
			sync: {
				$ref: 'JiraProjectMigrateSyncInput',
				description:
					'How the project syncs. With an import, sync starts once the import completes. Omit to only import. Requires a team identifier when there is no import.',
			},
			teamId: {
				type: 'string',
				description:
					'The identifier or key of the team to import into and sync with. An import of a project that already syncs must go into the team it syncs with.',
			},
			teamName: {
				type: 'string',
				description:
					'Name for a new team to create during import. Requires import and team-creation permission. Ignored when teamId selects an existing team. Leading and trailing whitespace is removed, and a number is added if another team already uses the name.',
			},
		},
		additionalProperties: false,
		description:
			'One Jira project to import, sync with a Linear team, or both. Give exactly one of externalId and key, and at least one of import and sync. An import can target an existing team or create one from teamName; sync without an import requires an existing team. If both are requested, synchronization starts after the import completes.',
	}),
	JiraProjectConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'JiraProject' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	JiraProjectFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'JiraProjectFilter' },
				description:
					'Compound filters, all of which need to be matched by the Jira project. An empty list adds no constraint.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			integrationId: {
				$ref: 'IDComparator',
				description:
					'Compares the Linear UUID of the Jira integration that hosts this project, not the Jira site or project ID.',
			},
			key: {
				$ref: 'StringComparator',
				description: 'Comparator for the Jira project key, such as ENG.',
			},
			or: {
				type: 'array',
				items: { $ref: 'JiraProjectFilter' },
				description:
					'Compound filters, one of which needs to be matched by the Jira project. An empty list adds no constraint.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Filters that the team the project syncs with must satisfy. Use `{ null: true }` to find the projects that do not sync.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters Jira project records by their Linear integration, Jira project key, synced team, or common entity fields. Combine integrationId and key when the same project key may exist on more than one connected Jira site.',
	}),
	JiraProjectImportStatus: () => ({
		type: 'string',
		enum: [
			'deleting',
			'expired',
			'failed',
			'imported',
			'importing',
			'none',
			'queued',
		],
		description: 'Progress of the Jira project’s latest import into Linear.',
	}),
	JiraProjectMigrateImportInput: () => ({
		type: 'object',
		properties: {
			includeClosedIssues: {
				type: 'boolean',
				description:
					'Whether to import closed and done issues. They are imported archived.',
			},
			includeStaleIssues: {
				type: 'boolean',
				description:
					'Whether to import issues not updated in the last 6 months. They are imported archived.',
			},
			jql: {
				type: 'string',
				description:
					"A JQL filter that limits which of the project's issues are imported. Linear adds it to the project's query, so it cannot reach other projects.",
			},
			users: {
				$ref: 'ImportUsersOption',
				description: 'Which Jira users to map to Linear users.',
			},
		},
		required: ['includeClosedIssues', 'includeStaleIssues', 'users'],
		additionalProperties: false,
		description:
			"Options for importing a Jira project's existing issues through its workspace integration. Choose whether to include stale or closed issues and how to map Jira users. This copies existing issues; ongoing synchronization is configured separately with sync.",
	}),
	JiraProjectMigrateSyncInput: () => ({
		type: 'object',
		properties: {
			syncDirection: {
				$ref: 'JiraSyncDirection',
				description:
					'Use bidirectional to create issues from either Linear or Jira, or jiraToLinear to create issues from Jira only. Both modes sync changes to already linked issues back to Jira. The legacyJiraToLinear mode is not accepted for a new migration.',
			},
		},
		required: ['syncDirection'],
		additionalProperties: false,
		description: 'How a Jira project syncs with its team.',
	}),
	JiraProjectMigrationResultSummary: () => ({
		type: 'object',
		properties: {
			externalId: {
				type: 'string',
				description:
					'The Jira project ID. Null when the project was not found on the site.',
			},
			index: {
				type: 'integer',
				description: 'The position of the project in the input, from 0.',
			},
			issueCount: {
				type: 'integer',
				description:
					'The number of issues the import reads, counted by the checks before it started. Null when the checks did not count them: for a project that only syncs, one that failed before the count, or one that was already migrating when the checks began.',
			},
			key: {
				type: 'string',
				description:
					"The Jira project key, read from Jira when the checks counted the project's issues. Null when the project was not found on the site.",
			},
			name: {
				type: 'string',
				description:
					'The Jira project name. Null when the project was not found on the site.',
			},
			success: {
				type: 'boolean',
				description:
					'Whether the project is migrating: the migration started it, or an earlier call already migrates it as asked.',
			},
		},
		description:
			'The result for one project in a Jira migration request, identified by its zero-based index. success means the requested migration is running or was already running with the same settings, not that the import finished. error explains a failed check, and the returned records let you track progress.',
	}),
	JiraProjectSyncStatus: () => ({
		type: 'string',
		enum: ['afterImport', 'bidirectional', 'jiraToLinear', 'notSyncing'],
		description:
			'The current synchronization state between a Jira project and its Linear team.',
	}),
	JiraSyncDirection: () => ({
		type: 'string',
		enum: ['bidirectional', 'jiraToLinear', 'legacyJiraToLinear'],
		description:
			'The direction in which a Jira project syncs with its Linear team.',
	}),
	LabelGroupType: () => ({
		type: 'string',
		enum: ['multiSelect', 'singleSelect'],
		description: 'The selection mode of a label group.',
	}),
	NameSort: () => ({
		type: 'object',
		properties: {
			nulls: {
				$ref: 'PaginationNulls',
				description: 'Whether nulls should be sorted first or last',
			},
			order: {
				$ref: 'PaginationSortOrder',
				description: 'The order for the individual sort',
			},
		},
		additionalProperties: false,
		description: 'Customer name sorting options.',
	}),
};
