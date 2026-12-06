// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearJsonSchema values; manifest.ts reads them (generated.test.ts checks every one).
export const definitionData5: Record<string, () => unknown> = {
	SlaStatusComparator: () => ({
		type: 'object',
		properties: {
			eq: { $ref: 'SlaStatus', description: 'Matches the given value.' },
			in: {
				type: 'array',
				items: { $ref: 'SlaStatus' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			neq: { $ref: 'SlaStatus', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { $ref: 'SlaStatus' },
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
			'Conditions on an issue’s SLA state, such as whether it is at risk or has breached. Use the SlaStatus values rather than comparing the display text.',
	}),
	SourceMetadataComparator: () => ({
		type: 'object',
		properties: {
			null: {
				type: 'boolean',
				description:
					'Null constraint. When true, matches issues without an external source: issues with no source metadata and issues created through the API, an OAuth application, or a loop. When false, matches issues created by an integration or an intake source such as email.',
			},
			subType: {
				$ref: 'SubTypeComparator',
				description:
					'Filters the integration or intake service that created the issue, using its service identifier, such as `github` or `email`.',
			},
			workflowDefinitionId: {
				$ref: 'WorkflowDefinitionIdComparator',
				description:
					'Filters the workflow definition that created the issue. Use its UUID; this does not match workflows that only modified the issue later.',
			},
		},
		additionalProperties: false,
		description:
			'Filters how an issue was created. Match an integration or intake service through `subType`, or a creating workflow through `workflowDefinitionId`. Supplied conditions are combined with AND. The `null` condition tests for an external integration or intake source, so API-created and workflow-created issues can match `{ null: true }`.',
	}),
	SourceTypeComparator: () => ({
		type: 'object',
		properties: {
			contains: {
				type: 'string',
				description: 'Matches strings containing this text. Case-sensitive.',
			},
			containsIgnoreCase: {
				type: 'string',
				description: 'Matches strings containing this text, ignoring case.',
			},
			containsIgnoreCaseAndAccent: {
				type: 'string',
				description:
					'Matches strings containing this text, ignoring case and accents.',
			},
			endsWith: {
				type: 'string',
				description: 'Matches strings ending with this text. Case-sensitive.',
			},
			eq: { type: 'string', description: 'Matches the given value.' },
			eqIgnoreCase: {
				type: 'string',
				description: 'Matches the full string, ignoring case.',
			},
			in: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing.',
			},
			neq: { type: 'string', description: 'Excludes the given value.' },
			neqIgnoreCase: {
				type: 'string',
				description: 'Excludes the full string, ignoring case.',
			},
			nin: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Values to exclude from the match. For scalar comparisons, an empty list adds no restriction.',
			},
			notContains: {
				type: 'string',
				description: 'Excludes strings containing this text. Case-sensitive.',
			},
			notContainsIgnoreCase: {
				type: 'string',
				description: 'Excludes strings containing this text, ignoring case.',
			},
			notEndsWith: {
				type: 'string',
				description: 'Excludes strings ending with this text. Case-sensitive.',
			},
			notStartsWith: {
				type: 'string',
				description:
					'Excludes strings starting with this text. Case-sensitive.',
			},
			startsWith: {
				type: 'string',
				description:
					'Matches strings starting with this text, with case preserved.',
			},
			startsWithIgnoreCase: {
				type: 'string',
				description: 'Matches strings starting with this text, ignoring case.',
			},
		},
		additionalProperties: false,
		description:
			"Filters an attachment's source using literal string comparisons. Matches its stored source type and, for API queries, the linked URL's domain or hostname. For example, a domain filter can match links even when no integration source type is stored. Matching is case-sensitive unless the operator says otherwise.",
	}),
	StringArrayComparator: () => ({
		type: 'object',
		properties: {
			every: {
				$ref: 'StringItemComparator',
				description:
					'Applies each string condition to every item. For example, `{ startsWith: "ENG" }` requires a nonempty array whose items all start with `ENG`. The `in` and `nin` operators compare whole sets of values. Cannot be combined with `some`.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'Compares the number of items using nonnegative integers. Empty and missing arrays both have length zero. This condition must match alongside any `some` or `every` condition.',
			},
			some: {
				$ref: 'StringItemComparator',
				description:
					'Requires a matching item for each supplied string condition; different items may satisfy different conditions. For example, `{ eq: "ENG" }` requires an item equal to `ENG`. Use `nin` to exclude arrays containing any value from a list. Cannot be combined with `every`.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an array of strings by its length and contents. Combine `length` with either `some` or `every`; those two cannot be used together. Use `{ length: { eq: 0 } }` to find empty or missing arrays. See `StringItemComparator` for the set-based behavior of `in` and `nin`.',
	}),
	StringComparator: () => ({
		type: 'object',
		properties: {
			contains: {
				type: 'string',
				description: 'Matches strings containing this text. Case-sensitive.',
			},
			containsIgnoreCase: {
				type: 'string',
				description: 'Matches strings containing this text, ignoring case.',
			},
			containsIgnoreCaseAndAccent: {
				type: 'string',
				description:
					'Matches strings containing this text, ignoring case and accents.',
			},
			endsWith: {
				type: 'string',
				description: 'Matches strings ending with this text. Case-sensitive.',
			},
			eq: { type: 'string', description: 'Matches the given value.' },
			eqIgnoreCase: {
				type: 'string',
				description: 'Matches the full string, ignoring case.',
			},
			in: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing.',
			},
			neq: { type: 'string', description: 'Excludes the given value.' },
			neqIgnoreCase: {
				type: 'string',
				description: 'Excludes the full string, ignoring case.',
			},
			nin: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Values to exclude from the match. For scalar comparisons, an empty list adds no restriction.',
			},
			notContains: {
				type: 'string',
				description: 'Excludes strings containing this text. Case-sensitive.',
			},
			notContainsIgnoreCase: {
				type: 'string',
				description: 'Excludes strings containing this text, ignoring case.',
			},
			notEndsWith: {
				type: 'string',
				description: 'Excludes strings ending with this text. Case-sensitive.',
			},
			notStartsWith: {
				type: 'string',
				description:
					'Excludes strings starting with this text. Case-sensitive.',
			},
			startsWith: {
				type: 'string',
				description:
					'Matches strings starting with this text, with case preserved.',
			},
			startsWithIgnoreCase: {
				type: 'string',
				description: 'Matches strings starting with this text, ignoring case.',
			},
		},
		additionalProperties: false,
		description:
			'Compares text literally, with all supplied conditions combined with AND. Matching is case-sensitive unless the operator says otherwise; `%` and `_` are ordinary characters, not wildcards. Use `eq` to match a full string or `containsIgnoreCase` to find text anywhere in it. Prefix, suffix, substring, and case-insensitive operators ignore empty strings.',
	}),
	StringItemComparator: () => ({
		type: 'object',
		properties: {
			contains: {
				type: 'string',
				description: 'Matches strings containing this text. Case-sensitive.',
			},
			containsIgnoreCase: {
				type: 'string',
				description: 'Matches strings containing this text, ignoring case.',
			},
			containsIgnoreCaseAndAccent: {
				type: 'string',
				description:
					'Matches strings containing this text, ignoring case and accents.',
			},
			endsWith: {
				type: 'string',
				description: 'Matches strings ending with this text. Case-sensitive.',
			},
			eq: { type: 'string', description: 'Matches the given value.' },
			eqIgnoreCase: {
				type: 'string',
				description: 'Matches the full string, ignoring case.',
			},
			in: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing.',
			},
			neq: { type: 'string', description: 'Excludes the given value.' },
			neqIgnoreCase: {
				type: 'string',
				description: 'Excludes the full string, ignoring case.',
			},
			nin: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Values to exclude from the match. For scalar comparisons, an empty list adds no restriction.',
			},
			notContains: {
				type: 'string',
				description: 'Excludes strings containing this text. Case-sensitive.',
			},
			notContainsIgnoreCase: {
				type: 'string',
				description: 'Excludes strings containing this text, ignoring case.',
			},
			notEndsWith: {
				type: 'string',
				description: 'Excludes strings ending with this text. Case-sensitive.',
			},
			notStartsWith: {
				type: 'string',
				description:
					'Excludes strings starting with this text. Case-sensitive.',
			},
			startsWith: {
				type: 'string',
				description:
					'Matches strings starting with this text, with case preserved.',
			},
			startsWithIgnoreCase: {
				type: 'string',
				description: 'Matches strings starting with this text, ignoring case.',
			},
		},
		additionalProperties: false,
		description:
			'String conditions for array items. All conditions must pass, but `some` can match a different item for each. `some.in` tests overlap and `some.nin` requires none; `every.in` compares sets, ignoring order and duplicates, and `every.nin` rejects that set. Empty `in` or `nin` lists match nothing. Single-value conditions ignore empty strings. Empty arrays match `neq`, but no other equality or text condition. `containsIgnoreCaseAndAccent` has no effect on array items.',
	}),
	SubTypeComparator: () => ({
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
			'Compares the integration or intake source recorded on an issue, such as `github`, `slack`, or `email`. Values are service identifiers, not display names. Use `{ null: true }` to find issues without an integration or intake subtype.',
	}),
	SyncedExternalThreadSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'The external source ID, or the email message ID for email threads. Null when unavailable.',
			},
			name: {
				type: 'string',
				description:
					"A human-readable display name for the external source (e.g., 'Slack', 'Jira', 'GitHub').",
			},
		},
		description:
			'A Linear comment thread associated with an external conversation, issue, or message. Use url to open the source when a link is available, isConnected to check the retained sync relation, and the personal-integration fields to determine whether the current user needs to connect an account before replying. These fields describe stored connection state, not a live delivery test.',
	}),
	Team: () => ({
		type: 'object',
		properties: {
			activeCycle: {
				$ref: 'CycleSummary',
				description:
					'The cycle containing the current time. Null if the team has no active cycle.',
			},
			aiDiscussionSummariesEnabled: {
				type: 'boolean',
				description:
					'Whether to enable AI discussion summaries for issues in this team.',
			},
			aiThreadSummariesEnabled: {
				type: 'boolean',
				description: 'Whether to enable resolved thread AI summaries.',
			},
			allMembersCanJoin: {
				type: 'boolean',
				description:
					'Whether all members in the workspace can join the team. Only used for public teams.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			autoArchivePeriod: {
				type: 'number',
				description:
					'Months after which closed issues are automatically archived: 1, 3, 6, 9, or 12.',
			},
			autoCloseChildIssues: {
				type: 'boolean',
				description:
					'Whether child issues should automatically close when their parent issue is closed',
			},
			autoCloseParentIssues: {
				type: 'boolean',
				description:
					'Whether parent issues should automatically close when all child issues are closed',
			},
			autoClosePeriod: {
				type: 'number',
				description:
					'Period after which issues are automatically closed in months. Null/undefined means disabled.',
			},
			autoCloseStateId: {
				type: 'string',
				description:
					'The canceled workflow state which auto closed issues will be set to. Defaults to the first canceled state.',
			},
			color: { type: 'string', description: "The team's color." },
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			cycleCalenderUrl: {
				type: 'string',
				description: 'Calendar feed URL (iCal) for cycles.',
			},
			cycleCooldownTime: {
				type: 'number',
				description:
					'The number of weeks between consecutive cycles. A value of 0 schedules the next cycle immediately after the current one.',
			},
			cycleDuration: {
				type: 'number',
				description:
					'The length of each cycle, in weeks. Together with cycleCooldownTime, this determines the repeating cycle schedule.',
			},
			cycleIssueAutoAssignCompleted: {
				type: 'boolean',
				description:
					'Whether completing an issue automatically adds it to the current cycle.',
			},
			cycleIssueAutoAssignStarted: {
				type: 'boolean',
				description:
					'Whether starting an issue automatically adds it to the current cycle.',
			},
			cycleLockToActive: {
				type: 'boolean',
				description: 'Auto assign issues to current cycle if in active status.',
			},
			cycleStartDay: {
				type: 'number',
				description:
					'The day of the week that a new cycle starts (0 = Sunday, 1 = Monday, ..., 6 = Saturday).',
			},
			cyclesEnabled: {
				type: 'boolean',
				description: 'Whether the team plans work in cycles.',
			},
			defaultIssueEstimate: {
				type: 'number',
				description:
					'The estimate used in progress calculations for issues without an explicit estimate. A value of 1 makes unestimated issues contribute to scope; 0 excludes their weight from estimate-based totals.',
			},
			defaultIssueState: {
				$ref: 'WorkflowStateSummary',
				description:
					'The default workflow state into which issues are set when they are opened by team members.',
			},
			defaultProjectTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The team’s default project template. Public API callers can apply it with ProjectCreateInput.useDefaultTemplate when this is the first supplied team. Null if no default is configured.',
			},
			defaultTemplateForMembers: {
				$ref: 'TemplateSummary',
				description:
					'The default issue template for members of this team. Null if the team has no member template configured.',
			},
			defaultTemplateForNonMembers: {
				$ref: 'TemplateSummary',
				description:
					'The default issue template for users who are not members of this team. Null if no non-member template is configured.',
			},
			description: { type: 'string', description: "The team's description." },
			displayName: {
				type: 'string',
				description:
					'The name of the team including its parent team name if it has one.',
			},
			groupIssueHistory: {
				type: 'boolean',
				description: 'Whether to group recent issue history entries.',
			},
			icon: { type: 'string', description: 'The icon of the team.' },
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			inheritIssueEstimation: {
				type: 'boolean',
				description:
					'Whether the team should inherit its estimation settings from its parent. Only applies to sub-teams.',
			},
			inheritWorkflowStatuses: {
				type: 'boolean',
				description:
					'Whether the team should inherit its workflow statuses from its parent. Only applies to sub-teams.',
			},
			initiativesEnabled: {
				type: 'boolean',
				description:
					"Whether team initiatives are enabled and shown in the team's sidebar.",
			},
			integrationsSettings: {
				$ref: 'IntegrationsSettingsSummary',
				description: 'Settings for all integrations associated with that team.',
			},
			issueCount: {
				type: 'integer',
				description:
					'The total number of issues in the team. By default excludes archived issues; use the includeArchived argument to include them.',
			},
			issueEstimationAllowZero: {
				type: 'boolean',
				description: 'Whether to allow zeros in issues estimates.',
			},
			issueEstimationExtended: {
				type: 'boolean',
				description: 'Whether to add additional points to the estimate scale.',
			},
			issueEstimationType: {
				type: 'string',
				description:
					'The issue estimation type to use. Must be one of "notUsed", "exponential", "fibonacci", "linear", "tShirt".',
			},
			key: {
				type: 'string',
				description:
					"The team's unique key, used as a prefix in issue identifiers (e.g., 'ENG' in 'ENG-123') and in URLs.",
			},
			ledInitiativeCount: {
				type: 'integer',
				description:
					'The number of initiatives led by this team that would be deleted along with it. Counts every led initiative, including ones not otherwise visible to the caller, to mirror what deleting the team cascades.',
			},
			name: { type: 'string', description: "The team's name." },
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the team belongs to.',
			},
			parent: {
				$ref: 'TeamSummary',
				description:
					'The team directly above this one in the hierarchy. A sub-team can inherit settings and resources from its parent. Null for a top-level team.',
			},
			requirePriorityToLeaveTriage: {
				type: 'boolean',
				description:
					'Whether an issue needs to have a priority set before leaving triage.',
			},
			retiredAt: {
				type: 'string',
				description:
					'The time the team was retired from active use. Retired teams retain their data but no longer accept new issues or members. Null when the team is active; retirement is separate from archiving a team for deletion.',
			},
			scimGroupName: {
				type: 'string',
				description: 'The SCIM group name for the team.',
			},
			scimManaged: {
				type: 'boolean',
				description:
					'Whether the team is managed by a SCIM integration. SCIM-managed teams have their membership controlled by the identity provider.',
			},
			securitySettings: {
				description:
					'Security settings for the team, including role-based restrictions for issue sharing, label management, member management, template management, and agent skills.',
			},
			setIssueSortOrderOnStateChange: {
				type: 'string',
				description:
					'Where an issue is placed after a status change: first, last, or noAction to keep its position.',
			},
			timezone: {
				type: 'string',
				description:
					'The IANA time zone used for team schedules, such as Europe/Helsinki. Defaults to America/Los_Angeles.',
			},
			triageEnabled: {
				type: 'boolean',
				description:
					'Whether triage mode is enabled for the team. When enabled, issues created by non-members or integrations are routed to a triage state for review before entering the normal workflow.',
			},
			triageIssueState: {
				$ref: 'WorkflowStateSummary',
				description:
					'The workflow state into which issues are set when they are opened by non-team members or integrations if triage is enabled.',
			},
			triageResponsibility: {
				$ref: 'TriageResponsibilitySummary',
				description:
					'The team’s triage assignment rules. Null if none are configured.',
			},
			upcomingCycleCount: {
				type: 'number',
				description: 'How many upcoming cycles to create.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			viewerCanJoin: {
				type: 'boolean',
				description:
					'Whether the viewer can add themselves to the team. False when the viewer is already a member, the team is archived, retired, or SCIM-managed, the viewer lacks the plan access or permission to add themselves, or the viewer has reached their team membership limit. Runs the same checks `teamMembershipCreate` applies to a viewer joining on their own.',
			},
			viewerCanLeave: {
				type: 'boolean',
				description:
					'Whether the viewer can remove themselves from the team. False when the viewer is not a member, the team is SCIM-managed, the viewer is an app user the team does not accept, or leaving would leave the viewer without an active team. Otherwise mirrors the checks `teamMembershipDelete` applies to a viewer leaving on their own.',
			},
			viewerMembership: {
				$ref: 'TeamMembershipSummary',
				description:
					"The viewer's membership in the team. Null when the viewer is not a member.",
			},
			visibility: {
				$ref: 'TeamVisibility',
				description:
					'The visibility of the team. Returns public for teams visible to all workspace members, private for teams visible only to members, and restricted for non-private teams inside a private-team boundary.',
			},
		},
		description:
			'A group within a workspace that owns issues and defines their workflow. Teams have members, issue statuses, cycles, and settings, and can share projects with other teams. Sub-teams can inherit resources from a parent, while team visibility controls access.',
	}),
	TeamArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'Team',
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
	TeamCollectionFilter: () => ({
		type: 'object',
		properties: {
			ancestors: {
				$ref: 'TeamCollectionFilter',
				description: "Filters that the team's ancestors must satisfy.",
			},
			and: {
				type: 'array',
				items: { $ref: 'TeamCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			every: {
				$ref: 'TeamFilter',
				description: 'Filters that needs to be matched by all teams.',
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
				items: { $ref: 'TeamCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			parent: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on a team’s immediate parent. Use { null: true } to require a top-level team.',
			},
			some: {
				$ref: 'TeamFilter',
				description: 'Filters that needs to be matched by some teams.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of teams. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	TeamConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Team' },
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
	TeamCreateInput: () => ({
		type: 'object',
		properties: {
			autoArchivePeriod: {
				type: 'number',
				description:
					'Months after which closed issues are automatically archived: 1, 3, 6, 9, or 12.',
			},
			autoClosePeriod: {
				type: 'number',
				description:
					'Months of inactivity before issues are automatically closed: 1, 3, 6, 9, or 12. Null disables automatic closing.',
			},
			autoCloseStateId: {
				type: 'string',
				description:
					'The canceled workflow state which auto closed issues will be set to.',
			},
			color: { type: 'string', description: 'The color of the team.' },
			cycleCooldownTime: {
				type: 'integer',
				description:
					'The number of weeks between cycles, from 0 to 3. A value of 0 creates consecutive cycles and is the standard default.',
			},
			cycleDuration: {
				type: 'integer',
				description:
					'The cycle length in weeks, from 1 to 8. The standard default is 2 weeks; copying another team’s settings can supply a different value.',
			},
			cycleIssueAutoAssignCompleted: {
				type: 'boolean',
				description:
					'Whether completing an issue automatically adds it to the current cycle.',
			},
			cycleIssueAutoAssignStarted: {
				type: 'boolean',
				description:
					'Whether starting an issue automatically adds it to the current cycle.',
			},
			cycleLockToActive: {
				type: 'boolean',
				description: 'Only allow issues with cycles in Active Issues.',
			},
			cycleStartDay: {
				type: 'number',
				description:
					'The weekday on which cycles start, from 0 for Sunday to 6 for Saturday. The standard default is 1, Monday. Cycle boundaries use the team’s timezone.',
			},
			cyclesEnabled: {
				type: 'boolean',
				description: 'Whether the team uses cycles.',
			},
			defaultIssueEstimate: {
				type: 'number',
				description:
					'The estimate used in progress calculations for an issue without an explicit estimate: 0 or 1. The standard default is 1. This does not assign an estimate to the issue itself.',
			},
			defaultProjectTemplateId: {
				type: 'string',
				description:
					'The identifier of the default project template of this team.',
			},
			defaultTemplateForMembersId: {
				type: 'string',
				description:
					'The identifier of the default template for members of this team.',
			},
			defaultTemplateForNonMembersId: {
				type: 'string',
				description:
					'The identifier of the default template for non-members of this team.',
			},
			description: {
				type: 'string',
				description: 'The description of the team.',
			},
			groupIssueHistory: {
				type: 'boolean',
				description: 'Whether to group recent issue history entries.',
			},
			icon: { type: 'string', description: 'The icon of the team.' },
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			inheritIssueEstimation: {
				type: 'boolean',
				description:
					'Whether the team should inherit estimation settings from its parent. Only applies to sub-teams.',
			},
			initiativesEnabled: {
				type: 'boolean',
				description: "Whether initiatives are shown in the team's sidebar.",
			},
			issueEstimationAllowZero: {
				type: 'boolean',
				description: 'Whether to allow zeros in issues estimates.',
			},
			issueEstimationExtended: {
				type: 'boolean',
				description: 'Whether to add additional points to the estimate scale.',
			},
			issueEstimationType: {
				type: 'string',
				description:
					'The issue estimation type to use. Must be one of "notUsed", "exponential", "fibonacci", "linear", "tShirt".',
			},
			issueSharingEnabled: {
				type: 'boolean',
				description: 'Whether issue sharing is enabled for this team.',
			},
			key: {
				type: 'string',
				description:
					'The prefix for issue identifiers, such as ENG in ENG-123. Generated from the team name if omitted.',
			},
			name: { type: 'string', description: 'The name of the team.' },
			parentId: { type: 'string', description: 'The parent team ID.' },
			requirePriorityToLeaveTriage: {
				type: 'boolean',
				description:
					'Whether an issue needs to have a priority set before leaving triage.',
			},
			setIssueSortOrderOnStateChange: {
				type: 'string',
				description:
					'Where an issue is placed after a status change: first, last, or noAction to keep its position.',
			},
			timezone: {
				type: 'string',
				description:
					'The IANA time zone used for team schedules, such as Europe/Helsinki. The standard default is America/Los_Angeles; copied settings can supply another zone.',
			},
			triageEnabled: {
				type: 'boolean',
				description: 'Whether triage mode is enabled for the team.',
			},
			upcomingCycleCount: {
				type: 'number',
				description:
					'Number of future cycles to keep scheduled: 1, 2, 3, 4, 6, 8, 10, 12, or 15.',
			},
		},
		required: ['name'],
		additionalProperties: false,
		description:
			'The name and initial settings for a new team. Omitted settings use the team defaults. When teamCreate copies settings from another team, the copied settings replace the corresponding input values, except an explicit private value. The current user becomes a member and, for private teams or plans with team owners, an owner.',
	}),
	TeamFilter: () => ({
		type: 'object',
		properties: {
			ancestors: {
				$ref: 'TeamCollectionFilter',
				description:
					'Conditions on the parent team and all teams above it in the hierarchy. The team itself is excluded.',
			},
			and: {
				type: 'array',
				items: { $ref: 'TeamFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			description: {
				$ref: 'NullableStringComparator',
				description: 'Comparator for the team description.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			issues: {
				$ref: 'IssueCollectionFilter',
				description: "Filters that the team's issues must satisfy.",
			},
			key: {
				$ref: 'StringComparator',
				description:
					'The team key used as the prefix of its issue identifiers, such as ENG in ENG-123.',
			},
			members: {
				$ref: 'UserCollectionFilter',
				description: "Filters that the team's members must satisfy.",
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the team name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'TeamFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			owners: {
				$ref: 'UserCollectionFilter',
				description:
					'Conditions on users who own this team. Team ownership is separate from the workspace owner role.',
			},
			parent: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the immediate parent team. Use { null: true } to find top-level teams.',
			},
			private: {
				$ref: 'BooleanComparator',
				description: '[DEPRECATED] Comparator for the team privacy.',
			},
			releasePipelines: {
				$ref: 'ReleasePipelineCollectionFilter',
				description:
					'Conditions on release pipelines associated with the team. To combine tests, put each in a separate and entry: at one level, and takes precedence over or, then length, then every, then some or direct properties.',
			},
			restrictedBy: {
				$ref: 'NullableTeamFilter',
				description:
					"Filters that the private team forming this team's visibility boundary must satisfy. Only relevant for non-public teams.",
			},
			retiredAt: {
				$ref: 'NullableDateComparator',
				description:
					'The time the team was retired. Use { null: true } for teams that are not retired; retirement is separate from archiving for deletion.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			users: {
				$ref: 'UserCollectionFilter',
				description:
					"Filters that the team's members must satisfy. Alias of `members` matching the filter shape produced by the app; prefer `members`.",
			},
			visibility: {
				$ref: 'TeamVisibilityComparator',
				description: 'Comparator for the team visibility.',
			},
		},
		additionalProperties: false,
		description:
			'Filters teams by name, key, visibility, retirement, people, hierarchy, issues, or release pipelines. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	TeamMembership: () => ({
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
			owner: {
				type: 'boolean',
				description:
					'Whether the user is an owner of the team. Team owners have elevated permissions for managing team settings, members, and resources.',
			},
			sortOrder: {
				type: 'number',
				description:
					"The sort order of this team in the user's personal team list. Lower values appear first.",
			},
			team: {
				$ref: 'TeamSummary',
				description: 'The team that the membership is associated with.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			user: {
				$ref: 'UserSummary',
				description: 'The user that the membership is associated with.',
			},
		},
		description:
			'The relationship between a user and a team. It records whether the user owns the team and where the team appears in that user’s personal list. Team ownership is separate from a workspace admin or owner role.',
	}),
	TeamMembershipConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'TeamMembership' },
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
	TeamMembershipCreateInput: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The team’s position in this user’s team list. Lower values appear first.',
			},
			teamId: {
				type: 'string',
				description:
					'The identifier of the team associated with the membership.',
			},
			userId: {
				type: 'string',
				description:
					'The identifier of the user associated with the membership.',
			},
		},
		required: ['teamId', 'userId'],
		additionalProperties: false,
		description:
			'The user and team to connect with a new membership. The team must be active and the user must not already be a member. Regular workspace members also join ancestor teams; guest and application-user memberships do not propagate.',
	}),
	TeamMembershipPayload: () => ({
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
			teamMembership: {
				$ref: 'TeamMembership',
				description: 'The team membership that was created or updated.',
			},
		},
		description: 'Team membership operation response.',
	}),
	TeamMembershipSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'The relationship between a user and a team. It records whether the user owns the team and where the team appears in that user’s personal list. Team ownership is separate from a workspace admin or owner role.',
	}),
	TeamMembershipUpdateInput: () => ({
		type: 'object',
		properties: {
			sortOrder: {
				type: 'number',
				description:
					'The team’s position in this user’s team list. Lower values appear first.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a membership’s personal team ordering. This input does not change the user, team, or ownership role; omit sortOrder to leave the position unchanged.',
	}),
	TeamPayload: () => ({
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
			team: {
				$ref: 'Team',
				description: 'The team that was created or updated.',
			},
		},
		description: 'Team operation response.',
	}),
	TeamRoleType: () => ({
		type: 'string',
		enum: ['member', 'owner'],
		description:
			'All possible roles within a team in terms of access to team settings and operations.',
	}),
	TeamSecuritySettingsInput: () => ({
		type: 'object',
		properties: {
			agentSkillsManagement: {
				$ref: 'TeamRoleType',
				description:
					'The minimum team role required to manage agent skills in the team.',
			},
			automationManagement: {
				$ref: 'TeamRoleType',
				description:
					'The minimum team role required to manage loops in the team.',
			},
			issueSharing: {
				$ref: 'TeamRoleType',
				description:
					'The minimum team role required to share issues with non-team-members.',
			},
			labelManagement: {
				$ref: 'TeamRoleType',
				description:
					'The minimum team role required to manage labels in the team.',
			},
			memberManagement: {
				$ref: 'TeamRoleType',
				description:
					'The minimum team role required to manage full workspace members (non-guests) in the team.',
			},
			pinnedViewManagement: {
				$ref: 'TeamRoleType',
				description:
					"The minimum team role required to pin views to the team's pages and to change the views pinned there.",
			},
			teamManagement: {
				$ref: 'TeamRoleType',
				description: 'The minimum team role required to manage team settings.',
			},
			templateManagement: {
				$ref: 'TeamRoleType',
				description:
					'The minimum team role required to manage templates in the team.',
			},
		},
		additionalProperties: false,
		description:
			'Minimum team roles required for specific actions. Omitted permissions retain their current settings.',
	}),
	TeamSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			key: {
				type: 'string',
				description:
					"The team's unique key, used as a prefix in issue identifiers (e.g., 'ENG' in 'ENG-123') and in URLs.",
			},
			name: { type: 'string', description: "The team's name." },
		},
		description:
			'A group within a workspace that owns issues and defines their workflow. Teams have members, issue statuses, cycles, and settings, and can share projects with other teams. Sub-teams can inherit resources from a parent, while team visibility controls access.',
	}),
	TeamUpdateInput: () => ({
		type: 'object',
		properties: {
			aiDiscussionSummariesEnabled: {
				type: 'boolean',
				description: 'Whether to enable AI discussion summaries for issues.',
			},
			aiThreadSummariesEnabled: {
				type: 'boolean',
				description: 'Whether to enable resolved thread AI summaries.',
			},
			allMembersCanJoin: {
				type: 'boolean',
				description:
					'Whether all members in the workspace can join the team. Only used for public teams.',
			},
			autoArchivePeriod: {
				type: 'number',
				description:
					'Months after which closed issues are automatically archived: 1, 3, 6, 9, or 12.',
			},
			autoCloseChildIssues: {
				type: 'boolean',
				description:
					'Whether to automatically close all sub-issues when a parent issue in this team is closed.',
			},
			autoCloseParentIssues: {
				type: 'boolean',
				description:
					'Whether to automatically close a parent issue in this team if all its sub-issues are closed.',
			},
			autoClosePeriod: {
				type: 'number',
				description:
					'Months of inactivity before issues are automatically closed: 1, 3, 6, 9, or 12. Null disables automatic closing.',
			},
			autoCloseStateId: {
				type: 'string',
				description:
					'The canceled workflow state which auto closed issues will be set to.',
			},
			color: { type: 'string', description: 'The color of the team.' },
			cycleCooldownTime: {
				type: 'integer',
				description:
					'Weeks between cycles, from 0 to 3. Use 0 for consecutive cycles.',
			},
			cycleDuration: {
				type: 'integer',
				description: 'Cycle length in weeks, from 1 to 8.',
			},
			cycleEnabledStartDate: {
				type: 'string',
				description: 'The time at which to begin cycles.',
			},
			cycleIssueAutoAssignCompleted: {
				type: 'boolean',
				description:
					'Whether completing an issue automatically adds it to the current cycle.',
			},
			cycleIssueAutoAssignStarted: {
				type: 'boolean',
				description:
					'Whether starting an issue automatically adds it to the current cycle.',
			},
			cycleLockToActive: {
				type: 'boolean',
				description: 'Only allow issues with cycles in Active Issues.',
			},
			cycleStartDay: {
				type: 'number',
				description:
					'The day cycles start: 0 for Sunday through 6 for Saturday.',
			},
			cyclesEnabled: {
				type: 'boolean',
				description: 'Whether the team uses cycles.',
			},
			defaultIssueEstimate: {
				type: 'number',
				description:
					'The estimate used in progress calculations for an issue without an explicit estimate: 0 or 1. This changes its contribution to estimated scope, without assigning an estimate to the issue itself.',
			},
			defaultIssueStateId: {
				type: 'string',
				description:
					'The issue status UUID used for new issues created by team members. It must belong to the team.',
			},
			defaultProjectTemplateId: {
				type: 'string',
				description:
					'The identifier of the default project template of this team.',
			},
			defaultTemplateForMembersId: {
				type: 'string',
				description:
					'The identifier of the default template for members of this team.',
			},
			defaultTemplateForNonMembersId: {
				type: 'string',
				description:
					'The identifier of the default template for non-members of this team.',
			},
			description: {
				type: 'string',
				description: 'The description of the team.',
			},
			groupIssueHistory: {
				type: 'boolean',
				description: 'Whether to group recent issue history entries.',
			},
			icon: { type: 'string', description: 'The icon of the team.' },
			inheritIssueEstimation: {
				type: 'boolean',
				description:
					'Whether the team should inherit estimation settings from its parent. Only applies to sub-teams.',
			},
			initiativesEnabled: {
				type: 'boolean',
				description: "Whether initiatives are shown in the team's sidebar.",
			},
			issueEstimationAllowZero: {
				type: 'boolean',
				description: 'Whether to allow zeros in issues estimates.',
			},
			issueEstimationExtended: {
				type: 'boolean',
				description: 'Whether to add additional points to the estimate scale.',
			},
			issueEstimationType: {
				type: 'string',
				description:
					'The issue estimation type to use. Must be one of "notUsed", "exponential", "fibonacci", "linear", "tShirt".',
			},
			issueSharingEnabled: {
				type: 'boolean',
				description: 'Whether issue sharing is enabled for this team.',
			},
			joinByDefault: {
				type: 'boolean',
				description:
					'Whether new users should join this team by default. Mutation restricted to workspace admins or owners!',
			},
			key: {
				type: 'string',
				description:
					'The prefix for issue identifiers, such as ENG in ENG-123.',
			},
			name: { type: 'string', description: 'The name of the team.' },
			parentId: { type: 'string', description: 'The parent team ID.' },
			private: {
				type: 'boolean',
				description: 'Whether the team is private or not.',
			},
			requirePriorityToLeaveTriage: {
				type: 'boolean',
				description:
					'Whether an issue needs to have a priority set before leaving triage.',
			},
			retiredAt: {
				type: 'string',
				description:
					'Set a timestamp to retire the team, or null to restore it. Retired teams retain their data but do not accept new issues or members. Send this field separately from other changes. Through the public API, move or retire active sub-teams before retiring their parent. You must have permission to manage the team; restore a retired parent before its sub-teams.',
			},
			scimGroupName: {
				type: 'string',
				description: 'The SCIM group name for the team.',
			},
			scimManaged: {
				type: 'boolean',
				description:
					'Whether the team is managed by SCIM integration. Mutation restricted to workspace admins or owners and only unsetting is allowed!',
			},
			securitySettings: {
				$ref: 'TeamSecuritySettingsInput',
				description: 'The security settings for the team.',
			},
			setIssueSortOrderOnStateChange: {
				type: 'string',
				description:
					'Where an issue is placed after a status change: first, last, or noAction to keep its position.',
			},
			slackIssueComments: {
				type: 'boolean',
				description:
					'Whether to send new issue comment notifications to Slack.',
			},
			slackIssueStatuses: {
				type: 'boolean',
				description:
					'Whether to send issue status update notifications to Slack.',
			},
			slackNewIssue: {
				type: 'boolean',
				description: 'Whether to send new issue notifications to Slack.',
			},
			timezone: {
				type: 'string',
				description:
					'The IANA time zone for team schedules, such as Europe/Helsinki.',
			},
			triageEnabled: {
				type: 'boolean',
				description: 'Whether triage mode is enabled for the team.',
			},
			upcomingCycleCount: {
				type: 'number',
				description:
					'Number of future cycles to keep scheduled: 1, 2, 3, 4, 6, 8, 10, 12, or 15.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a team’s identity, workflow, or settings. Omitted fields keep their current values. Permissions are checked for the settings being changed, and some settings require workspace-level administration.',
	}),
	TeamVisibility: () => ({
		type: 'string',
		enum: ['private', 'public', 'restricted'],
		description:
			'The visibility of a team. A team can be public, private, or restricted within an enclosing private-team boundary.',
	}),
	TeamVisibilityComparator: () => ({
		type: 'object',
		properties: {
			eq: {
				$ref: 'TeamVisibility',
				description: 'Matches teams with this visibility.',
			},
			in: {
				type: 'array',
				items: { $ref: 'TeamVisibility' },
				description:
					'Matches any visibility in the list. An empty list matches no teams.',
			},
			neq: {
				$ref: 'TeamVisibility',
				description: 'Excludes teams with this visibility.',
			},
			nin: {
				type: 'array',
				items: { $ref: 'TeamVisibility' },
				description:
					'Excludes every visibility in the list. An empty list adds no restriction.',
			},
		},
		additionalProperties: false,
		description:
			'Filters teams by visibility: `public` teams have no private-team boundary, `restricted` teams inherit one from a parent, and `private` teams define their own. All supplied conditions must match. Filtering does not grant access to teams you cannot view.',
	}),
	Template: () => ({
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
					'The hex color of the template icon. Null if no custom color has been set.',
			},
			content: {
				type: 'string',
				description:
					'The body that the template applies, converted to Markdown. Form fields appear as placeholders so you can preview the template without interpreting its configuration. Null if the template has no body content.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					"The user who created the template. Null if the creator's account has been deleted.",
			},
			description: {
				type: 'string',
				description: 'A description of what the template is used for.',
			},
			hasFormFields: {
				type: 'boolean',
				description:
					'Whether the template contains form fields. This does not indicate whether those fields have values.',
			},
			icon: {
				type: 'string',
				description:
					'The icon of the template, either a decorative icon type or an emoji string. Null if no icon has been set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			inheritedFrom: {
				$ref: 'TemplateSummary',
				description:
					'The parent team template this template was inherited from. Null for original (non-inherited) templates.',
			},
			lastAppliedAt: {
				type: 'string',
				description:
					'The time the template was most recently applied to a resource. Null if it has never been applied; this is usage history, not the time its definition was last edited.',
			},
			lastUpdatedBy: {
				$ref: 'UserSummary',
				description:
					"The user who last updated the template. Null if the user's account has been deleted.",
			},
			name: { type: 'string', description: 'The name of the template.' },
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that owns this template.',
			},
			pipeline: {
				$ref: 'ReleasePipelineSummary',
				description:
					"The release pipeline this template is bound to. Required when the template type is 'releaseNote' and forbidden otherwise. The pipeline owns at most one release note template, which defines the format AI follows when generating release notes.",
			},
			sortOrder: {
				type: 'number',
				description:
					'Position in the template list. Lower values appear first.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that owns the template. Null for workspace templates and release-note templates scoped to a pipeline.',
			},
			templateData: {
				description:
					'The template’s configuration as a JSON-encoded string. Its structure depends on type and can contain field defaults, rich-text content, and nested issue definitions. Use content when you only need the body in Markdown rather than the full configuration.',
			},
			type: {
				type: 'string',
				description:
					'The template type: issue, document, project, recurringIssue, releaseNote, or loop. The type determines the structure of templateData.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'Reusable defaults for creating issues, projects, documents, and other resources. The template’s name and description help people choose it; templateData holds the fields and content it applies. Templates can belong to the workspace, a team, or a release pipeline, and team templates can be inherited.',
	}),
	TemplateCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description: 'Icon color as a hexadecimal CSS color, such as #5E6AD2.',
			},
			description: {
				type: 'string',
				description:
					'Description of when to use the template. The content it applies belongs in templateData.',
			},
			icon: {
				type: 'string',
				description: 'Emoji or decorative icon identifier for the template.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: { type: 'string', description: 'The template name.' },
			pipelineId: {
				type: 'string',
				description:
					"The identifier of the release pipeline this template is bound to. Required when the template type is 'releaseNote' and rejected otherwise. Each pipeline can have at most one release note template.",
			},
			sortOrder: {
				type: 'number',
				description:
					'Position in the template list. Lower values appear first.',
			},
			teamId: {
				type: 'string',
				description:
					'UUID of the team that owns the template. Omit for a workspace template. Release-note templates use pipelineId instead and cannot belong to a team.',
			},
			templateData: {
				type: ['object', 'array', 'string', 'number', 'boolean'],
				description:
					'The defaults for the selected type, supplied as a JSON object or a JSON-encoded string. For an issue template, fields can include title, description in Markdown, priority, labelIds, and children. Linear validates and normalizes the data for the template type.',
			},
			type: {
				type: 'string',
				description:
					'The template type: issue, document, project, recurringIssue, releaseNote, or loop. The configuration in templateData must match the type. Loop templates require the feature to be available in the workspace.',
			},
		},
		required: ['name', 'templateData', 'type'],
		additionalProperties: false,
		description:
			'The name, type, and configuration for a new template. Omit teamId to make it available across the workspace, or choose a team for a team template. Release-note templates instead require a release pipeline and are limited to one per pipeline.',
	}),
	TemplateFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'TemplateFilter' },
				description:
					'Conditions that the template must all match. These are combined with the other fields in this filter.',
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
			inheritedFromId: {
				$ref: 'IDComparator',
				description:
					'Conditions on the UUID of the template inherited from a parent team. This matches the immediate source template.',
			},
			name: {
				$ref: 'StringComparator',
				description:
					'Conditions on the template’s name, not the titles of resources created from it.',
			},
			or: {
				type: 'array',
				items: { $ref: 'TemplateFilter' },
				description:
					'Alternative conditions; the template must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the team that owns the template. Use null: true for templates without a team, including workspace and pipeline-scoped release-note templates.',
			},
			type: {
				$ref: 'StringComparator',
				description:
					'Conditions on the template’s type, such as issue, project, or document. This selects what the template creates, not the scope where the template is available.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select templates. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	TemplatePayload: () => ({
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
			template: {
				$ref: 'Template',
				description: 'The template that was created or updated.',
			},
		},
		description: 'The result of a template mutation.',
	}),
	TemplateSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the template.' },
		},
		description:
			'Reusable defaults for creating issues, projects, documents, and other resources. The template’s name and description help people choose it; templateData holds the fields and content it applies. Templates can belong to the workspace, a team, or a release pipeline, and team templates can be inherited.',
	}),
	TemplateUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					'Icon color as a hexadecimal CSS color. Null clears the color.',
			},
			description: {
				type: 'string',
				description:
					'Description of when to use the template. The content it applies belongs in templateData. Pass null to clear this description, or omit to keep it.',
			},
			icon: {
				type: 'string',
				description:
					'Emoji or decorative icon identifier. Null clears the icon.',
			},
			name: { type: 'string', description: 'The template name.' },
			sortOrder: {
				type: 'number',
				description:
					'Position in the template list. Lower values appear first.',
			},
			teamId: {
				type: 'string',
				description:
					'UUID of the team that owns the template. Null moves a team template to the workspace; omit to keep its scope. Changing scope requires permission to manage templates at both the source and destination. Release-note templates remain scoped to their pipeline.',
			},
			templateData: {
				description:
					'The complete replacement configuration for the template’s existing type, supplied as a JSON object or a JSON-encoded string. Include the fields and nested content you want to keep; this does not merge individual keys with the old configuration. Omit it to leave the configuration unchanged; null is not accepted.',
			},
		},
		additionalProperties: false,
		description:
			'The changes to a template’s metadata, scope, or saved defaults. Omitted fields keep their values, but templateData replaces the whole configuration when supplied. The template’s type cannot be changed through this input.',
	}),
	TierSort: () => ({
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
		description: 'Customer tier sorting options.',
	}),
	TimeSchedule: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			config: {
				$ref: 'TimeScheduleConfigSummary',
				description: '[ALPHA] The schedule configuration.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			entries: {
				type: 'array',
				items: { $ref: 'TimeScheduleEntrySummary' },
				description:
					'Non-overlapping shifts used to determine the current on-call user. Null if no entries are stored.',
			},
			externalId: {
				type: 'string',
				description:
					'Schedule identifier in the external service. Unique within the workspace; null for a schedule without an external reference.',
			},
			externalUrl: {
				type: 'string',
				description:
					'URL of the schedule in its source service. Null if not set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			integration: {
				$ref: 'IntegrationSummary',
				description:
					'The integration that syncs this schedule. Null for a schedule managed directly through the API.',
			},
			name: { type: 'string', description: 'The name of the schedule.' },
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace of the schedule.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'An on-call schedule that a team’s triage responsibility can use to choose who handles incoming issues. entries contains the actual shifts and determines who is on call now; config can describe upcoming shifts for display. A schedule can be maintained through the API or synced from an integration. Creating a schedule alone does not connect it to a team—reference it from the team’s triage responsibility.',
	}),
	TimeScheduleConfigInput: () => ({
		type: 'object',
		properties: {
			nextShiftByUserId: {
				type: ['object', 'array', 'string', 'number', 'boolean'],
				description:
					'Record of the next on-call shift keyed by Linear user id, e.g. `{ "<linearUserId>": { "startsAt": "X", "endsAt": "Y" } }`.',
			},
		},
		required: ['nextShiftByUserId'],
		additionalProperties: false,
		description:
			'[ALPHA] Upcoming shifts for displaying when each Linear user is next on call. nextShiftByUserId maps user UUIDs to startsAt and endsAt values. Each user must be accessible, and startsAt must be in the future, allowing one minute for request processing. This is display information; entries remains the source for current triage responsibility.',
	}),
	TimeScheduleConfigSummary: () => ({
		type: 'object',
		properties: {
			nextShiftByUserId: {
				description:
					'Record of the next on-call shift keyed by Linear user id, e.g. `{ "<linearUserId>": { "startsAt": "X", "endsAt": "Y" } }`.',
			},
		},
		description: '[ALPHA] The configuration of a time schedule.',
	}),
	TimeScheduleConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'TimeSchedule' },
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
	TimeScheduleCreateInput: () => ({
		type: 'object',
		properties: {
			config: {
				$ref: 'TimeScheduleConfigInput',
				description: '[ALPHA] The schedule configuration.',
			},
			entries: {
				type: 'array',
				items: { $ref: 'TimeScheduleEntryInput' },
				description:
					'The complete shift list, with at most 200 entries. Each shift needs startsAt, endsAt, and userId or userEmail. Shifts must not overlap; adjacent entries with the same user and override must be combined. On update, this replaces the previous list rather than appending to it. An empty list leaves nobody scheduled.',
			},
			externalId: {
				type: 'string',
				description:
					'Schedule identifier in the external service, unique within the workspace.',
			},
			externalUrl: {
				type: 'string',
				description: 'The URL to the external schedule.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: {
				type: 'string',
				description: 'Schedule name, from 1 to 60 characters.',
			},
		},
		required: ['entries', 'name'],
		additionalProperties: false,
		description:
			'A name and complete shift list for an API-managed on-call schedule. Provide at most 200 non-overlapping entries. If your system has its own schedule ID, store it in externalId so later calls can use timeScheduleUpsertExternal. The schedule can then be referenced by a team’s triage responsibility.',
	}),
	TimeScheduleEntryInput: () => ({
		type: 'object',
		properties: {
			endsAt: {
				type: 'string',
				description:
					'The end time of the schedule entry in ISO 8601 date-time format.',
			},
			overriddenUser: {
				$ref: 'TimeScheduleUserInput',
				description:
					'[ALPHA] The user this entry replaced, set when the entry is an override.',
			},
			startsAt: {
				type: 'string',
				description:
					'The start time of the schedule entry in ISO 8601 date-time format.',
			},
			userEmail: {
				type: 'string',
				description:
					'The external email, name or reference text for the user when the reference cannot be mapped to a Linear user id.',
			},
			userId: {
				type: 'string',
				description:
					'The Linear user id of the referenced user. If the reference cannot be mapped to a Linear user then `userEmail` can be used instead.',
			},
		},
		required: ['endsAt', 'startsAt'],
		additionalProperties: false,
		description:
			'One shift with a start time, end time, and responsible user. Provide userId when the person is known in Linear, or userEmail as an external reference. The end cannot be earlier than the start, and shifts in the schedule must not overlap. Combine adjacent shifts for the same user and override into one entry.',
	}),
	TimeScheduleEntrySummary: () => ({
		type: 'object',
		properties: {
			endsAt: {
				type: 'string',
				description:
					'The end time of the schedule entry in ISO 8601 date-time format.',
			},
			startsAt: {
				type: 'string',
				description:
					'The start time of the schedule entry in ISO 8601 date-time format.',
			},
			userEmail: {
				type: 'string',
				description:
					'The external email, name or reference text for the user when the reference cannot be mapped to a Linear user id.',
			},
			userId: {
				type: 'string',
				description:
					'The Linear user id of the referenced user. If the reference cannot be mapped to a Linear user then `userEmail` can be used instead.',
			},
		},
		description:
			'A single entry in a time schedule, defining a time range and the user responsible during that period.',
	}),
	TimeSchedulePayload: () => ({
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
			timeSchedule: {
				$ref: 'TimeSchedule',
				description: 'The time schedule that was created or updated.',
			},
		},
		description: 'The result of a time schedule mutation.',
	}),
	TimeScheduleSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the schedule.' },
		},
		description:
			'An on-call schedule that a team’s triage responsibility can use to choose who handles incoming issues. entries contains the actual shifts and determines who is on call now; config can describe upcoming shifts for display. A schedule can be maintained through the API or synced from an integration. Creating a schedule alone does not connect it to a team—reference it from the team’s triage responsibility.',
	}),
	TimeScheduleUpdateInput: () => ({
		type: 'object',
		properties: {
			config: {
				$ref: 'TimeScheduleConfigInput',
				description:
					'[ALPHA] The schedule configuration. Pass null to clear it.',
			},
			entries: {
				type: 'array',
				items: { $ref: 'TimeScheduleEntryInput' },
				description:
					'The complete shift list, with at most 200 entries. Each shift needs startsAt, endsAt, and userId or userEmail. Shifts must not overlap; adjacent entries with the same user and override must be combined. On update, this replaces the previous list rather than appending to it. An empty list leaves nobody scheduled.',
			},
			externalId: {
				type: 'string',
				description:
					'Schedule identifier in the external service, unique within the workspace.',
			},
			externalUrl: {
				type: 'string',
				description: 'The URL to the external schedule.',
			},
			name: {
				type: 'string',
				description: 'Schedule name, from 1 to 60 characters.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an API-managed schedule. Omitted fields remain unchanged, while entries replaces the complete shift list; use an empty list to clear all shifts. name, entries, externalId, and externalUrl do not accept null. config can be cleared with null. Integration-managed schedules must be refreshed from their integration instead.',
	}),
	TimeScheduleUserInput: () => ({
		type: 'object',
		properties: {
			userEmail: {
				type: 'string',
				description:
					'The external email, name or reference text for the user when the reference cannot be mapped to a Linear user id.',
			},
			userId: {
				type: 'string',
				description:
					'The Linear user id of the referenced user. If the reference cannot be mapped to a Linear user then `userEmail` can be used instead.',
			},
		},
		additionalProperties: false,
		description:
			'A schedule participant identified by userId or an external userEmail reference.',
	}),
	TriageResponsibility: () => ({
		type: 'object',
		properties: {
			action: {
				$ref: 'TriageResponsibilityAction',
				description: 'The action to take when an issue is added to triage.',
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
			currentUser: {
				$ref: 'UserSummary',
				description:
					'The user selected by the current manual rotation position or active schedule shift, if that user is eligible. Reading this field does not advance the rotation. Null can mean no active shift, an unavailable or ineligible selected user, or a workspace plan without triage responsibility. For a notify rule, this field does not enumerate every notification recipient.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			manualSelection: {
				$ref: 'TriageResponsibilityManualSelectionSummary',
				description:
					'Manually selected users. Null when responsibility is determined by timeSchedule.',
			},
			team: {
				$ref: 'TeamSummary',
				description: 'The team to which the triage responsibility belongs to.',
			},
			timeSchedule: {
				$ref: 'TimeScheduleSummary',
				description:
					'On-call schedule that determines the responsible user. Null when manualSelection is used.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'The rule that chooses who handles issues entering a team’s triage queue. action either notifies responsible users or assigns the issue. Each team has at most one rule, with responsibility supplied by exactly one manual user list or time schedule. Eligible users must be active, available, and able to access the team’s issues.',
	}),
	TriageResponsibilityAction: () => ({
		type: 'string',
		enum: ['assign', 'notify'],
		description:
			'Which action should be taken after an issue is added to triage.',
	}),
	TriageResponsibilityConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'TriageResponsibility' },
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
	TriageResponsibilityCreateInput: () => ({
		type: 'object',
		properties: {
			action: {
				type: 'string',
				description: 'Action when an issue enters triage: notify or assign.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			manualSelection: {
				$ref: 'TriageResponsibilityManualSelectionInput',
				description:
					'Users responsible for triage. Setting this replaces any time schedule; cannot be combined with timeScheduleId.',
			},
			teamId: {
				type: 'string',
				description:
					'The identifier of the team associated with the triage responsibility.',
			},
			timeScheduleId: {
				type: 'string',
				description:
					'UUID of the on-call schedule. Cannot be combined with manualSelection',
			},
		},
		required: ['action', 'teamId'],
		additionalProperties: false,
		description:
			'A rule for handling new triage issues in one team. Provide the team UUID, choose notify or assign, and supply exactly one of manualSelection or timeScheduleId. The team must not already have a triage responsibility, and the caller must have permission to manage it.',
	}),
	TriageResponsibilityManualSelectionInput: () => ({
		type: 'object',
		properties: {
			userIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Ordered user UUIDs. Notification rules notify eligible users; assignment rules rotate through them, skipping inactive, unavailable, or inaccessible users.',
			},
		},
		required: ['userIds'],
		additionalProperties: false,
		description:
			'The ordered set of Linear users responsible for triage. With assign, Linear rotates through eligible users; with notify, it notifies eligible users in the selection. Supply user UUIDs, not email addresses. Invalid UUIDs are rejected, and IDs that do not resolve to users are removed; a nonempty list with no valid users is rejected.',
	}),
	TriageResponsibilityManualSelectionSummary: () => ({
		type: 'object',
		properties: {
			userIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Ordered user UUIDs. Notification rules notify eligible users; assignment rules rotate through them, skipping inactive, unavailable, or inaccessible users.',
			},
		},
		description:
			'Manual triage responsibility configuration specifying a set of users to assign triaged issues to, with optional round-robin rotation.',
	}),
	TriageResponsibilityPayload: () => ({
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
			triageResponsibility: {
				$ref: 'TriageResponsibility',
				description: 'The triage responsibility that was created or updated.',
			},
		},
		description: 'The result of a triage responsibility mutation.',
	}),
	TriageResponsibilitySummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'The rule that chooses who handles issues entering a team’s triage queue. action either notifies responsible users or assigns the issue. Each team has at most one rule, with responsibility supplied by exactly one manual user list or time schedule. Eligible users must be active, available, and able to access the team’s issues.',
	}),
	TriageResponsibilityUpdateInput: () => ({
		type: 'object',
		properties: {
			action: {
				type: 'string',
				description: 'Action when an issue enters triage: notify or assign.',
			},
			manualSelection: {
				$ref: 'TriageResponsibilityManualSelectionInput',
				description:
					'Users responsible for triage. Setting this replaces any time schedule; cannot be combined with timeScheduleId.',
			},
			timeScheduleId: {
				type: 'string',
				description:
					'UUID of the on-call schedule. Cannot be combined with manualSelection.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a team’s triage rule. Omitted fields remain unchanged. Supplying manualSelection replaces the current time schedule; supplying timeScheduleId replaces the manual selection. Do not supply both. The team cannot be changed through this input.',
	}),
	UploadFile: () => ({
		type: 'object',
		properties: {
			assetUrl: {
				type: 'string',
				description:
					'URL to reference in issue descriptions, comments, or attachments after the upload succeeds.',
			},
			contentType: {
				type: 'string',
				description:
					"MIME type to send in the upload request's Content-Type header.",
			},
			filename: {
				type: 'string',
				description:
					'The generated storage path. The original filename is preserved in the download headers.',
			},
			headers: {
				type: 'array',
				items: { $ref: 'UploadFileHeaderSummary' },
				description:
					'Headers required by the PUT request, in addition to Content-Type matching contentType.',
			},
			metaData: {
				description:
					'Optional metadata associated with the upload, such as the related issue or comment ID.',
			},
			size: {
				type: 'integer',
				description:
					'The exact number of bytes expected in the upload request.',
			},
			uploadUrl: {
				type: 'string',
				description:
					'Signed URL for an HTTP PUT of the file bytes. The request must start within one minute of generating the URL.',
			},
		},
		description:
			'Instructions for uploading one file directly to Linear’s storage. Send the raw file bytes in an HTTP PUT to uploadUrl, with every returned header and a Content-Type matching contentType. After that request succeeds, use assetUrl to reference the file in Linear. Preparing these instructions does not upload the file or attach it to an issue.',
	}),
	UploadFileHeaderSummary: () => ({
		type: 'object',
		properties: {
			key: { type: 'string', description: 'Upload file header key.' },
			value: { type: 'string', description: 'Upload file header value.' },
		},
		description: 'An HTTP header required by the signed upload request.',
	}),
	UploadPayload: () => ({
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
			uploadFile: {
				$ref: 'UploadFile',
				description:
					'The upload file details including signed URL, asset URL, and required headers. Null if the upload could not be prepared.',
			},
		},
		description:
			'The result of preparing a direct upload. success confirms that an upload destination was prepared, not that file bytes have reached storage. Read uploadFile, perform its PUT request, and only then use the asset URL in content or an attachment.',
	}),
	UsageAlert: () => ({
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
			metadata: {
				description:
					"Type-specific snapshot captured when the alert was triggered, keyed by the alert type — for example the credit balance and threshold for a lowBalance alert. A resolution entry is added once new usage credits have landed and cleared the alert's condition.",
			},
			resolvedAt: {
				type: 'string',
				description:
					'The time when the usage alert was resolved or archived. Null if the alert is still active.',
			},
			type: {
				type: 'string',
				description: 'The kind of usage alert that was triggered.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A usage alert triggered when a workspace crosses a billing or consumption threshold.',
	}),
	UsageAlertConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'UsageAlert' },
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
	UsageAlertFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'UsageAlertFilter' },
				description:
					'Compound filters, all of which need to be matched by the alert. An empty list adds no constraint.',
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
				items: { $ref: 'UsageAlertFilter' },
				description:
					'Compound filters, at least one of which needs to be matched by the alert. An empty list adds no constraint.',
			},
			type: {
				$ref: 'UsageAlertTypeComparator',
				description: 'Comparator for the condition the alert was triggered by.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters recorded usage alerts by the condition that triggered them and common entity fields. Filtering by type does not indicate whether the condition is still active; inspect resolvedAt on each result.',
	}),
	UsageAlertType: () => ({
		type: 'string',
		enum: [
			'exhausted',
			'expiringPromoCredit',
			'lowBalance',
			'spendLimitReached',
		],
		description: 'The condition a usage alert was triggered by.',
	}),
	UsageAlertTypeComparator: () => ({
		type: 'object',
		properties: {
			eq: { $ref: 'UsageAlertType', description: 'Matches the given value.' },
			in: {
				type: 'array',
				items: { $ref: 'UsageAlertType' },
				description:
					'Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing.',
			},
			neq: { $ref: 'UsageAlertType', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { $ref: 'UsageAlertType' },
				description:
					'Values to exclude from the match. For scalar comparisons, an empty list adds no restriction.',
			},
		},
		additionalProperties: false,
		description: 'Comparator for the condition a usage alert was triggered by.',
	}),
	User: () => ({
		type: 'object',
		properties: {
			active: {
				type: 'boolean',
				description:
					'Whether the account is currently active in the workspace. False for suspended or otherwise disabled accounts; disableReason explains the recorded reason. Inactive user records can still appear on historical work.',
			},
			admin: {
				type: 'boolean',
				description:
					'Whether the user is a workspace administrator. On Free plans, all members are treated as admins.',
			},
			app: {
				type: 'boolean',
				description:
					'Whether this account represents an installed application rather than a person.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			avatarBackgroundColor: {
				type: 'string',
				description:
					'The background color of the avatar for users without set avatar.',
			},
			avatarUrl: {
				type: 'string',
				description: 'The avatar image URL. Null if no avatar has been set.',
			},
			calendarHash: {
				type: 'string',
				description:
					'[DEPRECATED] Hash for the user to be used in calendar URLs.',
			},
			canAccessAnyPublicTeam: {
				type: 'boolean',
				description:
					'Whether this user can access any public team in the workspace. True for non-guest members and app users with public team access.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			createdIssueCount: {
				type: 'integer',
				description: 'Number of issues created.',
			},
			description: {
				type: 'string',
				description:
					'A short description of the user, such as their title or a brief bio.',
			},
			disableReason: {
				type: 'string',
				description:
					'The reason why the user account is disabled. Null if the user is active. Possible values include admin suspension, downgrade, voluntary departure, or pending invite.',
			},
			displayName: {
				type: 'string',
				description:
					"The user's display (nick) name. Must be unique within the workspace.",
			},
			email: { type: 'string', description: "The user's email address." },
			gitHubUserId: {
				type: 'string',
				description: "The user's GitHub user ID.",
			},
			guest: {
				type: 'boolean',
				description:
					'Whether the user is a guest in the workspace and limited to accessing a subset of teams.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initials: { type: 'string', description: 'The initials of the user.' },
			isAssignable: {
				type: 'boolean',
				description:
					'Whether the user can be assigned to issues. Active app users require the assignments capability. The Linear agent also requires coding sessions to be enabled.',
			},
			isMe: {
				type: 'boolean',
				description: 'Whether the user is the currently authenticated user.',
			},
			isMentionable: {
				type: 'boolean',
				description:
					'Whether the user can be mentioned. Active app users require the mentions capability.',
			},
			lastSeen: {
				type: 'string',
				description:
					'The last time the user was seen online. Updated based on user activity. Null if the user has never been seen.',
			},
			name: { type: 'string', description: "The user's full name." },
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the user belongs to.',
			},
			owner: {
				type: 'boolean',
				description:
					'Whether the user is a workspace owner, which is the highest permission level.',
			},
			statusEmoji: {
				type: 'string',
				description:
					"The emoji representing the user's current status. Null if no status is set.",
			},
			statusLabel: {
				type: 'string',
				description:
					"The text label of the user's current status. Null if no status is set.",
			},
			statusUntilAt: {
				type: 'string',
				description:
					'The time at which the current status is cleared. Null if the status has no expiration.',
			},
			supportsAgentSessions: {
				type: 'boolean',
				description: 'Whether this agent user supports agent sessions.',
			},
			timezone: {
				type: 'string',
				description:
					'The user’s IANA time zone, such as Europe/Helsinki. This is used for user-specific schedules and reminders. Null if no time zone has been recorded.',
			},
			title: { type: 'string', description: "The user's job title." },
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: { type: 'string', description: "User's profile URL." },
		},
		description:
			'A person or application account in a workspace. Workspace roles and team memberships determine which data the account can access; guests are limited to teams they join. Use viewer to identify the account making the current request, including application accounts.',
	}),
	UserAdminPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'User admin operation response.',
	}),
	UserCollectionFilter: () => ({
		type: 'object',
		properties: {
			active: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user is active in the workspace. This is account membership state, not whether the user is currently online.',
			},
			admin: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user has the workspace admin role. Workspace owners have a separate role; use owner to test for them.',
			},
			and: {
				type: 'array',
				items: { $ref: 'UserCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			app: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user represents an installed application rather than a person.',
			},
			assignedIssues: {
				$ref: 'IssueCollectionFilter',
				description:
					'Conditions on issues assigned to the user. Use some to find a user with a matching issue, or length to test the number of assigned issues.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			displayName: {
				$ref: 'StringComparator',
				description: "Comparator for the user's display name.",
			},
			email: {
				$ref: 'StringComparator',
				description: "Comparator for the user's email.",
			},
			every: {
				$ref: 'UserFilter',
				description: 'Filters that needs to be matched by all users.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			invited: {
				$ref: 'BooleanComparator',
				description: "Comparator for the user's invited status.",
			},
			isInvited: {
				$ref: 'BooleanComparator',
				description: "Comparator for the user's invited status.",
			},
			isMe: {
				$ref: 'BooleanComparator',
				description:
					'Use { eq: true } for the authenticated user or { eq: false } for other users. The value is a BooleanComparator, not a bare boolean.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection.',
			},
			name: {
				$ref: 'StringComparator',
				description: "Comparator for the user's name.",
			},
			or: {
				type: 'array',
				items: { $ref: 'UserCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			owner: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user has the workspace owner role. This does not test ownership of a team.',
			},
			some: {
				$ref: 'UserFilter',
				description: 'Filters that needs to be matched by some users.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of users. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	UserContextViewType: () => ({
		type: 'string',
		enum: ['assigned'],
		description: 'A built-in user view used by notification subscriptions.',
	}),
	UserFilter: () => ({
		type: 'object',
		properties: {
			active: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user is active in the workspace. This is account membership state, not whether the user is currently online.',
			},
			admin: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user has the workspace admin role. Workspace owners have a separate role; use owner to test for them.',
			},
			and: {
				type: 'array',
				items: { $ref: 'UserFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			app: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user represents an installed application rather than a person.',
			},
			assignedIssues: {
				$ref: 'IssueCollectionFilter',
				description:
					'Conditions on issues assigned to the user. Use some to find a user with a matching issue, or length to test the number of assigned issues.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			displayName: {
				$ref: 'StringComparator',
				description: "Comparator for the user's display name.",
			},
			email: {
				$ref: 'StringComparator',
				description: "Comparator for the user's email.",
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			invited: {
				$ref: 'BooleanComparator',
				description: "Comparator for the user's invited status.",
			},
			isInvited: {
				$ref: 'BooleanComparator',
				description: "Comparator for the user's invited status.",
			},
			isMe: {
				$ref: 'BooleanComparator',
				description:
					'Use { eq: true } for the authenticated user or { eq: false } for other users. The value is a BooleanComparator, not a bare boolean.',
			},
			name: {
				$ref: 'StringComparator',
				description: "Comparator for the user's name.",
			},
			or: {
				type: 'array',
				items: { $ref: 'UserFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			owner: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user has the workspace owner role. This does not test ownership of a team.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters users by identity, workspace role, active or invited state, or assigned issues. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	UserFlagType: () => ({
		type: 'string',
		enum: [
			'agentExamplesDismissed',
			'agentHomeHeadlineSeen',
			'agentHomePageNotice',
			'agentLoopsPromoShown',
			'agentSharedSkillsPromoDismissed',
			'agentSharedSkillsSplashAnimationSeen',
			'all',
			'analyticsWelcomeDismissed',
			'canPlaySnake',
			'canPlayTetris',
			'commandMenuClearShortcutTip',
			'completedOnboarding',
			'cycleWelcomeDismissed',
			'desktopDownloadToastDismissed',
			'desktopInstalled',
			'desktopTabsOnboardingDismissed',
			'dueDateShortcutMigration',
			'editorSlashCommandUsed',
			'emptyActiveIssuesDismissed',
			'emptyBacklogDismissed',
			'emptyCustomViewsDismissed',
			'emptyMyIssuesDismissed',
			'emptyParagraphSlashCommandTip',
			'figmaPluginBannerDismissed',
			'figmaPromptDismissed',
			'helpIslandFeatureInsightsDismissed',
			'homeCardsEmptyStateDismissed',
			'importBannerDismissed',
			'initiativesBannerDismissed',
			'insightsHelpDismissed',
			'insightsWelcomeDismissed',
			'issueLabelSuggestionUsed',
			'issueMovePromptCompleted',
			'joinTeamIntroductionDismissed',
			'listSelectionTip',
			'loopEditRestrictionSpeedbumpShown',
			'migrateThemePreference',
			'milestoneOnboardingIsSeenAndDismissed',
			'pinnedDocumentsEmptyStateDismissed',
			'projectBacklogWelcomeDismissed',
			'projectBoardOnboardingIsSeenAndDismissed',
			'projectUpdatesWelcomeDismissed',
			'projectWelcomeDismissed',
			'pulseWelcomeDismissed',
			'reviewsPromptToConnectGithubDismissed',
			'rewindBannerDismissed',
			'slackAgentPromoFromCreateNewIssueShown',
			'slackAiFeedbackAcknowledgementShown',
			'slackBotWelcomeMessageShown',
			'slackCommentReactionTipShown',
			'slackProjectChannelsPromoDismissed',
			'slackProjectChannelsPromoShown',
			'teamsBotWelcomeMessageShown',
			'teamsPageIntroductionDismissed',
			'threadedCommentsNudgeIsSeen',
			'triageWelcomeDismissed',
			'tryCodexDismissed',
			'tryCursorDismissed',
			'tryCyclesDismissed',
			'tryGithubDismissed',
			'tryInvitePeopleDismissed',
			'tryRoadmapsDismissed',
			'tryTriageDismissed',
			'updatedSlackThreadSyncIntegration',
			'workspaceSetupCompletedHidden',
		],
		description: 'The types of flags that the user can have.',
	}),
	UserFlagUpdateOperation: () => ({
		type: 'string',
		enum: ['clear', 'decr', 'incr', 'lock'],
		description: 'Operations that can be applied to UserFlagType.',
	}),
	UserPayload: () => ({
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
			user: {
				$ref: 'User',
				description: 'The user that was created or updated.',
			},
		},
		description: 'User operation response.',
	}),
	UserRoleType: () => ({
		type: 'string',
		enum: ['admin', 'app', 'guest', 'owner', 'user'],
		description:
			'The different permission roles available to users in a workspace.',
	}),
	UserSettings: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			autoAssignToSelf: {
				type: 'boolean',
				description:
					'Whether to auto-assign newly created issues to the current user by default.',
			},
			calendarHash: {
				type: 'string',
				description:
					'A unique hash for the user, used to construct secure calendar subscription URLs.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			feedLastSeenTime: {
				type: 'string',
				description: "The user's last seen time for the pulse feed.",
			},
			feedSummarySchedule: {
				$ref: 'FeedSummarySchedule',
				description:
					"The user's preferred schedule for receiving feed summary digests. Null if the user has not set a preference and will use the workspace default.",
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			notificationChannelPreferences: {
				$ref: 'NotificationChannelPreferencesSummary',
				description:
					"The user's notification channel preferences, indicating which notification delivery channels (email, in-app, mobile push, Slack) are enabled.",
			},
			showCodeBlockLineNumbers: {
				type: 'boolean',
				description: 'Whether to show line numbers in code blocks.',
			},
			showFullUserNames: {
				type: 'boolean',
				description:
					'Whether to show full user names instead of display names.',
			},
			subscribedToChangelog: {
				type: 'boolean',
				description:
					'Whether this user is subscribed to receive changelog emails about Linear product updates.',
			},
			subscribedToDPA: {
				type: 'boolean',
				description:
					'Whether this user is subscribed to receive Data Processing Agreement (DPA) related emails.',
			},
			subscribedToInviteAccepted: {
				type: 'boolean',
				description:
					'Whether this user is subscribed to receive email notifications when their workspace invitations are accepted.',
			},
			subscribedToPrivacyLegalUpdates: {
				type: 'boolean',
				description:
					'Whether this user is subscribed to receive emails about privacy policy and legal updates.',
			},
			theme: {
				$ref: 'UserSettingsThemeSummary',
				description:
					"The user's theme configuration for the specified color mode (light/dark) and device type (desktop/mobile). Returns null if no valid theme preset is configured.",
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			user: {
				$ref: 'UserSummary',
				description: 'The user that these settings belong to.',
			},
		},
		description:
			'A user’s preferences for notifications and the Linear app within a workspace. Channel preferences enable delivery methods, category preferences choose which events use them, and delivery preferences control scheduling. These are separate from billing subscriptions.',
	}),
	UserSettingsFlagPayload: () => ({
		type: 'object',
		properties: {
			flag: { type: 'string', description: 'The flag key which was updated.' },
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
			value: { type: 'integer', description: 'The flag value after update.' },
		},
		description: 'User settings flag update response.',
	}),
	UserSettingsFlagsResetPayload: () => ({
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
		description: 'User settings flags reset response.',
	}),
	UserSettingsPayload: () => ({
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
			userSettings: {
				$ref: 'UserSettings',
				description: "The user's settings.",
			},
		},
		description: 'User settings operation response.',
	}),
	UserSettingsThemePreset: () => ({
		type: 'string',
		enum: [
			'classicDark',
			'custom',
			'dark',
			'light',
			'magicBlue',
			'pureLight',
			'system',
		],
		description: 'Theme preset options',
	}),
	UserSettingsThemeSummary: () => ({
		type: 'object',
		properties: {
			preset: {
				$ref: 'UserSettingsThemePreset',
				description: 'The theme preset.',
			},
		},
		description:
			"The user's resolved theme configuration for a specific color mode and device type.",
	}),
	UserSettingsUpdateInput: () => ({
		type: 'object',
		properties: {
			notificationCategoryPreferences: {
				$ref: 'NotificationCategoryPreferencesInput',
				description:
					'Category and channel preferences to change. Merged with existing preferences; omitted values remain unchanged.',
			},
			notificationChannelPreferences: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description:
					'Delivery channels to enable or disable. Omitted channels remain unchanged.',
			},
			notificationDeliveryPreferences: {
				$ref: 'NotificationDeliveryPreferencesInput',
				description:
					'Replacement delivery schedules. Mobile delivery uses one shared time range across enabled days. Supplying mobile also enables mobile notifications unless its notificationsDisabled is true; an explicitly supplied notificationChannelPreferences.mobile takes precedence.',
			},
			settings: {
				description:
					"The user's settings. Merged key by key into the existing settings: keys missing from the object are left unchanged, and a key set to null is removed.",
			},
			subscribedToChangelog: {
				type: 'boolean',
				description:
					'Whether this user is subscribed to changelog email or not.',
			},
			subscribedToDPA: {
				type: 'boolean',
				description: 'Whether this user is subscribed to DPA emails or not.',
			},
			subscribedToGeneralMarketingCommunications: {
				type: 'boolean',
				description:
					'Whether this user is subscribed to general marketing communications or not.',
			},
			subscribedToInviteAccepted: {
				type: 'boolean',
				description:
					'Whether this user is subscribed to invite accepted emails or not.',
			},
			subscribedToPrivacyLegalUpdates: {
				type: 'boolean',
				description:
					'Whether this user is subscribed to privacy and legal update emails or not.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to notification and app preferences. Omitted fields keep their values. General settings merge by key, notification categories and channels merge with existing preferences, and delivery schedules use the replacement rules described on that field.',
	}),
	UserSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: "The user's full name." },
			title: { type: 'string', description: "The user's job title." },
		},
		description:
			'A person or application account in a workspace. Workspace roles and team memberships determine which data the account can access; guests are limited to teams they join. Use viewer to identify the account making the current request, including application accounts.',
	}),
	UserUpdateInput: () => ({
		type: 'object',
		properties: {
			avatarUrl: {
				type: 'string',
				description:
					'An HTTP or HTTPS URL for the avatar image. Null removes the avatar.',
			},
			description: {
				type: 'string',
				description: 'The user description or a short bio.',
			},
			displayName: {
				type: 'string',
				description:
					'The user’s workspace username, using letters, numbers, hyphens, underscores, and periods. It must be unique within the workspace. Identity-provider rules can prevent changes to this value.',
			},
			name: {
				type: 'string',
				description:
					'The user’s full name. Name changes can be blocked when the account is managed by an identity provider that does not allow them.',
			},
			statusEmoji: {
				type: 'string',
				description: 'The emoji part of the user status.',
			},
			statusLabel: {
				type: 'string',
				description: 'The label part of the user status.',
			},
			statusUntilAt: {
				type: 'string',
				description:
					'The time at which the status is cleared. Null removes its expiration.',
			},
			timezone: {
				type: 'string',
				description: 'The user’s IANA time zone, such as Europe/Helsinki.',
			},
			title: { type: 'string', description: "The user's job title." },
		},
		additionalProperties: false,
		description:
			'Changes to a user’s profile. Omitted fields keep their values. You can update your own profile; changing another user requires member-management permission. Identity-provider rules can prevent name changes, and application accounts only accept name and displayName.',
	}),
	ViewPreferences: () => ({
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
			preferences: {
				$ref: 'ViewPreferencesValuesSummary',
				description:
					'The settings stored on this record, which may contain only a subset of the available fields. Unset values fall back to workspace or system defaults when the view is displayed; this field does not return that merged result.',
			},
			type: {
				type: 'string',
				description:
					'The type of view preferences: "organization" for workspace-wide defaults or "user" for personal overrides.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			viewType: {
				type: 'string',
				description:
					'The kind of view these settings apply to, such as board, cycle, project, or customView.',
			},
		},
		description:
			'A saved set of display settings for a particular view and scope. Workspace defaults and personal overrides are separate records; personal values take precedence when the view is displayed. These settings control presentation, while a custom view’s filters determine its matching items.',
	}),
	ViewPreferencesCreateInput: () => ({
		type: 'object',
		properties: {
			customViewId: {
				type: 'string',
				description:
					'UUID of the custom view whose display settings are being saved.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			initiativeLabelId: {
				type: 'string',
				description:
					'UUID of the initiative label whose view these settings apply to.',
			},
			insights: {
				description: 'The default parameters for the insight on that view.',
			},
			labelId: {
				type: 'string',
				description:
					'UUID of the issue label whose view these settings apply to.',
			},
			preferences: {
				type: ['object', 'array', 'string', 'number', 'boolean'],
				description:
					'The display settings to store. Supply the values you want this record to override; omitted fields use the next available workspace or system default when the view is displayed.',
			},
			projectId: {
				type: 'string',
				description: 'UUID of the project whose view these settings apply to.',
			},
			projectLabelId: {
				type: 'string',
				description:
					'UUID of the project label whose view these settings apply to.',
			},
			releasePipelineId: {
				type: 'string',
				description:
					'UUID of the release pipeline whose view these settings apply to.',
			},
			teamId: {
				type: 'string',
				description: 'UUID of the team whose view these settings apply to.',
			},
			type: {
				$ref: 'ViewPreferencesType',
				description:
					'Whether to save personal overrides for the current user or workspace defaults.',
			},
			userId: {
				type: 'string',
				description:
					'UUID of the user whose profile view these settings apply to. This is not the owner of the preferences.',
			},
			viewType: {
				$ref: 'ViewType',
				description: 'The kind of view these settings apply to.',
			},
		},
		required: ['preferences', 'type', 'viewType'],
		additionalProperties: false,
		description:
			'The view, scope, and display settings to save. Use type user for your personal overrides or organization for defaults shared in that scope. Entity-specific views require the corresponding ID, such as teamId for cycle views or customViewId for saved views.',
	}),
	ViewPreferencesPayload: () => ({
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
			viewPreferences: {
				$ref: 'ViewPreferences',
				description: 'The view preferences entity being mutated.',
			},
		},
		description: 'The result of a view preferences mutation.',
	}),
	ViewPreferencesSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A saved set of display settings for a particular view and scope. Workspace defaults and personal overrides are separate records; personal values take precedence when the view is displayed. These settings control presentation, while a custom view’s filters determine its matching items.',
	}),
	ViewPreferencesType: () => ({
		type: 'string',
		enum: ['organization', 'user'],
		description:
			'The type of view preferences (either user or workspace level preferences).',
	}),
	ViewPreferencesUpdateInput: () => ({
		type: 'object',
		properties: {
			insights: {
				description: 'The default parameters for the insight on that view.',
			},
			preferences: {
				description:
					'The complete replacement set of display overrides. Include existing keys you want to keep. An empty object removes the record’s display overrides so the view can use its fallback defaults.',
			},
		},
		additionalProperties: false,
		description:
			'The settings to replace on an existing preferences record. Omit preferences or insights to keep that whole object unchanged. When supplying either object, include the existing values you want to retain; its individual keys are not merged.',
	}),
	ViewPreferencesValuesSummary: () => ({
		type: 'object',
		properties: {
			automationFieldLastExecuted: {
				type: 'boolean',
				description: 'Whether to show the loop last executed field.',
			},
			automationFieldStats: {
				type: 'boolean',
				description: 'Whether to show loop run statistics.',
			},
			automationFieldTeam: {
				type: 'boolean',
				description: 'Whether to show the loop team field.',
			},
			automationFieldTrigger: {
				type: 'boolean',
				description: 'Whether to show the loop trigger field.',
			},
			automationGrouping: {
				type: 'string',
				description: 'The loop grouping. Values: none, team, trigger, owner.',
			},
			automationOrdering: {
				type: 'string',
				description:
					'The loop ordering. Values: name, lastExecuted, runs, trigger, team, owner, sortOrder.',
			},
			automationRunHistoryGroupNoChanges: {
				type: 'boolean',
				description:
					'Whether to group consecutive runs with no changes in Loop run history.',
			},
			automationRunHistoryShowChangeCount: {
				type: 'boolean',
				description:
					'Whether to show the number of recorded changes in Loop run history.',
			},
			automationRunHistoryShowDuration: {
				type: 'boolean',
				description: 'Whether to show the run duration in Loop run history.',
			},
			automationRunHistoryShowInitiativeIdentifier: {
				type: 'boolean',
				description:
					'Whether to show the initiative identifier in Loop run history.',
			},
			automationRunHistoryShowIssueIdentifier: {
				type: 'boolean',
				description:
					'Whether to show the issue identifier in Loop run history.',
			},
			automationRunHistoryShowProjectIdentifier: {
				type: 'boolean',
				description:
					'Whether to show the project identifier in Loop run history.',
			},
			automationShowDescendants: {
				type: 'boolean',
				description: 'Whether to show sub-team loops.',
			},
			automationShowDisabled: {
				type: 'boolean',
				description: 'Whether to show disabled loops.',
			},
			automationShowTemplates: {
				type: 'boolean',
				description:
					'Whether to show templates above the workspace loops list.',
			},
			automationStatsPeriod: {
				type: 'string',
				description:
					'Period for loop statistics: day (24 hours), week (7 days), or month (30 days).',
			},
			closedIssuesOrderedByRecency: {
				type: 'boolean',
				description:
					'Whether issues in closed columns should be ordered by recency.',
			},
			columnOrderBoard: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Group identifiers in the desired order for board columns. These reorder groups, not the issues within each group.',
			},
			columnOrderList: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Group identifiers in the desired order for list groups. These reorder groups, not the issues within each group.',
			},
			continuousPipelineReleaseFieldReleaseDate: {
				type: 'boolean',
				description:
					'Whether to show the release date field for continuous pipeline releases.',
			},
			continuousPipelineReleaseFieldReleaseNote: {
				type: 'boolean',
				description:
					'Whether to show the release-note field for continuous pipeline releases.',
			},
			continuousPipelineReleaseFieldVersion: {
				type: 'boolean',
				description:
					'Whether to show the version field for continuous pipeline releases.',
			},
			continuousPipelineReleasesViewGrouping: {
				type: 'string',
				description:
					'The continuous pipeline releases view grouping. Values: releaseDay, none.',
			},
			customViewFieldDateCreated: {
				type: 'boolean',
				description: 'Whether to show the custom view creation date field.',
			},
			customViewFieldDateUpdated: {
				type: 'boolean',
				description: 'Whether to show the custom view updated date field.',
			},
			customViewFieldOwner: {
				type: 'boolean',
				description: 'Whether to show the custom view owner field.',
			},
			customViewFieldVisibility: {
				type: 'boolean',
				description: 'Whether to show the custom view visibility field.',
			},
			customViewsOrdering: {
				type: 'string',
				description:
					'The custom views ordering. Values: name, owner, createdAt, updatedAt.',
			},
			customerFieldDomains: {
				type: 'boolean',
				description: 'Whether to show the customer domains field.',
			},
			customerFieldOwner: {
				type: 'boolean',
				description: 'Whether to show the customer owner field.',
			},
			customerFieldRequestCount: {
				type: 'boolean',
				description: 'Whether to show the customer request count field.',
			},
			customerFieldRevenue: {
				type: 'boolean',
				description: 'Whether to show the customer revenue field.',
			},
			customerFieldSize: {
				type: 'boolean',
				description: 'Whether to show the customer size field.',
			},
			customerFieldSource: {
				type: 'boolean',
				description: 'Whether to show the customer source field.',
			},
			customerFieldStatus: {
				type: 'boolean',
				description: 'Whether to show the customer status field.',
			},
			customerFieldTier: {
				type: 'boolean',
				description: 'Whether to show the customer tier field.',
			},
			customerPageNeedsFieldIssueIdentifier: {
				type: 'boolean',
				description:
					'Whether to show the issue identifier field in the customer page.',
			},
			customerPageNeedsFieldIssuePriority: {
				type: 'boolean',
				description:
					'Whether to show the issue priority field in the customer page.',
			},
			customerPageNeedsFieldIssueStatus: {
				type: 'boolean',
				description:
					'Whether to show the issue status field in the customer page.',
			},
			customerPageNeedsFieldIssueTargetDueDate: {
				type: 'boolean',
				description:
					'Whether to show the issue due date field in the customer page.',
			},
			customerPageNeedsShowCompletedIssuesAndProjects: {
				type: 'string',
				description:
					'Whether to show completed issues and projects in the customer page. Values: day, week, month, all, none.',
			},
			customerPageNeedsShowImportantFirst: {
				type: 'boolean',
				description: 'Whether to show important customer needs first.',
			},
			customerPageNeedsViewGrouping: {
				type: 'string',
				description:
					'The customer page needs view grouping. Values: statusType, none.',
			},
			customerPageNeedsViewOrdering: {
				type: 'string',
				description:
					'The customer page needs view ordering. Values: createdAt, statusType.',
			},
			customersViewOrdering: {
				type: 'string',
				description:
					'The customers view ordering. Values: name, createdAt, owner, status, revenue, size, tier, approximateNeedCount.',
			},
			dashboardFieldDateCreated: {
				type: 'boolean',
				description: 'Whether to show the dashboard creation date field.',
			},
			dashboardFieldDateUpdated: {
				type: 'boolean',
				description: 'Whether to show the dashboard updated date field.',
			},
			dashboardFieldOwner: {
				type: 'boolean',
				description: 'Whether to show the dashboard owner field.',
			},
			dashboardsOrdering: {
				type: 'string',
				description:
					'The dashboards ordering. Values: name, owner, createdAt, updatedAt.',
			},
			documentFieldCreator: {
				type: 'boolean',
				description: 'Whether to show the creator field for documents.',
			},
			documentFieldDateCreated: {
				type: 'boolean',
				description: 'Whether to show the created date field for documents.',
			},
			documentFieldDateUpdated: {
				type: 'boolean',
				description: 'Whether to show the updated date field for documents.',
			},
			documentFieldOwner: {
				type: 'boolean',
				description: 'Whether to show the owner field for documents.',
			},
			documentFieldParent: {
				type: 'boolean',
				description: 'Whether to show the parent field for documents.',
			},
			embeddedCustomerNeedsShowImportantFirst: {
				type: 'boolean',
				description: 'Whether to show important embedded customer needs first.',
			},
			embeddedCustomerNeedsViewOrdering: {
				type: 'string',
				description:
					'The embedded customer needs view ordering. Values: createdAt, customerName, customerRevenue.',
			},
			fieldAssignee: {
				type: 'boolean',
				description: 'Whether to show the issue assignee field.',
			},
			fieldCustomerCount: {
				type: 'boolean',
				description: 'Whether to show the customer request count field.',
			},
			fieldCustomerRevenue: {
				type: 'boolean',
				description: 'Whether to show the customer revenue field.',
			},
			fieldCycle: {
				type: 'boolean',
				description: 'Whether to show the cycle field.',
			},
			fieldDateArchived: {
				type: 'boolean',
				description: 'Whether to show the issue archived date field.',
			},
			fieldDateCreated: {
				type: 'boolean',
				description: 'Whether to show the issue creation date field.',
			},
			fieldDateMyActivity: {
				type: 'boolean',
				description: 'Whether to show the issue last activity date field.',
			},
			fieldDateUpdated: {
				type: 'boolean',
				description: 'Whether to show the issue updated date field.',
			},
			fieldDueDate: {
				type: 'boolean',
				description: 'Whether to show the due date field.',
			},
			fieldEstimate: {
				type: 'boolean',
				description: 'Whether to show the issue estimate field.',
			},
			fieldId: {
				type: 'boolean',
				description: 'Whether to show the issue identifier field.',
			},
			fieldLabels: {
				type: 'boolean',
				description: 'Whether to show the labels field.',
			},
			fieldLinkCount: {
				type: 'boolean',
				description: 'Whether to show the link count field.',
			},
			fieldMilestone: {
				type: 'boolean',
				description: 'Whether to show the milestone field.',
			},
			fieldPreviewLinks: {
				type: 'boolean',
				description: 'Whether to show preview links.',
			},
			fieldPriority: {
				type: 'boolean',
				description: 'Whether to show the issue priority field.',
			},
			fieldProject: {
				type: 'boolean',
				description: 'Whether to show the project field.',
			},
			fieldPullRequests: {
				type: 'boolean',
				description: 'Whether to show the pull requests field.',
			},
			fieldRelease: {
				type: 'boolean',
				description: 'Whether to show the release field.',
			},
			fieldSentryIssues: {
				type: 'boolean',
				description: 'Whether to show the Sentry issues field.',
			},
			fieldSla: {
				type: 'boolean',
				description: 'Whether to show the SLA field.',
			},
			fieldStatus: {
				type: 'boolean',
				description: 'Whether to show the issue status field.',
			},
			fieldTimeInCurrentStatus: {
				type: 'boolean',
				description: 'Whether to show the time in current status field.',
			},
			fieldUserPresence: {
				type: 'boolean',
				description:
					'Whether to show the avatars of the other people currently viewing an issue.',
			},
			groupOrderingMode: {
				type: 'string',
				description:
					'The ordering mode for groups. Supersedes projectGroupOrdering. Values: custom, default, asc, desc, name, targetDate, status, priority, stage, releaseDate, version.',
			},
			hiddenColumns: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The identifiers of groups to hide as board columns. These identify the values of the active grouping, such as status or assignee IDs, rather than issue IDs.',
			},
			hiddenGroupsList: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The identifiers of groups to hide in the list layout. The identifiers depend on the active grouping, such as status IDs when grouping by status.',
			},
			hiddenRows: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The identifiers of groups to hide as board rows. These correspond to the active sub-grouping, rather than the individual issues in a row.',
			},
			inboxViewGrouping: {
				type: 'string',
				description: 'The inbox view grouping. Values: none, focus.',
			},
			inboxViewOrdering: {
				type: 'string',
				description:
					'The inbox view ordering. Values: movedToInboxAt, reverseMovedToInboxAt, priority.',
			},
			initiativeFieldActivity: {
				type: 'boolean',
				description: 'Whether to show the initiative activity field.',
			},
			initiativeFieldDateCompleted: {
				type: 'boolean',
				description: 'Whether to show the initiative completed date field.',
			},
			initiativeFieldDateCreated: {
				type: 'boolean',
				description: 'Whether to show the initiative created date field.',
			},
			initiativeFieldDateUpdated: {
				type: 'boolean',
				description: 'Whether to show the initiative updated date field.',
			},
			initiativeFieldDescription: {
				type: 'boolean',
				description: 'Whether to show the initiative description field.',
			},
			initiativeFieldHealth: {
				type: 'boolean',
				description:
					'Whether to show the initiative active projects health field.',
			},
			initiativeFieldId: {
				type: 'boolean',
				description: 'Whether to show the initiative identifier field.',
			},
			initiativeFieldInitiativeHealth: {
				type: 'boolean',
				description: 'Whether to show the initiative health field.',
			},
			initiativeFieldLabels: {
				type: 'boolean',
				description: 'Whether to show the initiative labels field.',
			},
			initiativeFieldLeadTeam: {
				type: 'boolean',
				description: 'Whether to show the initiative lead team field.',
			},
			initiativeFieldOwner: {
				type: 'boolean',
				description: 'Whether to show the initiative owner field.',
			},
			initiativeFieldPriority: {
				type: 'boolean',
				description: 'Whether to show the initiative priority field.',
			},
			initiativeFieldProjects: {
				type: 'boolean',
				description: 'Whether to show the initiative projects field.',
			},
			initiativeFieldStartDate: {
				type: 'boolean',
				description: 'Whether to show the initiative start date field.',
			},
			initiativeFieldStatus: {
				type: 'boolean',
				description: 'Whether to show the initiative status field.',
			},
			initiativeFieldTargetDate: {
				type: 'boolean',
				description: 'Whether to show the initiative target date field.',
			},
			initiativeFieldTeams: {
				type: 'boolean',
				description: 'Whether to show the initiative teams field.',
			},
			initiativeGrouping: {
				type: 'string',
				description:
					'The initiative grouping. Values: none, team, leadTeam, owner, health, status, priority, activity, label, labelGroup.',
			},
			initiativeGroupingLabelGroupId: {
				type: 'string',
				description:
					'The UUID of the initiative-label group to use when initiativeGrouping is labelGroup. Its child labels define the groups.',
			},
			initiativesViewOrdering: {
				type: 'string',
				description:
					'The initiative ordering. Values: sortOrder, name, status, targetDate, updatedAt, healthUpdatedAt, priority, activity.',
			},
			issueGrouping: {
				type: 'string',
				description:
					'The issue grouping. Values: sla, focus, assignee, delegate, workflowState, workflowStateType, priority, project, projectMilestone, cycle, team, rootIssue, label, labelGroup, customer, release, releaseDay, activityDate, none.',
			},
			issueGroupingLabelGroupId: {
				type: 'string',
				description:
					'The UUID of the label group to use when issueGrouping is labelGroup. The group’s child labels become the groups in the view.',
			},
			issueNesting: {
				type: 'string',
				description:
					'How sub-issues appear in the hierarchy: none displays issues without nesting, showAll includes all sub-issues, and showMatching includes only sub-issues matching the view’s filters. This controls presentation rather than changing parent relationships.',
			},
			issueSubGrouping: {
				type: 'string',
				description:
					'The issue sub-grouping. Values: sla, focus, assignee, delegate, workflowState, workflowStateType, priority, project, projectMilestone, cycle, team, rootIssue, label, labelGroup, customer, release, releaseDay, activityDate, none.',
			},
			issueSubGroupingLabelGroupId: {
				type: 'string',
				description:
					'The UUID of the label group to use when issueSubGrouping is labelGroup. It determines the second level of grouping within each primary group.',
			},
			layout: {
				type: 'string',
				description:
					'The issue layout: list for rows, board for columns, or split for a list with a detail panel. Layout-specific settings, such as empty-group visibility, apply only in that layout.',
			},
			memberFieldJoined: {
				type: 'boolean',
				description: 'Whether to show the member joined date field.',
			},
			memberFieldStatus: {
				type: 'boolean',
				description: 'Whether to show the member status field.',
			},
			memberFieldTeams: {
				type: 'boolean',
				description: 'Whether to show the member teams field.',
			},
			openInSplitView: {
				type: 'boolean',
				description:
					'Whether clicking an item in a board or list opens it in a split view panel.',
			},
			projectCustomerNeedsShowCompletedIssuesLast: {
				type: 'boolean',
				description:
					'Whether to show completed issues last in project customer needs.',
			},
			projectCustomerNeedsShowImportantFirst: {
				type: 'boolean',
				description: 'Whether to show important project customer needs first.',
			},
			projectCustomerNeedsViewGrouping: {
				type: 'string',
				description:
					'The project customer needs view grouping. Values: issue, customerOwner, customerStatus, customerTier, none.',
			},
			projectCustomerNeedsViewOrdering: {
				type: 'string',
				description:
					'The project customer needs view ordering. Values: createdAt, customerName, customerRevenue.',
			},
			projectFieldActivity: {
				type: 'boolean',
				description: 'Whether to show the project activity field.',
			},
			projectFieldCustomerCount: {
				type: 'boolean',
				description: 'Whether to show the project customer count field.',
			},
			projectFieldCustomerRevenue: {
				type: 'boolean',
				description: 'Whether to show the project customer revenue field.',
			},
			projectFieldDateCompleted: {
				type: 'boolean',
				description: 'Whether to show the project completion date field.',
			},
			projectFieldDateCreated: {
				type: 'boolean',
				description: 'Whether to show the project creation date field.',
			},
			projectFieldDateUpdated: {
				type: 'boolean',
				description: 'Whether to show the project updated date field.',
			},
			projectFieldDescription: {
				type: 'boolean',
				description: 'Whether to show the project description field.',
			},
			projectFieldDescriptionBoard: {
				type: 'boolean',
				description:
					'Whether to show the project description field on the board.',
			},
			projectFieldHealth: {
				type: 'boolean',
				description: 'Whether to show the project health field.',
			},
			projectFieldHealthTimeline: {
				type: 'boolean',
				description:
					'Whether to show the project health field on the timeline.',
			},
			projectFieldId: {
				type: 'boolean',
				description: 'Whether to show the project identifier field.',
			},
			projectFieldInitiatives: {
				type: 'boolean',
				description: 'Whether to show the project initiatives field.',
			},
			projectFieldIssues: {
				type: 'boolean',
				description: 'Whether to show the project issue count field.',
			},
			projectFieldLabels: {
				type: 'boolean',
				description: 'Whether to show the project labels field.',
			},
			projectFieldLead: {
				type: 'boolean',
				description: 'Whether to show the project lead field.',
			},
			projectFieldLeadTimeline: {
				type: 'boolean',
				description: 'Whether to show the project lead field on the timeline.',
			},
			projectFieldMembers: {
				type: 'boolean',
				description: 'Whether to show the project members field.',
			},
			projectFieldMembersBoard: {
				type: 'boolean',
				description: 'Whether to show the project members field on the board.',
			},
			projectFieldMembersList: {
				type: 'boolean',
				description: 'Whether to show the project members field on the list.',
			},
			projectFieldMembersTimeline: {
				type: 'boolean',
				description:
					'Whether to show the project members field on the timeline.',
			},
			projectFieldMilestone: {
				type: 'boolean',
				description: 'Whether to show the project milestone field.',
			},
			projectFieldMilestoneTimeline: {
				type: 'boolean',
				description:
					'Whether to show the project milestone field on the timeline.',
			},
			projectFieldPredictions: {
				type: 'boolean',
				description: 'Whether to show the project predictions field.',
			},
			projectFieldPredictionsTimeline: {
				type: 'boolean',
				description:
					'Whether to show the project predictions field on the timeline.',
			},
			projectFieldPriority: {
				type: 'boolean',
				description: 'Whether to show the project priority field.',
			},
			projectFieldRelations: {
				type: 'boolean',
				description: 'Whether to show the project relations field.',
			},
			projectFieldRelationsTimeline: {
				type: 'boolean',
				description:
					'Whether to show the project relations field on the timeline.',
			},
			projectFieldRoadmaps: {
				type: 'boolean',
				description: 'Whether to show the project roadmaps field.',
			},
			projectFieldRoadmapsBoard: {
				type: 'boolean',
				description: 'Whether to show the project roadmaps field on the board.',
			},
			projectFieldRoadmapsList: {
				type: 'boolean',
				description: 'Whether to show the project roadmaps field on the list.',
			},
			projectFieldRoadmapsTimeline: {
				type: 'boolean',
				description:
					'Whether to show the project roadmaps field on the timeline.',
			},
			projectFieldRolloutStage: {
				type: 'boolean',
				description: 'Whether to show the project rollout stage field.',
			},
			projectFieldStartDate: {
				type: 'boolean',
				description: 'Whether to show the project start date field.',
			},
			projectFieldStatus: {
				type: 'boolean',
				description: 'Whether to show the project status field.',
			},
			projectFieldStatusTimeline: {
				type: 'boolean',
				description:
					'Whether to show the project status field on the timeline.',
			},
			projectFieldTargetDate: {
				type: 'boolean',
				description: 'Whether to show the project target date field.',
			},
			projectFieldTeams: {
				type: 'boolean',
				description: 'Whether to show the project teams field.',
			},
			projectFieldTeamsBoard: {
				type: 'boolean',
				description: 'Whether to show the project teams field on the board.',
			},
			projectFieldTeamsList: {
				type: 'boolean',
				description: 'Whether to show the project teams field on the list.',
			},
			projectFieldTeamsTimeline: {
				type: 'boolean',
				description: 'Whether to show the project teams field on the timeline.',
			},
			projectGrouping: {
				type: 'string',
				description:
					'The project grouping. Values: statusType, activity, leadTeam, lead, member, health, none, status, priority, label, labelGroup, roadmap, initiative, subInitiative, team, startDate, targetDate, rolloutStage, customer.',
			},
			projectGroupingDateResolution: {
				type: 'string',
				description:
					'Date grouping interval: month, quarter, halfYear, or year.',
			},
			projectGroupingLabelGroupId: {
				type: 'string',
				description:
					'The UUID of the project-label group to use when projectGrouping is labelGroup. Its child labels define the groups.',
			},
			projectLayout: {
				type: 'string',
				description: 'The project layout type. Values: list, timeline, board.',
			},
			projectShowEmptyGroups: {
				type: 'string',
				description:
					'How to show empty project groups. Values: all, none, upcoming.',
			},
			projectShowEmptyGroupsBoard: {
				type: 'string',
				description:
					'How to show empty project groups on the board layout. Values: all, none, upcoming.',
			},
			projectShowEmptyGroupsList: {
				type: 'string',
				description:
					'How to show empty project groups on the list layout. Values: all, none, upcoming.',
			},
			projectShowEmptyGroupsTimeline: {
				type: 'string',
				description:
					'How to show empty project groups on the timeline layout. Values: all, none, upcoming.',
			},
			projectShowEmptySubGroups: {
				type: 'string',
				description:
					'How to show empty project sub-groups. Values: all, none, upcoming.',
			},
			projectShowEmptySubGroupsBoard: {
				type: 'string',
				description:
					'How to show empty project sub-groups on the board layout. Values: all, none, upcoming.',
			},
			projectShowEmptySubGroupsList: {
				type: 'string',
				description:
					'How to show empty project sub-groups on the list layout. Values: all, none, upcoming.',
			},
			projectShowEmptySubGroupsTimeline: {
				type: 'string',
				description:
					'How to show empty project sub-groups on the timeline layout. Values: all, none, upcoming.',
			},
			projectSubGrouping: {
				type: 'string',
				description:
					'The project sub-grouping. Values: statusType, activity, leadTeam, lead, member, health, none, status, priority, label, labelGroup, roadmap, initiative, subInitiative, team, startDate, targetDate, rolloutStage, customer.',
			},
			projectSubGroupingLabelGroupId: {
				type: 'string',
				description:
					'The UUID of the project-label group to use when projectSubGrouping is labelGroup. Its child labels define the second level of grouping.',
			},
			projectViewOrdering: {
				type: 'string',
				description:
					'The project ordering. Values: sortOrder, name, createdAt, updatedAt, healthUpdatedAt, startDate, targetDate, status, priority, customerCount, customerImportantCount, customerRevenue, activity.',
			},
			releasePipelineFieldLatestRelease: {
				type: 'boolean',
				description:
					'Whether to show the latest release field for release pipelines.',
			},
			releasePipelineFieldReleases: {
				type: 'boolean',
				description:
					'Whether to show the releases field for release pipelines.',
			},
			releasePipelineFieldTeams: {
				type: 'boolean',
				description: 'Whether to show the teams field for release pipelines.',
			},
			releasePipelineFieldType: {
				type: 'boolean',
				description: 'Whether to show the type field for release pipelines.',
			},
			releasePipelineGrouping: {
				type: 'string',
				description: 'The release pipeline grouping. Values: none, team.',
			},
			releasePipelinesViewOrdering: {
				type: 'string',
				description:
					'The release pipelines view ordering. Values: title, type, releases, latestRelease.',
			},
			reviewFieldAgentActivity: {
				type: 'boolean',
				description:
					'Whether agent and bot reviews without a decision, such as comments and running reviews, show on review list items. Approvals and change requests always show. Null if the preference is unset.',
			},
			reviewFieldAvatar: {
				type: 'boolean',
				description: 'Whether to show the review avatar field.',
			},
			reviewFieldChecks: {
				type: 'boolean',
				description:
					'No longer used. Previously controlled the review checks field.',
			},
			reviewFieldGithubTeam: {
				type: 'boolean',
				description: 'Whether to show the review GitHub team field.',
			},
			reviewFieldIdentifier: {
				type: 'boolean',
				description: 'Whether to show the review identifier field.',
			},
			reviewFieldLabels: {
				type: 'boolean',
				description:
					'Whether to show GitHub labels on review list items. Null if the preference is unset.',
			},
			reviewFieldOpenedAt: {
				type: 'boolean',
				description: 'Whether to show the pull request opened timestamp.',
			},
			reviewFieldPreviewLinks: {
				type: 'boolean',
				description:
					'No longer used. Previously controlled the review preview links field.',
			},
			reviewFieldQuickToReview: {
				type: 'boolean',
				description:
					'Whether to show the quick-to-review badge on review list items. Null if the preference is unset.',
			},
			reviewFieldRepository: {
				type: 'boolean',
				description: 'Whether to show the review repository field.',
			},
			reviewFieldReviewers: {
				type: 'boolean',
				description:
					'Whether to show reviewer avatars on review list items. Null if the preference is unset.',
			},
			reviewFieldRisk: {
				type: 'boolean',
				description:
					'Whether to show the pull request risk level on review list items. Null if the preference is unset.',
			},
			reviewFieldSla: {
				type: 'boolean',
				description:
					'Whether to show the most pressing SLA from connected issues on review list items. Null if the preference is unset.',
			},
			reviewFieldStatusDetails: {
				type: 'boolean',
				description: 'Whether to show review status details on a second line.',
			},
			reviewGrouping: {
				type: 'string',
				description:
					'The review grouping. Values: responsibility, creator, status, repository, none.',
			},
			reviewViewOrdering: {
				type: 'string',
				description:
					'The review view ordering. Values: closestToMerge, linkedIssuePriority, title, status, openedAt, updatedAt, diffSize, creator, manual.',
			},
			scheduledPipelineReleaseFieldCompletion: {
				type: 'boolean',
				description:
					'Whether to show the completion field for scheduled pipeline releases.',
			},
			scheduledPipelineReleaseFieldDescription: {
				type: 'boolean',
				description:
					'Whether to show the description field for scheduled pipeline releases.',
			},
			scheduledPipelineReleaseFieldReleaseDate: {
				type: 'boolean',
				description:
					'Whether to show the release date field for scheduled pipeline releases.',
			},
			scheduledPipelineReleaseFieldReleaseNote: {
				type: 'boolean',
				description:
					'Whether to show the release-note field for scheduled pipeline releases.',
			},
			scheduledPipelineReleaseFieldVersion: {
				type: 'boolean',
				description:
					'Whether to show the version field for scheduled pipeline releases.',
			},
			scheduledPipelineReleasesViewGrouping: {
				type: 'string',
				description:
					'The scheduled pipeline releases view grouping. Values: stage, none.',
			},
			scheduledPipelineReleasesViewOrdering: {
				type: 'string',
				description:
					'The scheduled pipeline releases view ordering. Values: version, stage, releaseDate.',
			},
			searchResultType: {
				type: 'string',
				description:
					'Result type filter: All, Issue, Project, Document, PullRequest, or Initiative.',
			},
			searchViewOrdering: {
				type: 'string',
				description:
					'The search view ordering. Values: relevance, createdAt, updatedAt.',
			},
			showArchivedItems: {
				type: 'boolean',
				description:
					'Whether the view displays archived items. This is a saved display preference; pass includeArchived on a GraphQL connection when you also need that query to return archived records.',
			},
			showCompletedAgentSessions: {
				type: 'string',
				description:
					'Whether completed agent sessions are shown and for how long. Values: day, week, month, all, none.',
			},
			showCompletedIssues: {
				type: 'string',
				description:
					'Which completed issues remain visible: all, none, or those completed within the last day, week, or month. currentCycle uses the team’s previous cycle completion time, falling back to the active cycle’s start. These options also apply to canceled issues based on when they were closed.',
			},
			showCompletedProjects: {
				type: 'string',
				description:
					'Whether completed projects are shown and for how long. Values: week, month, all, none, 3months, 6months.',
			},
			showCompletedReviews: {
				type: 'string',
				description:
					'Whether completed reviews are shown and for how long. Values: day, week, month, all, none.',
			},
			showDraftReviews: {
				type: 'boolean',
				description: 'Whether to show draft reviews.',
			},
			showEmptyGroups: {
				type: 'boolean',
				description: 'Whether to show empty groups.',
			},
			showEmptyGroupsBoard: {
				type: 'boolean',
				description: 'Whether to show empty groups on the board layout.',
			},
			showEmptyGroupsList: {
				type: 'boolean',
				description: 'Whether to show empty groups on the list layout.',
			},
			showEmptySubGroups: {
				type: 'boolean',
				description: 'Whether to show empty sub-groups.',
			},
			showEmptySubGroupsBoard: {
				type: 'boolean',
				description: 'Whether to show empty sub-groups on the board layout.',
			},
			showEmptySubGroupsList: {
				type: 'boolean',
				description: 'Whether to show empty sub-groups on the list layout.',
			},
			showNestedInitiatives: {
				type: 'boolean',
				description: 'Whether to show sub-initiatives nested.',
			},
			showOnlyLeadTeamProjects: {
				type: 'boolean',
				description:
					"Whether a team's project views show only the projects that team leads. When true, projects the team only contributes to are hidden. Null if the preference is unset.",
			},
			showOnlySnoozedItems: {
				type: 'boolean',
				description: 'Whether to show only snoozed items.',
			},
			showParents: {
				type: 'boolean',
				description: 'Whether to show parent issues for sub-issues.',
			},
			showReadItems: {
				type: 'boolean',
				description: 'Whether to show read items.',
			},
			showSnoozedItems: {
				type: 'boolean',
				description: 'Whether to show snoozed items.',
			},
			showSubInitiativeProjects: {
				type: 'boolean',
				description: 'Whether to show sub-initiative projects.',
			},
			showSubIssues: {
				type: 'boolean',
				description: 'Whether to show sub-issues.',
			},
			showSubTeamIssues: {
				type: 'boolean',
				description: 'Whether to show sub-team issues.',
			},
			showSubTeamProjects: {
				type: 'boolean',
				description: 'Whether to show sub-team projects.',
			},
			showSupervisedIssues: {
				type: 'boolean',
				description: 'Whether to show supervised issues.',
			},
			showTeamInitiatives: {
				type: 'boolean',
				description: 'Whether to show team-level initiatives in the workspace.',
			},
			showTeamReviews: {
				type: 'boolean',
				description: 'Whether team reviews are shown in the reviews list.',
			},
			showTriageIssues: {
				type: 'boolean',
				description: 'Whether to show triage issues.',
			},
			showUnreadItemsFirst: {
				type: 'boolean',
				description: 'Whether to show unread items first.',
			},
			teamFieldCycle: {
				type: 'boolean',
				description: 'Whether to show the team cycle field.',
			},
			teamFieldDateCreated: {
				type: 'boolean',
				description: 'Whether to show the team creation date field.',
			},
			teamFieldDateUpdated: {
				type: 'boolean',
				description: 'Whether to show the team updated date field.',
			},
			teamFieldIdentifier: {
				type: 'boolean',
				description: 'Whether to show the team identifier field.',
			},
			teamFieldMembers: {
				type: 'boolean',
				description: 'Whether to show the team members field.',
			},
			teamFieldMembership: {
				type: 'boolean',
				description: 'Whether to show the team membership field.',
			},
			teamFieldOwner: {
				type: 'boolean',
				description: 'Whether to show the team owner field.',
			},
			teamFieldProjects: {
				type: 'boolean',
				description: 'Whether to show the team projects field.',
			},
			teamViewOrdering: {
				type: 'string',
				description:
					'The team view ordering. Values: name, createdAt, updatedAt.',
			},
			timelineChronologyShowCycleTeamIds: {
				type: 'array',
				items: { type: 'string' },
				description: 'UUIDs of teams whose cycles appear above the timeline.',
			},
			timelineChronologyShowWeekNumbers: {
				type: 'boolean',
				description: 'Whether to show week numbers in timeline chronology bar.',
			},
			timelineShowProjectsAside: {
				type: 'boolean',
				description:
					'Whether to show the projects aside panel on the timeline.',
			},
			timelineZoomScale: {
				type: 'number',
				description:
					'Timeline zoom scale. Higher values show fewer days across the same width; the interface uses values from 0.5 to 100.',
			},
			triageViewOrdering: {
				type: 'string',
				description:
					'The triage view ordering. Values: startedTriage, priority, dueDate, dateCreated, reverseDateCreated.',
			},
			viewOrdering: {
				type: 'string',
				description:
					'The issue ordering. Values: manual, title, priority, dateCreated, dateUpdated, dateMyActivity, dueDate, linkCount, estimate, workflowState, assignee, delegate, customerCount, customerImportantCount, customerRevenue, accumulatedStateUpdatedAt.',
			},
			viewOrderingDirection: {
				type: 'string',
				description:
					'Sort direction: asc for ascending or desc for descending.',
			},
			workspaceMembersViewOrdering: {
				type: 'string',
				description:
					'The workspace members view ordering. Values: title, status, joined.',
			},
		},
		description:
			'Display settings shared by several kinds of views. Use the fields relevant to the viewType you are configuring; unrelated fields may have no effect there. A missing or null value is unset, so the displayed view can fall back to workspace or system defaults. These settings affect presentation, not the underlying records.',
	}),
	ViewType: () => ({
		type: 'string',
		enum: [
			'activeIssues',
			'agents',
			'allDocuments',
			'allIssues',
			'archive',
			'automationRunHistory',
			'automations',
			'backlog',
			'board',
			'completedCycle',
			'continuousPipelineReleases',
			'createdReviews',
			'customView',
			'customViews',
			'customer',
			'customers',
			'cycle',
			'dashboards',
			'embeddedCustomerNeeds',
			'feedAll',
			'feedCreated',
			'feedFollowing',
			'feedPopular',
			'inbox',
			'inboxOther',
			'inboxPriority',
			'initiative',
			'initiativeLabel',
			'initiativeOverview',
			'initiativeOverviewSubInitiatives',
			'initiatives',
			'initiativesAll',
			'initiativesCanceled',
			'initiativesCompleted',
			'initiativesPlanned',
			'initiativesProposed',
			'issueIdentifiers',
			'label',
			'myDocuments',
			'myIssues',
			'myIssuesActivity',
			'myIssuesCreatedByMe',
			'myIssuesSharedWithMe',
			'myIssuesSubscribedTo',
			'myReviews',
			'project',
			'projectCustomerNeeds',
			'projectDocuments',
			'projectLabel',
			'projects',
			'projectsAll',
			'projectsBacklog',
			'projectsClosed',
			'quickView',
			'recentDocuments',
			'release',
			'releaseOverviewIssues',
			'releasePipelines',
			'reviews',
			'roadmap',
			'roadmapAll',
			'roadmapBacklog',
			'roadmapClosed',
			'roadmaps',
			'scheduledPipelineReleases',
			'search',
			'sharedDocuments',
			'splitSearch',
			'subDocuments',
			'subIssues',
			'teamDocuments',
			'teams',
			'triage',
			'upcomingCycle',
			'userProfile',
			'userProfileCreatedByUser',
			'userProfileDiffs',
			'userProfileProjects',
			'workspaceDocuments',
			'workspaceMembers',
		],
		description: 'The client view this custom view is targeting.',
	}),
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
};
