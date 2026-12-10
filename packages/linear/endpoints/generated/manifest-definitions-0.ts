// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearJsonSchema values; manifest.ts reads them (generated.test.ts checks every one).
export const definitionData0: Record<string, () => unknown> = {
	ActivityCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ActivityCollectionFilter' },
				description:
					'Compound filters, all of which need to be matched by the activity.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			every: {
				$ref: 'ActivityFilter',
				description: 'Filters that needs to be matched by all activities.',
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
				items: { $ref: 'ActivityCollectionFilter' },
				description:
					'Compound filters, one of which need to be matched by the activity.',
			},
			some: {
				$ref: 'ActivityFilter',
				description: 'Filters that needs to be matched by some activities.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description: "Filters that the activity's user must satisfy.",
			},
		},
		additionalProperties: false,
		description: 'Activity collection filtering options.',
	}),
	ActivityFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ActivityFilter' },
				description:
					'Compound filters, all of which need to be matched by the activity.',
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
				items: { $ref: 'ActivityFilter' },
				description:
					'Compound filters, one of which need to be matched by the activity.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description: "Filters that the activity's user must satisfy.",
			},
		},
		additionalProperties: false,
		description: 'Activity filtering options.',
	}),
	ActorBotSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"Identifier selected from the source's user, external user, or source record. Its meaning depends on type and subType; do not assume it is a Linear User UUID. Null when the source provides no identifier.",
			},
			name: {
				type: 'string',
				description:
					'Display name of the application or automation. Null when unavailable.',
			},
		},
		description:
			'Display identity for an integration, application, or automation credited with an action. type and subType identify its source; userDisplayName can identify the person who triggered it externally. Built-in AI and workflow actions can use the shared Linear actor rather than a separate user account.',
	}),
	AgentActivity: () => ({
		type: 'object',
		properties: {
			agentSession: {
				$ref: 'AgentSessionSummary',
				description: 'The agent session this activity belongs to.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			content: {
				$ref: 'AgentActivityContentSummary',
				description:
					'The message or action recorded by this activity. This is a GraphQL union: request __typename and use inline fragments to select the fields for each content type. Thought, response, prompt, error, and elicitation content have a body; action content describes the action, its parameter, and any reported result.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			ephemeral: {
				type: 'boolean',
				description:
					'Whether this progress activity should stop being displayed after the next agent activity arrives. Use this for temporary thoughts or actions, such as a current search step. It does not mean the activity is deleted from the API.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			promptAuthor: {
				$ref: 'UserSummary',
				description:
					'The user who sent this prompt, including stop requests. Null for other activity types or if the user is not accessible.',
			},
			signal: {
				$ref: 'AgentActivitySignal',
				description:
					'How Linear or the agent should handle this activity beyond its content type. continue keeps a response from ending the turn; auth and select turn an elicitation into an authentication or selection request; stop appears on user prompts that request cancellation. Null means normal handling for the content type.',
			},
			signalMetadata: {
				description:
					'JSON-encoded details for the activity’s signal. auth metadata contains the authentication URL and may identify a provider and user. select metadata contains the available options; Linear may add display labels for recognized URLs. Null means no signal metadata was recorded.',
			},
			sourceComment: {
				$ref: 'CommentSummary',
				description:
					'The source comment this activity is linked to. Null if the activity was not triggered by a comment.',
			},
			sourceMetadata: {
				description:
					"JSON object attributing the activity to the integration, application, or automation that created it. Available properties depend on the source type. Null means no external source was recorded; user identifies the activity's author separately.",
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			user: {
				$ref: 'UserSummary',
				description:
					'The author: the app user for agent output, or the person who sent a prompt.',
			},
		},
		description:
			'One message or action in an agent session. Use activities to show what your agent is doing and to read messages from users. The content type distinguishes progress updates, tool actions, responses, errors, and requests for input; a signal can modify how Linear handles that content. Access to an activity follows access to its session.',
	}),
	AgentActivityActionContentSummary: () => ({
		type: 'object',
		properties: {
			action: { type: 'string', description: 'The action being performed.' },
			parameter: {
				type: 'string',
				description:
					'The parameters for the action, e.g. a file path, a keyword, etc.',
			},
			result: {
				type: 'string',
				description:
					'The action result in Markdown. Null if no result was reported.',
			},
			type: { $ref: 'AgentActivityType', description: 'The type of activity.' },
		},
		description:
			'A tool call or other action reported by the agent. action names the work and parameter describes its target or input. result is optional Markdown output from that action; this record describes work reported by the agent and does not invoke the tool itself.',
	}),
	AgentActivityConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'AgentActivity' },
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
	AgentActivityContentSummary: () => ({
		anyOf: [
			{ $ref: 'AgentActivityActionContentSummary' },
			{ $ref: 'AgentActivityElicitationContentSummary' },
			{ $ref: 'AgentActivityErrorContentSummary' },
			{ $ref: 'AgentActivityPromptContentSummary' },
			{ $ref: 'AgentActivityResponseContentSummary' },
			{ $ref: 'AgentActivityThoughtContentSummary' },
		],
		description:
			'One of: AgentActivityActionContent, AgentActivityElicitationContent, AgentActivityErrorContent, AgentActivityPromptContent, AgentActivityResponseContent, AgentActivityThoughtContent.',
	}),
	AgentActivityCreateInput: () => ({
		type: 'object',
		properties: {
			agentSessionId: {
				type: 'string',
				description:
					'The UUID of the unarchived session to publish to. The session’s appUser must be the user represented by your agent token; an app cannot publish activities to another agent’s session.',
			},
			content: {
				type: ['object', 'array', 'string', 'number', 'boolean'],
				description:
					'The activity as a JSON object. Use {type: "thought", body: "Searching the repository"} for progress, response for an answer, error for a failure, or elicitation to ask for input. These types require a Markdown body. An action instead requires action and parameter strings, and may include a Markdown result. body and result each accept up to 250,000 characters. A response normally completes the turn; add signal: continue when more work follows.',
			},
			contextualMetadata: {
				description:
					'Metadata about user-provided contextual information for this agent activity.',
			},
			ephemeral: {
				type: 'boolean',
				description:
					'Hide this activity after the next activity. Defaults to false; only thought and action activities can be ephemeral.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			signal: {
				$ref: 'AgentActivitySignal',
				description:
					'An optional instruction for handling the content. Use continue only with a response to keep the turn active. Use auth or select only with an elicitation, and provide the matching signalMetadata. stop is reserved for user prompts and cannot be published through agentActivityCreate. Omit this field for normal handling.',
			},
			signalMetadata: {
				description:
					'Details required by auth and select signals. For auth, provide a valid url, optionally providerName, and optionally a userId UUID identifying who should authenticate. That userId limits the authentication control in Linear, not access to the activity. For select, provide options: an array of 1–100 objects with a nonempty value and optional label, each up to 256 characters. Omit this field for other signals.',
			},
		},
		required: ['agentSessionId', 'content'],
		additionalProperties: false,
		description:
			'An activity to publish to a session owned by your authenticated agent app. Choose the content type for the step you want to show, and supply signalMetadata when using an auth or select signal. Linear creates user prompt activities itself; this input accepts only agent output.',
	}),
	AgentActivityElicitationContentSummary: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description: 'The elicitation message in Markdown format.',
			},
			type: { $ref: 'AgentActivityType', description: 'The type of activity.' },
		},
		description:
			"A Markdown request for information or a decision from the user. Publishing it moves the session to awaiting input. The activity's signal and signalMetadata may specify an authentication request or a set of choices.",
	}),
	AgentActivityErrorContentSummary: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description: 'The error message in Markdown format.',
			},
			reasonCode: {
				type: 'string',
				description: 'A stable reason code for specialized error handling.',
			},
			type: { $ref: 'AgentActivityType', description: 'The type of activity.' },
		},
		description:
			'A failure reported by the agent, with a Markdown message and an optional reason code for specialized handling. Publishing this activity puts the session in its error state.',
	}),
	AgentActivityFilter: () => ({
		type: 'object',
		properties: {
			agentSessionId: {
				$ref: 'StringComparator',
				description:
					'Compares the UUID of the session containing the activity, for example {eq: "session-uuid"}.',
			},
			and: {
				type: 'array',
				items: { $ref: 'AgentActivityFilter' },
				description:
					'Compound filters, all of which need to be matched by the agent activity. An empty list adds no constraint.',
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
				items: { $ref: 'AgentActivityFilter' },
				description:
					'Compound filters, at least one of which needs to be matched by the agent activity. An empty list adds no constraint.',
			},
			sourceComment: {
				$ref: 'NullableCommentFilter',
				description:
					'Filters the comment that originated the activity. Use {null: true} to select activities without a source comment.',
			},
			type: {
				$ref: 'StringComparator',
				description:
					"Compares the content type: thought, action, response, prompt, error, or elicitation. This is the activity's type, not its session status.",
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters agent activities by their session, content type, source comment, or common entity fields. Use agentSessionId with an equality comparison to read activities for one session; combine conditions with and or or for more specific results.',
	}),
	AgentActivityPayload: () => ({
		type: 'object',
		properties: {
			agentActivity: {
				$ref: 'AgentActivity',
				description: 'The agent activity that was created or updated.',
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
		description: 'The result of an agent activity mutation.',
	}),
	AgentActivityPromptContentSummary: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description: "The user's message to the agent, in Markdown.",
			},
			title: {
				type: 'string',
				description: 'A short title capturing the intent of the prompt.',
			},
			type: { $ref: 'AgentActivityType', description: 'The type of activity.' },
		},
		description: 'A message sent by a user to the agent.',
	}),
	AgentActivityResponseContentSummary: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description: 'The response content in Markdown format.',
			},
			type: { $ref: 'AgentActivityType', description: 'The type of activity.' },
		},
		description:
			'A Markdown response from the agent to the user. Publishing a response completes the current turn unless the activity has the continue signal, which keeps the agent active while showing the message.',
	}),
	AgentActivitySignal: () => ({
		type: 'string',
		enum: ['auth', 'continue', 'select', 'stop'],
		description:
			'A modifier that provides additional instructions on how the activity should be interpreted.',
	}),
	AgentActivityThoughtContentSummary: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description: 'The thought content in Markdown format.',
			},
			type: { $ref: 'AgentActivityType', description: 'The type of activity.' },
		},
		description: 'A progress message from the agent while it works.',
	}),
	AgentActivityType: () => ({
		type: 'string',
		enum: ['action', 'elicitation', 'error', 'prompt', 'response', 'thought'],
		description: 'The type of an agent activity.',
	}),
	AgentSession: () => ({
		type: 'object',
		properties: {
			appUser: {
				$ref: 'UserSummary',
				description:
					'The app user that owns and runs this session. Its agent credentials are required to publish activities or update the session’s plan, title, and external links. This is distinct from creator, the human responsible for starting the session.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			comment: {
				$ref: 'CommentSummary',
				description:
					"The root comment of the session's thread. Null for sessions without a comment thread.",
			},
			context: {
				description:
					"JSON array of entity references supplied as context to the session, such as issues or projects referenced in chat. These provide additional context beyond the session's primary issue or comment. An empty array means no such entity context is recorded.",
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					'The human user responsible for the agent session. When a person starts the session, this is that person. When an automation such as a Loop or a triage rule delegates an issue to a third-party agent, this is the issue assignee, on whose behalf the agent works. Null when the session has no responsible human user, such as a session an automation starts for the Linear agent, or a session started by an agent user.',
			},
			dismissedAt: {
				type: 'string',
				description:
					'The time the session was dismissed. Dismissal stops its work and removes the issue delegate if no other active session needs it. Null if not dismissed.',
			},
			dismissedBy: {
				$ref: 'UserSummary',
				description:
					'The user who dismissed the agent session. Automatically set when dismissedAt is updated. Null if the session has not been dismissed.',
			},
			endedAt: {
				type: 'string',
				description:
					'The time the session most recently became complete. Cleared when the status becomes active, pending, or stopping. Null if no completion is recorded or the timestamp has been cleared.',
			},
			externalLinks: {
				type: 'array',
				items: { $ref: 'AgentSessionExternalLinkSummary' },
				description: 'External links associated with this session.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			issue: {
				$ref: 'IssueSummary',
				description:
					'The issue the agent is working on. Null for sessions not associated with an issue.',
			},
			plan: {
				description:
					"The agent's current plan as a JSON object with entries and updatedAt. entries contains each step's content and status (pending, inProgress, completed, or canceled); updatedAt is the ISO timestamp when Linear accepted the plan. The owning app updates the entries through agentSessionUpdate. Null means no plan is stored. Entering error or stale status clears the plan.",
			},
			slugId: {
				type: 'string',
				description: "The agent session's unique URL slug.",
			},
			sourceComment: {
				$ref: 'CommentSummary',
				description:
					'The comment in another thread that started this session. Use comment for the session’s own thread. Null means no separate source comment is recorded, or that comment is no longer available.',
			},
			sourceMetadata: {
				description:
					'JSON object describing the integration, application, or automation that created this session. Available keys depend on the source type; agentSessionMetadata.sourceCommentId can identify the comment that converted an existing thread into a session. Null when no source metadata is recorded.',
			},
			startedAt: {
				type: 'string',
				description:
					'The time this session most recently became active. A new user turn can make a completed session active again and replace this value, so it is not necessarily the session’s original start time. Null means the session has not started.',
			},
			status: {
				$ref: 'AgentSessionStatus',
				description:
					'The current session status: pending, active, stopping, awaitingInput, complete, error, or stale. A completed session can become active again when a new turn starts.',
			},
			summary: {
				type: 'string',
				description:
					"The session title, generated automatically, set by the owning OAuth application, or set by the session's creator. Null if no title is set.",
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					'The URL to the agent session page in the Linear app. Null when no issue is associated.',
			},
		},
		description:
			'A record of an agent’s work and its conversation with users. A session belongs to one app user and may be linked to an issue or comment thread. Your agent publishes activities to report progress and results, and can attach external links and a plan. status reflects the latest activity, so the same session can complete a turn, receive more input, and become active again.',
	}),
	AgentSessionConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'AgentSession' },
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
	AgentSessionCreateOnComment: () => ({
		type: 'object',
		properties: {
			commentId: {
				type: 'string',
				description:
					'UUID of an unarchived root comment on an issue. Replies and comments with an existing agent session are not accepted.',
			},
			externalLink: {
				type: 'string',
				description:
					'The URL of an external agent-hosted page associated with this session.',
			},
			externalUrls: {
				type: 'array',
				items: { $ref: 'AgentSessionExternalUrlInput' },
				description:
					'External links to associate with the new session. Each entry contains a url and label; URLs must be unique within the list. If omitted, a supplied externalLink is added with the agent’s name as its label.',
			},
		},
		required: ['commentId'],
		additionalProperties: false,
		description:
			'Starts your agent on an existing issue comment thread. The comment must be an unarchived root comment with no existing session. Include external links if users should be able to follow the work in your application.',
	}),
	AgentSessionCreateOnIssue: () => ({
		type: 'object',
		properties: {
			externalLink: {
				type: 'string',
				description:
					'The URL of an external agent-hosted page associated with this session.',
			},
			externalUrls: {
				type: 'array',
				items: { $ref: 'AgentSessionExternalUrlInput' },
				description:
					'External links to associate with the new session. Each entry contains a url and label; URLs must be unique within the list. If omitted, a supplied externalLink is added with the agent’s name as its label.',
			},
			issueId: {
				type: 'string',
				description:
					"The issue that this session will be associated with. Can be a UUID or issue identifier (e.g., 'LIN-123').",
			},
		},
		required: ['issueId'],
		additionalProperties: false,
		description:
			'Starts your agent on an issue and creates a comment thread for the session. Supply the issue UUID or identifier, such as ENG-123. You can include labeled links to the agent’s work outside Linear.',
	}),
	AgentSessionExternalLinkSummary: () => ({
		type: 'object',
		properties: {
			label: { type: 'string', description: 'Label for the link.' },
			url: { type: 'string', description: 'The URL of the external resource.' },
		},
		description: 'An external link associated with an agent session.',
	}),
	AgentSessionExternalUrlInput: () => ({
		type: 'object',
		properties: {
			label: { type: 'string', description: 'Label for the URL.' },
			url: { type: 'string', description: 'The URL of the external resource.' },
		},
		required: ['label', 'url'],
		additionalProperties: false,
		description:
			'A labeled link to work or context hosted outside Linear, such as the agent’s own session page. URLs must use HTTP or HTTPS. Use distinct URLs within a list; the URL identifies the entry when adding or removing links.',
	}),
	AgentSessionPayload: () => ({
		type: 'object',
		properties: {
			agentSession: {
				$ref: 'AgentSession',
				description: 'The agent session that was created or updated.',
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
		description: 'The agent session created or updated by a mutation.',
	}),
	AgentSessionStatus: () => ({
		type: 'string',
		enum: [
			'active',
			'awaitingInput',
			'complete',
			'error',
			'pending',
			'stale',
			'stopping',
		],
		description: 'The status of an agent session.',
	}),
	AgentSessionSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A record of an agent’s work and its conversation with users. A session belongs to one app user and may be linked to an issue or comment thread. Your agent publishes activities to report progress and results, and can attach external links and a plan. status reflects the latest activity, so the same session can complete a turn, receive more input, and become active again.',
	}),
	AgentSessionUpdateExternalUrlInput: () => ({
		type: 'object',
		properties: {
			addedExternalUrls: {
				type: 'array',
				items: { $ref: 'AgentSessionExternalUrlInput' },
				description:
					'Adds URLs or updates labels for existing URLs. Cannot be combined with externalUrls.',
			},
			externalLink: {
				type: 'string',
				description:
					'The agent’s external session URL. Setting a URL also adds it to externalUrls with the agent’s name as its label. Null clears this field but leaves entries in externalUrls; use removedExternalUrls to remove those links.',
			},
			externalUrls: {
				type: 'array',
				items: { $ref: 'AgentSessionExternalUrlInput' },
				description:
					'Replaces all external URLs. Pass an empty list to clear them; cannot be combined with addedExternalUrls or removedExternalUrls.',
			},
			removedExternalUrls: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Removes exact URL matches. A URL cannot also be added in the same request.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to the links shown for your agent session. Supply externalUrls to replace the whole list, or use addedExternalUrls, removedExternalUrls, or both for incremental changes. Do not combine replacement with incremental changes. Omitted fields remain unchanged.',
	}),
	AgentSessionUpdateInput: () => ({
		type: 'object',
		properties: {
			addedExternalUrls: {
				type: 'array',
				items: { $ref: 'AgentSessionExternalUrlInput' },
				description:
					'Adds URLs or updates labels for existing URLs. Cannot be combined with externalUrls; only the owning app can update this field.',
			},
			externalLink: {
				type: 'string',
				description:
					'The agent’s external session URL. Setting a URL also adds it to externalUrls with the agent’s name as its label. Null clears this field but leaves entries in externalUrls; use removedExternalUrls to remove those links.',
			},
			externalUrls: {
				type: 'array',
				items: { $ref: 'AgentSessionExternalUrlInput' },
				description:
					'Replaces all external URLs. Pass an empty list to clear them. Cannot be combined with addedExternalUrls or removedExternalUrls; only the owning app can update this field.',
			},
			plan: {
				description:
					'Replacement JSON array of 1 to 100 plan entries. Each entry must contain only content (1 to 10,000 characters) and status (pending, inProgress, completed, or canceled). Only the owning app can update it. Null clears the plan, while omission keeps it unchanged. Non-null plan updates are ignored while the session is in its error state.',
			},
			removedExternalUrls: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Removes exact URL matches. A URL cannot also be added in the same request; only the owning app can update this field.',
			},
			summary: {
				type: 'string',
				description:
					'The session title, displayed as its summary. Must contain 1 to 255 characters, including a non-whitespace character, with no line breaks or NUL bytes. Set to null to clear it and allow automatic title generation. Updating only this field does not acknowledge the session. Only updatable by the OAuth application that owns the session or by the user who created the session.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a session owned by your agent app. Omitted fields keep their current values. Use summary for its display title, plan for its current steps, and the external URL fields for links to your application. A title-only update does not acknowledge a pending session; other updates can mark a pending or stale session active.',
	}),
	AgentSkill: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			body: {
				type: 'string',
				description: 'The skill instructions in markdown format.',
			},
			color: {
				type: 'string',
				description: 'Hex color for the skill icon. Null if no color is set.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description: 'The user who created the skill.',
			},
			description: {
				type: 'string',
				description:
					"The skill's description. Null if no description has been generated.",
			},
			icon: {
				type: 'string',
				description: 'The icon of the skill. Null if no icon is set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			inheritedFrom: {
				$ref: 'AgentSkillSummary',
				description:
					'The parent-team skill this skill was inherited from. Null if the skill is not inherited.',
			},
			lastUpdatedBy: {
				$ref: 'UserSummary',
				description: 'The user who last updated the skill. Null if unknown.',
			},
			lastUsedAt: {
				type: 'string',
				description:
					'The time the skill was last used by anyone in the workspace. Null if it has never been used.',
			},
			owner: {
				$ref: 'UserSummary',
				description: 'The user who owns the skill.',
			},
			recentUsageCount: {
				type: 'number',
				description:
					'Recorded skill uses across the workspace in the last 30 days. Updated on use and refreshed periodically as older uses expire, so the count can lag the current 30-day window.',
			},
			shared: {
				type: 'boolean',
				description:
					'Whether a skill without a team is shared across the workspace. When false and teamId is null, only the owner can use it.',
			},
			slugId: { type: 'string', description: "The skill's unique URL slug." },
			teamId: {
				type: 'string',
				description:
					'Team that can use the skill. Null for personal or workspace-wide skills.',
			},
			title: { type: 'string', description: "The skill's title." },
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'Reusable instructions that guide the Linear Agent when a user selects the skill. body contains the instructions, while title, icon, and color identify the skill in Linear. A skill may be personal, shared with a team, or shared with the workspace. Teams can inherit skills from a parent team; edit the source skill to change inherited copies.',
	}),
	AgentSkillConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'AgentSkill' },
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
	AgentSkillCreateInput: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description:
					'The instructions the Linear Agent receives when the skill is used, in Markdown. Describe the task or behavior the skill should guide. On update, this replaces the entire existing instruction body.',
			},
			color: {
				type: 'string',
				description: 'Hex color for the skill icon, such as #5E6AD2.',
			},
			icon: {
				type: 'string',
				description:
					'Decorative icon name or custom emoji identifier for the skill.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			teamId: {
				type: 'string',
				description: 'Team UUID. Omit to create a personal skill.',
			},
			title: {
				type: 'string',
				description:
					'The title of the skill. Defaults to an empty string when omitted.',
			},
		},
		required: ['body'],
		additionalProperties: false,
		description:
			'Instructions and optional display details for a new agent skill. body is required and accepts Markdown. Omit teamId to create a personal skill owned by the authenticated user, or supply a team UUID to make it available to that team. Team skills require the team’s agent skill management permission.',
	}),
	AgentSkillFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'AgentSkillFilter' },
				description:
					'Compound filters, all of which need to be matched by the agent skill. An empty list adds no constraint.',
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
				items: { $ref: 'AgentSkillFilter' },
				description:
					'Compound filters, at least one of which needs to be matched by the agent skill. An empty list adds no constraint.',
			},
			ownerId: {
				$ref: 'IDComparator',
				description: "Comparator for the skill owner's user ID.",
			},
			shared: {
				$ref: 'BooleanComparator',
				description:
					'Comparator for whether the skill is shared with the workspace.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Filters the Linear team that owns the skill. Use {null: true} to select skills without a team, then shared to distinguish workspace skills from personal skills.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters agent skills by owner, workspace sharing, team, or common entity fields. A skill without a team can be personal or shared with the workspace; use shared to distinguish those cases.',
	}),
	AgentSkillPayload: () => ({
		type: 'object',
		properties: {
			agentSkill: {
				$ref: 'AgentSkill',
				description: 'The agent skill that was created or updated.',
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
		description: 'The result of an agent skill mutation.',
	}),
	AgentSkillSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			title: { type: 'string', description: "The skill's title." },
		},
		description:
			'Reusable instructions that guide the Linear Agent when a user selects the skill. body contains the instructions, while title, icon, and color identify the skill in Linear. A skill may be personal, shared with a team, or shared with the workspace. Teams can inherit skills from a parent team; edit the source skill to change inherited copies.',
	}),
	AgentSkillUpdateInput: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description:
					'The instructions the Linear Agent receives when the skill is used, in Markdown. Describe the task or behavior the skill should guide. On update, this replaces the entire existing instruction body.',
			},
			color: {
				type: 'string',
				description: 'Hex color for the skill icon, such as #5E6AD2.',
			},
			icon: {
				type: 'string',
				description:
					'Decorative icon name or custom emoji identifier for the skill.',
			},
			teamId: {
				type: 'string',
				description:
					'The UUID of the team that should have this skill. Moving a skill requires permission to manage agent skills in its current team and the destination team. Set null to remove the team association, or omit the field to keep its current scope.',
			},
			title: { type: 'string', description: 'The title of the skill.' },
		},
		additionalProperties: false,
		description:
			'Changes to an existing agent skill. Supply at least one field; omitted fields keep their current values. A supplied body replaces all instructions rather than appending to them. You cannot edit an inherited copy directly; update the skill on the team that owns its source.',
	}),
	AirbyteConfigurationInput: () => ({
		type: 'object',
		properties: {
			apiKey: {
				type: 'string',
				description:
					'Linear export API key. Must be 40 random letters and digits, optionally prefixed with `lin_integration_`.',
			},
		},
		required: ['apiKey'],
		additionalProperties: false,
		description:
			'Registers a key that Airbyte can use to export workspace data. Generate and keep the key before calling this mutation; Linear stores its hash and does not return the original key.',
	}),
	Application: () => ({
		type: 'object',
		properties: {
			clientId: {
				type: 'string',
				description: "OAuth application's client ID.",
			},
			description: {
				type: 'string',
				description:
					'Description of the application. Null if none is configured.',
			},
			developer: { type: 'string', description: 'Name of the developer.' },
			developerUrl: {
				type: 'string',
				description:
					"URL of the developer's website, homepage, or documentation.",
			},
			id: { type: 'string', description: "OAuth application's ID." },
			imageUrl: {
				type: 'string',
				description:
					'URL of the application icon. Null if no icon is configured.',
			},
			name: { type: 'string', description: 'Application name.' },
		},
		description:
			'Public display information for an OAuth application, including its developer and branding. id identifies the application record; clientId is the identifier used in OAuth authorization requests. This object contains no client secret or access token.',
	}),
	ApproximateNeedCountSort: () => ({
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
		description: 'Customer approximate need count sorting options.',
	}),
	ArchiveResponse: () => ({
		type: 'object',
		properties: {
			archive: {
				type: 'string',
				description:
					'A JSON-encoded array of archived model records. An empty payload is the string `[]`.',
			},
			databaseVersion: {
				type: 'number',
				description:
					"Database schema version used by Linear's client to interpret the serialized records. External integrations can ignore it.",
			},
			includesDependencies: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Model types whose dependencies are included in the archive. Empty when no dependency groups are included.',
			},
			totalCount: {
				type: 'number',
				description:
					'Number of archived issues for issue search, or serialized records (including related records) for document and project search. This is not the total search match count.',
			},
		},
		description:
			"Archived search results and related records serialized for Linear's client. External integrations can read the search connection's nodes instead.",
	}),
	ArchivedIntegrationPayload: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description: 'The time at which the integration was archived.',
			},
			codeAccess: {
				type: 'boolean',
				description: 'Whether the integration had full code access.',
			},
			enterpriseUrl: {
				type: 'string',
				description:
					'The enterprise URL if this is a GitHub Enterprise Cloud integration.',
			},
			externalOrgId: {
				type: 'string',
				description:
					'The external identifier of the connected GitHub organization.',
			},
			id: {
				type: 'string',
				description: 'The unique identifier of the integration.',
			},
			orgAvatarUrl: {
				type: 'string',
				description: 'The avatar URL of the connected GitHub organization.',
			},
			orgLogin: {
				type: 'string',
				description: 'The login name of the connected GitHub organization.',
			},
			service: { type: 'string', description: 'The integration service type.' },
		},
		description: 'A recently archived integration.',
	}),
	Attachment: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			bodyData: {
				type: 'string',
				description:
					'The first available metadata message body as a JSON-encoded ProseMirror document. Null if the body is missing, empty, or cannot be parsed.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					'The Linear user who created the attachment. Null if no user is recorded or the account was deleted.',
			},
			externalUserCreator: {
				$ref: 'ExternalUserSummary',
				description:
					'The external user credited with creating the attachment. Null if none is recorded or the external user was deleted.',
			},
			groupBySource: {
				type: 'boolean',
				description:
					'Whether attachments from the same source application should be visually grouped together in the Linear issue detail view.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			issue: {
				$ref: 'IssueSummary',
				description: 'The issue this attachment belongs to.',
			},
			metadata: {
				description:
					'Details supplied by the source, such as ticket messages, named attributes, or pull request status. The available keys depend on the integration; treat missing keys as unavailable rather than assuming every attachment has the same shape.',
			},
			originalIssue: {
				$ref: 'IssueSummary',
				description:
					'The issue this attachment was moved from, for example when its issue was marked as a duplicate. Null if no original issue is recorded. The issue field identifies where the attachment belongs now.',
			},
			source: {
				description:
					'Details identifying the application or integration that created the attachment. Null if no source is recorded.',
			},
			sourceType: {
				type: 'string',
				description:
					'Raw source type from source.type, such as github, slack, or oauthClient. Returns unknown when no source is recorded.',
			},
			subtitle: {
				type: 'string',
				description: 'Subtitle displayed below the title. Null if none is set.',
			},
			title: {
				type: 'string',
				description: 'Title displayed for the attachment.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					'Resource URL, unique among attachments on the same issue.',
			},
		},
		description:
			'A link from an issue to an external resource, such as a pull request, support ticket, design, or web page. The same URL can be attached to several issues, but only once per issue. Integration-created attachments can carry source-specific metadata and sync behavior beyond a basic link.',
	}),
	AttachmentCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'AttachmentCollectionFilter' },
				description:
					'Collection conditions that must all match. Different some branches can be satisfied by different attachments.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the user who added the attachment. Use null: true when no user is recorded.',
			},
			every: {
				$ref: 'AttachmentFilter',
				description:
					'Requires at least one related attachment and requires every related attachment to match these conditions. Use length: { eq: 0 } to find an empty collection.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the total number of related attachments, independent of some or every. Use eq: 0 to find an empty collection.',
			},
			or: {
				type: 'array',
				items: { $ref: 'AttachmentCollectionFilter' },
				description:
					'Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition.',
			},
			some: {
				$ref: 'AttachmentFilter',
				description:
					'Requires at least one related attachment to match these conditions. An empty collection does not match.',
			},
			sourceType: {
				$ref: 'SourceTypeComparator',
				description:
					'Conditions on the integration or application that created the attachment, such as github or slack. This uses recorded source metadata rather than inferring a service from the URL.',
			},
			subtitle: {
				$ref: 'NullableStringComparator',
				description:
					'Conditions on the attachment’s secondary display text. Use null: true for attachments without a subtitle.',
			},
			title: {
				$ref: 'StringComparator',
				description:
					'Conditions on the attachment’s display title, independent of the title at the linked URL.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			url: {
				$ref: 'StringComparator',
				description:
					'Conditions on the external URL attached to the issue. An exact URL comparison matches the stored value.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on a collection of attachments. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct attachment fields act as some only when no and, or, some, every, or length clause is supplied.',
	}),
	AttachmentConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Attachment' },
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
	AttachmentCreateInput: () => ({
		type: 'object',
		properties: {
			commentBody: {
				type: 'string',
				description:
					'Markdown for a linked comment. Ignored when updating an attachment with the same URL.',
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
			groupBySource: {
				type: 'boolean',
				description:
					'Indicates if attachments for the same source application should be grouped in the Linear UI.',
			},
			iconUrl: {
				type: 'string',
				description:
					'An icon url to display with the attachment. Should be of jpg or png format. Maximum of 1MB in size. Dimensions should be 20x20px for optimal display quality.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			issueId: {
				type: 'string',
				description:
					"The issue to associate the attachment with. Can be a UUID or issue identifier (e.g., 'LIN-123').",
			},
			metadata: {
				description:
					'Custom data to display with the attachment. messages is an array of objects with optional subject, Markdown body, and timestamp strings; attributes is an array of name/value string pairs. id may be a string or number and title a string; other top-level keys are allowed. When updating an existing URL, this replaces its metadata.',
			},
			subtitle: {
				type: 'string',
				description:
					'Subtitle displayed below the title, up to 2,048 characters.',
			},
			title: {
				type: 'string',
				description:
					'Title displayed for the attachment, up to 2,048 characters.',
			},
			url: {
				type: 'string',
				description:
					'Resource URL. If the same URL is already attached to issueId, that attachment is updated.',
			},
		},
		required: ['issueId', 'title', 'url'],
		additionalProperties: false,
		description:
			'The URL and display details to attach to an issue. If that URL is already attached to the issue, the existing attachment is updated. A supplied commentBody creates a linked comment only when a new attachment is created.',
	}),
	AttachmentFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'AttachmentFilter' },
				description:
					'Conditions that the attachment must all match. These are combined with the other fields in this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the user who added the attachment. Use null: true when no user is recorded.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			or: {
				type: 'array',
				items: { $ref: 'AttachmentFilter' },
				description:
					'Alternative conditions; the attachment must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			sourceType: {
				$ref: 'SourceTypeComparator',
				description:
					'Conditions on the integration or application that created the attachment, such as github or slack. This uses recorded source metadata rather than inferring a service from the URL.',
			},
			subtitle: {
				$ref: 'NullableStringComparator',
				description:
					'Conditions on the attachment’s secondary display text. Use null: true for attachments without a subtitle.',
			},
			title: {
				$ref: 'StringComparator',
				description:
					'Conditions on the attachment’s display title, independent of the title at the linked URL.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			url: {
				$ref: 'StringComparator',
				description:
					'Conditions on the external URL attached to the issue. An exact URL comparison matches the stored value.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select attachments. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	AttachmentPayload: () => ({
		type: 'object',
		properties: {
			attachment: {
				$ref: 'Attachment',
				description: 'The attachment created or updated by the operation.',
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
		description: 'The result of an attachment mutation.',
	}),
	AttachmentSourcesPayload: () => ({
		type: 'object',
		properties: {
			sources: {
				description:
					'A unique list of all source types used in this workspace.',
			},
		},
		description: 'The result of an attachment sources query.',
	}),
	AttachmentSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			title: {
				type: 'string',
				description: 'Title displayed for the attachment.',
			},
		},
		description:
			'A link from an issue to an external resource, such as a pull request, support ticket, design, or web page. The same URL can be attached to several issues, but only once per issue. Integration-created attachments can carry source-specific metadata and sync behavior beyond a basic link.',
	}),
	AttachmentUpdateInput: () => ({
		type: 'object',
		properties: {
			iconUrl: {
				type: 'string',
				description:
					'An icon url to display with the attachment. Should be of jpg or png format. Maximum of 1MB in size. Dimensions should be 20x20px for optimal display quality.',
			},
			metadata: {
				description:
					'Replacement attachment data. messages accepts optional subject, body (Markdown), and timestamp strings; attributes accepts name/value string pairs. Include existing keys that should be kept.',
			},
			subtitle: { type: 'string', description: 'The attachment subtitle.' },
			title: { type: 'string', description: 'The attachment title.' },
		},
		required: ['title'],
		additionalProperties: false,
		description:
			'The display details to update on an existing attachment. title is required; omitted optional fields keep their values. Supplied metadata replaces the entire object. The attachment’s URL and issue cannot be changed through this input.',
	}),
	AuditEntry: () => ({
		type: 'object',
		properties: {
			actor: {
				$ref: 'UserSummary',
				description: 'The user that caused the audit entry to be created.',
			},
			actorId: {
				type: 'string',
				description:
					'The ID of the user that caused the audit entry to be created.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			countryCode: {
				type: 'string',
				description:
					'The ISO 3166-1 alpha-2 country code derived from the request IP address. Null if geo-location could not be determined.',
			},
			createdAt: {
				type: 'string',
				description: 'The time at which the entity was created.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			ip: {
				type: 'string',
				description:
					'The IP address of the actor at the time the audited action was performed. Null if the IP was not captured.',
			},
			metadata: {
				description:
					"JSON object with details captured for this action, such as the affected resource's ID or changed settings. Its keys depend on type and may refer to resources that have since changed or been deleted. Null when no metadata was recorded.",
			},
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace the audit log belongs to.',
			},
			requestInformation: {
				description:
					'Request details such as user agent, location, authentication method, or integration. Null if unavailable.',
			},
			type: {
				type: 'string',
				description:
					'Action identifier. Query auditEntryTypes for supported values and their descriptions.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A workspace audit event, such as a sign-in, permission change, or export. Records the actor, request details, and action-specific metadata; requires audit log access.',
	}),
	AuditEntryConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'AuditEntry' },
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
	AuditEntryFilter: () => ({
		type: 'object',
		properties: {
			actor: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the audit entry actor must satisfy.',
			},
			and: {
				type: 'array',
				items: { $ref: 'AuditEntryFilter' },
				description:
					'Audit-event filters that must all match. An empty list adds no constraint.',
			},
			countryCode: {
				$ref: 'StringComparator',
				description:
					'Compares the two-letter country code inferred from the recorded request IP address.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			entityId: {
				$ref: 'StringComparator',
				description:
					'Compares metadata.entityId when the action records that key. This does not also match IDs stored under other keys such as metadata.id.',
			},
			entityIdentifier: {
				$ref: 'StringComparator',
				description:
					"Compares metadata.entityIdentifier when the action records that key, such as a resource's human-readable identifier. This is separate from metadata.entityId.",
			},
			entityType: {
				$ref: 'StringComparator',
				description:
					'Compares metadata.entityType when the action records that key. Available values depend on the audit event type.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			ip: {
				$ref: 'StringComparator',
				description: 'Comparator for the IP address.',
			},
			or: {
				type: 'array',
				items: { $ref: 'AuditEntryFilter' },
				description:
					'Audit-event filters where at least one must match. An empty list adds no constraint.',
			},
			type: {
				$ref: 'StringComparator',
				description:
					'Compares the audit action identifier. Query auditEntryTypes for supported identifiers and their descriptions.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters audit events by action type, actor, request IP or country, and selected event metadata. Metadata filters match only events that recorded those particular keys; they do not search every resource mentioned by an event.',
	}),
	AuditEntryType: () => ({
		type: 'object',
		properties: {
			description: {
				type: 'string',
				description: 'Description of the audit entry type.',
			},
			type: { type: 'string', description: 'The audit entry type.' },
		},
		description: 'An audit event identifier and its meaning.',
	}),
	AuthenticationSessionResponse: () => ({
		type: 'object',
		properties: {
			browserType: {
				type: 'string',
				description: 'Detected browser type. Null when unknown.',
			},
			client: {
				type: 'string',
				description: 'Browser or desktop client name. Null when unknown.',
			},
			countryCodes: {
				type: 'array',
				items: { type: 'string' },
				description:
					"Country codes observed on requests from this session. These describe the session's recorded IP locations and may include VPN or proxy locations.",
			},
			createdAt: {
				type: 'string',
				description: 'The time at which the entity was created.',
			},
			detailedName: {
				type: 'string',
				description:
					'Detailed name of the session including version information, derived from the user agent.',
			},
			id: {
				type: 'string',
				description:
					'UUID of the sign-in session. Use this with logoutSession to revoke it.',
			},
			ip: {
				type: 'string',
				description:
					'Last recorded IP address for the session. Null when unavailable.',
			},
			isCurrentSession: {
				type: 'boolean',
				description:
					'Whether this session is the one used to make the current API request.',
			},
			lastActiveAt: {
				type: 'string',
				description:
					'Last recorded activity time. Activity is recorded periodically, so this may lag the most recent request.',
			},
			location: {
				type: 'string',
				description:
					'City, region, and country inferred from the recorded IP address. Null when unavailable.',
			},
			locationCity: {
				type: 'string',
				description:
					'City inferred from the last recorded IP address. Null when unavailable.',
			},
			locationCountry: {
				type: 'string',
				description:
					'Country inferred from the last recorded IP address. Null when unavailable.',
			},
			locationCountryCode: {
				type: 'string',
				description:
					'Country code inferred from the last recorded IP address. Null when unavailable.',
			},
			locationRegionCode: {
				type: 'string',
				description:
					'Region inferred from the last recorded IP address. Null when unavailable.',
			},
			name: {
				type: 'string',
				description:
					'Display name inferred from the client and operating system, such as a browser on a named OS or Linear iOS. Uses an unknown-device label when there is not enough request information.',
			},
			operatingSystem: {
				type: 'string',
				description:
					'Operating system inferred from the User-Agent header. Null when unknown.',
			},
			service: { type: 'string', description: 'Service used for logging in.' },
			type: {
				$ref: 'AuthenticationSessionType',
				description: 'Type of application used to authenticate.',
			},
			updatedAt: {
				type: 'string',
				description: 'Time when the session details were last saved.',
			},
			userAgent: {
				type: 'string',
				description: 'Last recorded User-Agent header. Null when unavailable.',
			},
		},
		description:
			"A sign-in session for the authenticated account, with device details and the most recently recorded location and activity. Location is inferred from request IP information, and activity timestamps may lag the latest request. Use isCurrentSession to distinguish this request's session and id with logoutSession to revoke one.",
	}),
	AuthenticationSessionType: () => ({
		type: 'string',
		enum: ['android', 'desktop', 'ios', 'web'],
		description:
			'Application used for the session: web browser, desktop, iOS, or Android.',
	}),
	BooleanComparator: () => ({
		type: 'object',
		properties: {
			eq: { type: 'boolean', description: 'Matches this boolean value.' },
			neq: {
				type: 'boolean',
				description: 'Matches the opposite boolean value.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a boolean field. Use `{ eq: true }` to require it to be enabled, or `{ eq: false }` to require it to be disabled. A missing value does not match either condition.',
	}),
	CandidateRepository: () => ({
		type: 'object',
		properties: {
			hostname: {
				type: 'string',
				description:
					"Hostname of the Git service (e.g., 'github.com', 'github.company.com').",
			},
			repositoryFullName: {
				type: 'string',
				description:
					"The full name of the repository in owner/name format (e.g., 'acme/backend').",
			},
		},
		required: ['hostname', 'repositoryFullName'],
		additionalProperties: false,
		description:
			'A candidate code repository to consider when generating repository suggestions for an issue.',
	}),
	CodingSessionsDisabledReason: () => ({
		type: 'string',
		enum: [
			'APP_NOT_TRUSTED',
			'CODING_SESSIONS_DISABLED',
			'TRUSTED_EXTERNAL_SOURCES_UNAVAILABLE',
		],
		description:
			'A reason the workspace cannot trust content from the authenticated OAuth application for Coding Sessions.',
	}),
	Comment: () => ({
		type: 'object',
		properties: {
			agentSession: {
				$ref: 'AgentSessionSummary',
				description:
					'The earliest agent session associated with this comment. Null if none exists.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			body: {
				type: 'string',
				description:
					'The comment’s content as Markdown. This is the message text; quotedText, when present, identifies the separate passage being discussed.',
			},
			botActor: {
				$ref: 'ActorBotSummary',
				description:
					'The bot credited with the comment. Null when a Linear user is credited instead.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			documentContent: {
				$ref: 'DocumentContentSummary',
				description:
					'The document content that the comment is associated with. Null if the comment belongs to a different parent entity type. Used for inline comments on documents.',
			},
			documentContentId: {
				type: 'string',
				description:
					'The ID of the document content that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			editedAt: {
				type: 'string',
				description:
					'The time the comment was last edited by its author. Null if the comment has not been edited since creation.',
			},
			externalThread: {
				$ref: 'SyncedExternalThreadSummary',
				description:
					'The external discussion synced with this root comment. Null for replies and unsynced comments.',
			},
			externalUser: {
				$ref: 'ExternalUserSummary',
				description:
					'The external user who wrote the comment, when the comment was created through an integration such as Slack or Intercom. Null for comments created by workspace users.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiative: {
				$ref: 'InitiativeSummary',
				description:
					'The initiative that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			initiativeId: {
				type: 'string',
				description:
					'The ID of the initiative that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			initiativeUpdate: {
				$ref: 'InitiativeUpdateSummary',
				description:
					'The initiative update that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			initiativeUpdateId: {
				type: 'string',
				description:
					'The ID of the initiative update that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			issue: {
				$ref: 'IssueSummary',
				description:
					'The issue that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			issueId: {
				type: 'string',
				description:
					'The ID of the issue that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			onBehalfOf: {
				$ref: 'UserSummary',
				description:
					"The user on whose behalf the comment was created, such as when an agent posts for a user. This attribution is separate from the comment's author. Null when no user is attributed or the attributed user is archived or inaccessible.",
			},
			parent: {
				$ref: 'CommentSummary',
				description:
					'The root comment of this reply’s thread. Null for a root comment.',
			},
			parentId: {
				type: 'string',
				description:
					'UUID of the root comment of this reply’s thread. Null for a root comment.',
			},
			project: {
				$ref: 'ProjectSummary',
				description:
					'The project that the comment is associated with. Used for project-level discussion threads. Null if the comment belongs to a different parent entity type.',
			},
			projectId: {
				type: 'string',
				description:
					'The ID of the project that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			projectUpdate: {
				$ref: 'ProjectUpdateSummary',
				description:
					'The project update that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			projectUpdateId: {
				type: 'string',
				description:
					'The ID of the project update that the comment is associated with. Null if the comment belongs to a different parent entity type.',
			},
			quotedText: {
				type: 'string',
				description:
					'The text that this comment references, used for inline comments on documents or issue descriptions. Null for standard comments that do not quote specific text.',
			},
			reactionData: {
				description:
					'Emoji reactions grouped by emoji type, including the individual reaction IDs and user information. Use reactions when you need the full Reaction objects, for example to remove a specific reaction.',
			},
			reactions: {
				type: 'array',
				items: { $ref: 'ReactionSummary' },
				description: 'Reactions associated with the comment.',
			},
			resolvedAt: {
				type: 'string',
				description:
					'The time this root comment’s thread was marked resolved. Null for an unresolved thread and for replies. A resolved thread does not need to have a resolvingComment.',
			},
			resolvingComment: {
				$ref: 'CommentSummary',
				description:
					'The reply selected as the resolution. Null if no resolving reply was selected, even when the thread is resolved.',
			},
			resolvingCommentId: {
				type: 'string',
				description:
					'UUID of the reply selected as the resolution. Null if none was selected.',
			},
			resolvingUser: {
				$ref: 'UserSummary',
				description:
					'The user who resolved the thread. Null if unresolved, this is a reply, or the user was deleted.',
			},
			syncedWith: {
				type: 'array',
				items: { $ref: 'ExternalEntityInfoSummary' },
				description: 'The external services the comment is synced with.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					'The URL that opens the comment in Linear, including its comment anchor. The viewer must still have access to the resource containing the comment.',
			},
			user: {
				$ref: 'UserSummary',
				description:
					'The Linear user who wrote the comment. Null if no user is recorded or the account was deleted.',
			},
		},
		description:
			'A message in a discussion on an issue, document, project, initiative, or update. A thread consists of a root comment and replies whose parent points to that root. Resolution belongs to the root comment; replies do not form additional nested threads.',
	}),
	CommentCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CommentCollectionFilter' },
				description:
					'Collection conditions that must all match. Different some branches can be satisfied by different comments.',
			},
			body: {
				$ref: 'StringComparator',
				description:
					'Conditions on the stored comment body text. This filters the comment itself, not its quoted text or replies.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			documentContent: {
				$ref: 'NullableDocumentContentFilter',
				description:
					'Conditions on the rich-text content being discussed, such as a document body or issue description. Use its issue or document filter to choose the enclosing resource.',
			},
			every: {
				$ref: 'CommentFilter',
				description:
					'Requires at least one related comment and requires every related comment to match these conditions. Use length: { eq: 0 } to find an empty collection.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			initiative: {
				$ref: 'NullableInitiativeFilter',
				description: "Filters that the comment's initiative must satisfy.",
			},
			initiativeUpdate: {
				$ref: 'NullableInitiativeUpdateFilter',
				description:
					'Conditions on the initiative update being discussed. Use null: false to select comments on initiative updates.',
			},
			issue: {
				$ref: 'NullableIssueFilter',
				description:
					'Conditions on the issue directly associated with the comment. Use documentContent to filter comments attached to an issue’s description content instead.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the total number of related comments, independent of some or every. Use eq: 0 to find an empty collection.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description:
					'Conditions on customer requests linked to the comment. Use some to require a matching request or length to count linked requests.',
			},
			or: {
				type: 'array',
				items: { $ref: 'CommentCollectionFilter' },
				description:
					'Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition.',
			},
			parent: {
				$ref: 'NullableCommentFilter',
				description:
					'Conditions on the thread’s root comment. Use null: true to return root comments, or null: false to return replies. An ID condition selects replies in one thread.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description: "Filters that the comment's project must satisfy.",
			},
			projectUpdate: {
				$ref: 'NullableProjectUpdateFilter',
				description:
					'Conditions on the project update being discussed. Use null: false to select comments on project updates.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description:
					'Conditions on the comment’s emoji reactions. Use some with an emoji condition to find comments that received that reaction, or length to test the total reaction count.',
			},
			some: {
				$ref: 'CommentFilter',
				description:
					'Requires at least one related comment to match these conditions. An empty collection does not match.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description:
					'Conditions on the user recorded as the comment’s author. This does not match an app’s separate display attribution.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on a collection of comments. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct comment fields act as some only when no and, or, some, every, or length clause is supplied.',
	}),
	CommentConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Comment' },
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
	CommentFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CommentFilter' },
				description:
					'Conditions that the comment must all match. These are combined with the other fields in this filter.',
			},
			body: {
				$ref: 'StringComparator',
				description:
					'Conditions on the stored comment body text. This filters the comment itself, not its quoted text or replies.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			documentContent: {
				$ref: 'NullableDocumentContentFilter',
				description:
					'Conditions on the rich-text content being discussed, such as a document body or issue description. Use its issue or document filter to choose the enclosing resource.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			initiative: {
				$ref: 'NullableInitiativeFilter',
				description: "Filters that the comment's initiative must satisfy.",
			},
			initiativeUpdate: {
				$ref: 'NullableInitiativeUpdateFilter',
				description:
					'Conditions on the initiative update being discussed. Use null: false to select comments on initiative updates.',
			},
			issue: {
				$ref: 'NullableIssueFilter',
				description:
					'Conditions on the issue directly associated with the comment. Use documentContent to filter comments attached to an issue’s description content instead.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description:
					'Conditions on customer requests linked to the comment. Use some to require a matching request or length to count linked requests.',
			},
			or: {
				type: 'array',
				items: { $ref: 'CommentFilter' },
				description:
					'Alternative conditions; the comment must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			parent: {
				$ref: 'NullableCommentFilter',
				description:
					'Conditions on the thread’s root comment. Use null: true to return root comments, or null: false to return replies. An ID condition selects replies in one thread.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description: "Filters that the comment's project must satisfy.",
			},
			projectUpdate: {
				$ref: 'NullableProjectUpdateFilter',
				description:
					'Conditions on the project update being discussed. Use null: false to select comments on project updates.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description:
					'Conditions on the comment’s emoji reactions. Use some with an emoji condition to find comments that received that reaction, or length to test the total reaction count.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description:
					'Conditions on the user recorded as the comment’s author. This does not match an app’s separate display attribution.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select comments. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	CommentPayload: () => ({
		type: 'object',
		properties: {
			comment: {
				$ref: 'Comment',
				description: 'The comment that was created or updated.',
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
		description: 'The result of a comment mutation.',
	}),
	CommentSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A message in a discussion on an issue, document, project, initiative, or update. A thread consists of a root comment and replies whose parent points to that root. Resolution belongs to the root comment; replies do not form additional nested threads.',
	}),
	ContactCreateInput: () => ({
		type: 'object',
		properties: {
			browser: {
				type: 'string',
				description:
					"The user's browser name and version (e.g., 'Chrome 120').",
			},
			clientVersion: {
				type: 'string',
				description:
					'The version of the Linear client application the user is running.',
			},
			device: {
				type: 'string',
				description: "The user's device type or model information.",
			},
			disappointmentRating: {
				type: 'integer',
				description:
					'How disappointed the user would be if they could no longer use Linear. Scale: 0 = not disappointed, 1 = somewhat disappointed, 2 = very disappointed, 3 = extremely disappointed.',
			},
			message: {
				type: 'string',
				description: 'The feedback or support message submitted by the user.',
			},
			operatingSystem: {
				type: 'string',
				description:
					"The user's operating system name and version (e.g., 'macOS 14.0').",
			},
			type: {
				type: 'string',
				description:
					'Message category: support, question, feedback, sales, exitSurvey, mobilePreorder, or lead. prioritySupport is deprecated.',
			},
		},
		required: ['message', 'type'],
		additionalProperties: false,
		description:
			'A message to Linear support from the authenticated user. Choose a message category and provide the message itself. Optional device, browser, and client details help support understand the context.',
	}),
	ContactPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Return type for contact mutations.',
	}),
	ContentComparator: () => ({
		type: 'object',
		properties: {
			contains: {
				type: 'string',
				description: '[Internal] Contains constraint.',
			},
			notContains: {
				type: 'string',
				description: '[Internal] Not-contains constraint.',
			},
		},
		additionalProperties: false,
		description: '[Internal] Comparator for content.',
	}),
	ContextViewType: () => ({
		type: 'string',
		enum: ['activeCycle', 'activeIssues', 'backlog', 'triage', 'upcomingCycle'],
		description: 'A built-in team view used by notification subscriptions.',
	}),
	CreateCsvExportReportPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'Result of queuing a workspace CSV export. Success confirms scheduling; the download link is sent by email when ready.',
	}),
	CustomView: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			color: {
				type: 'string',
				description: 'The hex color code of the custom view icon.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description: 'The user who originally created the custom view.',
			},
			description: {
				type: 'string',
				description: 'The description of the custom view.',
			},
			feedItemFilterData: {
				description:
					'The filter applied to feed items in the custom view. When set, this view displays feed items (updates) instead of issues.',
			},
			filterData: {
				description:
					'The saved issue filter used when modelName is Issue. This selects matching issues; layout, grouping, and ordering are stored in view preferences rather than this filter.',
			},
			filterTimezone: {
				type: 'string',
				description:
					'[Internal] The timezone captured when the view was created. Missing values use UTC.',
			},
			icon: {
				type: 'string',
				description:
					'The icon of the custom view. Can be an emoji or a decorative icon identifier.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiativeFilterData: {
				description:
					'The filter applied to initiatives in the custom view. When set, this view displays initiatives instead of issues.',
			},
			modelName: {
				type: 'string',
				description:
					'The entity type this view displays. Determined by which filter is set: "Project" if projectFilterData is set, "Initiative" if initiativeFilterData is set, "FeedItem" if feedItemFilterData is set, or "Issue" by default.',
			},
			name: {
				type: 'string',
				description:
					'The name of the custom view, displayed in the sidebar and navigation.',
			},
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace of the custom view.',
			},
			organizationViewPreferences: {
				$ref: 'ViewPreferencesSummary',
				description:
					'The workspace’s saved default display settings for this view, or null if none exist. Personal overrides take precedence; use viewPreferencesValues for the effective settings for you.',
			},
			owner: {
				$ref: 'UserSummary',
				description:
					'The user who owns the custom view. For personal views, only the owner can see and edit the view.',
			},
			projectFilterData: {
				description:
					'The saved project filter. When present, this view displays projects and modelName is Project, taking precedence over the initiative and update filters.',
			},
			shared: {
				type: 'boolean',
				description:
					'Whether the view is shared rather than personal. Sharing makes the view available to people in its scope; it does not grant access to issues, projects, or other items they could not otherwise see.',
			},
			slugId: {
				type: 'string',
				description: 'Short ID used in the view’s URL. Generated on creation.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team the view belongs to. Null for views without a team scope, or when you cannot access the associated team.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			updatedBy: {
				$ref: 'UserSummary',
				description:
					"The user who last updated the custom view. Null if the updater's account has been deleted.",
			},
			userViewPreferences: {
				$ref: 'ViewPreferencesSummary',
				description:
					'Your saved display overrides for this view, or null if you have none. These are the stored overrides; use viewPreferencesValues to read the effective settings after defaults are applied.',
			},
			viewPreferencesValues: {
				$ref: 'ViewPreferencesValuesSummary',
				description:
					'The display settings that apply to you after combining system defaults, workspace defaults, and your personal overrides. Use this for rendering a view; the separate preferences fields expose the stored records you can edit.',
			},
		},
		description:
			'A saved set of filters for issues, projects, initiatives, or updates. A view can be personal or shared and can be placed in a team, project, or initiative. Its filters choose the matching items; separate view preferences control how those items are grouped, sorted, and displayed.',
	}),
	CustomViewConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'CustomViewListItem' },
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
	CustomViewCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description: 'Hex color for the view’s icon, such as #5E6AD2.',
			},
			description: {
				type: 'string',
				description: 'The description of the custom view.',
			},
			feedItemFilterData: {
				$ref: 'FeedItemFilter',
				description:
					'Filter for a view of updates. Sets the view’s modelName to FeedItem when no project or initiative filter is set.',
			},
			filterData: {
				$ref: 'IssueFilter',
				description:
					'The criteria for an issue view. Use the same IssueFilter structure accepted by the issues query. Omit it for an unfiltered issue view within the view’s scope.',
			},
			icon: {
				type: 'string',
				description: 'Emoji name or decorative icon identifier for the view.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			initiativeFilterData: {
				$ref: 'InitiativeFilter',
				description:
					'[ALPHA] Filter for a view of initiatives. Sets the view’s modelName to Initiative when no project filter is set.',
			},
			initiativeId: {
				type: 'string',
				description: 'UUID of the initiative to place the view in.',
			},
			name: { type: 'string', description: 'The name of the custom view.' },
			ownerId: {
				type: 'string',
				description:
					'UUID of the owner. Must be the current user; defaults to the current user.',
			},
			projectFilterData: {
				$ref: 'ProjectFilter',
				description:
					'Filter for a view of projects. Sets the view’s modelName to Project.',
			},
			projectId: {
				type: 'string',
				description: 'UUID of the project to place the view in.',
			},
			shared: {
				type: 'boolean',
				description:
					'Whether to make the view shared in its scope. Defaults to false for a personal view. Sharing the view does not change access to the items it contains.',
			},
			teamId: {
				type: 'string',
				description: 'UUID of the team to place the view in.',
			},
		},
		required: ['name'],
		additionalProperties: false,
		description:
			'The name, scope, and filters for a saved view. The current user owns the new view, which is personal unless shared is true. Choose the filter field for the kind of items you want to show; an issue view with no filter matches all issues in its scope that the viewer can access.',
	}),
	CustomViewCreatedAtSort: () => ({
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
		description: 'Custom view creation date sorting options.',
	}),
	CustomViewFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CustomViewFilter' },
				description:
					'Conditions that the saved view must all match. These are combined with the other fields in this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'UserFilter',
				description: 'Conditions on the user who created the saved view.',
			},
			hasFacet: {
				type: 'boolean',
				description: 'Filter based on whether the custom view has a facet.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			modelName: {
				$ref: 'StringComparator',
				description:
					'Conditions on the kind of items the view displays: Issue, Project, Initiative, or FeedItem. This is derived from the saved filter configuration, not the view’s name.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Conditions on the saved view’s name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'CustomViewFilter' },
				description:
					'Alternative conditions; the saved view must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			shared: {
				$ref: 'BooleanComparator',
				description:
					'Whether the saved view is shared with others. Sharing the view does not grant access to its underlying issues or projects.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the team associated with the view. Use null: true for views without a team; these may still belong to a project or initiative.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select saved views. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	CustomViewHasSubscribersPayload: () => ({
		type: 'object',
		properties: {
			hasSubscribers: {
				type: 'boolean',
				description: 'Whether the custom view has subscribers.',
			},
		},
		description: 'The result of a custom view subscribers check.',
	}),
	CustomViewListItem: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			color: {
				type: 'string',
				description: 'The hex color code of the custom view icon.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description: 'The user who originally created the custom view.',
			},
			description: {
				type: 'string',
				description: 'The description of the custom view.',
			},
			feedItemFilterData: {
				description:
					'The filter applied to feed items in the custom view. When set, this view displays feed items (updates) instead of issues.',
			},
			filterData: {
				description:
					'The saved issue filter used when modelName is Issue. This selects matching issues; layout, grouping, and ordering are stored in view preferences rather than this filter.',
			},
			filterTimezone: {
				type: 'string',
				description:
					'[Internal] The timezone captured when the view was created. Missing values use UTC.',
			},
			icon: {
				type: 'string',
				description:
					'The icon of the custom view. Can be an emoji or a decorative icon identifier.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiativeFilterData: {
				description:
					'The filter applied to initiatives in the custom view. When set, this view displays initiatives instead of issues.',
			},
			modelName: {
				type: 'string',
				description:
					'The entity type this view displays. Determined by which filter is set: "Project" if projectFilterData is set, "Initiative" if initiativeFilterData is set, "FeedItem" if feedItemFilterData is set, or "Issue" by default.',
			},
			name: {
				type: 'string',
				description:
					'The name of the custom view, displayed in the sidebar and navigation.',
			},
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace of the custom view.',
			},
			organizationViewPreferences: {
				$ref: 'ViewPreferencesSummary',
				description:
					'The workspace’s saved default display settings for this view, or null if none exist. Personal overrides take precedence; use viewPreferencesValues for the effective settings for you.',
			},
			owner: {
				$ref: 'UserSummary',
				description:
					'The user who owns the custom view. For personal views, only the owner can see and edit the view.',
			},
			projectFilterData: {
				description:
					'The saved project filter. When present, this view displays projects and modelName is Project, taking precedence over the initiative and update filters.',
			},
			shared: {
				type: 'boolean',
				description:
					'Whether the view is shared rather than personal. Sharing makes the view available to people in its scope; it does not grant access to issues, projects, or other items they could not otherwise see.',
			},
			slugId: {
				type: 'string',
				description: 'Short ID used in the view’s URL. Generated on creation.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team the view belongs to. Null for views without a team scope, or when you cannot access the associated team.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			updatedBy: {
				$ref: 'UserSummary',
				description:
					"The user who last updated the custom view. Null if the updater's account has been deleted.",
			},
			userViewPreferences: {
				$ref: 'ViewPreferencesSummary',
				description:
					'Your saved display overrides for this view, or null if you have none. These are the stored overrides; use viewPreferencesValues to read the effective settings after defaults are applied.',
			},
		},
		description:
			'A saved set of filters for issues, projects, initiatives, or updates. A view can be personal or shared and can be placed in a team, project, or initiative. Its filters choose the matching items; separate view preferences control how those items are grouped, sorted, and displayed.',
	}),
	CustomViewNameSort: () => ({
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
		description: 'Custom view name sorting options.',
	}),
	CustomViewPayload: () => ({
		type: 'object',
		properties: {
			customView: {
				$ref: 'CustomView',
				description: 'The custom view that was created or updated.',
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
		description: 'The result of a custom view mutation.',
	}),
	CustomViewSharedSort: () => ({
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
		description:
			'Custom view shared status sorting options. Ascending order puts shared views last.',
	}),
	CustomViewSortInput: () => ({
		type: 'object',
		properties: {
			createdAt: {
				$ref: 'CustomViewCreatedAtSort',
				description: 'Sorts by creation time. Defaults to newest first.',
			},
			name: {
				$ref: 'CustomViewNameSort',
				description: 'Sorts by view name. Defaults to ascending order.',
			},
			shared: {
				$ref: 'CustomViewSharedSort',
				description:
					'Sorts by whether the view is shared. Defaults to personal views first.',
			},
			updatedAt: {
				$ref: 'CustomViewUpdatedAtSort',
				description:
					'Sorts by last meaningful update time. Defaults to newest first.',
			},
		},
		additionalProperties: false,
		description:
			'Sorts views by a single property. Supply exactly one sort option per entry.',
	}),
	CustomViewSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: {
				type: 'string',
				description:
					'The name of the custom view, displayed in the sidebar and navigation.',
			},
		},
		description:
			'A saved set of filters for issues, projects, initiatives, or updates. A view can be personal or shared and can be placed in a team, project, or initiative. Its filters choose the matching items; separate view preferences control how those items are grouped, sorted, and displayed.',
	}),
	CustomViewUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					'Hex color for the view’s icon, such as #5E6AD2. Null clears the color.',
			},
			description: {
				type: 'string',
				description: 'The description of the custom view.',
			},
			feedItemFilterData: {
				$ref: 'FeedItemFilter',
				description:
					'The complete replacement update filter. Used when no project or initiative filter is set. Pass null to remove it, or omit the field to keep it.',
			},
			filterData: {
				$ref: 'IssueFilter',
				description:
					'The complete replacement issue filter. Send an empty object to remove issue-filter conditions, or omit it to keep the current filter. It is used only when the view’s modelName is Issue.',
			},
			icon: {
				type: 'string',
				description:
					'Emoji name or decorative icon identifier for the view. Null clears the icon.',
			},
			initiativeFilterData: {
				$ref: 'InitiativeFilter',
				description:
					'[ALPHA] The complete replacement initiative filter. Used when no project filter is set. Pass null to remove it, or omit the field to keep it.',
			},
			name: { type: 'string', description: 'The name of the custom view.' },
			ownerId: {
				type: 'string',
				description:
					'UUID of the workspace user who will own the view. Transferring a personal view can remove your access to it; omit this field to keep its current owner.',
			},
			projectFilterData: {
				$ref: 'ProjectFilter',
				description:
					'The complete replacement project filter. A non-null value makes this a project view and takes precedence over initiative and update filters. Pass null to remove it, or omit the field to keep it.',
			},
			shared: {
				type: 'boolean',
				description:
					'Whether to share the view with people who can access its team, project, initiative, or workspace scope. False makes it personal to the owner. Views used in some pinned tabs cannot be made personal.',
			},
			teamId: {
				type: 'string',
				description:
					'UUID of the team to place the view in. Null removes the team scope.',
			},
		},
		additionalProperties: false,
		description:
			'The changes to a saved view’s name, appearance, scope, or filters. Omitted fields keep their values. Each supplied filter object replaces that saved filter rather than merging individual conditions.',
	}),
	CustomViewUpdatedAtSort: () => ({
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
		description: 'Custom view update date sorting options.',
	}),
	Customer: () => ({
		type: 'object',
		properties: {
			approximateNeedCount: {
				type: 'number',
				description:
					'An approximate count of the customer’s distinct requests, counting multiple needs for the same issue or project once. The count is updated separately and may lag recent changes; use needs to inspect the individual records.',
			},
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
			domains: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Business email domains used to match requests to this customer. Domains must be unique across customers in the workspace, including archived customers; public email domains are not allowed.',
			},
			externalIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Customer identifiers in external systems. Each ID must be unique across customers in the workspace, including archived customers.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			integration: {
				$ref: 'IntegrationSummary',
				description:
					"The integration that manages this customer's data (e.g., Intercom, Salesforce). Null if the customer is not managed by any data source integration.",
			},
			logoUrl: {
				type: 'string',
				description:
					"URL of the customer's logo image. Null if no logo has been uploaded.",
			},
			mainSourceId: {
				type: 'string',
				description:
					'The external ID selected as the primary data source. When set, it must be in externalIds. Null when no primary source has been selected.',
			},
			name: {
				type: 'string',
				description: 'The display name of the customer organization.',
			},
			needs: {
				type: 'array',
				items: { $ref: 'CustomerNeedSummary' },
				description:
					'The list of customer needs (product requests and feedback) associated with this customer.',
			},
			owner: {
				$ref: 'UserSummary',
				description:
					'The workspace member assigned as the owner of this customer. Null if no owner has been assigned. App users cannot be set as customer owners.',
			},
			revenue: {
				type: 'integer',
				description:
					'Annual revenue in whole units of the workspace’s configured revenue currency. Null if not provided; the value remains annual when the UI displays monthly revenue.',
			},
			size: {
				type: 'number',
				description:
					'The number of employees or seats at the customer organization. Null if size data has not been provided. May be synced from an external data source such as a CRM integration.',
			},
			slackChannelId: {
				type: 'string',
				description:
					'The ID of the Slack channel linked to this customer for communication. Null if no Slack channel has been associated. Must be unique across all customers in the workspace.',
			},
			slugId: {
				type: 'string',
				description:
					'A unique, human-readable URL slug for the customer. Automatically generated and used in customer page URLs.',
			},
			status: {
				$ref: 'CustomerStatusSummary',
				description:
					'The current lifecycle status of the customer. Defaults to the first status by position when a customer is created without an explicit status.',
			},
			tier: {
				$ref: 'CustomerTierSummary',
				description:
					'The workspace-defined customer tier used for prioritization. Null if no tier has been assigned.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					"The URL of the customer's page in the Linear application.",
			},
		},
		description:
			'A customer company whose requests help you prioritize work. Customer needs link its feedback to issues or projects, while status, tier, revenue, and size describe the account. Domains and external IDs match incoming requests and integration records to the same customer.',
	}),
	CustomerConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Customer' },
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
	CustomerCreateInput: () => ({
		type: 'object',
		properties: {
			domains: {
				type: 'array',
				items: { type: 'string' },
				description:
					"The email domains associated with this customer (e.g., 'acme.com'). Public email domains are not allowed. Defaults to an empty array.",
			},
			externalIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'External-system customer IDs, unique across customers in the workspace, including archived customers. Defaults to an empty array.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			logoUrl: {
				type: 'string',
				description: "The URL of the customer's logo image.",
			},
			mainSourceId: {
				type: 'string',
				description:
					'The external ID to select as the primary data source. Must be one of the values provided in externalIds.',
			},
			name: {
				type: 'string',
				description: 'The display name of the customer organization.',
			},
			ownerId: {
				type: 'string',
				description:
					'The customer owner’s user UUID. Application accounts cannot own customers.',
			},
			revenue: {
				type: 'integer',
				description:
					'Annual revenue in whole units of the workspace’s configured revenue currency. Must be a nonnegative integer.',
			},
			size: {
				type: 'integer',
				description:
					'The size of the customer organization (e.g., number of employees).',
			},
			slackChannelId: {
				type: 'string',
				description: 'The ID of the Slack channel to link to this customer.',
			},
			statusId: {
				type: 'string',
				description:
					'Customer status UUID. Defaults to the first status by position.',
			},
			tierId: {
				type: 'string',
				description: 'The identifier of the customer tier to assign.',
			},
		},
		required: ['name'],
		additionalProperties: false,
		description:
			'The account details for a new customer. Provide its name, and optionally business domains or external-system IDs for matching requests. Domains and external IDs must be unique across customers in the workspace, including archived customers.',
	}),
	CustomerCreatedAtSort: () => ({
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
		description: 'Customer creation date sorting options.',
	}),
	CustomerFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CustomerFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			domains: {
				$ref: 'StringArrayComparator',
				description: "Comparator for the customer's domains.",
			},
			externalIds: {
				$ref: 'StringArrayComparator',
				description: "Comparator for the customer's external IDs.",
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer name.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description: "Filters that the customer's needs must satisfy.",
			},
			or: {
				type: 'array',
				items: { $ref: 'CustomerFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			owner: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the customer owner must satisfy.',
			},
			revenue: {
				$ref: 'NumberComparator',
				description: 'Comparator for the customer generated revenue.',
			},
			size: {
				$ref: 'NumberComparator',
				description: 'Comparator for the customer size.',
			},
			slackChannelId: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer slack channel ID.',
			},
			status: {
				$ref: 'CustomerStatusFilter',
				description: "Filters that the customer's status must satisfy.",
			},
			tier: {
				$ref: 'CustomerTierFilter',
				description: "Filters that the customer's tier must satisfy.",
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters customers by name, domains, owner, customer needs, revenue, size, status, or tier. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	CustomerNeed: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			attachment: {
				$ref: 'AttachmentSummary',
				description:
					'The issue attachment linked to this need. Populated when the need originates from an intake source (e.g., Slack, Intercom) or when a URL is manually provided. Provides a link back to the original source of the customer feedback. Mutually exclusive with projectAttachment.',
			},
			body: {
				type: 'string',
				description:
					'Manually supplied feedback in Markdown. Null if no body was set; content also includes feedback extracted from the source attachment.',
			},
			comment: {
				$ref: 'CommentSummary',
				description:
					'An optional comment providing additional context for this need. Null if the need was not created from or associated with a specific comment.',
			},
			content: {
				type: 'string',
				description:
					'The effective Markdown content shown for this customer need. Returns the manually stored body when present, otherwise falls back to content extracted from the source attachment. Null if no content is available.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					'The user recorded as the creator of this customer request. Null if no creator was recorded or the user was deleted.',
			},
			customer: {
				$ref: 'CustomerSummary',
				description:
					'The customer organization this need belongs to. Null if the need has not yet been associated with a customer.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			issue: {
				$ref: 'IssueSummary',
				description:
					'The issue linked to this request. Null for requests linked directly to a project or another source.',
			},
			originalIssue: {
				$ref: 'IssueSummary',
				description:
					'The original issue recorded when this request moved during an issue merge. Moving the request explicitly with customerNeedUpdate clears this reference. Null when no original issue is recorded or that issue was deleted.',
			},
			priority: {
				type: 'number',
				description:
					'Whether the customer need is important or not. 0 = Not important, 1 = Important.',
			},
			project: {
				$ref: 'ProjectSummary',
				description:
					'The project linked to this request, either directly or through its issue. Null if no project is associated.',
			},
			projectAttachment: {
				$ref: 'ProjectAttachmentSummary',
				description:
					'The project attachment linked to this need. Populated when the need originates from an intake source or when a URL is manually provided for a project-level need. Provides a link back to the original source of the customer feedback. Mutually exclusive with attachment.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					'The URL of the source attachment linked to this need, if any. Returns the URL from either the issue attachment or project attachment. Null if the need has no attached source.',
			},
		},
		description:
			'A request or piece of feedback optionally associated with a customer and linked to work. It can include a written message, priority, and an attachment pointing to the original conversation. Multiple needs can connect the same customer to the same work, preserving each source of feedback.',
	}),
	CustomerNeedArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'CustomerNeed',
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
	CustomerNeedCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CustomerNeedCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			comment: {
				$ref: 'NullableCommentFilter',
				description: "Filters that the need's comment must satisfy.",
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			customer: {
				$ref: 'NullableCustomerFilter',
				description: "Filters that the need's customer must satisfy.",
			},
			every: {
				$ref: 'CustomerNeedFilter',
				description: 'Filters that needs to be matched by all customer needs.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			issue: {
				$ref: 'NullableIssueFilter',
				description:
					'Conditions on the issue linked to the need. Use { null: true } for needs without an issue.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection.',
			},
			or: {
				type: 'array',
				items: { $ref: 'CustomerNeedCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			priority: {
				$ref: 'NumberComparator',
				description:
					'The need’s importance: 0 for Not important or 1 for Important.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description:
					'Conditions on the project linked to the need. Use { null: true } for needs without a project.',
			},
			some: {
				$ref: 'CustomerNeedFilter',
				description: 'Filters that needs to be matched by some customer needs.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of customer needs. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	CustomerNeedConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'CustomerNeed' },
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
	CustomerNeedCreateFromAttachmentInput: () => ({
		type: 'object',
		properties: {
			attachmentId: {
				type: 'string',
				description:
					'The UUID of the existing issue attachment to create a customer need from.',
			},
		},
		required: ['attachmentId'],
		additionalProperties: false,
		description:
			'Input for creating a customer need from an existing issue attachment. If the attachment already has an archived need, it will be unarchived instead.',
	}),
	CustomerNeedCreateInput: () => ({
		type: 'object',
		properties: {
			attachmentId: {
				type: 'string',
				description:
					'The UUID of an existing attachment to associate with this need as its source.',
			},
			attachmentUrl: {
				type: 'string',
				description:
					'A URL to create an attachment from and associate with this customer need as its source.',
			},
			body: { type: 'string', description: 'The feedback in Markdown.' },
			commentId: {
				type: 'string',
				description:
					'The UUID of an existing comment to associate with this need for additional context.',
			},
			createAsUser: {
				type: 'string',
				description:
					'Create the need attributed to an external user with the provided name. This option is only available to OAuth applications creating needs in `actor=app` mode.',
			},
			createdAt: {
				type: 'string',
				description:
					'The time at which the customer need was created (e.g. if importing from another system). Must be a time in the past. If none is provided, the backend will generate the time as now.',
			},
			customerExternalId: {
				type: 'string',
				description:
					'The external system ID of the customer this need belongs to. Cannot be used together with customerId.',
			},
			customerId: {
				type: 'string',
				description:
					'The UUID of the customer this need belongs to. Cannot be used together with customerExternalId.',
			},
			displayIconUrl: {
				type: 'string',
				description:
					'Avatar URL for the external user specified in `createAsUser`. Can only be used in conjunction with `createAsUser`. This option is only available to OAuth applications creating needs in `actor=app` mode.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			issueId: {
				type: 'string',
				description: 'The optional issue UUID or identifier, such as LIN-123.',
			},
			priority: {
				type: 'number',
				description:
					'Whether the customer need is important or not. 0 = Not important, 1 = Important.',
			},
		},
		additionalProperties: false,
		description:
			'The feedback and optional customer and work links for a new request. Requests may be created without a linked issue, project, or signal when Customer Signals is enabled. You can include Markdown feedback and a source attachment, and identify the customer by either its UUID or external-system ID.',
	}),
	CustomerNeedFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CustomerNeedFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			comment: {
				$ref: 'NullableCommentFilter',
				description: "Filters that the need's comment must satisfy.",
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			customer: {
				$ref: 'NullableCustomerFilter',
				description: "Filters that the need's customer must satisfy.",
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			issue: {
				$ref: 'NullableIssueFilter',
				description:
					'Conditions on the issue linked to the need. Use { null: true } for needs without an issue.',
			},
			or: {
				type: 'array',
				items: { $ref: 'CustomerNeedFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			priority: {
				$ref: 'NumberComparator',
				description:
					'The need’s importance: 0 for Not important or 1 for Important.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description:
					'Conditions on the project linked to the need. Use { null: true } for needs without a project.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters customer needs by priority or the linked customer, issue, project, or comment. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	CustomerNeedPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			need: {
				$ref: 'CustomerNeed',
				description:
					'The customer need entity that was created or updated by the mutation.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Return type for customer need mutations.',
	}),
	CustomerNeedSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A request or piece of feedback optionally associated with a customer and linked to work. It can include a written message, priority, and an attachment pointing to the original conversation. Multiple needs can connect the same customer to the same work, preserving each source of feedback.',
	}),
	CustomerNeedUpdateInput: () => ({
		type: 'object',
		properties: {
			applyPriorityToRelatedNeeds: {
				type: 'boolean',
				description:
					'Whether to apply the supplied priority to other needs from the same customer on the same issue or project. This only has an effect when priority is also supplied. The mutation returns the additional changed needs in updatedRelatedNeeds.',
			},
			attachmentUrl: {
				type: 'string',
				description:
					'An HTTP or HTTPS URL to replace the request’s source attachment. Only manually added sources can be changed; omit this field for sources managed by an integration. For editable sources, null leaves the source unchanged; use clearAttachment to remove it.',
			},
			body: {
				type: 'string',
				description:
					'The replacement feedback in Markdown. Null clears the manually supplied body; source attachment content may still be returned by content.',
			},
			customerExternalId: {
				type: 'string',
				description:
					'The external system ID of the customer to reassign this need to. Cannot be used together with customerId.',
			},
			customerId: {
				type: 'string',
				description:
					'The UUID of the customer to reassign this need to. Cannot be used together with customerExternalId.',
			},
			id: {
				type: 'string',
				description:
					"Ignored. The mutation's id argument selects the customer need to update.",
			},
			issueId: {
				type: 'string',
				description:
					"The issue to move this need to. Accepts a UUID or issue identifier (e.g., 'LIN-123'). The need's attachment will also be moved to the target issue.",
			},
			priority: {
				type: 'number',
				description:
					'Whether the customer need is important or not. 0 = Not important, 1 = Important.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing customer request. Omit fields to keep their current values. Moving the request to another issue also moves its source attachment, and applyPriorityToRelatedNeeds can update other requests from the same customer.',
	}),
	CustomerNeedUpdatePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			need: {
				$ref: 'CustomerNeed',
				description:
					'The customer need entity that was created or updated by the mutation.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
			updatedRelatedNeeds: {
				type: 'array',
				items: { $ref: 'CustomerNeed' },
				description:
					'Additional customer needs from the same customer on the same issue/project that were updated when applyPriorityToRelatedNeeds was set.',
			},
		},
		description:
			'Return type for customer need update mutations, including any related needs that were also updated.',
	}),
	CustomerPayload: () => ({
		type: 'object',
		properties: {
			customer: {
				$ref: 'Customer',
				description:
					'The customer entity that was created or updated by the mutation.',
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
		description: 'Return type for customer mutations.',
	}),
	CustomerSortInput: () => ({
		type: 'object',
		properties: {
			approximateNeedCount: {
				$ref: 'ApproximateNeedCountSort',
				description: 'Sort by approximate customer need count',
			},
			createdAt: {
				$ref: 'CustomerCreatedAtSort',
				description: 'Sort by customer creation date',
			},
			name: { $ref: 'NameSort', description: 'Sort by name' },
			owner: { $ref: 'OwnerSort', description: 'Sort by owner name' },
			revenue: {
				$ref: 'RevenueSort',
				description: 'Sort by customer generated revenue',
			},
			size: { $ref: 'SizeSort', description: 'Sort by customer size' },
			status: {
				$ref: 'CustomerStatusSort',
				description: 'Sort by customer status',
			},
			tier: { $ref: 'TierSort', description: 'Sort by customer tier' },
		},
		additionalProperties: false,
		description: 'Customer sorting options.',
	}),
	CustomerStatus: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			color: {
				type: 'string',
				description:
					"The color of the status indicator in the UI, as a HEX string (e.g., '#ff0000').",
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			description: {
				type: 'string',
				description:
					'An optional description explaining what this status represents in the customer lifecycle.',
			},
			displayName: {
				type: 'string',
				description:
					'The user-facing display name of the status shown in the UI. Defaults to the internal name if not explicitly set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: {
				type: 'string',
				description:
					'The internal name of the status. Used as the default display name if no displayName is explicitly set.',
			},
			position: {
				type: 'number',
				description:
					"The sort position of the status in the workspace's customer lifecycle flow. Lower values appear first. Collisions are automatically resolved by redistributing positions.",
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A stage in your customer lifecycle, such as Trial, Active, or Churned. These statuses are defined for the workspace and assigned to customer records. The first status by position is the default for customers created without an explicit status.',
	}),
	CustomerStatusConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'CustomerStatus' },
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
	CustomerStatusCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					"The color of the status indicator in the UI, as a HEX string (e.g., '#ff0000').",
			},
			description: {
				type: 'string',
				description:
					'An optional description explaining what this status represents.',
			},
			displayName: {
				type: 'string',
				description:
					'The user-facing display name of the status. At least one of name or displayName must be provided.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: {
				type: 'string',
				description:
					'The internal name of the status. At least one of name or displayName must be provided.',
			},
			position: {
				type: 'number',
				description:
					"The sort position of the status in the workspace's customer lifecycle flow. If omitted or colliding, a position is automatically assigned at the end.",
			},
		},
		required: ['color'],
		additionalProperties: false,
		description:
			'The name and display details for a new customer lifecycle status. Supply at least one of name or displayName; when name is omitted, displayName is used as its name. Omit position to add the status at the end.',
	}),
	CustomerStatusFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CustomerStatusFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			color: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer status color.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			description: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer status description.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer status name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'CustomerStatusFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			position: {
				$ref: 'NumberComparator',
				description: 'Comparator for the customer status position.',
			},
			type: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer status type.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters customer statuses by name, type, display position, color, or description. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	CustomerStatusPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			status: {
				$ref: 'CustomerStatus',
				description:
					'The customer status entity that was created or updated by the mutation.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Return type for customer status mutations.',
	}),
	CustomerStatusSort: () => ({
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
		description: 'Customer status sorting options.',
	}),
	CustomerStatusSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: {
				type: 'string',
				description:
					'The internal name of the status. Used as the default display name if no displayName is explicitly set.',
			},
		},
		description:
			'A stage in your customer lifecycle, such as Trial, Active, or Churned. These statuses are defined for the workspace and assigned to customer records. The first status by position is the default for customers created without an explicit status.',
	}),
	CustomerStatusUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					'The updated color of the status indicator in the UI, as a HEX string.',
			},
			description: {
				type: 'string',
				description: 'The updated description of the status.',
			},
			displayName: {
				type: 'string',
				description: 'The updated user-facing display name of the status.',
			},
			name: {
				type: 'string',
				description: 'The updated internal name of the status.',
			},
			position: {
				type: 'number',
				description:
					"The updated sort position of the status in the workspace's customer lifecycle flow.",
			},
		},
		additionalProperties: false,
		description:
			'Changes to a customer lifecycle status. Omitted fields keep their current values. The updated name or display name must not conflict with another status.',
	}),
	CustomerSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: {
				type: 'string',
				description: 'The display name of the customer organization.',
			},
		},
		description:
			'A customer company whose requests help you prioritize work. Customer needs link its feedback to issues or projects, while status, tier, revenue, and size describe the account. Domains and external IDs match incoming requests and integration records to the same customer.',
	}),
	CustomerTier: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			color: {
				type: 'string',
				description:
					"The color of the tier indicator in the UI, as a HEX string (e.g., '#ff0000').",
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			description: {
				type: 'string',
				description:
					'An optional description explaining what this tier represents and its intended use for customer segmentation.',
			},
			displayName: {
				type: 'string',
				description:
					'The user-facing display name of the tier shown in the UI. Defaults to the internal name if not explicitly set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: {
				type: 'string',
				description:
					'The internal name of the tier. Must be unique within the workspace. Used as the default display name if no displayName is explicitly set.',
			},
			position: {
				type: 'number',
				description:
					"The sort position of the tier in the workspace's customer tier ordering. Lower values appear first. Collisions are automatically resolved by redistributing positions.",
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A workspace-defined customer segment, such as a service tier or account category. Assign tiers to customers to filter and prioritize their requests. Names identify the tiers, while position controls their display order.',
	}),
	CustomerTierConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'CustomerTier' },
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
	CustomerTierCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					"The color of the tier indicator in the UI, as a HEX string (e.g., '#ff0000').",
			},
			description: {
				type: 'string',
				description:
					'An optional description explaining what this tier represents.',
			},
			displayName: {
				type: 'string',
				description:
					'The user-facing display name of the tier. At least one of name or displayName must be provided.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: {
				type: 'string',
				description:
					'The internal name of the tier. Must be unique within the workspace. At least one of name or displayName must be provided.',
			},
			position: {
				type: 'number',
				description:
					"The sort position of the tier in the workspace's customer tier ordering. If omitted or colliding, a position is automatically assigned at the end.",
			},
		},
		required: ['color'],
		additionalProperties: false,
		description:
			'The name and display details for a customer tier. Supply at least one of name or displayName; when name is omitted, displayName is used as its name. Omit position to add the tier at the end.',
	}),
	CustomerTierFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CustomerTierFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			color: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer tier color.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			description: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer tier description.',
			},
			displayName: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer tier display name.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'CustomerTierFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			position: {
				$ref: 'NumberComparator',
				description: 'Comparator for the customer tier position.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters customer tiers by display name, position, color, or description. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	CustomerTierPayload: () => ({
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
			tier: {
				$ref: 'CustomerTier',
				description:
					'The customer tier entity that was created or updated by the mutation.',
			},
		},
		description: 'Return type for customer tier mutations.',
	}),
	CustomerTierSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: {
				type: 'string',
				description:
					'The internal name of the tier. Must be unique within the workspace. Used as the default display name if no displayName is explicitly set.',
			},
		},
		description:
			'A workspace-defined customer segment, such as a service tier or account category. Assign tiers to customers to filter and prioritize their requests. Names identify the tiers, while position controls their display order.',
	}),
	CustomerTierUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					'The updated color of the tier indicator in the UI, as a HEX string.',
			},
			description: {
				type: 'string',
				description: 'The updated description of the tier.',
			},
			displayName: {
				type: 'string',
				description: 'The updated user-facing display name of the tier.',
			},
			name: {
				type: 'string',
				description: 'The updated internal name of the tier.',
			},
			position: {
				type: 'number',
				description:
					"The updated sort position of the tier in the workspace's customer tier ordering.",
			},
		},
		additionalProperties: false,
		description:
			'Changes to a customer tier. Omitted fields keep their current values. The updated name or display name must not conflict with another tier.',
	}),
	CustomerUpdateInput: () => ({
		type: 'object',
		properties: {
			domains: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The replacement list of business email domains, such as acme.com. Use [] to remove all domains, or omit to keep them. Public email domains and domains used by another customer, including an archived customer, are not allowed.',
			},
			externalIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The replacement list of external-system customer IDs. Use [] to remove them, or omit to keep them. IDs must be unique across the workspace; if mainSourceId is set, keep that ID in this list or change or clear mainSourceId in the same request.',
			},
			logoUrl: {
				type: 'string',
				description: "The URL of the customer's logo image.",
			},
			mainSourceId: {
				type: 'string',
				description:
					'The primary external ID. Must remain in externalIds; null clears it. May also change the customer name to the source’s name.',
			},
			name: {
				type: 'string',
				description: 'The updated name of the customer.',
			},
			ownerId: {
				type: 'string',
				description:
					'The customer owner’s user UUID. Null removes the owner; application accounts cannot own customers.',
			},
			revenue: {
				type: 'integer',
				description:
					'Annual revenue in whole units of the workspace’s configured revenue currency. Null clears the value.',
			},
			size: {
				type: 'integer',
				description:
					'The size of the customer organization (e.g., number of employees).',
			},
			slackChannelId: {
				type: 'string',
				description:
					'The ID of the Slack channel to link to this customer. Set to null to unlink the current channel.',
			},
			statusId: {
				type: 'string',
				description: 'The identifier of the customer status to set.',
			},
			tierId: {
				type: 'string',
				description: 'The customer tier UUID. Null removes the tier.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing customer. Omit fields to keep their values; domains and externalIds replace their respective lists. For integration-managed customers, fields controlled by the integration are ignored, and a request with no editable fields fails.',
	}),
	CustomerUpsertInput: () => ({
		type: 'object',
		properties: {
			domains: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Business email domains used to find the customer. For an existing match, this replaces the customer’s domain list; use [] to remove the domains. Public email domains and domains assigned to another customer are not allowed.',
			},
			externalId: {
				type: 'string',
				description:
					'An external-system ID used to find the customer. Added to externalIds when creating a customer; does not add or replace externalIds on an existing match.',
			},
			id: {
				type: 'string',
				description:
					'The customer UUID to match. If no customer matches the supplied identifiers, this becomes the new customer’s UUID; omit to generate one.',
			},
			logoUrl: {
				type: 'string',
				description: "The URL of the customer's logo image.",
			},
			name: {
				type: 'string',
				description:
					'The name of the customer. Required when creating a new customer.',
			},
			ownerId: {
				type: 'string',
				description:
					'The identifier of the user to assign as the owner of the customer.',
			},
			revenue: {
				type: 'integer',
				description:
					'Annual revenue in whole units of the workspace’s configured revenue currency. Null clears the value.',
			},
			size: {
				type: 'integer',
				description:
					'The size of the customer organization (e.g., number of employees).',
			},
			slackChannelId: {
				type: 'string',
				description: 'The ID of the Slack channel to link to this customer.',
			},
			statusId: {
				type: 'string',
				description: 'The identifier of the customer status to set.',
			},
			tierId: {
				type: 'string',
				description:
					'The identifier of the customer tier to assign. Cannot be used together with tierName.',
			},
			tierName: {
				type: 'string',
				description:
					'The customer tier’s name or display name. An existing matching tier is reused; otherwise a tier is created, which requires permission to manage customer settings. Use this when importing named tiers, or use tierId to select a known tier. The two fields cannot be combined.',
			},
		},
		additionalProperties: false,
		description:
			'Identifiers and account details for finding or creating a customer. Supply matching information through id, externalId, slackChannelId, or domains. If no match is found, name is required. Updates through this input can override integration-managed fields.',
	}),
};
