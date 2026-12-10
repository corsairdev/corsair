// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearJsonSchema values; manifest.ts reads them (generated.test.ts checks every one).
export const definitionData6: Record<string, () => unknown> = {
	Webhook: () => ({
		type: 'object',
		properties: {
			allPublicTeams: {
				type: 'boolean',
				description:
					'Whether to receive events from all public teams in the workspace, including public teams created later.',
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
			creator: {
				$ref: 'UserSummary',
				description:
					'The user who created the webhook. Null if the creator is unavailable or it was created for an OAuth application.',
			},
			enabled: {
				type: 'boolean',
				description:
					'Whether the webhook is enabled. When disabled, no payloads will be delivered even if matching events occur.',
			},
			failures: {
				type: 'array',
				items: { $ref: 'WebhookFailureEventSummary' },
				description:
					'Up to 50 recorded delivery failures for this webhook in the current workspace, newest first.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			label: {
				type: 'string',
				description:
					'A human-readable label for the webhook, used for identification in the UI. Null if no label has been set.',
			},
			resourceTypes: {
				type: 'array',
				items: { type: 'string' },
				description:
					"The resource types this webhook is subscribed to (e.g., 'Issue', 'Comment', 'Project', 'Cycle'). The webhook will only receive payloads for events affecting these resource types.",
			},
			secret: {
				type: 'string',
				description:
					'The secret used to sign webhook payloads with HMAC-SHA256. Your receiver uses it to verify that a request came from Linear and that the body has not changed. Keep it private and update your receiver when rotating it. Null means the secret is unavailable on this record, as with an OAuth webhook whose signing configuration belongs to the application.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team whose events this webhook receives. Null when the subscription is not limited to one team.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					'The destination URL where webhook payloads will be sent via HTTP POST. Null for OAuth application webhooks, which use the webhook URL configured on the OAuth client instead.',
			},
		},
		description:
			'A subscription that delivers Linear events to your HTTPS endpoint as signed HTTP POST requests. resourceTypes selects the event streams, while the team settings limit which team events are included. Manually created webhooks have their own URL and signing secret; OAuth application webhooks use the application’s configuration. Verify payload signatures before processing events, and use enabled to pause delivery without deleting the subscription.',
	}),
	WebhookConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Webhook' },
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
	WebhookCreateInput: () => ({
		type: 'object',
		properties: {
			allPublicTeams: {
				type: 'boolean',
				description:
					'Receive events from every public team, including teams created later. If true, teamId is ignored.',
			},
			enabled: {
				type: 'boolean',
				description:
					'Whether matching events are delivered. Defaults to true on create.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			label: {
				type: 'string',
				description:
					'Display label, up to 64 characters. Must not contain a URL.',
			},
			resourceTypes: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Event streams to subscribe to. Accepted values are Attachment, AuditEntry, Comment, Customer, CustomerNeed, Cycle, Document, Initiative, InitiativeUpdate, Issue, IssueLabel, IssueSLA, Project, ProjectLabel, ProjectUpdate, Reaction, Release, ReleaseNote, and User. Names are case-sensitive. AuditEntry must be the only value and requires audit log permission and plan access; other streams may also require access to their feature.',
			},
			secret: {
				type: 'string',
				description:
					'Signing secret, up to 256 characters. A secret is generated when omitted on create.',
			},
			teamId: {
				type: 'string',
				description:
					'UUID of the team whose events to deliver. Required unless allPublicTeams is true.',
			},
			url: {
				type: 'string',
				description:
					'Public HTTPS endpoint that receives webhook POST requests, up to 1,000 characters.',
			},
		},
		required: ['resourceTypes', 'url'],
		additionalProperties: false,
		description:
			'The destination, event streams, and team scope for a new webhook. Provide a public HTTPS URL and at least one resource type. Choose a single teamId or set allPublicTeams to true; when allPublicTeams is true, teamId is ignored. Delivery is enabled by default, and Linear generates a signing secret if you omit one.',
	}),
	WebhookFailureEventSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description: 'The unique identifier of the entity.',
			},
		},
		description:
			'A record of a failed webhook delivery attempt. Created when a webhook payload could not be successfully delivered to the destination URL, either due to an HTTP error response or a network failure. Each failure event captures the HTTP status code (if available), the response body or error message, and a stable execution ID that is shared across retries of the same delivery.',
	}),
	WebhookPayload: () => ({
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
			webhook: {
				$ref: 'Webhook',
				description: 'The webhook entity being mutated.',
			},
		},
		description: 'The result of a webhook mutation.',
	}),
	WebhookResourceType: () => ({
		type: 'string',
		enum: [
			'AgentSessionEvent',
			'AppUserNotification',
			'Attachment',
			'Comment',
			'Customer',
			'CustomerNeed',
			'Cycle',
			'Document',
			'Initiative',
			'InitiativeUpdate',
			'Issue',
			'IssueLabel',
			'IssueSLA',
			'OAuthAuthorization',
			'PermissionChange',
			'Project',
			'ProjectLabel',
			'ProjectUpdate',
			'Reaction',
			'Release',
			'ReleaseNote',
			'User',
		],
		description:
			'A webhook event stream resource type that an OAuth application can subscribe to.',
	}),
	WebhookRotateSecretPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			secret: {
				type: 'string',
				description: 'The new webhook signing secret.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a webhook secret rotation mutation.',
	}),
	WebhookUpdateInput: () => ({
		type: 'object',
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Whether matching events are delivered. Set false to pause delivery, or omit to keep the current setting.',
			},
			label: {
				type: 'string',
				description:
					'Display label, up to 64 characters. Must not contain a URL.',
			},
			resourceTypes: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Event streams to subscribe to. Accepted values are Attachment, AuditEntry, Comment, Customer, CustomerNeed, Cycle, Document, Initiative, InitiativeUpdate, Issue, IssueLabel, IssueSLA, Project, ProjectLabel, ProjectUpdate, Reaction, Release, ReleaseNote, and User. Names are case-sensitive. AuditEntry must be the only value and requires audit log permission and plan access; other streams may also require access to their feature.',
			},
			secret: {
				type: 'string',
				description:
					'Replacement signing secret, up to 256 characters. Omit to keep the current secret. Update your receiver to verify later deliveries with the replacement.',
			},
			url: {
				type: 'string',
				description:
					'Public HTTPS endpoint that receives webhook POST requests, up to 1,000 characters.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing webhook’s destination, event streams, delivery state, or signing secret. Omitted fields keep their current values. resourceTypes replaces the whole subscription list. The team scope cannot be changed through this input; create a separate webhook when you need a different scope.',
	}),
	WorkflowDefinitionIdComparator: () => ({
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
					'Excludes every value in the list, and includes null. An empty list adds no restriction.',
			},
			null: {
				type: 'boolean',
				description:
					'Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute.',
			},
		},
		additionalProperties: false,
		description:
			'Filters the workflow that created an issue, using its workflow definition ID. This describes creation provenance, not workflows that later updated the issue. `neq` and `nin` also match issues without a workflow source; use `{ null: false }` to require one.',
	}),
	WorkflowDefinitionSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the workflow.' },
		},
		description:
			'The saved configuration for an automation, including Loops, triage rules, SLAs, release automations, and view notification subscriptions. triggerType and trigger describe what can start it; conditions and activationMode decide which events qualify; activities describe what it does. The enabled flag controls execution. Scope relations, such as team or project, determine where the workflow belongs and who can access it.',
	}),
	WorkflowState: () => ({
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
					'Status color as a hexadecimal CSS color, such as #5E6AD2.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			description: {
				type: 'string',
				description:
					'Description of when to use the status. Null if none is set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			inheritedFrom: {
				$ref: 'WorkflowStateSummary',
				description:
					"The parent team's workflow state that this state was inherited from. Null if the state is not inherited from a parent team.",
			},
			name: {
				type: 'string',
				description:
					"The state's human-readable name (e.g., 'In Progress', 'Done', 'Backlog').",
			},
			position: {
				type: 'number',
				description:
					'The status’s display position within its type group, with lower values first. The type determines the group; changing position does not move a status from one type to another.',
			},
			team: {
				$ref: 'TeamSummary',
				description: 'The team whose issues can use this status.',
			},
			type: {
				type: 'string',
				description:
					'The type of the state. One of "triage", "backlog", "unstarted", "started", "completed", "canceled", "duplicate".',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'An issue status in a team’s workflow, such as Backlog, In Progress, or Done. Names and colors can be customized, while the status type determines behavior such as whether an issue is open or completed. Each team has its own status IDs, including when its workflow is inherited from a parent team.',
	}),
	WorkflowStateArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'WorkflowState',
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
	WorkflowStateCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					'Status color as a hexadecimal CSS color, such as #5E6AD2.',
			},
			description: {
				type: 'string',
				description:
					'A short explanation of when your team should use this status. Omit it when the name already provides enough context.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: { type: 'string', description: 'The name of the state.' },
			position: {
				type: 'number',
				description:
					'Display position within the status type, with lower values first. Defaults to the end of that type; collisions are adjusted.',
			},
			teamId: {
				type: 'string',
				description: 'UUID of the team that owns the status.',
			},
			type: {
				type: 'string',
				description:
					'The workflow category: backlog, unstarted, started, completed, or canceled. This controls issue lifecycle behavior and cannot be changed later. Triage and duplicate are reserved categories and cannot be created through this mutation.',
			},
		},
		required: ['color', 'name', 'teamId', 'type'],
		additionalProperties: false,
		description:
			'The name, color, and category of a new issue status for a team. Choose the type carefully: it cannot be changed after creation. The name must be unique among active statuses of that type in the team.',
	}),
	WorkflowStateFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'WorkflowStateFilter' },
				description:
					'Conditions that the issue status must all match. These are combined with the other fields in this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			description: {
				$ref: 'StringComparator',
				description: 'Conditions on the status’s explanatory text.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			issues: {
				$ref: 'IssueCollectionFilter',
				description:
					'Conditions on issues currently in this status. For example, length: { eq: 0 } selects statuses with no issues included by the query’s archive settings.',
			},
			name: {
				$ref: 'StringComparator',
				description:
					'Conditions on the status name shown in Linear. Use type when you want the same workflow category across teams with different names.',
			},
			or: {
				type: 'array',
				items: { $ref: 'WorkflowStateFilter' },
				description:
					'Alternative conditions; the issue status must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			position: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the status’s order within its workflow category. Lower values appear earlier.',
			},
			team: {
				$ref: 'TeamFilter',
				description: 'Conditions on the team that owns the status.',
			},
			type: {
				$ref: 'StringComparator',
				description:
					'Comparator for the workflow state type. Possible values are "triage", "backlog", "unstarted", "started", "completed", "canceled", "duplicate".',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select issue statuses. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	WorkflowStatePayload: () => ({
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
			workflowState: {
				$ref: 'WorkflowState',
				description: 'The state that was created or updated.',
			},
		},
		description:
			'The result of a workflow state mutation, containing the created or updated state and a success indicator.',
	}),
	WorkflowStateSummary: () => ({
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
					"The state's human-readable name (e.g., 'In Progress', 'Done', 'Backlog').",
			},
		},
		description:
			'An issue status in a team’s workflow, such as Backlog, In Progress, or Done. Names and colors can be customized, while the status type determines behavior such as whether an issue is open or completed. Each team has its own status IDs, including when its workflow is inherited from a parent team.',
	}),
	WorkflowStateUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					'Status color as a hexadecimal CSS color, such as #5E6AD2.',
			},
			description: {
				type: 'string',
				description:
					'The explanation of when to use this status. Pass null to clear it, or omit the field to keep the current description.',
			},
			name: { type: 'string', description: 'The name of the state.' },
			position: {
				type: 'number',
				description:
					'Display position within the status type, with lower values first. Collisions are adjusted.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an issue status. Omitted fields keep their values. The status type and team cannot be changed.',
	}),
};
