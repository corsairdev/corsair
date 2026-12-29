// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearOperation values; manifest.ts reads them (generated.test.ts checks every one).
export const operationData0: Record<string, () => unknown> = {
	'agentActivities.create': () => ({
		id: 'agentActivities.create',
		kind: 'mutation',
		field: 'agentActivityCreate',
		document:
			'mutation AgentActivitiesCreate($input: AgentActivityCreateInput!) { agentActivityCreate(input: $input) { agentActivity { agentSession { id } archivedAt content { __typename ... on AgentActivityActionContent { action parameter result type } ... on AgentActivityElicitationContent { body type } ... on AgentActivityErrorContent { body reasonCode type } ... on AgentActivityPromptContent { body title type } ... on AgentActivityResponseContent { body type } ... on AgentActivityThoughtContent { body type } } createdAt ephemeral id promptAuthor { id name title } signal signalMetadata sourceComment { id } sourceMetadata updatedAt user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'AgentActivityCreateInput',
					description: 'The agent activity object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'AgentActivityPayload' },
	}),
	'agentActivities.get': () => ({
		id: 'agentActivities.get',
		kind: 'query',
		field: 'agentActivity',
		document:
			'query AgentActivitiesGet($id: String!) { agentActivity(id: $id) { agentSession { id } archivedAt content { __typename ... on AgentActivityActionContent { action parameter result type } ... on AgentActivityElicitationContent { body type } ... on AgentActivityErrorContent { body reasonCode type } ... on AgentActivityPromptContent { body title type } ... on AgentActivityResponseContent { body type } ... on AgentActivityThoughtContent { body type } } createdAt ephemeral id promptAuthor { id name title } signal signalMetadata sourceComment { id } sourceMetadata updatedAt user { id name title } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the agent activity to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'AgentActivity' },
	}),
	'agentActivities.list': () => ({
		id: 'agentActivities.list',
		kind: 'query',
		field: 'agentActivities',
		document:
			'query AgentActivitiesList($after: String, $before: String, $filter: AgentActivityFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { agentActivities(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { agentSession { id } archivedAt content { __typename ... on AgentActivityActionContent { action parameter result type } ... on AgentActivityElicitationContent { body type } ... on AgentActivityErrorContent { body reasonCode type } ... on AgentActivityPromptContent { body title type } ... on AgentActivityResponseContent { body type } ... on AgentActivityThoughtContent { body type } } createdAt ephemeral id promptAuthor { id name title } signal signalMetadata sourceComment { id } sourceMetadata updatedAt user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'AgentActivityFilter',
					description: 'Filter returned agent activities.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'AgentActivityConnection' },
	}),
	'agentSessions.createOnComment': () => ({
		id: 'agentSessions.createOnComment',
		kind: 'mutation',
		field: 'agentSessionCreateOnComment',
		document:
			'mutation AgentSessionsCreateOnComment($input: AgentSessionCreateOnComment!) { agentSessionCreateOnComment(input: $input) { agentSession { appUser { id name title } archivedAt comment { id } context createdAt creator { id name title } dismissedAt dismissedBy { id name title } endedAt externalLinks { label url } id issue { id identifier title } plan slugId sourceComment { id } sourceMetadata startedAt status summary updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'AgentSessionCreateOnComment',
					description: 'The agent session object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'AgentSessionPayload' },
	}),
	'agentSessions.createOnIssue': () => ({
		id: 'agentSessions.createOnIssue',
		kind: 'mutation',
		field: 'agentSessionCreateOnIssue',
		document:
			'mutation AgentSessionsCreateOnIssue($input: AgentSessionCreateOnIssue!) { agentSessionCreateOnIssue(input: $input) { agentSession { appUser { id name title } archivedAt comment { id } context createdAt creator { id name title } dismissedAt dismissedBy { id name title } endedAt externalLinks { label url } id issue { id identifier title } plan slugId sourceComment { id } sourceMetadata startedAt status summary updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'AgentSessionCreateOnIssue',
					description: 'The agent session object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'AgentSessionPayload' },
	}),
	'agentSessions.get': () => ({
		id: 'agentSessions.get',
		kind: 'query',
		field: 'agentSession',
		document:
			'query AgentSessionsGet($id: String!) { agentSession(id: $id) { appUser { id name title } archivedAt comment { id } context createdAt creator { id name title } dismissedAt dismissedBy { id name title } endedAt externalLinks { label url } id issue { id identifier title } plan slugId sourceComment { id } sourceMetadata startedAt status summary updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'UUID or URL slug of the agent session.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'AgentSession' },
	}),
	'agentSessions.list': () => ({
		id: 'agentSessions.list',
		kind: 'query',
		field: 'agentSessions',
		document:
			'query AgentSessionsList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { agentSessions(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { appUser { id name title } archivedAt comment { id } context createdAt creator { id name title } dismissedAt dismissedBy { id name title } endedAt externalLinks { label url } id issue { id identifier title } plan slugId sourceComment { id } sourceMetadata startedAt status summary updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'AgentSessionConnection' },
	}),
	'agentSessions.update': () => ({
		id: 'agentSessions.update',
		kind: 'mutation',
		field: 'agentSessionUpdate',
		document:
			'mutation AgentSessionsUpdate($id: String!, $input: AgentSessionUpdateInput!) { agentSessionUpdate(id: $id, input: $input) { agentSession { appUser { id name title } archivedAt comment { id } context createdAt creator { id name title } dismissedAt dismissedBy { id name title } endedAt externalLinks { label url } id issue { id identifier title } plan slugId sourceComment { id } sourceMetadata startedAt status summary updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the agent session to update.',
				},
				input: {
					$ref: 'AgentSessionUpdateInput',
					description:
						'A partial agent session object to update the agent session with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'AgentSessionPayload' },
	}),
	'agentSessions.updateExternalUrl': () => ({
		id: 'agentSessions.updateExternalUrl',
		kind: 'mutation',
		field: 'agentSessionUpdateExternalUrl',
		document:
			'mutation AgentSessionsUpdateExternalUrl($id: String!, $input: AgentSessionUpdateExternalUrlInput!) { agentSessionUpdateExternalUrl(id: $id, input: $input) { agentSession { appUser { id name title } archivedAt comment { id } context createdAt creator { id name title } dismissedAt dismissedBy { id name title } endedAt externalLinks { label url } id issue { id identifier title } plan slugId sourceComment { id } sourceMetadata startedAt status summary updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the agent session to update.',
				},
				input: {
					$ref: 'AgentSessionUpdateExternalUrlInput',
					description: 'The agent session object to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'AgentSessionPayload' },
	}),
	'agentSkills.create': () => ({
		id: 'agentSkills.create',
		kind: 'mutation',
		field: 'agentSkillCreate',
		document:
			'mutation AgentSkillsCreate($input: AgentSkillCreateInput!) { agentSkillCreate(input: $input) { agentSkill { archivedAt body color createdAt creator { id name title } description icon id inheritedFrom { id title } lastUpdatedBy { id name title } lastUsedAt owner { id name title } recentUsageCount shared slugId teamId title updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'AgentSkillCreateInput',
					description: 'The agent skill object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'AgentSkillPayload' },
	}),
	'agentSkills.delete': () => ({
		id: 'agentSkills.delete',
		kind: 'mutation',
		field: 'agentSkillDelete',
		document:
			'mutation AgentSkillsDelete($id: String!) { agentSkillDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the agent skill to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'agentSkills.get': () => ({
		id: 'agentSkills.get',
		kind: 'query',
		field: 'agentSkill',
		document:
			'query AgentSkillsGet($id: String!) { agentSkill(id: $id) { archivedAt body color createdAt creator { id name title } description icon id inheritedFrom { id title } lastUpdatedBy { id name title } lastUsedAt owner { id name title } recentUsageCount shared slugId teamId title updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the agent skill to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'AgentSkill' },
	}),
	'agentSkills.list': () => ({
		id: 'agentSkills.list',
		kind: 'query',
		field: 'agentSkills',
		document:
			'query AgentSkillsList($after: String, $before: String, $filter: AgentSkillFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { agentSkills(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt body color createdAt creator { id name title } description icon id inheritedFrom { id title } lastUpdatedBy { id name title } lastUsedAt owner { id name title } recentUsageCount shared slugId teamId title updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'AgentSkillFilter',
					description: 'Filter returned skills.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'AgentSkillConnection' },
	}),
	'agentSkills.update': () => ({
		id: 'agentSkills.update',
		kind: 'mutation',
		field: 'agentSkillUpdate',
		document:
			'mutation AgentSkillsUpdate($id: String!, $input: AgentSkillUpdateInput!) { agentSkillUpdate(id: $id, input: $input) { agentSkill { archivedAt body color createdAt creator { id name title } description icon id inheritedFrom { id title } lastUpdatedBy { id name title } lastUsedAt owner { id name title } recentUsageCount shared slugId teamId title updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the agent skill to update.',
				},
				input: {
					$ref: 'AgentSkillUpdateInput',
					description: 'Data to update the agent skill with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'AgentSkillPayload' },
	}),
	'applications.info': () => ({
		id: 'applications.info',
		kind: 'query',
		field: 'applicationInfo',
		document:
			'query ApplicationsInfo($clientId: String!) { applicationInfo(clientId: $clientId) { clientId description developer developerUrl id imageUrl name } }',
		input: {
			type: 'object',
			properties: {
				clientId: {
					type: 'string',
					description: 'The client ID of the application.',
				},
			},
			additionalProperties: false,
			required: ['clientId'],
		},
		output: { $ref: 'Application' },
	}),
	'attachments.create': () => ({
		id: 'attachments.create',
		kind: 'mutation',
		field: 'attachmentCreate',
		document:
			'mutation AttachmentsCreate($input: AttachmentCreateInput!) { attachmentCreate(input: $input) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'AttachmentCreateInput',
					description: 'The attachment object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.delete': () => ({
		id: 'attachments.delete',
		kind: 'mutation',
		field: 'attachmentDelete',
		document:
			'mutation AttachmentsDelete($id: String!) { attachmentDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the attachment to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'attachments.get': () => ({
		id: 'attachments.get',
		kind: 'query',
		field: 'attachment',
		document:
			'query AttachmentsGet($id: String!) { attachment(id: $id) { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The attachment UUID or URL. A URL returns one matching attachment.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Attachment' },
	}),
	'attachments.linkDiscord': () => ({
		id: 'attachments.linkDiscord',
		kind: 'mutation',
		field: 'attachmentLinkDiscord',
		document:
			'mutation AttachmentsLinkDiscord($channelId: String!, $createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $messageId: String!, $title: String, $url: String!) { attachmentLinkDiscord(channelId: $channelId, createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, messageId: $messageId, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				channelId: {
					type: 'string',
					description: 'The Discord channel ID for the message to link.',
				},
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the Discord message. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				messageId: {
					type: 'string',
					description: 'The Discord message ID for the message to link.',
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: {
					type: 'string',
					description: 'The Discord message URL for the message to link.',
				},
			},
			additionalProperties: false,
			required: ['channelId', 'issueId', 'messageId', 'url'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkFront': () => ({
		id: 'attachments.linkFront',
		kind: 'mutation',
		field: 'attachmentLinkFront',
		document:
			'mutation AttachmentsLinkFront($conversationId: String!, $createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $title: String) { attachmentLinkFront(conversationId: $conversationId, createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, title: $title) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				conversationId: {
					type: 'string',
					description: 'The Front conversation ID to link.',
				},
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the Front conversation. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
			},
			additionalProperties: false,
			required: ['conversationId', 'issueId'],
		},
		output: { $ref: 'FrontAttachmentPayload' },
	}),
	'attachments.linkGitHubIssue': () => ({
		id: 'attachments.linkGitHubIssue',
		kind: 'mutation',
		field: 'attachmentLinkGitHubIssue',
		document:
			'mutation AttachmentsLinkGitHubIssue($createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $title: String, $url: String!) { attachmentLinkGitHubIssue(createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The Linear issue for which to link the GitHub issue. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: {
					type: 'string',
					description: 'The URL of the GitHub issue to link.',
				},
			},
			additionalProperties: false,
			required: ['issueId', 'url'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkGitHubPr': () => ({
		id: 'attachments.linkGitHubPr',
		kind: 'mutation',
		field: 'attachmentLinkGitHubPR',
		document:
			'mutation AttachmentsLinkGitHubPr($createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $linkKind: GitLinkKind, $title: String, $url: String!) { attachmentLinkGitHubPR(createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, linkKind: $linkKind, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the GitHub pull request. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				linkKind: {
					$ref: 'GitLinkKind',
					description:
						'The kind of link between the issue and the pull request.',
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: {
					type: 'string',
					description: 'The URL of the GitHub pull request to link.',
				},
			},
			additionalProperties: false,
			required: ['issueId', 'url'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkGitLabMr': () => ({
		id: 'attachments.linkGitLabMr',
		kind: 'mutation',
		field: 'attachmentLinkGitLabMR',
		document:
			'mutation AttachmentsLinkGitLabMr($createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $number: Float!, $projectPathWithNamespace: String!, $title: String, $url: String!) { attachmentLinkGitLabMR(createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, number: $number, projectPathWithNamespace: $projectPathWithNamespace, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the GitLab merge request. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				number: {
					type: 'number',
					description: 'The GitLab merge request number to link.',
				},
				projectPathWithNamespace: {
					type: 'string',
					description:
						'The path name to the project including any (sub)groups. E.g. linear/main/client.',
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: {
					type: 'string',
					description: 'The URL of the GitLab merge request to link.',
				},
			},
			additionalProperties: false,
			required: ['issueId', 'number', 'projectPathWithNamespace', 'url'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkIntercom': () => ({
		id: 'attachments.linkIntercom',
		kind: 'mutation',
		field: 'attachmentLinkIntercom',
		document:
			'mutation AttachmentsLinkIntercom($conversationId: String!, $createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $partId: String, $title: String) { attachmentLinkIntercom(conversationId: $conversationId, createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, partId: $partId, title: $title) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				conversationId: {
					type: 'string',
					description: 'The Intercom conversation ID to link.',
				},
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the Intercom conversation. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				partId: {
					type: 'string',
					description: 'An optional Intercom conversation part ID to link to',
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
			},
			additionalProperties: false,
			required: ['conversationId', 'issueId'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkJiraIssue': () => ({
		id: 'attachments.linkJiraIssue',
		kind: 'mutation',
		field: 'attachmentLinkJiraIssue',
		document:
			'mutation AttachmentsLinkJiraIssue($createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $jiraIssueId: String!, $title: String, $url: String) { attachmentLinkJiraIssue(createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, jiraIssueId: $jiraIssueId, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the Jira issue. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				jiraIssueId: {
					type: 'string',
					description: 'The Jira issue key or ID to link.',
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: {
					type: 'string',
					description:
						'URL used to select the connected Jira site and as a fallback if the Jira issue cannot be fetched.',
				},
			},
			additionalProperties: false,
			required: ['issueId', 'jiraIssueId'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkSalesforce': () => ({
		id: 'attachments.linkSalesforce',
		kind: 'mutation',
		field: 'attachmentLinkSalesforce',
		document:
			'mutation AttachmentsLinkSalesforce($createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $title: String, $url: String!) { attachmentLinkSalesforce(createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the Salesforce case. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: {
					type: 'string',
					description: 'The URL of the Salesforce case to link.',
				},
			},
			additionalProperties: false,
			required: ['issueId', 'url'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkSlack': () => ({
		id: 'attachments.linkSlack',
		kind: 'mutation',
		field: 'attachmentLinkSlack',
		document:
			'mutation AttachmentsLinkSlack($createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $syncToCommentThread: Boolean, $title: String, $url: String!) { attachmentLinkSlack(createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, syncToCommentThread: $syncToCommentThread, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue to which to link the Slack message. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				syncToCommentThread: {
					type: 'boolean',
					description:
						'Sync the Slack thread with issue comments and import existing replies. Defaults to false; the thread cannot already be synced elsewhere.',
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: {
					type: 'string',
					description: 'The Slack message URL for the message to link.',
				},
			},
			additionalProperties: false,
			required: ['issueId', 'url'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkUrl': () => ({
		id: 'attachments.linkUrl',
		kind: 'mutation',
		field: 'attachmentLinkURL',
		document:
			'mutation AttachmentsLinkUrl($createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $title: String, $url: String!) { attachmentLinkURL(createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the url. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: { type: 'string', description: 'The url to link.' },
			},
			additionalProperties: false,
			required: ['issueId', 'url'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.linkZendesk': () => ({
		id: 'attachments.linkZendesk',
		kind: 'mutation',
		field: 'attachmentLinkZendesk',
		document:
			'mutation AttachmentsLinkZendesk($createAsUser: String, $displayIconUrl: String, $id: String, $issueId: String!, $ticketId: String!, $title: String, $url: String) { attachmentLinkZendesk(createAsUser: $createAsUser, displayIconUrl: $displayIconUrl, id: $id, issueId: $issueId, ticketId: $ticketId, title: $title, url: $url) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				createAsUser: {
					type: 'string',
					description:
						'Display name credited with creating the attachment. Available only to OAuth applications using actor=app.',
				},
				displayIconUrl: {
					type: 'string',
					description:
						'Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app.',
				},
				id: {
					type: 'string',
					description:
						'The identifier in UUID format. If none is provided, the backend will generate one.',
				},
				issueId: {
					type: 'string',
					description:
						"The issue for which to link the Zendesk ticket. Can be a UUID or issue identifier (e.g., 'LIN-123').",
				},
				ticketId: {
					type: 'string',
					description: 'The Zendesk ticket ID to link.',
				},
				title: {
					type: 'string',
					description: 'The title to use for the attachment.',
				},
				url: {
					type: 'string',
					description: 'The URL of the Zendesk ticket to link.',
				},
			},
			additionalProperties: false,
			required: ['issueId', 'ticketId'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.list': () => ({
		id: 'attachments.list',
		kind: 'query',
		field: 'attachments',
		document:
			'query AttachmentsList($after: String, $before: String, $filter: AttachmentFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { attachments(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'AttachmentFilter',
					description: 'Filter returned attachments.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'AttachmentConnection' },
	}),
	'attachments.listForUrl': () => ({
		id: 'attachments.listForUrl',
		kind: 'query',
		field: 'attachmentsForURL',
		document:
			'query AttachmentsListForUrl($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy, $url: String!) { attachmentsForURL(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy, url: $url) { nodes { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				url: { type: 'string', description: 'The attachment URL.' },
			},
			additionalProperties: false,
			required: ['url'],
		},
		output: { $ref: 'AttachmentConnection' },
	}),
	'attachments.sources': () => ({
		id: 'attachments.sources',
		kind: 'query',
		field: 'attachmentSources',
		document:
			'query AttachmentsSources($teamId: String) { attachmentSources(teamId: $teamId) { sources } }',
		input: {
			type: 'object',
			properties: {
				teamId: {
					type: 'string',
					description:
						'(optional) if provided will only return attachment sources for the given team.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'AttachmentSourcesPayload' },
	}),
	'attachments.syncToSlack': () => ({
		id: 'attachments.syncToSlack',
		kind: 'mutation',
		field: 'attachmentSyncToSlack',
		document:
			'mutation AttachmentsSyncToSlack($id: String!) { attachmentSyncToSlack(id: $id) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The ID of the Slack attachment to begin syncing.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'attachments.update': () => ({
		id: 'attachments.update',
		kind: 'mutation',
		field: 'attachmentUpdate',
		document:
			'mutation AttachmentsUpdate($id: String!, $input: AttachmentUpdateInput!) { attachmentUpdate(id: $id, input: $input) { attachment { archivedAt bodyData createdAt creator { id name title } externalUserCreator { id name } groupBySource id issue { id identifier title } metadata originalIssue { id identifier title } source sourceType subtitle title updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the attachment to update.',
				},
				input: {
					$ref: 'AttachmentUpdateInput',
					description:
						'A partial attachment object to update the attachment with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'AttachmentPayload' },
	}),
	'auditEntries.list': () => ({
		id: 'auditEntries.list',
		kind: 'query',
		field: 'auditEntries',
		document:
			'query AuditEntriesList($after: String, $before: String, $filter: AuditEntryFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { auditEntries(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { actor { id name title } actorId archivedAt countryCode createdAt id ip metadata organization { id name } requestInformation type updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'AuditEntryFilter',
					description: 'Filter returned audit entries.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'AuditEntryConnection' },
	}),
	'auditEntries.listTypes': () => ({
		id: 'auditEntries.listTypes',
		kind: 'query',
		field: 'auditEntryTypes',
		document:
			'query AuditEntriesListTypes { auditEntryTypes { description type } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { type: 'array', items: { $ref: 'AuditEntryType' } },
	}),
	'comments.get': () => ({
		id: 'comments.get',
		kind: 'query',
		field: 'comment',
		document:
			'query CommentsGet($hash: String, $id: String) { comment(hash: $hash, id: $id) { agentSession { id } archivedAt body botActor { id name } createdAt documentContent { id } documentContentId editedAt externalThread { id name } externalUser { id name } id initiative { id name } initiativeId initiativeUpdate { id } initiativeUpdateId issue { id identifier title } issueId onBehalfOf { id name title } parent { id } parentId project { id name } projectId projectUpdate { id } projectUpdateId quotedText reactionData reactions { id } resolvedAt resolvingComment { id } resolvingCommentId resolvingUser { id name title } syncedWith { id } updatedAt url user { id name title } } }',
		input: {
			type: 'object',
			properties: {
				hash: {
					type: 'string',
					description:
						'Comment hash from a Linear comment URL. Supply either hash or id.',
				},
				id: {
					type: 'string',
					description: 'Comment UUID. Supply either id or hash.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'Comment' },
	}),
	'comments.listAll': () => ({
		id: 'comments.listAll',
		kind: 'query',
		field: 'comments',
		document:
			'query CommentsListAll($after: String, $before: String, $filter: CommentFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { comments(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { agentSession { id } archivedAt body botActor { id name } createdAt documentContent { id } documentContentId editedAt externalThread { id name } externalUser { id name } id initiative { id name } initiativeId initiativeUpdate { id } initiativeUpdateId issue { id identifier title } issueId onBehalfOf { id name title } parent { id } parentId project { id name } projectId projectUpdate { id } projectUpdateId quotedText reactionData reactions { id } resolvedAt resolvingComment { id } resolvingCommentId resolvingUser { id name title } syncedWith { id } updatedAt url user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'CommentFilter',
					description: 'Filter returned comments.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'CommentConnection' },
	}),
	'comments.resolve': () => ({
		id: 'comments.resolve',
		kind: 'mutation',
		field: 'commentResolve',
		document:
			'mutation CommentsResolve($id: String!, $resolvingCommentId: String) { commentResolve(id: $id, resolvingCommentId: $resolvingCommentId) { comment { agentSession { id } archivedAt body botActor { id name } createdAt documentContent { id } documentContentId editedAt externalThread { id name } externalUser { id name } id initiative { id name } initiativeId initiativeUpdate { id } initiativeUpdateId issue { id identifier title } issueId onBehalfOf { id name title } parent { id } parentId project { id name } projectId projectUpdate { id } projectUpdateId quotedText reactionData reactions { id } resolvedAt resolvingComment { id } resolvingCommentId resolvingUser { id name title } syncedWith { id } updatedAt url user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the comment to resolve.',
				},
				resolvingCommentId: {
					type: 'string',
					description:
						'The identifier of the child comment that resolves the thread. If not provided, the thread is resolved without a specific resolving comment.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CommentPayload' },
	}),
	'comments.unresolve': () => ({
		id: 'comments.unresolve',
		kind: 'mutation',
		field: 'commentUnresolve',
		document:
			'mutation CommentsUnresolve($id: String!) { commentUnresolve(id: $id) { comment { agentSession { id } archivedAt body botActor { id name } createdAt documentContent { id } documentContentId editedAt externalThread { id name } externalUser { id name } id initiative { id name } initiativeId initiativeUpdate { id } initiativeUpdateId issue { id identifier title } issueId onBehalfOf { id name title } parent { id } parentId project { id name } projectId projectUpdate { id } projectUpdateId quotedText reactionData reactions { id } resolvedAt resolvingComment { id } resolvingCommentId resolvingUser { id name title } syncedWith { id } updatedAt url user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the comment to unresolve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CommentPayload' },
	}),
	'contacts.create': () => ({
		id: 'contacts.create',
		kind: 'mutation',
		field: 'contactCreate',
		document:
			'mutation ContactsCreate($input: ContactCreateInput!) { contactCreate(input: $input) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ContactCreateInput',
					description: 'The contact entry to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ContactPayload' },
	}),
	'customViews.create': () => ({
		id: 'customViews.create',
		kind: 'mutation',
		field: 'customViewCreate',
		document:
			'mutation CustomViewsCreate($input: CustomViewCreateInput!) { customViewCreate(input: $input) { customView { archivedAt color createdAt creator { id name title } description feedItemFilterData filterData filterTimezone icon id initiativeFilterData modelName name organization { id name } organizationViewPreferences { id } owner { id name title } projectFilterData shared slugId team { id key name } updatedAt updatedBy { id name title } userViewPreferences { id } viewPreferencesValues { automationFieldLastExecuted automationFieldStats automationFieldTeam automationFieldTrigger automationGrouping automationOrdering automationRunHistoryGroupNoChanges automationRunHistoryShowChangeCount automationRunHistoryShowDuration automationRunHistoryShowInitiativeIdentifier automationRunHistoryShowIssueIdentifier automationRunHistoryShowProjectIdentifier automationShowDescendants automationShowDisabled automationShowTemplates automationStatsPeriod closedIssuesOrderedByRecency columnOrderBoard columnOrderList continuousPipelineReleaseFieldReleaseDate continuousPipelineReleaseFieldReleaseNote continuousPipelineReleaseFieldVersion continuousPipelineReleasesViewGrouping customViewFieldDateCreated customViewFieldDateUpdated customViewFieldOwner customViewFieldVisibility customViewsOrdering customerFieldDomains customerFieldOwner customerFieldRequestCount customerFieldRevenue customerFieldSize customerFieldSource customerFieldStatus customerFieldTier customerPageNeedsFieldIssueIdentifier customerPageNeedsFieldIssuePriority customerPageNeedsFieldIssueStatus customerPageNeedsFieldIssueTargetDueDate customerPageNeedsShowCompletedIssuesAndProjects customerPageNeedsShowImportantFirst customerPageNeedsViewGrouping customerPageNeedsViewOrdering customersViewOrdering dashboardFieldDateCreated dashboardFieldDateUpdated dashboardFieldOwner dashboardsOrdering documentFieldCreator documentFieldDateCreated documentFieldDateUpdated documentFieldOwner documentFieldParent embeddedCustomerNeedsShowImportantFirst embeddedCustomerNeedsViewOrdering fieldAssignee fieldCustomerCount fieldCustomerRevenue fieldCycle fieldDateArchived fieldDateCreated fieldDateMyActivity fieldDateUpdated fieldDueDate fieldEstimate fieldId fieldLabels fieldLinkCount fieldMilestone fieldPreviewLinks fieldPriority fieldProject fieldPullRequests fieldRelease fieldSentryIssues fieldSla fieldStatus fieldTimeInCurrentStatus fieldUserPresence groupOrderingMode hiddenColumns hiddenGroupsList hiddenRows inboxViewGrouping inboxViewOrdering initiativeFieldActivity initiativeFieldDateCompleted initiativeFieldDateCreated initiativeFieldDateUpdated initiativeFieldDescription initiativeFieldHealth initiativeFieldId initiativeFieldInitiativeHealth initiativeFieldLabels initiativeFieldLeadTeam initiativeFieldOwner initiativeFieldPriority initiativeFieldProjects initiativeFieldStartDate initiativeFieldStatus initiativeFieldTargetDate initiativeFieldTeams initiativeGrouping initiativeGroupingLabelGroupId initiativesViewOrdering issueGrouping issueGroupingLabelGroupId issueNesting issueSubGrouping issueSubGroupingLabelGroupId layout memberFieldJoined memberFieldStatus memberFieldTeams openInSplitView projectCustomerNeedsShowCompletedIssuesLast projectCustomerNeedsShowImportantFirst projectCustomerNeedsViewGrouping projectCustomerNeedsViewOrdering projectFieldActivity projectFieldCustomerCount projectFieldCustomerRevenue projectFieldDateCompleted projectFieldDateCreated projectFieldDateUpdated projectFieldDescription projectFieldDescriptionBoard projectFieldHealth projectFieldHealthTimeline projectFieldId projectFieldInitiatives projectFieldIssues projectFieldLabels projectFieldLead projectFieldLeadTimeline projectFieldMembers projectFieldMembersBoard projectFieldMembersList projectFieldMembersTimeline projectFieldMilestone projectFieldMilestoneTimeline projectFieldPredictions projectFieldPredictionsTimeline projectFieldPriority projectFieldRelations projectFieldRelationsTimeline projectFieldRoadmaps projectFieldRoadmapsBoard projectFieldRoadmapsList projectFieldRoadmapsTimeline projectFieldRolloutStage projectFieldStartDate projectFieldStatus projectFieldStatusTimeline projectFieldTargetDate projectFieldTeams projectFieldTeamsBoard projectFieldTeamsList projectFieldTeamsTimeline projectGrouping projectGroupingDateResolution projectGroupingLabelGroupId projectLayout projectShowEmptyGroups projectShowEmptyGroupsBoard projectShowEmptyGroupsList projectShowEmptyGroupsTimeline projectShowEmptySubGroups projectShowEmptySubGroupsBoard projectShowEmptySubGroupsList projectShowEmptySubGroupsTimeline projectSubGrouping projectSubGroupingLabelGroupId projectViewOrdering releasePipelineFieldLatestRelease releasePipelineFieldReleases releasePipelineFieldTeams releasePipelineFieldType releasePipelineGrouping releasePipelinesViewOrdering reviewFieldAgentActivity reviewFieldAvatar reviewFieldChecks reviewFieldGithubTeam reviewFieldIdentifier reviewFieldLabels reviewFieldOpenedAt reviewFieldPreviewLinks reviewFieldQuickToReview reviewFieldRepository reviewFieldReviewers reviewFieldRisk reviewFieldSla reviewFieldStatusDetails reviewGrouping reviewViewOrdering scheduledPipelineReleaseFieldCompletion scheduledPipelineReleaseFieldDescription scheduledPipelineReleaseFieldReleaseDate scheduledPipelineReleaseFieldReleaseNote scheduledPipelineReleaseFieldVersion scheduledPipelineReleasesViewGrouping scheduledPipelineReleasesViewOrdering searchResultType searchViewOrdering showArchivedItems showCompletedAgentSessions showCompletedIssues showCompletedProjects showCompletedReviews showDraftReviews showEmptyGroups showEmptyGroupsBoard showEmptyGroupsList showEmptySubGroups showEmptySubGroupsBoard showEmptySubGroupsList showNestedInitiatives showOnlyLeadTeamProjects showOnlySnoozedItems showParents showReadItems showSnoozedItems showSubInitiativeProjects showSubIssues showSubTeamIssues showSubTeamProjects showSupervisedIssues showTeamInitiatives showTeamReviews showTriageIssues showUnreadItemsFirst teamFieldCycle teamFieldDateCreated teamFieldDateUpdated teamFieldIdentifier teamFieldMembers teamFieldMembership teamFieldOwner teamFieldProjects teamViewOrdering timelineChronologyShowCycleTeamIds timelineChronologyShowWeekNumbers timelineShowProjectsAside timelineZoomScale triageViewOrdering viewOrdering viewOrderingDirection workspaceMembersViewOrdering } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'CustomViewCreateInput',
					description: 'The properties of the custom view to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'CustomViewPayload' },
	}),
	'customViews.delete': () => ({
		id: 'customViews.delete',
		kind: 'mutation',
		field: 'customViewDelete',
		document:
			'mutation CustomViewsDelete($id: String!) { customViewDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the custom view to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'customViews.get': () => ({
		id: 'customViews.get',
		kind: 'query',
		field: 'customView',
		document:
			'query CustomViewsGet($id: String!) { customView(id: $id) { archivedAt color createdAt creator { id name title } description feedItemFilterData filterData filterTimezone icon id initiativeFilterData modelName name organization { id name } organizationViewPreferences { id } owner { id name title } projectFilterData shared slugId team { id key name } updatedAt updatedBy { id name title } userViewPreferences { id } viewPreferencesValues { automationFieldLastExecuted automationFieldStats automationFieldTeam automationFieldTrigger automationGrouping automationOrdering automationRunHistoryGroupNoChanges automationRunHistoryShowChangeCount automationRunHistoryShowDuration automationRunHistoryShowInitiativeIdentifier automationRunHistoryShowIssueIdentifier automationRunHistoryShowProjectIdentifier automationShowDescendants automationShowDisabled automationShowTemplates automationStatsPeriod closedIssuesOrderedByRecency columnOrderBoard columnOrderList continuousPipelineReleaseFieldReleaseDate continuousPipelineReleaseFieldReleaseNote continuousPipelineReleaseFieldVersion continuousPipelineReleasesViewGrouping customViewFieldDateCreated customViewFieldDateUpdated customViewFieldOwner customViewFieldVisibility customViewsOrdering customerFieldDomains customerFieldOwner customerFieldRequestCount customerFieldRevenue customerFieldSize customerFieldSource customerFieldStatus customerFieldTier customerPageNeedsFieldIssueIdentifier customerPageNeedsFieldIssuePriority customerPageNeedsFieldIssueStatus customerPageNeedsFieldIssueTargetDueDate customerPageNeedsShowCompletedIssuesAndProjects customerPageNeedsShowImportantFirst customerPageNeedsViewGrouping customerPageNeedsViewOrdering customersViewOrdering dashboardFieldDateCreated dashboardFieldDateUpdated dashboardFieldOwner dashboardsOrdering documentFieldCreator documentFieldDateCreated documentFieldDateUpdated documentFieldOwner documentFieldParent embeddedCustomerNeedsShowImportantFirst embeddedCustomerNeedsViewOrdering fieldAssignee fieldCustomerCount fieldCustomerRevenue fieldCycle fieldDateArchived fieldDateCreated fieldDateMyActivity fieldDateUpdated fieldDueDate fieldEstimate fieldId fieldLabels fieldLinkCount fieldMilestone fieldPreviewLinks fieldPriority fieldProject fieldPullRequests fieldRelease fieldSentryIssues fieldSla fieldStatus fieldTimeInCurrentStatus fieldUserPresence groupOrderingMode hiddenColumns hiddenGroupsList hiddenRows inboxViewGrouping inboxViewOrdering initiativeFieldActivity initiativeFieldDateCompleted initiativeFieldDateCreated initiativeFieldDateUpdated initiativeFieldDescription initiativeFieldHealth initiativeFieldId initiativeFieldInitiativeHealth initiativeFieldLabels initiativeFieldLeadTeam initiativeFieldOwner initiativeFieldPriority initiativeFieldProjects initiativeFieldStartDate initiativeFieldStatus initiativeFieldTargetDate initiativeFieldTeams initiativeGrouping initiativeGroupingLabelGroupId initiativesViewOrdering issueGrouping issueGroupingLabelGroupId issueNesting issueSubGrouping issueSubGroupingLabelGroupId layout memberFieldJoined memberFieldStatus memberFieldTeams openInSplitView projectCustomerNeedsShowCompletedIssuesLast projectCustomerNeedsShowImportantFirst projectCustomerNeedsViewGrouping projectCustomerNeedsViewOrdering projectFieldActivity projectFieldCustomerCount projectFieldCustomerRevenue projectFieldDateCompleted projectFieldDateCreated projectFieldDateUpdated projectFieldDescription projectFieldDescriptionBoard projectFieldHealth projectFieldHealthTimeline projectFieldId projectFieldInitiatives projectFieldIssues projectFieldLabels projectFieldLead projectFieldLeadTimeline projectFieldMembers projectFieldMembersBoard projectFieldMembersList projectFieldMembersTimeline projectFieldMilestone projectFieldMilestoneTimeline projectFieldPredictions projectFieldPredictionsTimeline projectFieldPriority projectFieldRelations projectFieldRelationsTimeline projectFieldRoadmaps projectFieldRoadmapsBoard projectFieldRoadmapsList projectFieldRoadmapsTimeline projectFieldRolloutStage projectFieldStartDate projectFieldStatus projectFieldStatusTimeline projectFieldTargetDate projectFieldTeams projectFieldTeamsBoard projectFieldTeamsList projectFieldTeamsTimeline projectGrouping projectGroupingDateResolution projectGroupingLabelGroupId projectLayout projectShowEmptyGroups projectShowEmptyGroupsBoard projectShowEmptyGroupsList projectShowEmptyGroupsTimeline projectShowEmptySubGroups projectShowEmptySubGroupsBoard projectShowEmptySubGroupsList projectShowEmptySubGroupsTimeline projectSubGrouping projectSubGroupingLabelGroupId projectViewOrdering releasePipelineFieldLatestRelease releasePipelineFieldReleases releasePipelineFieldTeams releasePipelineFieldType releasePipelineGrouping releasePipelinesViewOrdering reviewFieldAgentActivity reviewFieldAvatar reviewFieldChecks reviewFieldGithubTeam reviewFieldIdentifier reviewFieldLabels reviewFieldOpenedAt reviewFieldPreviewLinks reviewFieldQuickToReview reviewFieldRepository reviewFieldReviewers reviewFieldRisk reviewFieldSla reviewFieldStatusDetails reviewGrouping reviewViewOrdering scheduledPipelineReleaseFieldCompletion scheduledPipelineReleaseFieldDescription scheduledPipelineReleaseFieldReleaseDate scheduledPipelineReleaseFieldReleaseNote scheduledPipelineReleaseFieldVersion scheduledPipelineReleasesViewGrouping scheduledPipelineReleasesViewOrdering searchResultType searchViewOrdering showArchivedItems showCompletedAgentSessions showCompletedIssues showCompletedProjects showCompletedReviews showDraftReviews showEmptyGroups showEmptyGroupsBoard showEmptyGroupsList showEmptySubGroups showEmptySubGroupsBoard showEmptySubGroupsList showNestedInitiatives showOnlyLeadTeamProjects showOnlySnoozedItems showParents showReadItems showSnoozedItems showSubInitiativeProjects showSubIssues showSubTeamIssues showSubTeamProjects showSupervisedIssues showTeamInitiatives showTeamReviews showTriageIssues showUnreadItemsFirst teamFieldCycle teamFieldDateCreated teamFieldDateUpdated teamFieldIdentifier teamFieldMembers teamFieldMembership teamFieldOwner teamFieldProjects teamViewOrdering timelineChronologyShowCycleTeamIds timelineChronologyShowWeekNumbers timelineShowProjectsAside timelineZoomScale triageViewOrdering viewOrdering viewOrderingDirection workspaceMembersViewOrdering } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the custom view to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CustomView' },
	}),
	'customViews.hasSubscribers': () => ({
		id: 'customViews.hasSubscribers',
		kind: 'query',
		field: 'customViewHasSubscribers',
		document:
			'query CustomViewsHasSubscribers($id: String!) { customViewHasSubscribers(id: $id) { hasSubscribers } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the custom view.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CustomViewHasSubscribersPayload' },
	}),
	'customViews.list': () => ({
		id: 'customViews.list',
		kind: 'query',
		field: 'customViews',
		document:
			'query CustomViewsList($after: String, $before: String, $filter: CustomViewFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy, $sort: [CustomViewSortInput!]) { customViews(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy, sort: $sort) { nodes { archivedAt color createdAt creator { id name title } description feedItemFilterData filterData filterTimezone icon id initiativeFilterData modelName name organization { id name } organizationViewPreferences { id } owner { id name title } projectFilterData shared slugId team { id key name } updatedAt updatedBy { id name title } userViewPreferences { id } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'CustomViewFilter',
					description: 'Filter returned custom views.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				sort: {
					type: 'array',
					items: { $ref: 'CustomViewSortInput' },
					description: 'Sort returned custom views.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'CustomViewConnection' },
	}),
	'customViews.update': () => ({
		id: 'customViews.update',
		kind: 'mutation',
		field: 'customViewUpdate',
		document:
			'mutation CustomViewsUpdate($id: String!, $input: CustomViewUpdateInput!) { customViewUpdate(id: $id, input: $input) { customView { archivedAt color createdAt creator { id name title } description feedItemFilterData filterData filterTimezone icon id initiativeFilterData modelName name organization { id name } organizationViewPreferences { id } owner { id name title } projectFilterData shared slugId team { id key name } updatedAt updatedBy { id name title } userViewPreferences { id } viewPreferencesValues { automationFieldLastExecuted automationFieldStats automationFieldTeam automationFieldTrigger automationGrouping automationOrdering automationRunHistoryGroupNoChanges automationRunHistoryShowChangeCount automationRunHistoryShowDuration automationRunHistoryShowInitiativeIdentifier automationRunHistoryShowIssueIdentifier automationRunHistoryShowProjectIdentifier automationShowDescendants automationShowDisabled automationShowTemplates automationStatsPeriod closedIssuesOrderedByRecency columnOrderBoard columnOrderList continuousPipelineReleaseFieldReleaseDate continuousPipelineReleaseFieldReleaseNote continuousPipelineReleaseFieldVersion continuousPipelineReleasesViewGrouping customViewFieldDateCreated customViewFieldDateUpdated customViewFieldOwner customViewFieldVisibility customViewsOrdering customerFieldDomains customerFieldOwner customerFieldRequestCount customerFieldRevenue customerFieldSize customerFieldSource customerFieldStatus customerFieldTier customerPageNeedsFieldIssueIdentifier customerPageNeedsFieldIssuePriority customerPageNeedsFieldIssueStatus customerPageNeedsFieldIssueTargetDueDate customerPageNeedsShowCompletedIssuesAndProjects customerPageNeedsShowImportantFirst customerPageNeedsViewGrouping customerPageNeedsViewOrdering customersViewOrdering dashboardFieldDateCreated dashboardFieldDateUpdated dashboardFieldOwner dashboardsOrdering documentFieldCreator documentFieldDateCreated documentFieldDateUpdated documentFieldOwner documentFieldParent embeddedCustomerNeedsShowImportantFirst embeddedCustomerNeedsViewOrdering fieldAssignee fieldCustomerCount fieldCustomerRevenue fieldCycle fieldDateArchived fieldDateCreated fieldDateMyActivity fieldDateUpdated fieldDueDate fieldEstimate fieldId fieldLabels fieldLinkCount fieldMilestone fieldPreviewLinks fieldPriority fieldProject fieldPullRequests fieldRelease fieldSentryIssues fieldSla fieldStatus fieldTimeInCurrentStatus fieldUserPresence groupOrderingMode hiddenColumns hiddenGroupsList hiddenRows inboxViewGrouping inboxViewOrdering initiativeFieldActivity initiativeFieldDateCompleted initiativeFieldDateCreated initiativeFieldDateUpdated initiativeFieldDescription initiativeFieldHealth initiativeFieldId initiativeFieldInitiativeHealth initiativeFieldLabels initiativeFieldLeadTeam initiativeFieldOwner initiativeFieldPriority initiativeFieldProjects initiativeFieldStartDate initiativeFieldStatus initiativeFieldTargetDate initiativeFieldTeams initiativeGrouping initiativeGroupingLabelGroupId initiativesViewOrdering issueGrouping issueGroupingLabelGroupId issueNesting issueSubGrouping issueSubGroupingLabelGroupId layout memberFieldJoined memberFieldStatus memberFieldTeams openInSplitView projectCustomerNeedsShowCompletedIssuesLast projectCustomerNeedsShowImportantFirst projectCustomerNeedsViewGrouping projectCustomerNeedsViewOrdering projectFieldActivity projectFieldCustomerCount projectFieldCustomerRevenue projectFieldDateCompleted projectFieldDateCreated projectFieldDateUpdated projectFieldDescription projectFieldDescriptionBoard projectFieldHealth projectFieldHealthTimeline projectFieldId projectFieldInitiatives projectFieldIssues projectFieldLabels projectFieldLead projectFieldLeadTimeline projectFieldMembers projectFieldMembersBoard projectFieldMembersList projectFieldMembersTimeline projectFieldMilestone projectFieldMilestoneTimeline projectFieldPredictions projectFieldPredictionsTimeline projectFieldPriority projectFieldRelations projectFieldRelationsTimeline projectFieldRoadmaps projectFieldRoadmapsBoard projectFieldRoadmapsList projectFieldRoadmapsTimeline projectFieldRolloutStage projectFieldStartDate projectFieldStatus projectFieldStatusTimeline projectFieldTargetDate projectFieldTeams projectFieldTeamsBoard projectFieldTeamsList projectFieldTeamsTimeline projectGrouping projectGroupingDateResolution projectGroupingLabelGroupId projectLayout projectShowEmptyGroups projectShowEmptyGroupsBoard projectShowEmptyGroupsList projectShowEmptyGroupsTimeline projectShowEmptySubGroups projectShowEmptySubGroupsBoard projectShowEmptySubGroupsList projectShowEmptySubGroupsTimeline projectSubGrouping projectSubGroupingLabelGroupId projectViewOrdering releasePipelineFieldLatestRelease releasePipelineFieldReleases releasePipelineFieldTeams releasePipelineFieldType releasePipelineGrouping releasePipelinesViewOrdering reviewFieldAgentActivity reviewFieldAvatar reviewFieldChecks reviewFieldGithubTeam reviewFieldIdentifier reviewFieldLabels reviewFieldOpenedAt reviewFieldPreviewLinks reviewFieldQuickToReview reviewFieldRepository reviewFieldReviewers reviewFieldRisk reviewFieldSla reviewFieldStatusDetails reviewGrouping reviewViewOrdering scheduledPipelineReleaseFieldCompletion scheduledPipelineReleaseFieldDescription scheduledPipelineReleaseFieldReleaseDate scheduledPipelineReleaseFieldReleaseNote scheduledPipelineReleaseFieldVersion scheduledPipelineReleasesViewGrouping scheduledPipelineReleasesViewOrdering searchResultType searchViewOrdering showArchivedItems showCompletedAgentSessions showCompletedIssues showCompletedProjects showCompletedReviews showDraftReviews showEmptyGroups showEmptyGroupsBoard showEmptyGroupsList showEmptySubGroups showEmptySubGroupsBoard showEmptySubGroupsList showNestedInitiatives showOnlyLeadTeamProjects showOnlySnoozedItems showParents showReadItems showSnoozedItems showSubInitiativeProjects showSubIssues showSubTeamIssues showSubTeamProjects showSupervisedIssues showTeamInitiatives showTeamReviews showTriageIssues showUnreadItemsFirst teamFieldCycle teamFieldDateCreated teamFieldDateUpdated teamFieldIdentifier teamFieldMembers teamFieldMembership teamFieldOwner teamFieldProjects teamViewOrdering timelineChronologyShowCycleTeamIds timelineChronologyShowWeekNumbers timelineShowProjectsAside timelineZoomScale triageViewOrdering viewOrdering viewOrderingDirection workspaceMembersViewOrdering } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the custom view to update.',
				},
				input: {
					$ref: 'CustomViewUpdateInput',
					description: 'The properties of the custom view to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'CustomViewPayload' },
	}),
	'customerNeeds.archive': () => ({
		id: 'customerNeeds.archive',
		kind: 'mutation',
		field: 'customerNeedArchive',
		document:
			'mutation CustomerNeedsArchive($id: String!) { customerNeedArchive(id: $id) { entity { archivedAt attachment { id title } body comment { id } content createdAt creator { id name title } customer { id name } id issue { id identifier title } originalIssue { id identifier title } priority project { id name } projectAttachment { id title } updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer need to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CustomerNeedArchivePayload' },
	}),
	'customerNeeds.create': () => ({
		id: 'customerNeeds.create',
		kind: 'mutation',
		field: 'customerNeedCreate',
		document:
			'mutation CustomerNeedsCreate($input: CustomerNeedCreateInput!) { customerNeedCreate(input: $input) { lastSyncId need { archivedAt attachment { id title } body comment { id } content createdAt creator { id name title } customer { id name } id issue { id identifier title } originalIssue { id identifier title } priority project { id name } projectAttachment { id title } updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'CustomerNeedCreateInput',
					description: 'The customer need to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'CustomerNeedPayload' },
	}),
	'customerNeeds.createFromAttachment': () => ({
		id: 'customerNeeds.createFromAttachment',
		kind: 'mutation',
		field: 'customerNeedCreateFromAttachment',
		document:
			'mutation CustomerNeedsCreateFromAttachment($input: CustomerNeedCreateFromAttachmentInput!) { customerNeedCreateFromAttachment(input: $input) { lastSyncId need { archivedAt attachment { id title } body comment { id } content createdAt creator { id name title } customer { id name } id issue { id identifier title } originalIssue { id identifier title } priority project { id name } projectAttachment { id title } updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'CustomerNeedCreateFromAttachmentInput',
					description: 'The customer need to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'CustomerNeedPayload' },
	}),
	'customerNeeds.delete': () => ({
		id: 'customerNeeds.delete',
		kind: 'mutation',
		field: 'customerNeedDelete',
		document:
			'mutation CustomerNeedsDelete($id: String!, $keepAttachment: Boolean) { customerNeedDelete(id: $id, keepAttachment: $keepAttachment) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer need to delete.',
				},
				keepAttachment: {
					type: 'boolean',
					description:
						'Whether to keep the attachment associated with the customer need.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'customerNeeds.get': () => ({
		id: 'customerNeeds.get',
		kind: 'query',
		field: 'customerNeed',
		document:
			'query CustomerNeedsGet($hash: String, $id: String) { customerNeed(hash: $hash, id: $id) { archivedAt attachment { id title } body comment { id } content createdAt creator { id name title } customer { id name } id issue { id identifier title } originalIssue { id identifier title } priority project { id name } projectAttachment { id title } updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				hash: {
					type: 'string',
					description:
						'The hash prefix of the customer need to retrieve (minimum 8 characters). Cannot be used together with id.',
				},
				id: {
					type: 'string',
					description:
						'The UUID of the customer need to retrieve. Cannot be used together with hash.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'CustomerNeed' },
	}),
	'customerNeeds.list': () => ({
		id: 'customerNeeds.list',
		kind: 'query',
		field: 'customerNeeds',
		document:
			'query CustomerNeedsList($after: String, $before: String, $filter: CustomerNeedFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { customerNeeds(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt attachment { id title } body comment { id } content createdAt creator { id name title } customer { id name } id issue { id identifier title } originalIssue { id identifier title } priority project { id name } projectAttachment { id title } updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'CustomerNeedFilter',
					description: 'Filter returned customer needs.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'CustomerNeedConnection' },
	}),
	'customerNeeds.unarchive': () => ({
		id: 'customerNeeds.unarchive',
		kind: 'mutation',
		field: 'customerNeedUnarchive',
		document:
			'mutation CustomerNeedsUnarchive($id: String!) { customerNeedUnarchive(id: $id) { entity { archivedAt attachment { id title } body comment { id } content createdAt creator { id name title } customer { id name } id issue { id identifier title } originalIssue { id identifier title } priority project { id name } projectAttachment { id title } updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer need to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CustomerNeedArchivePayload' },
	}),
	'customerNeeds.update': () => ({
		id: 'customerNeeds.update',
		kind: 'mutation',
		field: 'customerNeedUpdate',
		document:
			'mutation CustomerNeedsUpdate($clearAttachment: Boolean, $id: String!, $input: CustomerNeedUpdateInput!) { customerNeedUpdate(clearAttachment: $clearAttachment, id: $id, input: $input) { lastSyncId need { archivedAt attachment { id title } body comment { id } content createdAt creator { id name title } customer { id name } id issue { id identifier title } originalIssue { id identifier title } priority project { id name } projectAttachment { id title } updatedAt url } success updatedRelatedNeeds { archivedAt attachment { id title } body comment { id } content createdAt creator { id name title } customer { id name } id issue { id identifier title } originalIssue { id identifier title } priority project { id name } projectAttachment { id title } updatedAt url } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				clearAttachment: {
					type: 'boolean',
					description:
						'Whether to remove the manually added source attachment. Sources managed by an integration cannot be removed this way. A different, nonempty attachmentUrl takes precedence.',
				},
				id: {
					type: 'string',
					description: 'The identifier of the customer need to update.',
				},
				input: {
					$ref: 'CustomerNeedUpdateInput',
					description: 'The properties of the customer need to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'CustomerNeedUpdatePayload' },
	}),
	'customerStatuses.create': () => ({
		id: 'customerStatuses.create',
		kind: 'mutation',
		field: 'customerStatusCreate',
		document:
			'mutation CustomerStatusesCreate($input: CustomerStatusCreateInput!) { customerStatusCreate(input: $input) { lastSyncId status { archivedAt color createdAt description displayName id name position updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'CustomerStatusCreateInput',
					description: 'The CustomerStatus object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'CustomerStatusPayload' },
	}),
	'customerStatuses.delete': () => ({
		id: 'customerStatuses.delete',
		kind: 'mutation',
		field: 'customerStatusDelete',
		document:
			'mutation CustomerStatusesDelete($id: String!) { customerStatusDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer status to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'customerStatuses.get': () => ({
		id: 'customerStatuses.get',
		kind: 'query',
		field: 'customerStatus',
		document:
			'query CustomerStatusesGet($id: String!) { customerStatus(id: $id) { archivedAt color createdAt description displayName id name position updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer status to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CustomerStatus' },
	}),
	'customerStatuses.list': () => ({
		id: 'customerStatuses.list',
		kind: 'query',
		field: 'customerStatuses',
		document:
			'query CustomerStatusesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { customerStatuses(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt color createdAt description displayName id name position updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'CustomerStatusConnection' },
	}),
	'customerStatuses.update': () => ({
		id: 'customerStatuses.update',
		kind: 'mutation',
		field: 'customerStatusUpdate',
		document:
			'mutation CustomerStatusesUpdate($id: String!, $input: CustomerStatusUpdateInput!) { customerStatusUpdate(id: $id, input: $input) { lastSyncId status { archivedAt color createdAt description displayName id name position updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer status to update.',
				},
				input: {
					$ref: 'CustomerStatusUpdateInput',
					description:
						'A partial CustomerStatus object to update the CustomerStatus with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'CustomerStatusPayload' },
	}),
	'customerTiers.create': () => ({
		id: 'customerTiers.create',
		kind: 'mutation',
		field: 'customerTierCreate',
		document:
			'mutation CustomerTiersCreate($input: CustomerTierCreateInput!) { customerTierCreate(input: $input) { lastSyncId success tier { archivedAt color createdAt description displayName id name position updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'CustomerTierCreateInput',
					description: 'The CustomerTier object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'CustomerTierPayload' },
	}),
	'customerTiers.delete': () => ({
		id: 'customerTiers.delete',
		kind: 'mutation',
		field: 'customerTierDelete',
		document:
			'mutation CustomerTiersDelete($id: String!) { customerTierDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer tier to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'customerTiers.get': () => ({
		id: 'customerTiers.get',
		kind: 'query',
		field: 'customerTier',
		document:
			'query CustomerTiersGet($id: String!) { customerTier(id: $id) { archivedAt color createdAt description displayName id name position updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer tier to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CustomerTier' },
	}),
	'customerTiers.list': () => ({
		id: 'customerTiers.list',
		kind: 'query',
		field: 'customerTiers',
		document:
			'query CustomerTiersList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { customerTiers(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt color createdAt description displayName id name position updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'CustomerTierConnection' },
	}),
	'customerTiers.update': () => ({
		id: 'customerTiers.update',
		kind: 'mutation',
		field: 'customerTierUpdate',
		document:
			'mutation CustomerTiersUpdate($id: String!, $input: CustomerTierUpdateInput!) { customerTierUpdate(id: $id, input: $input) { lastSyncId success tier { archivedAt color createdAt description displayName id name position updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer tier to update.',
				},
				input: {
					$ref: 'CustomerTierUpdateInput',
					description:
						'A partial CustomerTier object to update the CustomerTier with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'CustomerTierPayload' },
	}),
	'customers.create': () => ({
		id: 'customers.create',
		kind: 'mutation',
		field: 'customerCreate',
		document:
			'mutation CustomersCreate($input: CustomerCreateInput!) { customerCreate(input: $input) { customer { approximateNeedCount archivedAt createdAt domains externalIds id integration { id } logoUrl mainSourceId name needs { id } owner { id name title } revenue size slackChannelId slugId status { id name } tier { id name } updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'CustomerCreateInput',
					description: 'The customer to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'CustomerPayload' },
	}),
	'customers.delete': () => ({
		id: 'customers.delete',
		kind: 'mutation',
		field: 'customerDelete',
		document:
			'mutation CustomersDelete($id: String!) { customerDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'customers.get': () => ({
		id: 'customers.get',
		kind: 'query',
		field: 'customer',
		document:
			'query CustomersGet($id: String!) { customer(id: $id) { approximateNeedCount archivedAt createdAt domains externalIds id integration { id } logoUrl mainSourceId name needs { id } owner { id name title } revenue size slackChannelId slugId status { id name } tier { id name } updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier or slug of the customer to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Customer' },
	}),
	'customers.list': () => ({
		id: 'customers.list',
		kind: 'query',
		field: 'customers',
		document:
			'query CustomersList($after: String, $before: String, $filter: CustomerFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy, $sorts: [CustomerSortInput!]) { customers(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy, sorts: $sorts) { nodes { approximateNeedCount archivedAt createdAt domains externalIds id integration { id } logoUrl mainSourceId name needs { id } owner { id name title } revenue size slackChannelId slugId status { id name } tier { id name } updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'CustomerFilter',
					description: 'Filter returned customers.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				sorts: {
					type: 'array',
					items: { $ref: 'CustomerSortInput' },
					description:
						'Sort criteria for the returned customers. Up to 3 sort fields can be specified.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'CustomerConnection' },
	}),
	'customers.merge': () => ({
		id: 'customers.merge',
		kind: 'mutation',
		field: 'customerMerge',
		document:
			'mutation CustomersMerge($sourceCustomerId: String!, $targetCustomerId: String!) { customerMerge(sourceCustomerId: $sourceCustomerId, targetCustomerId: $targetCustomerId) { customer { approximateNeedCount archivedAt createdAt domains externalIds id integration { id } logoUrl mainSourceId name needs { id } owner { id name title } revenue size slackChannelId slugId status { id name } tier { id name } updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				sourceCustomerId: {
					type: 'string',
					description:
						'The ID of the source customer to merge. All needs from this customer will be transferred to the target, and this customer will be archived.',
				},
				targetCustomerId: {
					type: 'string',
					description:
						'The ID of the target customer to merge into. This customer will receive all needs from the source customer and retain its own.',
				},
			},
			additionalProperties: false,
			required: ['sourceCustomerId', 'targetCustomerId'],
		},
		output: { $ref: 'CustomerPayload' },
	}),
	'customers.unsync': () => ({
		id: 'customers.unsync',
		kind: 'mutation',
		field: 'customerUnsync',
		document:
			'mutation CustomersUnsync($id: String!) { customerUnsync(id: $id) { customer { approximateNeedCount archivedAt createdAt domains externalIds id integration { id } logoUrl mainSourceId name needs { id } owner { id name title } revenue size slackChannelId slugId status { id name } tier { id name } updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer to unsync.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CustomerPayload' },
	}),
	'customers.update': () => ({
		id: 'customers.update',
		kind: 'mutation',
		field: 'customerUpdate',
		document:
			'mutation CustomersUpdate($id: String!, $input: CustomerUpdateInput!) { customerUpdate(id: $id, input: $input) { customer { approximateNeedCount archivedAt createdAt domains externalIds id integration { id } logoUrl mainSourceId name needs { id } owner { id name title } revenue size slackChannelId slugId status { id name } tier { id name } updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the customer to update.',
				},
				input: {
					$ref: 'CustomerUpdateInput',
					description: 'The properties of the customer to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'CustomerPayload' },
	}),
	'customers.upsert': () => ({
		id: 'customers.upsert',
		kind: 'mutation',
		field: 'customerUpsert',
		document:
			'mutation CustomersUpsert($input: CustomerUpsertInput!) { customerUpsert(input: $input) { customer { approximateNeedCount archivedAt createdAt domains externalIds id integration { id } logoUrl mainSourceId name needs { id } owner { id name title } revenue size slackChannelId slugId status { id name } tier { id name } updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'CustomerUpsertInput',
					description: 'The customer to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'CustomerPayload' },
	}),
	'cycles.archive': () => ({
		id: 'cycles.archive',
		kind: 'mutation',
		field: 'cycleArchive',
		document:
			'mutation CyclesArchive($id: String!) { cycleArchive(id: $id) { entity { archivedAt autoArchivedAt completedAt completedIssueCountHistory completedScopeHistory createdAt description endsAt id inProgressScopeHistory inheritedFrom { id name } isActive isFuture isNext isPast isPrevious issueCountHistory name number progress scopeHistory startsAt team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the cycle to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CycleArchivePayload' },
	}),
	'cycles.get': () => ({
		id: 'cycles.get',
		kind: 'query',
		field: 'cycle',
		document:
			'query CyclesGet($id: String!) { cycle(id: $id) { archivedAt autoArchivedAt completedAt completedIssueCountHistory completedScopeHistory createdAt description endsAt id inProgressScopeHistory inheritedFrom { id name } isActive isFuture isNext isPast isPrevious issueCountHistory name number progress scopeHistory startsAt team { id key name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The cycle’s UUID or team-and-number identifier, such as ENG°12.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Cycle' },
	}),
	'cycles.shiftAll': () => ({
		id: 'cycles.shiftAll',
		kind: 'mutation',
		field: 'cycleShiftAll',
		document:
			'mutation CyclesShiftAll($input: CycleShiftAllInput!) { cycleShiftAll(input: $input) { cycle { archivedAt autoArchivedAt completedAt completedIssueCountHistory completedScopeHistory createdAt description endsAt id inProgressScopeHistory inheritedFrom { id name } isActive isFuture isNext isPast isPrevious issueCountHistory name number progress scopeHistory startsAt team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'CycleShiftAllInput',
					description:
						'The shift parameters specifying which cycle to start from and how many days to shift.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'CyclePayload' },
	}),
	'cycles.startUpcomingCycleToday': () => ({
		id: 'cycles.startUpcomingCycleToday',
		kind: 'mutation',
		field: 'cycleStartUpcomingCycleToday',
		document:
			'mutation CyclesStartUpcomingCycleToday($id: String!) { cycleStartUpcomingCycleToday(id: $id) { cycle { archivedAt autoArchivedAt completedAt completedIssueCountHistory completedScopeHistory createdAt description endsAt id inProgressScopeHistory inheritedFrom { id name } isActive isFuture isNext isPast isPrevious issueCountHistory name number progress scopeHistory startsAt team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the cycle to start as of midnight today. Must be the upcoming cycle.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'CyclePayload' },
	}),
	'cycles.update': () => ({
		id: 'cycles.update',
		kind: 'mutation',
		field: 'cycleUpdate',
		document:
			'mutation CyclesUpdate($id: String!, $input: CycleUpdateInput!) { cycleUpdate(id: $id, input: $input) { cycle { archivedAt autoArchivedAt completedAt completedIssueCountHistory completedScopeHistory createdAt description endsAt id inProgressScopeHistory inheritedFrom { id name } isActive isFuture isNext isPast isPrevious issueCountHistory name number progress scopeHistory startsAt team { id key name } updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the cycle to update.',
				},
				input: {
					$ref: 'CycleUpdateInput',
					description: 'A partial cycle object to update the cycle with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'CyclePayload' },
	}),
	'dependencyPackages.metadata': () => ({
		id: 'dependencyPackages.metadata',
		kind: 'query',
		field: 'dependencyPackageMetadata',
		document:
			'query DependencyPackagesMetadata($packages: [DependencyPackageInput!]!) { dependencyPackageMetadata(packages: $packages) { license name publishedAt version weeklyDownloads } }',
		input: {
			type: 'object',
			properties: {
				packages: {
					type: 'array',
					items: { $ref: 'DependencyPackageInput' },
					description: 'Packages to look up, in response order. Maximum 500.',
				},
			},
			additionalProperties: false,
			required: ['packages'],
		},
		output: {
			type: 'array',
			items: { $ref: 'DependencyPackageMetadataResult' },
		},
	}),
	'documents.contentHistory': () => ({
		id: 'documents.contentHistory',
		kind: 'query',
		field: 'documentContentHistory',
		document:
			'query DocumentsContentHistory($id: String!) { documentContentHistory(id: $id) { history { actorIds contentDataSnapshotAt createdAt documentContentId id } success } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the document content to retrieve history for.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DocumentContentHistoryPayload' },
	}),
	'documents.create': () => ({
		id: 'documents.create',
		kind: 'mutation',
		field: 'documentCreate',
		document:
			'mutation DocumentsCreate($input: DocumentCreateInput!) { documentCreate(input: $input) { document { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'DocumentCreateInput',
					description: 'The document to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'DocumentPayload' },
	}),
	'documents.delete': () => ({
		id: 'documents.delete',
		kind: 'mutation',
		field: 'documentDelete',
		document:
			'mutation DocumentsDelete($id: String!, $ifParentDocumentId: String) { documentDelete(id: $id, ifParentDocumentId: $ifParentDocumentId) { entity { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the document to delete.',
				},
				ifParentDocumentId: {
					type: 'string',
					description:
						'[Internal] Only trash the document if it is still a sub-document of this document. Otherwise the mutation fails and the document is left unchanged.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DocumentArchivePayload' },
	}),
	'documents.get': () => ({
		id: 'documents.get',
		kind: 'query',
		field: 'document',
		document:
			'query DocumentsGet($id: String!) { document(id: $id) { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier or slug of the document to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Document' },
	}),
	'documents.list': () => ({
		id: 'documents.list',
		kind: 'query',
		field: 'documents',
		document:
			'query DocumentsList($after: String, $before: String, $filter: DocumentFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy, $sort: [DocumentSortInput!]) { documents(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy, sort: $sort) { nodes { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'DocumentFilter',
					description: 'Filter returned documents.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				sort: {
					type: 'array',
					items: { $ref: 'DocumentSortInput' },
					description: 'Sort returned documents.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'DocumentConnection' },
	}),
	'documents.search': () => ({
		id: 'documents.search',
		kind: 'query',
		field: 'searchDocuments',
		document:
			'query DocumentsSearch($after: String, $before: String, $filter: DocumentFilter, $first: Int, $includeArchived: Boolean, $includeComments: Boolean, $last: Int, $orderBy: PaginationOrderBy, $teamId: String, $term: String!) { searchDocuments(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, includeComments: $includeComments, last: $last, orderBy: $orderBy, teamId: $teamId, term: $term) { archivePayload { archive databaseVersion includesDependencies totalCount } nodes { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } metadata owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } totalCount } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'DocumentFilter',
					description: 'Filter returned documents.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				includeComments: {
					type: 'boolean',
					description:
						'Include comment text when searching issues. Defaults to false; ignored for project and document searches.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				teamId: {
					type: 'string',
					description:
						'UUID of a team to restrict results to. Omit or pass null to search all accessible teams.',
				},
				term: {
					type: 'string',
					description:
						'The text to search for, from 1 to 1024 characters. You can use keywords or a natural-language description; search combines text matching with relevance by meaning.',
				},
			},
			additionalProperties: false,
			required: ['term'],
		},
		output: { $ref: 'DocumentSearchPayload' },
	}),
	'documents.share': () => ({
		id: 'documents.share',
		kind: 'mutation',
		field: 'documentShare',
		document:
			'mutation DocumentsShare($id: String!, $role: DocumentShareRole, $userIds: [String!]!) { documentShare(id: $id, role: $role, userIds: $userIds) { document { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the document to share.',
				},
				role: {
					$ref: 'DocumentShareRole',
					description: 'The role to share the document at. Defaults to edit.',
				},
				userIds: {
					type: 'array',
					items: { type: 'string' },
					description:
						'The identifiers of the users to share the document with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'userIds'],
		},
		output: { $ref: 'DocumentPayload' },
	}),
	'documents.unarchive': () => ({
		id: 'documents.unarchive',
		kind: 'mutation',
		field: 'documentUnarchive',
		document:
			'mutation DocumentsUnarchive($id: String!) { documentUnarchive(id: $id) { entity { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the document to restore.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DocumentArchivePayload' },
	}),
	'documents.unshare': () => ({
		id: 'documents.unshare',
		kind: 'mutation',
		field: 'documentUnshare',
		document:
			'mutation DocumentsUnshare($id: String!, $userIds: [String!]!) { documentUnshare(id: $id, userIds: $userIds) { document { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the document to stop sharing.',
				},
				userIds: {
					type: 'array',
					items: { type: 'string' },
					description:
						'The identifiers of the users to remove from the document.',
				},
			},
			additionalProperties: false,
			required: ['id', 'userIds'],
		},
		output: { $ref: 'DocumentPayload' },
	}),
	'documents.update': () => ({
		id: 'documents.update',
		kind: 'mutation',
		field: 'documentUpdate',
		document:
			'mutation DocumentsUpdate($id: String!, $input: DocumentUpdateInput!) { documentUpdate(id: $id, input: $input) { document { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the document to update. Also the identifier from the URL is accepted.',
				},
				input: {
					$ref: 'DocumentUpdateInput',
					description: 'A partial document object to update the document with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'DocumentPayload' },
	}),
	'documents.updateGeneralAccess': () => ({
		id: 'documents.updateGeneralAccess',
		kind: 'mutation',
		field: 'documentUpdateGeneralAccess',
		document:
			'mutation DocumentsUpdateGeneralAccess($applyToSubDocuments: Boolean, $generalAccess: String!, $id: String!, $previousGeneralAccess: String, $removeCollaboratorIds: [String!]) { documentUpdateGeneralAccess(applyToSubDocuments: $applyToSubDocuments, generalAccess: $generalAccess, id: $id, previousGeneralAccess: $previousGeneralAccess, removeCollaboratorIds: $removeCollaboratorIds) { document { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				applyToSubDocuments: {
					type: 'boolean',
					description:
						"Whether to also change the sub-documents whose level equals the document's level before the change. Sub-documents with another level, without an owner who can access them, or that the user cannot loosen keep their level.",
				},
				generalAccess: {
					type: 'string',
					description: 'The new general access level: edit, comment, or view.',
				},
				id: { type: 'string', description: 'The identifier of the document.' },
				previousGeneralAccess: {
					type: 'string',
					description:
						'The general access level of this document when the change was confirmed. When given, the change fails if the document has another level now.',
				},
				removeCollaboratorIds: {
					type: 'array',
					items: { type: 'string' },
					description:
						"The users whose roles to remove where this change makes the role give more access than the new level. It removes only those roles from this document and from each sub-document this change also changes. It leaves roles that were already above the document's previous level. Users who can't open the document's container keep their roles, because a role is their only access to it. If the change leaves a document's levels as they are, no role is removed from it.",
				},
			},
			additionalProperties: false,
			required: ['generalAccess', 'id'],
		},
		output: { $ref: 'DocumentPayload' },
	}),
	'documents.updateWorkspaceAccess': () => ({
		id: 'documents.updateWorkspaceAccess',
		kind: 'mutation',
		field: 'documentUpdateWorkspaceAccess',
		document:
			'mutation DocumentsUpdateWorkspaceAccess($applyToSubDocuments: Boolean, $id: String!, $previousWorkspaceAccess: String, $workspaceAccess: String!) { documentUpdateWorkspaceAccess(applyToSubDocuments: $applyToSubDocuments, id: $id, previousWorkspaceAccess: $previousWorkspaceAccess, workspaceAccess: $workspaceAccess) { document { archivedAt color content createdAt creator { id name title } documentContentId generalAccess hiddenAt icon id initiative { id name } issue { id identifier title } lastAppliedTemplate { id name } owner { id name title } parentDocument { id title } personalUser { id name title } project { id name } release { id name } slugId sortOrder subDocumentSortOrder team { id key name } title trashed updatedAt updatedBy { id name title } url workspaceAccess } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				applyToSubDocuments: {
					type: 'boolean',
					description:
						"Whether to also change the sub-documents whose levels equal the document's levels before the change. Sub-documents with other levels, without an owner who can access them, or that the user cannot loosen keep their level.",
				},
				id: { type: 'string', description: 'The identifier of the document.' },
				previousWorkspaceAccess: {
					type: 'string',
					description:
						'The workspace access level of this document when the change was confirmed. When given, the change fails if the document has another level now.',
				},
				workspaceAccess: {
					type: 'string',
					description:
						'The new workspace access level: edit, comment, or view.',
				},
			},
			additionalProperties: false,
			required: ['id', 'workspaceAccess'],
		},
		output: { $ref: 'DocumentPayload' },
	}),
	'emailIntakeAddresses.create': () => ({
		id: 'emailIntakeAddresses.create',
		kind: 'mutation',
		field: 'emailIntakeAddressCreate',
		document:
			'mutation EmailIntakeAddressesCreate($input: EmailIntakeAddressCreateInput!) { emailIntakeAddressCreate(input: $input) { emailIntakeAddress { address archivedAt createdAt creator { id name title } customerRequestsEnabled emailAddress enabled forwardingEmailAddress id issueCanceledAutoReply issueCanceledAutoReplyEnabled issueCompletedAutoReply issueCompletedAutoReplyEnabled issueCreatedAutoReply issueCreatedAutoReplyEnabled lastUsedAt organization { id name } reopenOnReply repliesEnabled senderName sesDomainIdentity { canSendFromCustomDomain domain id dnsRecords { content isVerified name type } } team { id key name } template { id name } type updatedAt useUserNamesInReplies } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'EmailIntakeAddressCreateInput',
					description: 'The email intake address object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'EmailIntakeAddressPayload' },
	}),
	'emailIntakeAddresses.delete': () => ({
		id: 'emailIntakeAddresses.delete',
		kind: 'mutation',
		field: 'emailIntakeAddressDelete',
		document:
			'mutation EmailIntakeAddressesDelete($id: String!) { emailIntakeAddressDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the email intake address to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'emailIntakeAddresses.get': () => ({
		id: 'emailIntakeAddresses.get',
		kind: 'query',
		field: 'emailIntakeAddress',
		document:
			'query EmailIntakeAddressesGet($id: String!) { emailIntakeAddress(id: $id) { address archivedAt createdAt creator { id name title } customerRequestsEnabled emailAddress enabled forwardingEmailAddress id issueCanceledAutoReply issueCanceledAutoReplyEnabled issueCompletedAutoReply issueCompletedAutoReplyEnabled issueCreatedAutoReply issueCreatedAutoReplyEnabled lastUsedAt organization { id name } reopenOnReply repliesEnabled senderName sesDomainIdentity { canSendFromCustomDomain domain id dnsRecords { content isVerified name type } } team { id key name } template { id name } type updatedAt useUserNamesInReplies } }',
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The UUID of the intake address.' },
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'EmailIntakeAddress' },
	}),
	'emailIntakeAddresses.list': () => ({
		id: 'emailIntakeAddresses.list',
		kind: 'query',
		field: 'emailIntakeAddresses',
		document:
			'query EmailIntakeAddressesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { emailIntakeAddresses(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { address archivedAt createdAt creator { id name title } customerRequestsEnabled emailAddress enabled forwardingEmailAddress id issueCanceledAutoReply issueCanceledAutoReplyEnabled issueCompletedAutoReply issueCompletedAutoReplyEnabled issueCreatedAutoReply issueCreatedAutoReplyEnabled lastUsedAt organization { id name } reopenOnReply repliesEnabled senderName sesDomainIdentity { canSendFromCustomDomain domain id dnsRecords { content isVerified name type } } team { id key name } template { id name } type updatedAt useUserNamesInReplies } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'EmailIntakeAddressConnection' },
	}),
	'emailIntakeAddresses.refreshSesDomainStatus': () => ({
		id: 'emailIntakeAddresses.refreshSesDomainStatus',
		kind: 'mutation',
		field: 'emailIntakeAddressRefreshSesDomainStatus',
		document:
			'mutation EmailIntakeAddressesRefreshSesDomainStatus($id: String!) { emailIntakeAddressRefreshSesDomainStatus(id: $id) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the email intake address to refresh the domain status for.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'EmailIntakeAddressRefreshSesDomainStatusPayload' },
	}),
	'emailIntakeAddresses.rotate': () => ({
		id: 'emailIntakeAddresses.rotate',
		kind: 'mutation',
		field: 'emailIntakeAddressRotate',
		document:
			'mutation EmailIntakeAddressesRotate($id: String!) { emailIntakeAddressRotate(id: $id) { emailIntakeAddress { address archivedAt createdAt creator { id name title } customerRequestsEnabled emailAddress enabled forwardingEmailAddress id issueCanceledAutoReply issueCanceledAutoReplyEnabled issueCompletedAutoReply issueCompletedAutoReplyEnabled issueCreatedAutoReply issueCreatedAutoReplyEnabled lastUsedAt organization { id name } reopenOnReply repliesEnabled senderName sesDomainIdentity { canSendFromCustomDomain domain id dnsRecords { content isVerified name type } } team { id key name } template { id name } type updatedAt useUserNamesInReplies } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the email intake address.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'EmailIntakeAddressPayload' },
	}),
	'emailIntakeAddresses.update': () => ({
		id: 'emailIntakeAddresses.update',
		kind: 'mutation',
		field: 'emailIntakeAddressUpdate',
		document:
			'mutation EmailIntakeAddressesUpdate($id: String!, $input: EmailIntakeAddressUpdateInput!) { emailIntakeAddressUpdate(id: $id, input: $input) { emailIntakeAddress { address archivedAt createdAt creator { id name title } customerRequestsEnabled emailAddress enabled forwardingEmailAddress id issueCanceledAutoReply issueCanceledAutoReplyEnabled issueCompletedAutoReply issueCompletedAutoReplyEnabled issueCreatedAutoReply issueCreatedAutoReplyEnabled lastUsedAt organization { id name } reopenOnReply repliesEnabled senderName sesDomainIdentity { canSendFromCustomDomain domain id dnsRecords { content isVerified name type } } team { id key name } template { id name } type updatedAt useUserNamesInReplies } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the email intake address.',
				},
				input: {
					$ref: 'EmailIntakeAddressUpdateInput',
					description: 'The properties of the email intake address to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'EmailIntakeAddressPayload' },
	}),
	'emojis.create': () => ({
		id: 'emojis.create',
		kind: 'mutation',
		field: 'emojiCreate',
		document:
			'mutation EmojisCreate($input: EmojiCreateInput!) { emojiCreate(input: $input) { emoji { archivedAt createdAt creator { id name title } id name organization { id name } source updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'EmojiCreateInput',
					description: 'The emoji object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'EmojiPayload' },
	}),
	'emojis.delete': () => ({
		id: 'emojis.delete',
		kind: 'mutation',
		field: 'emojiDelete',
		document:
			'mutation EmojisDelete($id: String!) { emojiDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the emoji to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'emojis.get': () => ({
		id: 'emojis.get',
		kind: 'query',
		field: 'emoji',
		document:
			'query EmojisGet($id: String!) { emoji(id: $id) { archivedAt createdAt creator { id name title } id name organization { id name } source updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier or the name of the emoji to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Emoji' },
	}),
	'emojis.list': () => ({
		id: 'emojis.list',
		kind: 'query',
		field: 'emojis',
		document:
			'query EmojisList($after: String, $before: String, $filter: EmojiFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy, $sort: [EmojiSortInput!]) { emojis(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy, sort: $sort) { nodes { archivedAt createdAt creator { id name title } id name organization { id name } source updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: { $ref: 'EmojiFilter', description: 'Filter returned emojis.' },
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				sort: {
					type: 'array',
					items: { $ref: 'EmojiSortInput' },
					description: 'Sort returned emojis.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'EmojiConnection' },
	}),
	'entityExternalLinks.create': () => ({
		id: 'entityExternalLinks.create',
		kind: 'mutation',
		field: 'entityExternalLinkCreate',
		document:
			'mutation EntityExternalLinksCreate($input: EntityExternalLinkCreateInput!) { entityExternalLinkCreate(input: $input) { entityExternalLink { archivedAt createdAt creator { id name title } id initiative { id name } label project { id name } sortOrder updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'EntityExternalLinkCreateInput',
					description: 'The entity link object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'EntityExternalLinkPayload' },
	}),
	'entityExternalLinks.delete': () => ({
		id: 'entityExternalLinks.delete',
		kind: 'mutation',
		field: 'entityExternalLinkDelete',
		document:
			'mutation EntityExternalLinksDelete($id: String!) { entityExternalLinkDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the entity link to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'entityExternalLinks.get': () => ({
		id: 'entityExternalLinks.get',
		kind: 'query',
		field: 'entityExternalLink',
		document:
			'query EntityExternalLinksGet($id: String!) { entityExternalLink(id: $id) { archivedAt createdAt creator { id name title } id initiative { id name } label project { id name } sortOrder updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the entity external link to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'EntityExternalLink' },
	}),
	'entityExternalLinks.update': () => ({
		id: 'entityExternalLinks.update',
		kind: 'mutation',
		field: 'entityExternalLinkUpdate',
		document:
			'mutation EntityExternalLinksUpdate($id: String!, $input: EntityExternalLinkUpdateInput!) { entityExternalLinkUpdate(id: $id, input: $input) { entityExternalLink { archivedAt createdAt creator { id name title } id initiative { id name } label project { id name } sortOrder updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the entity link to update.',
				},
				input: {
					$ref: 'EntityExternalLinkUpdateInput',
					description: 'The entity link object to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'EntityExternalLinkPayload' },
	}),
	'externalUsers.get': () => ({
		id: 'externalUsers.get',
		kind: 'query',
		field: 'externalUser',
		document:
			'query ExternalUsersGet($id: String!) { externalUser(id: $id) { archivedAt avatarUrl createdAt displayName email id lastSeen name organization { id name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the external user to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ExternalUser' },
	}),
	'externalUsers.list': () => ({
		id: 'externalUsers.list',
		kind: 'query',
		field: 'externalUsers',
		document:
			'query ExternalUsersList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { externalUsers(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt avatarUrl createdAt displayName email id lastSeen name organization { id name } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ExternalUserConnection' },
	}),
	'favorites.create': () => ({
		id: 'favorites.create',
		kind: 'mutation',
		field: 'favoriteCreate',
		document:
			'mutation FavoritesCreate($input: FavoriteCreateInput!) { favoriteCreate(input: $input) { favorite { archivedAt createdAt customView { id name } customer { id name } cycle { id name } document { id title } folderName id initiative { id name } initiativeTab issue { id identifier title } label { id name } liveFolderDefinition liveFolderPreset owner { id name title } parent { id } pipelineTab predefinedViewTeam { id key name } predefinedViewType project { id name } projectLabel { id name } projectTab projectTeam { id key name } release { id name } releaseNote { id title } releasePipeline { id name } sortOrder team { id key name } type updatedAt url user { id name title } workflowDefinition { id name } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'FavoriteCreateInput',
					description: 'The favorite object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'FavoritePayload' },
	}),
	'favorites.delete': () => ({
		id: 'favorites.delete',
		kind: 'mutation',
		field: 'favoriteDelete',
		document:
			'mutation FavoritesDelete($id: String!) { favoriteDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the favorite reference to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'favorites.get': () => ({
		id: 'favorites.get',
		kind: 'query',
		field: 'favorite',
		document:
			'query FavoritesGet($id: String!) { favorite(id: $id) { archivedAt createdAt customView { id name } customer { id name } cycle { id name } document { id title } folderName id initiative { id name } initiativeTab issue { id identifier title } label { id name } liveFolderDefinition liveFolderPreset owner { id name title } parent { id } pipelineTab predefinedViewTeam { id key name } predefinedViewType project { id name } projectLabel { id name } projectTab projectTeam { id key name } release { id name } releaseNote { id title } releasePipeline { id name } sortOrder team { id key name } type updatedAt url user { id name title } workflowDefinition { id name } } }',
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The UUID of the favorite.' },
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Favorite' },
	}),
};
