// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearJsonSchema values; manifest.ts reads them (generated.test.ts checks every one).
export const definitionData1: Record<string, () => unknown> = {
	Cycle: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			autoArchivedAt: {
				type: 'string',
				description:
					'Time the cycle was automatically archived. Null if it has not been auto-archived.',
			},
			completedAt: {
				type: 'string',
				description:
					'The time the cycle was closed, or null while it is upcoming or active. A cycle can close before its originally scheduled end, for example when the next cycle is started early.',
			},
			completedIssueCountHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Daily completed issue counts. Entries align with issueCountHistory.',
			},
			completedScopeHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Daily completed scope, weighted by the team’s estimation settings. Entries align with scopeHistory.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			description: {
				type: 'string',
				description: 'Description of the cycle’s goals. Null if none is set.',
			},
			endsAt: {
				type: 'string',
				description:
					'Time the cycle ends. Completing a cycle early moves this time to its completion time.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			inProgressScopeHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Daily started scope, weighted by the team’s estimation settings. Entries align with scopeHistory.',
			},
			inheritedFrom: {
				$ref: 'CycleSummary',
				description:
					'The parent team’s cycle that this cycle inherits. Null if this cycle is not inherited.',
			},
			isActive: {
				type: 'boolean',
				description:
					'Whether the cycle is currently active. A cycle is active if the current time is between its start and end dates and it has not been completed.',
			},
			isFuture: {
				type: 'boolean',
				description:
					"Whether the cycle has not yet started. True if the cycle's start date is in the future.",
			},
			isNext: {
				type: 'boolean',
				description:
					'Whether this cycle is the next upcoming (not yet started) cycle for the team.',
			},
			isPast: {
				type: 'boolean',
				description: "Whether the cycle's end date has passed.",
			},
			isPrevious: {
				type: 'boolean',
				description:
					'Whether this cycle is the most recently completed cycle for the team.',
			},
			issueCountHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Daily snapshots of the total number of issues in the cycle, starting with its first day. The corresponding positions in completedIssueCountHistory and the scope histories describe the same days.',
			},
			name: {
				type: 'string',
				description:
					'The custom name of the cycle. If not set, the cycle is displayed using its number (e.g., "Cycle 5").',
			},
			number: {
				type: 'number',
				description:
					'Automatically assigned cycle number, unique within the team.',
			},
			progress: {
				type: 'number',
				description:
					'The cycle’s progress from 0 to 1. Completed work contributes fully and started work contributes 25%; triage, canceled, and duplicate issues are excluded. Uses estimates when their total is nonzero and otherwise uses issue counts. Returns 0 for no eligible work, and 0.999 instead of 1 when open issues with zero estimates remain.',
			},
			scopeHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Daily snapshots of the cycle’s total scope, using the team’s estimation settings. This can change as work is added, removed, or re-estimated; it is not a fixed commitment captured at the start.',
			},
			startsAt: {
				type: 'string',
				description:
					'The time the cycle starts. Cycle scheduling uses the team’s time zone, so local start times can have different UTC offsets across daylight-saving changes.',
			},
			team: {
				$ref: 'TeamSummary',
				description: 'The team that owns the cycle.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A scheduled period of work for a team. Issues can belong to one cycle at a time, and unfinished work can move into the next cycle when the current one closes. Use the history arrays to track scope and completion over time, and progress for the cycle’s current progress.',
	}),
	CycleArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'Cycle',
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
	CycleFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'CycleFilter' },
				description:
					'Conditions that the cycle must all match. These are combined with the other fields in this filter.',
			},
			completedAt: {
				$ref: 'DateComparator',
				description:
					'Conditions on the time the cycle was closed. This is distinct from its scheduled end time.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			endsAt: {
				$ref: 'DateComparator',
				description:
					'Conditions on the cycle’s end time, which can change when a cycle is completed early.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			inheritedFromId: {
				$ref: 'IDComparator',
				description: 'Comparator for the inherited cycle ID.',
			},
			isActive: {
				$ref: 'BooleanComparator',
				description:
					'Whether the current time falls within the cycle’s start and end times. Use team to restrict the result to one team’s schedule.',
			},
			isFuture: {
				$ref: 'BooleanComparator',
				description:
					'Whether the cycle’s start time is in the future. This can match several upcoming cycles; use isNext for only the next one per team.',
			},
			isInCooldown: {
				$ref: 'BooleanComparator',
				description:
					'Whether the cycle has completed and its next numbered cycle has not started yet. This identifies the completed cycle during the team’s gap between cycles.',
			},
			isNext: {
				$ref: 'BooleanComparator',
				description:
					'Whether this is the team’s next upcoming, uncompleted and unarchived cycle. Combine with team to select one team’s next cycle.',
			},
			isPast: {
				$ref: 'BooleanComparator',
				description:
					'Whether the cycle’s end time has passed. This is independent of whether its completion step has run.',
			},
			isPrevious: {
				$ref: 'BooleanComparator',
				description:
					'Whether this is the team’s most recently completed, unarchived cycle. A past end time alone does not make a cycle the previous one.',
			},
			issues: {
				$ref: 'IssueCollectionFilter',
				description: 'Filters that the cycles issues must satisfy.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the cycle name.',
			},
			number: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the positive cycle number within a team. Combine with team when you need a specific cycle, since different teams can have the same number.',
			},
			or: {
				type: 'array',
				items: { $ref: 'CycleFilter' },
				description:
					'Alternative conditions; the cycle must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			startsAt: {
				$ref: 'DateComparator',
				description: 'Conditions on the cycle’s scheduled start time.',
			},
			team: {
				$ref: 'TeamFilter',
				description: 'Filters that the cycles team must satisfy.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select cycles. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	CyclePayload: () => ({
		type: 'object',
		properties: {
			cycle: {
				$ref: 'Cycle',
				description: 'The cycle that was created or updated.',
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
		description: 'The payload returned by cycle mutations.',
	}),
	CyclePeriod: () => ({
		type: 'string',
		enum: ['after', 'before', 'during'],
		description: 'When an issue was added relative to its cycle.',
	}),
	CyclePeriodComparator: () => ({
		type: 'object',
		properties: {
			eq: { $ref: 'CyclePeriod', description: 'Matches the given value.' },
			in: {
				type: 'array',
				items: { $ref: 'CyclePeriod' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			neq: { $ref: 'CyclePeriod', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { $ref: 'CyclePeriod' },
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
			'Conditions on when an issue joined its cycle relative to the cycle’s schedule. This uses the recorded cycle assignment time, not the issue’s creation time.',
	}),
	CycleShiftAllInput: () => ({
		type: 'object',
		properties: {
			daysToShift: {
				type: 'number',
				description:
					'Whole days to shift, from -365 to 365. Negative values move cycles earlier; positive values move them later.',
			},
			id: {
				type: 'string',
				description:
					'UUID of the first cycle to shift. It must not have started or completed.',
			},
		},
		required: ['daysToShift', 'id'],
		additionalProperties: false,
		description:
			'Shift an upcoming cycle and all later cycles in its team by the same number of days.',
	}),
	CycleSummary: () => ({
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
					'The custom name of the cycle. If not set, the cycle is displayed using its number (e.g., "Cycle 5").',
			},
		},
		description:
			'A scheduled period of work for a team. Issues can belong to one cycle at a time, and unfinished work can move into the next cycle when the current one closes. Use the history arrays to track scope and completion over time, and progress for the cycle’s current progress.',
	}),
	CycleUpdateInput: () => ({
		type: 'object',
		properties: {
			completedAt: {
				type: 'string',
				description:
					'The recorded completion time. Omit to keep the current value, or pass null to clear the completion marker. Changing this field does not itself move unfinished issues to another cycle.',
			},
			description: {
				type: 'string',
				description:
					'The cycle’s goals or other context. Pass null to clear the description, or omit to keep it.',
			},
			endsAt: {
				type: 'string',
				description:
					'The new end time. It cannot be changed for a completed cycle or moved before today in the team’s time zone. Extending it into the next cycle moves that cycle’s start, but must leave the next cycle at least one day long.',
			},
			name: {
				type: 'string',
				description:
					'The custom cycle name. Pass null to remove it and use the cycle number for display, or omit to keep the current name.',
			},
			startsAt: {
				type: 'string',
				description:
					'The new start time. It cannot be changed for an active or completed cycle or moved before today in the team’s time zone. Moving it into the previous cycle shortens that cycle; the new start must be more than one day after the previous cycle’s start.',
			},
		},
		additionalProperties: false,
		description:
			'The changes to a cycle’s name, description, or schedule. Omit fields you want to keep. Scheduling uses the team’s time zone and may shorten adjacent cycles to avoid overlaps; inherited cycles must be changed on their parent team.',
	}),
	DateComparator: () => ({
		type: 'object',
		properties: {
			eq: { type: 'string', description: 'Matches the given value.' },
			gt: {
				type: 'string',
				description: 'Matches values greater than the given value.',
			},
			gte: {
				type: 'string',
				description: 'Matches values greater than or equal to the given value.',
			},
			in: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing.',
			},
			lt: {
				type: 'string',
				description: 'Matches values less than the given value.',
			},
			lte: {
				type: 'string',
				description: 'Matches values less than or equal to the given value.',
			},
			neq: { type: 'string', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Values to exclude from the match. For scalar comparisons, an empty list adds no restriction.',
			},
			timezone: {
				type: 'string',
				description:
					'Timezone for calendar dates. Saved views use one timezone for all date filters.',
			},
			today: {
				type: 'boolean',
				description:
					"Matches today's calendar day, or its complement when false. Uses timezone, defaulting to UTC.",
			},
		},
		additionalProperties: false,
		description:
			'Compares timestamps at millisecond precision. Accepts ISO 8601 timestamps or durations relative to when the filter runs; `{ gte: "-P7D" }` includes times from seven days ago onward. Combine `gte` and `lt` for a time window. A YYYY-MM-DD value means midnight in `timezone`, or UTC by default, so equality with a date does not match the whole day. Use `today` to match the whole current day.',
	}),
	DateResolutionType: () => ({
		type: 'string',
		enum: ['halfYear', 'month', 'quarter', 'year'],
		description: 'By which resolution is a date defined.',
	}),
	Day: () => ({
		type: 'string',
		enum: [
			'Friday',
			'Monday',
			'Saturday',
			'Sunday',
			'Thursday',
			'Tuesday',
			'Wednesday',
		],
		description: 'The day of the week.',
	}),
	DeletePayload: () => ({
		type: 'object',
		properties: {
			entityId: {
				type: 'string',
				description:
					'The ID of the resource targeted by the delete operation. Use this to remove the resource from your local state after a successful mutation.',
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
			'The result of a delete mutation. The mutation determines whether the resource is deleted immediately or scheduled for deletion.',
	}),
	DependencyEcosystem: () => ({
		type: 'string',
		enum: ['npm'],
		description:
			"A package registry a dependency file's packages can be looked up in.",
	}),
	DependencyPackageInput: () => ({
		type: 'object',
		properties: {
			ecosystem: {
				$ref: 'DependencyEcosystem',
				description: 'The registry the package comes from.',
			},
			name: { type: 'string', description: 'Package name.' },
			version: { type: 'string', description: 'Package version.' },
		},
		required: ['ecosystem', 'name', 'version'],
		additionalProperties: false,
		description:
			'An exact published package version to look up in a public registry. Provide the registry package name and version, including the scope in an npm name such as @scope/package. Version ranges and tags are not resolved to a version.',
	}),
	DependencyPackageMetadataResult: () => ({
		type: 'object',
		properties: {
			license: {
				type: 'string',
				description:
					"SPDX license identifier. Null if the registry doesn't report one.",
			},
			name: {
				type: 'string',
				description: 'Package name, echoed back from the request.',
			},
			publishedAt: {
				type: 'string',
				description:
					"When this version was published. Null if the registry doesn't report it.",
			},
			version: {
				type: 'string',
				description: 'Package version, echoed back from the request.',
			},
			weeklyDownloads: {
				type: 'number',
				description:
					"Downloads for the package across all versions during the registry's last-week interval. Null when unavailable, including failed lookups or skipped uncached lookups for batches containing more than 20 scoped npm package names. Cached counts can be up to a day old.",
			},
		},
		description: 'Registry metadata for one dependency package version.',
	}),
	Document: () => ({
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
					'The hex color of the document icon. Null if no custom color has been set.',
			},
			content: {
				type: 'string',
				description:
					'The document’s current body as Markdown, or null if no content is stored. Metadata such as title and owner is returned separately on the document.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					"The user who created the document. Null if the creator's account has been deleted.",
			},
			documentContentId: {
				type: 'string',
				description:
					'The UUID of the document’s separate content record. Use this ID for document-content history or comments attached to the content, rather than the document’s own UUID. Null if no content record exists.',
			},
			generalAccess: {
				$ref: 'DocumentShareRole',
				description:
					'What users other than the owner can do with a document that is not personal: edit, comment, or view. People shared on the document with a higher role keep it. Null on a personal document, which only its owner and the people it is shared with can access.',
			},
			hiddenAt: {
				type: 'string',
				description:
					'The time the document was hidden from its default resource view. Null when it is not hidden. Hiding is separate from trashing or archiving and does not remove the document’s content.',
			},
			icon: {
				type: 'string',
				description:
					'The icon of the document, either a decorative icon type or an emoji string. Null if no icon has been set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiative: {
				$ref: 'InitiativeSummary',
				description:
					'The initiative that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			issue: {
				$ref: 'IssueSummary',
				description:
					'The issue that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			lastAppliedTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The last template recorded as applied to this document. Later edits to the template do not replace the document’s content. Null if no template is recorded or it was deleted.',
			},
			owner: {
				$ref: 'UserSummary',
				description:
					'The user responsible for the document. Assigning an owner also subscribes them to updates. Null if no owner is assigned or the account was deleted; ownership is distinct from who last edited the document.',
			},
			parentDocument: {
				$ref: 'DocumentSummary',
				description:
					'The document this page (sub-document) is nested under. Null for a top-level document.',
			},
			personalUser: {
				$ref: 'UserSummary',
				description:
					'The user whose personal space holds the document, who owns and manages it. Null if the document belongs to a different parent entity type.',
			},
			project: {
				$ref: 'ProjectSummary',
				description:
					'The project that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			release: {
				$ref: 'ReleaseSummary',
				description:
					'The release that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			slugId: {
				type: 'string',
				description: 'Unique short identifier used in the document’s URL.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The document’s position among resources in its container, with lower values first. Documents and external links can share this ordering, so use their sortOrder values together when reproducing a resource list.',
			},
			subDocumentSortOrder: {
				type: 'number',
				description:
					'The position of the page among the other pages of its parent document, with lower values first. Null if the document is not a page.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			title: {
				type: 'string',
				description:
					'The title of the document. An empty string indicates an untitled document.',
			},
			trashed: {
				type: 'boolean',
				description:
					'True if the document is in the trash; null otherwise. Trashed documents are archived and can be restored.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			updatedBy: {
				$ref: 'UserSummary',
				description:
					"The user who last updated the document. Null if the user's account has been deleted.",
			},
			url: {
				type: 'string',
				description: 'The canonical url for the document.',
			},
			workspaceAccess: {
				$ref: 'DocumentShareRole',
				description:
					'What people who can open a document in a public team, or in a project with a public team, but are not members of its teams can do with it: edit, comment, or view. Never above general access. Null means the same as general access, and is always null on a personal document.',
			},
		},
		description:
			'A document for longer-form context, such as a project brief or an issue’s supporting notes. Its metadata identifies the owner and containing resource, while content returns the body as Markdown. Access depends on both its location and any document sharing restrictions.',
	}),
	DocumentArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'Document',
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
	DocumentConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Document' },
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
	DocumentContentHistoryPayload: () => ({
		type: 'object',
		properties: {
			history: {
				type: 'array',
				items: { $ref: 'DocumentContentHistoryType' },
				description: 'The document content history entries.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'Saved-version metadata for one DocumentContent record, ordered newest first. An empty history means no accessible saved versions were found.',
	}),
	DocumentContentHistoryType: () => ({
		type: 'object',
		properties: {
			actorIds: {
				type: 'array',
				items: { type: 'string' },
				description: 'UUIDs of users whose edits are included in this version.',
			},
			contentDataSnapshotAt: {
				type: 'string',
				description:
					'The time of the content state captured in this version. It can precede createdAt because saving a new edit may first record the previously stored state.',
			},
			createdAt: {
				type: 'string',
				description: 'Time the history entry was saved.',
			},
			documentContentId: {
				type: 'string',
				description:
					'The identifier of the document content that this history entry snapshots.',
			},
			id: {
				type: 'string',
				description:
					'The unique identifier of the document content history entry.',
			},
		},
		description:
			'Metadata for a saved version of rich-text content. The capture time identifies the content state, while actorIds identifies users whose edits contributed to it. This public type does not include the historical body.',
	}),
	DocumentContentSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'The rich-text content of a resource, such as an issue description or document body, stored separately from that resource’s metadata. Read content for Markdown that your integration can display or process. contentState is the serialized collaborative-editing state and is not Markdown.',
	}),
	DocumentCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description: 'Icon color as a hexadecimal CSS color, such as #5E6AD2.',
			},
			content: {
				type: 'string',
				description:
					'The initial body in Markdown. Omit it to create the document without a body; Linear creates a content record when content is added.',
			},
			createdAt: {
				type: 'string',
				description:
					'Creation time for imported documents. Must be in the past. Defaults to the current time.',
			},
			icon: {
				type: 'string',
				description: 'Emoji or decorative icon identifier for the document.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			issueId: {
				type: 'string',
				description:
					'UUID or identifier of the containing issue, such as ENG-123. Cannot be combined with another parent resource.',
			},
			lastAppliedTemplateId: {
				type: 'string',
				description:
					'UUID of the template to record as last applied. Does not apply the template’s content.',
			},
			ownerId: {
				type: 'string',
				description:
					'The UUID of an active, non-app user who can access the document. Defaults to the acting user for human-authored requests and to no owner for app-authored requests. Pass null to create it without an owner; assigning an owner also subscribes them.',
			},
			parentDocumentId: {
				type: 'string',
				description:
					"UUID of the document to create this document under, as a page (sub-document). A page is always in the same container as its parent document: omit the container fields to use the parent's, or pass the same ones.",
			},
			personalUserId: {
				type: 'string',
				description:
					"Creates the document in this user's private documents. Must be the acting user, or for a sub-document the owner of its private parent document.",
			},
			projectId: {
				type: 'string',
				description:
					'UUID or identifier of the containing project, such as P-LIN-123. Cannot be combined with another parent resource.',
			},
			releaseId: {
				type: 'string',
				description:
					'UUID of the containing release. Cannot be combined with another parent resource.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The position among the container’s resources, with lower values first. Omit it to place the document last. Positions are shared with external links where the container supports them, and collisions may be adjusted.',
			},
			subDocumentSortOrder: {
				type: 'number',
				description:
					'The position of the page among the other pages of its parent document, with lower values first. Defaults to the last position. Requires `parentDocumentId`.',
			},
			teamId: {
				type: 'string',
				description:
					'UUID of the containing team. Cannot be combined with another parent resource.',
			},
			title: { type: 'string', description: 'The title of the document.' },
			updatedAt: {
				type: 'string',
				description:
					'Last edit time for imported documents, shown as when the document was last edited. Requires createdAt and must be in the past, on or after createdAt. Defaults to the current time.',
			},
		},
		required: ['title'],
		additionalProperties: false,
		description:
			'The metadata and optional Markdown body for a new document. Choose exactly one container: a project, team, issue, or release. To create a page (sub-document) under another document, set parentDocumentId instead. The document’s UUID identifies its metadata, while a separate DocumentContent record holds its body.',
	}),
	DocumentCreatedAtSort: () => ({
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
		description: 'Document creation date sorting options.',
	}),
	DocumentCreatorSort: () => ({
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
		description: 'Document creator sorting options.',
	}),
	DocumentFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'DocumentFilter' },
				description:
					'Conditions that the document must all match. These are combined with the other fields in this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'UserFilter',
				description:
					'Conditions on the user who created the document, independent of its current owner.',
			},
			cycle: {
				$ref: 'CycleFilter',
				description: 'Conditions on the cycle that contains the document.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			initiative: {
				$ref: 'InitiativeFilter',
				description: 'Conditions on the initiative that contains the document.',
			},
			issue: {
				$ref: 'IssueFilter',
				description:
					'Conditions on the issue that contains the document. This selects attached documents, not the issue’s own description.',
			},
			or: {
				type: 'array',
				items: { $ref: 'DocumentFilter' },
				description:
					'Alternative conditions; the document must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			owner: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the document’s owner. Use null: true for documents without an owner; ownership is separate from the creator and most recent editor.',
			},
			parentDocument: {
				$ref: 'NullableDocumentFilter',
				description:
					"Filters that the document's parent document must satisfy. Use `null: true` for documents that are not sub-documents.",
			},
			personalUser: {
				$ref: 'NullableUserFilter',
				description:
					'Filters that the user owning the personal space of a personal document must satisfy. Use `null: false` for personal documents.',
			},
			project: {
				$ref: 'ProjectFilter',
				description:
					'Conditions on the project that contains the document. This selects documents directly associated with a project, not documents attached to that project’s issues.',
			},
			release: {
				$ref: 'ReleaseFilter',
				description: 'Conditions on the release that contains the document.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: "Comparator for the document's searchable content.",
			},
			slugId: {
				$ref: 'StringComparator',
				description:
					'Conditions on the document’s short URL identifier. This differs from its UUID and title.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the team directly associated with the document. Use null: true when no team is set on the document.',
			},
			title: {
				$ref: 'StringComparator',
				description:
					'Conditions on the document title. This does not search the document’s body.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select documents. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	DocumentPayload: () => ({
		type: 'object',
		properties: {
			document: {
				$ref: 'Document',
				description: 'The document that was created or updated.',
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
		description: 'The result of a document mutation.',
	}),
	DocumentProjectSort: () => ({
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
		description: 'Document project sorting options.',
	}),
	DocumentSearchPayload: () => ({
		type: 'object',
		properties: {
			archivePayload: {
				$ref: 'ArchiveResponse',
				description:
					'Serialized archived documents on this page and their archived projects, for Linear’s client. For normal API reads, select the document fields you need from nodes instead.',
			},
			nodes: {
				type: 'array',
				items: { $ref: 'DocumentSearchResult' },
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
					'Number of candidates retrieved that match the document filter, before pagination. Search caps candidates, so this is not an exact count of all matching documents.',
			},
		},
		description:
			'A page of document search results. Read nodes for the matched documents and pageInfo to continue paging. totalCount is the size of the limited candidate set, not an exact workspace-wide match count.',
	}),
	DocumentSearchResult: () => ({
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
					'The hex color of the document icon. Null if no custom color has been set.',
			},
			content: {
				type: 'string',
				description:
					'The document’s current body as Markdown, or null if no content is stored. Metadata such as title and owner is returned separately on the document.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					"The user who created the document. Null if the creator's account has been deleted.",
			},
			documentContentId: {
				type: 'string',
				description:
					'The UUID of the document’s separate content record. Use this ID for document-content history or comments attached to the content, rather than the document’s own UUID. Null if no content record exists.',
			},
			generalAccess: {
				$ref: 'DocumentShareRole',
				description:
					'What users other than the owner can do with a document that is not personal: edit, comment, or view. People shared on the document with a higher role keep it. Null on a personal document, which only its owner and the people it is shared with can access.',
			},
			hiddenAt: {
				type: 'string',
				description:
					'The time the document was hidden from its default resource view. Null when it is not hidden. Hiding is separate from trashing or archiving and does not remove the document’s content.',
			},
			icon: {
				type: 'string',
				description:
					'The icon of the document, either a decorative icon type or an emoji string. Null if no icon has been set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiative: {
				$ref: 'InitiativeSummary',
				description:
					'The initiative that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			issue: {
				$ref: 'IssueSummary',
				description:
					'The issue that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			lastAppliedTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The last template recorded as applied to this document. Later edits to the template do not replace the document’s content. Null if no template is recorded or it was deleted.',
			},
			metadata: {
				description:
					'score reflects relevance by default, or can contain timestamp milliseconds when orderBy selects createdAt or updatedAt. Compare scores only within the same query and ordering. context is an empty object retained for compatibility.',
			},
			owner: {
				$ref: 'UserSummary',
				description:
					'The user responsible for the document. Assigning an owner also subscribes them to updates. Null if no owner is assigned or the account was deleted; ownership is distinct from who last edited the document.',
			},
			parentDocument: {
				$ref: 'DocumentSummary',
				description:
					'The document this page (sub-document) is nested under. Null for a top-level document.',
			},
			personalUser: {
				$ref: 'UserSummary',
				description:
					'The user whose personal space holds the document, who owns and manages it. Null if the document belongs to a different parent entity type.',
			},
			project: {
				$ref: 'ProjectSummary',
				description:
					'The project that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			release: {
				$ref: 'ReleaseSummary',
				description:
					'The release that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			slugId: {
				type: 'string',
				description: 'Unique short identifier used in the document’s URL.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The document’s position among resources in its container, with lower values first. Documents and external links can share this ordering, so use their sortOrder values together when reproducing a resource list.',
			},
			subDocumentSortOrder: {
				type: 'number',
				description:
					'The position of the page among the other pages of its parent document, with lower values first. Null if the document is not a page.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that the document is associated with. Null if the document belongs to a different parent entity type.',
			},
			title: {
				type: 'string',
				description:
					'The title of the document. An empty string indicates an untitled document.',
			},
			trashed: {
				type: 'boolean',
				description:
					'True if the document is in the trash; null otherwise. Trashed documents are archived and can be restored.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			updatedBy: {
				$ref: 'UserSummary',
				description:
					"The user who last updated the document. Null if the user's account has been deleted.",
			},
			url: {
				type: 'string',
				description: 'The canonical url for the document.',
			},
			workspaceAccess: {
				$ref: 'DocumentShareRole',
				description:
					'What people who can open a document in a public team, or in a project with a public team, but are not members of its teams can do with it: edit, comment, or view. Never above general access. Null means the same as general access, and is always null on a personal document.',
			},
		},
		description:
			'A document returned by search, with the same fields as Document plus search metadata. The meaning of metadata.score depends on the query’s ordering.',
	}),
	DocumentShareRole: () => ({
		type: 'string',
		enum: ['comment', 'edit', 'view'],
		description: 'What a user can do with a document: edit, comment, or view.',
	}),
	DocumentSortInput: () => ({
		type: 'object',
		properties: {
			createdAt: {
				$ref: 'DocumentCreatedAtSort',
				description: 'Sort by document creation date.',
			},
			creator: {
				$ref: 'DocumentCreatorSort',
				description: "Sort by the document's creator (author).",
			},
			project: {
				$ref: 'DocumentProjectSort',
				description: "Sort by the document's parent project name.",
			},
			title: {
				$ref: 'DocumentTitleSort',
				description: 'Sort by document title.',
			},
			updatedAt: {
				$ref: 'DocumentUpdatedAtSort',
				description: 'Sort by document last-updated date.',
			},
		},
		additionalProperties: false,
		description: 'Document sorting options.',
	}),
	DocumentSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			title: {
				type: 'string',
				description:
					'The title of the document. An empty string indicates an untitled document.',
			},
		},
		description:
			'A document for longer-form context, such as a project brief or an issue’s supporting notes. Its metadata identifies the owner and containing resource, while content returns the body as Markdown. Access depends on both its location and any document sharing restrictions.',
	}),
	DocumentTitleSort: () => ({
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
		description: 'Document title sorting options.',
	}),
	DocumentUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description:
					'Icon color as a hexadecimal CSS color. Null clears the color.',
			},
			content: {
				type: 'string',
				description:
					'The replacement body in Markdown. A nonempty value replaces the whole body; omitting it, passing null, or passing an empty string leaves the current body unchanged.',
			},
			hiddenAt: {
				type: 'string',
				description:
					'The time to record for hiding the document from its default resource view. Pass null to show it again, or omit the field to keep its current visibility. This does not trash the document.',
			},
			icon: {
				type: 'string',
				description:
					'Emoji or decorative icon identifier. Null clears the icon.',
			},
			issueId: {
				type: 'string',
				description:
					'UUID or identifier of the destination issue, such as ENG-123. Moves the document out of its previous container. Omitted or null values do not move it.',
			},
			lastAppliedTemplateId: {
				type: 'string',
				description:
					'UUID of the template to record as last applied. Does not apply the template’s content. Pass null to clear the recorded template, or omit to keep it.',
			},
			ownerId: {
				type: 'string',
				description:
					'The UUID of an active, non-app user who can access the document. Assigning an owner also subscribes them. Pass null to clear ownership where the document’s access settings allow it; personal documents keep their owner.',
			},
			parentDocumentId: {
				type: 'string',
				description:
					'UUID of the document to move this document under, as a page (sub-document). The document and its pages move to the container of the parent document. Set to null to make the document a top-level document in its container.',
			},
			personalUserId: {
				type: 'string',
				description:
					"Moves the document and its sub-documents into this user's personal space. Must be the acting user.",
			},
			projectId: {
				type: 'string',
				description:
					'UUID or identifier of the destination project, such as P-LIN-123. Moves the document out of its previous container. Omitted or null values do not move it.',
			},
			releaseId: {
				type: 'string',
				description:
					'UUID of the destination release. Moves the document out of its previous container. Omitted or null values do not move it.',
			},
			sortOrder: {
				type: 'number',
				description:
					'Position among resources in the containing resource’s list. Lower values appear first.',
			},
			subDocumentSortOrder: {
				type: 'number',
				description:
					'The position of the page among the other pages of its parent document, with lower values first. The document must be a page or move under a parent document in the same update; moving it under a new parent without a position places it last.',
			},
			teamId: {
				type: 'string',
				description:
					'UUID of the destination team. Moves the document out of its previous container. Omitted or null values do not move it.',
			},
			title: { type: 'string', description: 'The title of the document.' },
			trashed: {
				type: 'boolean',
				description:
					'The trash marker for an already archived document. Set true to mark it as trashed, or null to remove that marker while keeping it archived. Use documentDelete to trash an active document and documentUnarchive to restore it.',
			},
		},
		additionalProperties: false,
		description:
			'The metadata or Markdown content to change on a document. Omitted fields keep their values. Supplying a destination project, issue, or release moves the document out of its current container and can change who can access it.',
	}),
	DocumentUpdatedAtSort: () => ({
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
		description: 'Document update date sorting options.',
	}),
	EmailIntakeAddress: () => ({
		type: 'object',
		properties: {
			address: {
				type: 'string',
				description:
					'The unique routing token within the intake address. Use emailAddress for the full address to send email to.',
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
					'The user who created the intake address. Null if the creator is unavailable.',
			},
			customerRequestsEnabled: {
				type: 'boolean',
				description:
					'Whether issues created from emails sent to this address are automatically converted into customer requests, linking the sender as a customer contact.',
			},
			emailAddress: {
				type: 'string',
				description:
					'The full email address, including the domain, to which incoming emails can be sent.',
			},
			enabled: {
				type: 'boolean',
				description: 'Whether the email address is enabled.',
			},
			forwardingEmailAddress: {
				type: 'string',
				description:
					'The address your requesters use, such as support@example.com, before your mail provider forwards messages to emailAddress. It can also provide the custom sending domain for Asks replies. Configure the actual forwarding rule with your mail provider. Null means no customer-facing forwarding address is recorded.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			issueCanceledAutoReply: {
				type: 'string',
				description:
					'Custom message sent when the issue is canceled. Null uses the default reply.',
			},
			issueCanceledAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email the requester when their issue is canceled.',
			},
			issueCompletedAutoReply: {
				type: 'string',
				description:
					'Custom message sent when the issue is completed. Null uses the default reply.',
			},
			issueCompletedAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email the requester when their issue is completed.',
			},
			issueCreatedAutoReply: {
				type: 'string',
				description:
					'Custom message sent when a request creates an issue. Null uses the default reply.',
			},
			issueCreatedAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email an acknowledgment when a request creates an issue.',
			},
			lastUsedAt: {
				type: 'string',
				description:
					'The time an incoming email was last processed successfully. Null if none has been processed.',
			},
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the email address is associated with.',
			},
			reopenOnReply: {
				type: 'boolean',
				description:
					'Whether to reopen completed or canceled issues when a substantive email reply is received.',
			},
			repliesEnabled: {
				type: 'boolean',
				description: 'Whether replies to Asks requests can be sent by email.',
			},
			senderName: {
				type: 'string',
				description:
					'The sender name for outgoing Asks emails. Null if no custom name is set.',
			},
			sesDomainIdentity: {
				$ref: 'SesDomainIdentitySummary',
				description:
					'The custom sending domain for outgoing Asks email, including the DNS records needed to verify it. Read canSendFromCustomDomain to determine whether verification is complete. Null means no custom sending domain is configured.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that receives incoming requests directly. Null when the destination comes from a template or Asks web settings.',
			},
			template: {
				$ref: 'TemplateSummary',
				description:
					'The issue template used for incoming requests. Null when this address routes directly to a team.',
			},
			type: {
				$ref: 'EmailIntakeAddressType',
				description: 'The type of the email address.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			useUserNamesInReplies: {
				type: 'boolean',
				description:
					"Whether the commenter's name is included in the email replies.",
			},
		},
		description:
			'An address that routes incoming email into Linear issues. Team addresses use a team directly; template addresses use an issue template; Asks addresses add a request workflow with replies and optional automatic messages. Use emailAddress when configuring email forwarding or sending requests. address is only the routing token, and forwardingEmailAddress records the customer-facing address rather than configuring your mail provider.',
	}),
	EmailIntakeAddressConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'EmailIntakeAddress' },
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
	EmailIntakeAddressCreateInput: () => ({
		type: 'object',
		properties: {
			customerRequestsEnabled: {
				type: 'boolean',
				description:
					'Whether incoming issues become customer requests linked to the sender as a contact. Defaults to false on create.',
			},
			forwardingEmailAddress: {
				type: 'string',
				description:
					'The customer-facing forwarding address for Asks. Must be unique among active addresses in the workspace.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			issueCanceledAutoReply: {
				type: 'string',
				description:
					'Custom message sent when the issue is canceled. Omit to use the default message.',
			},
			issueCanceledAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email the requester when their issue is canceled. Defaults to false on create.',
			},
			issueCompletedAutoReply: {
				type: 'string',
				description:
					'Custom message sent when the issue is completed. Omit to use the default message.',
			},
			issueCompletedAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email the requester when their issue is completed. Defaults to false on create.',
			},
			issueCreatedAutoReply: {
				type: 'string',
				description:
					'Custom acknowledgment message for new requests. Omit to use the default message on create; pass null to restore it on update.',
			},
			issueCreatedAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email an acknowledgment when a request creates an issue. Defaults to true for new Asks addresses.',
			},
			reopenOnReply: {
				type: 'boolean',
				description:
					'Whether to reopen completed or canceled issues when a substantive email reply is received. Defaults to false.',
			},
			repliesEnabled: {
				type: 'boolean',
				description:
					'Whether replies to Asks requests can be sent by email. Defaults to false.',
			},
			senderName: {
				type: 'string',
				description: 'The sender name for outgoing Asks emails.',
			},
			teamId: {
				type: 'string',
				description:
					'The UUID of the destination team. Use exactly one of teamId and templateId.',
			},
			templateId: {
				type: 'string',
				description:
					'The UUID of the destination issue template. Use exactly one of templateId and teamId.',
			},
			type: {
				$ref: 'EmailIntakeAddressType',
				description:
					'Address type: team, template, or asks. Defaults to team or template based on the destination. asksWeb cannot be created here.',
			},
			useUserNamesInReplies: {
				type: 'boolean',
				description:
					"Whether the commenter's name is included in email replies. Defaults to false.",
			},
		},
		additionalProperties: false,
		description:
			'Configuration for a team, template, or Asks intake address. Supply exactly one destination: teamId or templateId. Without type, Linear selects team or template from that destination. Choose asks explicitly to configure request replies and automatic messages; replies are disabled by default. asksWeb addresses are managed by the Asks web feature and cannot be created here.',
	}),
	EmailIntakeAddressPayload: () => ({
		type: 'object',
		properties: {
			emailIntakeAddress: {
				$ref: 'EmailIntakeAddress',
				description: 'The email address that was created or updated.',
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
		description: 'The result of an email intake address mutation.',
	}),
	EmailIntakeAddressRefreshSesDomainStatusPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description:
					'Whether a verification check was queued. False if no custom domain is configured or it is already verified.',
			},
		},
		description: 'The result of requesting custom sending domain verification.',
	}),
	EmailIntakeAddressType: () => ({
		type: 'string',
		enum: ['asks', 'asksWeb', 'team', 'template'],
		description: 'The type of the email address.',
	}),
	EmailIntakeAddressUpdateInput: () => ({
		type: 'object',
		properties: {
			customerRequestsEnabled: {
				type: 'boolean',
				description:
					'Whether incoming issues become customer requests linked to the sender as a contact. Defaults to false on create.',
			},
			enabled: {
				type: 'boolean',
				description:
					'Whether a team or template intake address accepts incoming email. This setting cannot be updated for Asks addresses.',
			},
			forwardingEmailAddress: {
				type: 'string',
				description:
					'The customer-facing forwarding address for Asks. Must be unique among active addresses in the workspace.',
			},
			issueCanceledAutoReply: {
				type: 'string',
				description:
					'Custom message sent when the issue is canceled. Pass null to restore the default message.',
			},
			issueCanceledAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email the requester when their issue is canceled. Defaults to false on create.',
			},
			issueCompletedAutoReply: {
				type: 'string',
				description:
					'Custom message sent when the issue is completed. Pass null to restore the default message.',
			},
			issueCompletedAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email the requester when their issue is completed. Defaults to false on create.',
			},
			issueCreatedAutoReply: {
				type: 'string',
				description:
					'Custom acknowledgment message for new requests. Omit to use the default message on create; pass null to restore it on update.',
			},
			issueCreatedAutoReplyEnabled: {
				type: 'boolean',
				description:
					'Whether to email an acknowledgment when a request creates an issue. Defaults to true for new Asks addresses.',
			},
			reopenOnReply: {
				type: 'boolean',
				description:
					'Whether to reopen completed or canceled issues when a substantive email reply is received.',
			},
			repliesEnabled: {
				type: 'boolean',
				description: 'Whether replies to Asks requests can be sent by email.',
			},
			senderName: {
				type: 'string',
				description: 'The sender name for outgoing Asks emails.',
			},
			teamId: {
				type: 'string',
				description:
					'The UUID of the destination team. Use exactly one of teamId and templateId.',
			},
			templateId: {
				type: 'string',
				description:
					'The UUID of the destination issue template. Use exactly one of templateId and teamId.',
			},
			useUserNamesInReplies: {
				type: 'boolean',
				description:
					"Whether the commenter's name is included in the email replies.",
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing email intake address. Omitted fields keep their current values. Team and template addresses keep their original destination; only Asks addresses can switch teams or templates. When switching an Asks destination, clear the old destination with null and provide the new one so exactly one remains. Sender and forwarding settings require integration management permission.',
	}),
	Emoji: () => ({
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
				description:
					'The user who uploaded the emoji. Null if none is recorded or the account was deleted.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: {
				type: 'string',
				description:
					'The unique name of the custom emoji within the workspace.',
			},
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the emoji belongs to.',
			},
			source: {
				type: 'string',
				description:
					'How the emoji was added: user for an upload, or slack for an import from Slack.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description: 'The URL of the uploaded image for this custom emoji.',
			},
		},
		description:
			'A custom image emoji available throughout a workspace. Use its name in reactions and its url to display the image. Standard Unicode emoji do not have Emoji records.',
	}),
	EmojiConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Emoji' },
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
	EmojiCreateInput: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: {
				type: 'string',
				description:
					'A unique name within the workspace, using lowercase letters, digits, hyphens, and underscores. Use the name without surrounding colons; it must contain 1–256 characters.',
			},
			url: {
				type: 'string',
				description:
					'The image URL returned by a Linear file upload. It must point to Linear’s upload storage; arbitrary external image URLs are not accepted.',
			},
		},
		required: ['name', 'url'],
		additionalProperties: false,
		description:
			'The name and uploaded image for a custom workspace emoji. Upload the image to Linear first, then supply the resulting asset URL.',
	}),
	EmojiCreatedAtSort: () => ({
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
		description: 'Emoji creation date sorting options.',
	}),
	EmojiFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'EmojiFilter' },
				description:
					'Conditions that the custom emoji must all match. These are combined with the other fields in this filter.',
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
			name: {
				$ref: 'StringComparator',
				description:
					'Conditions on a custom emoji’s name, without surrounding colons. Standard Unicode emoji are not stored as Emoji records.',
			},
			or: {
				type: 'array',
				items: { $ref: 'EmojiFilter' },
				description:
					'Alternative conditions; the custom emoji must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select custom emoji. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	EmojiPayload: () => ({
		type: 'object',
		properties: {
			emoji: { $ref: 'Emoji', description: 'The emoji that was created.' },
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
		description: 'The result of a custom emoji mutation.',
	}),
	EmojiSortInput: () => ({
		type: 'object',
		properties: {
			createdAt: {
				$ref: 'EmojiCreatedAtSort',
				description: 'Sort by emoji creation date.',
			},
		},
		additionalProperties: false,
		description: 'Custom emoji sorting options.',
	}),
	EntityExternalLink: () => ({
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
				description:
					'The user who created the link. Null if the creator is unavailable.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiative: {
				$ref: 'InitiativeSummary',
				description:
					'The parent initiative. Null if the link belongs to another kind of resource.',
			},
			label: { type: 'string', description: "The link's label." },
			project: {
				$ref: 'ProjectSummary',
				description:
					'The parent project. Null if the link belongs to another kind of resource.',
			},
			sortOrder: {
				type: 'number',
				description:
					"The sort order of this link within the parent entity's resources list. Links are sorted together with documents and other resources attached to the entity.",
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: { type: 'string', description: "The link's URL." },
		},
		description:
			'A resource link that points from a Linear entity to content hosted elsewhere, such as a design file, dashboard, or external document. label is the text shown in Linear and url is the destination. Each link belongs to one parent, and sortOrder positions it alongside that parent’s other links and documents. Removing the link does not delete the external resource.',
	}),
	EntityExternalLinkCreateInput: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			initiativeId: {
				type: 'string',
				description:
					"The initiative associated with the link. Can be a UUID or initiative identifier (e.g., 'I-12').",
			},
			label: { type: 'string', description: 'The label for the link.' },
			projectId: {
				type: 'string',
				description:
					"The project associated with the link. Can be a UUID or project identifier (e.g., 'P-LIN-123').",
			},
			releaseId: {
				type: 'string',
				description:
					'UUID of the parent release. Requires access to release management.',
			},
			sortOrder: {
				type: 'number',
				description:
					"Position among the parent's links and documents. Lower values appear first; omitted on create, the link is placed last.",
			},
			url: { type: 'string', description: 'The URL of the link.' },
		},
		required: ['label', 'url'],
		additionalProperties: false,
		description:
			'A resource link to add to an initiative, project, or release. Provide url, label, and exactly one parent field. Initiative and project references accept UUIDs or their identifiers; releaseId accepts a UUID. Omit sortOrder to place the link after the parent’s existing resources.',
	}),
	EntityExternalLinkPayload: () => ({
		type: 'object',
		properties: {
			entityExternalLink: {
				$ref: 'EntityExternalLink',
				description: 'The link that was created or updated.',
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
		description: 'The result of an entity external link mutation.',
	}),
	EntityExternalLinkUpdateInput: () => ({
		type: 'object',
		properties: {
			label: { type: 'string', description: 'The label for the link.' },
			sortOrder: {
				type: 'number',
				description:
					"Position among the parent's links and documents. Lower values appear first; omitted on create, the link is placed last.",
			},
			url: { type: 'string', description: 'The URL of the link.' },
		},
		additionalProperties: false,
		description:
			'Changes to an existing resource link’s destination, display label, or position. Omitted fields remain unchanged. This input cannot move a link to another parent; create a new link under that parent and remove the old one if needed.',
	}),
	EntityIdentifierIDComparator: () => ({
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
			'Compares project or initiative IDs. Accepts UUIDs, generated identifiers, and custom identifiers in the current workspace. Unresolved identifiers match nothing in `eq` or `in` and are ignored in `neq` or `nin`. All supplied conditions must match.',
	}),
	EstimateComparator: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableNumberComparator' },
				description:
					'Requires every listed estimate filter to match. Replaces direct comparisons and `or`; put the comparisons you need inside this list. An empty list adds no restriction.',
			},
			eq: { type: 'number', description: 'Matches the given value.' },
			gt: {
				type: 'number',
				description: 'Matches values greater than the given value.',
			},
			gte: {
				type: 'number',
				description: 'Matches values greater than or equal to the given value.',
			},
			in: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			lt: {
				type: 'number',
				description: 'Matches values less than the given value.',
			},
			lte: {
				type: 'number',
				description: 'Matches values less than or equal to the given value.',
			},
			neq: { type: 'number', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Excludes every value in the list, and includes null. An empty list adds no restriction.',
			},
			null: {
				type: 'boolean',
				description:
					'Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableNumberComparator' },
				description:
					'Requires at least one listed estimate filter to match. For example, combine `{ null: true }` and `{ gte: 5 }` to find unestimated issues or estimates of at least 5. Replaces direct comparisons and is ignored when `and` is supplied. An empty list adds no restriction.',
			},
		},
		additionalProperties: false,
		description:
			"Compares numeric issue estimates, using the values from each issue's team estimate scale. Use `{ null: true }` to find issues without an estimate. Without `and` or `or`, all supplied comparisons must match. When supplied, `and` or `or` replaces the direct comparisons; `and` takes precedence if both are present.",
	}),
	ExternalEntityInfoSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'Identifier in the external service: a Jira issue ID, GitHub issue node ID, or Slack message timestamp.',
			},
		},
		description:
			'A reference from a Linear entity to a Jira issue or epic, GitHub issue, or Slack message. id belongs to the external service; metadata provides the identifiers or links needed to interpret it. This is a reference, not a full copy of the external record or a guarantee that it is still accessible.',
	}),
	ExternalSyncService: () => ({
		type: 'string',
		enum: ['github', 'jira', 'slack'],
		description: 'The service that syncs an external entity to Linear.',
	}),
	ExternalUser: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			avatarUrl: {
				type: 'string',
				description:
					"A URL to the external user's avatar image. Null if no avatar is available from the external service.",
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			displayName: {
				type: 'string',
				description:
					'The name shown when attributing activity to this external user. It is not a unique identifier.',
			},
			email: {
				type: 'string',
				description:
					"The external user's email address, in lowercase. Null if unavailable.",
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			lastSeen: {
				type: 'string',
				description:
					'The last time the external user was seen interacting with Linear through their external service. Defaults to the creation time and is updated on subsequent interactions.',
			},
			name: { type: 'string', description: "The external user's full name." },
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the external user belongs to.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A person or bot identified through an external service, such as Slack, Jira, or GitHub. Scoped to a workspace and used to attribute issues, comments, and reactions received through integrations.',
	}),
	ExternalUserConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ExternalUser' },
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
	ExternalUserSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: "The external user's full name." },
		},
		description:
			'A person or bot identified through an external service, such as Slack, Jira, or GitHub. Scoped to a workspace and used to attribute issues, comments, and reactions received through integrations.',
	}),
	Favorite: () => ({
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
			customView: {
				$ref: 'CustomViewSummary',
				description: 'The favorited custom view.',
			},
			customer: {
				$ref: 'CustomerSummary',
				description: 'The favorited customer.',
			},
			cycle: { $ref: 'CycleSummary', description: 'The favorited cycle.' },
			document: {
				$ref: 'DocumentSummary',
				description: 'The favorited document.',
			},
			folderName: {
				type: 'string',
				description:
					'The name of the folder. Only applies to favorites of type folder.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiative: {
				$ref: 'InitiativeSummary',
				description: 'The favorited initiative.',
			},
			initiativeTab: {
				$ref: 'InitiativeTab',
				description: 'The targeted tab of the initiative.',
			},
			issue: { $ref: 'IssueSummary', description: 'The favorited issue.' },
			label: { $ref: 'IssueLabelSummary', description: 'The favorited label.' },
			liveFolderDefinition: {
				description:
					'The saved definition of a live folder whose contents are computed from your work. Includes version and root keys, plus a filter for roots that support it. These contents are not stored as child favorites.',
			},
			liveFolderPreset: {
				type: 'string',
				description: 'The predefined live folder represented by this favorite.',
			},
			owner: {
				$ref: 'UserSummary',
				description:
					'The user who owns this favorite. Favorites are personal and only visible to their owner.',
			},
			parent: {
				$ref: 'FavoriteSummary',
				description:
					"The parent folder of the favorite. Null if the favorite is at the top level of the sidebar. Only favorites of type 'folder' can be parents.",
			},
			pipelineTab: {
				$ref: 'PipelineTab',
				description: 'The targeted tab of the release pipeline.',
			},
			predefinedViewTeam: {
				$ref: 'TeamSummary',
				description: 'The team of the favorited predefined view.',
			},
			predefinedViewType: {
				type: 'string',
				description:
					"The type of favorited predefined view (e.g., 'allIssues', 'activeCycle', 'backlog', 'triage'). Only populated when the favorite type is 'predefinedView'.",
			},
			project: {
				$ref: 'ProjectSummary',
				description: 'The favorited project.',
			},
			projectLabel: {
				$ref: 'ProjectLabelSummary',
				description: 'The favorited project label.',
			},
			projectTab: {
				$ref: 'ProjectTab',
				description: 'The targeted tab of the project.',
			},
			projectTeam: {
				$ref: 'TeamSummary',
				description: '[DEPRECATED] The favorited team of the project.',
			},
			release: {
				$ref: 'ReleaseSummary',
				description: 'The favorited release.',
			},
			releaseNote: {
				$ref: 'ReleaseNoteSummary',
				description: 'The favorited release note.',
			},
			releasePipeline: {
				$ref: 'ReleasePipelineSummary',
				description: 'The favorited release pipeline.',
			},
			sortOrder: {
				type: 'number',
				description:
					"The position of this item in the user's favorites list. Lower values appear first. Used to maintain user-defined ordering within the sidebar.",
			},
			team: { $ref: 'TeamSummary', description: 'The favorited team.' },
			type: {
				type: 'string',
				description:
					"The type of entity this favorite references, such as 'issue', 'project', 'cycle', 'customView', 'document', 'folder', etc. Determines which associated entity field is populated.",
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					"URL of the favorited entity. Folders return 'null' value.",
			},
			user: { $ref: 'UserSummary', description: 'The favorited user.' },
			workflowDefinition: {
				$ref: 'WorkflowDefinitionSummary',
				description: 'The favorited loop.',
			},
		},
		description:
			'A personal sidebar bookmark or folder. The type identifies the target, and the corresponding relation contains the bookmarked entity. Folders organize favorites without changing the underlying entities or other users’ sidebars.',
	}),
	FavoriteConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Favorite' },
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
	FavoriteCreateInput: () => ({
		type: 'object',
		properties: {
			customViewId: {
				type: 'string',
				description: 'The identifier of the custom view to favorite.',
			},
			customerId: {
				type: 'string',
				description: 'The identifier of the customer to favorite.',
			},
			cycleId: {
				type: 'string',
				description: 'The identifier of the cycle to favorite.',
			},
			dashboardId: {
				type: 'string',
				description: 'The identifier of the dashboard to favorite.',
			},
			documentId: {
				type: 'string',
				description: 'The identifier of the document to favorite.',
			},
			facetId: {
				type: 'string',
				description: 'The identifier of the facet to favorite.',
			},
			folderName: {
				type: 'string',
				description: 'The name of the favorite folder.',
			},
			id: {
				type: 'string',
				description:
					'The identifier. If none is provided, the backend will generate one.',
			},
			initiativeTab: {
				$ref: 'InitiativeTab',
				description: 'The tab of the initiative to favorite.',
			},
			issueId: {
				type: 'string',
				description:
					"The identifier of the issue to favorite. Can be a UUID or issue identifier (e.g., 'LIN-123').",
			},
			labelId: {
				type: 'string',
				description: 'The identifier of the label to favorite.',
			},
			liveFolderPreset: {
				type: 'string',
				description: 'The predefined live folder to create.',
			},
			parentId: {
				type: 'string',
				description:
					'UUID of the destination favorite folder. Omit for the top level; folders cannot have a parent.',
			},
			pipelineTab: {
				$ref: 'PipelineTab',
				description: 'The tab of the release pipeline to favorite.',
			},
			predefinedViewTeamId: {
				type: 'string',
				description:
					'The identifier of team for the predefined view to favorite.',
			},
			predefinedViewType: {
				type: 'string',
				description: 'The type of the predefined view to favorite.',
			},
			projectId: {
				type: 'string',
				description: 'The identifier of the project to favorite.',
			},
			projectLabelId: {
				type: 'string',
				description: 'The identifier of the project label to favorite.',
			},
			projectTab: {
				$ref: 'ProjectTab',
				description: 'The tab of the project to favorite.',
			},
			pullRequestId: {
				type: 'string',
				description: 'The identifier of the pull request to favorite.',
			},
			releaseId: {
				type: 'string',
				description: 'The identifier of the release to favorite.',
			},
			releaseNoteId: {
				type: 'string',
				description: 'The identifier of the release note to favorite.',
			},
			releasePipelineId: {
				type: 'string',
				description: 'The identifier of the release pipeline to favorite.',
			},
			sortOrder: {
				type: 'number',
				description:
					'Position in the favorites list, in ascending order. Omit or pass 0 to append; collisions are adjusted.',
			},
			teamId: {
				type: 'string',
				description: 'The identifier of the team to favorite.',
			},
			userId: {
				type: 'string',
				description: 'The identifier of the user to favorite.',
			},
			workflowDefinitionId: {
				type: 'string',
				description: 'The identifier of the loop to favorite.',
			},
		},
		additionalProperties: false,
		description:
			'A bookmark or folder to add to your sidebar. Supply exactly one target entity, folderName, or liveFolderPreset. parentId can place a bookmark in your own custom folder; folders cannot be nested.',
	}),
	FavoritePayload: () => ({
		type: 'object',
		properties: {
			favorite: {
				$ref: 'Favorite',
				description: 'The favorite that was created or updated.',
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
		description: 'Return type for favorite mutations.',
	}),
	FavoriteSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A personal sidebar bookmark or folder. The type identifies the target, and the corresponding relation contains the bookmarked entity. Folders organize favorites without changing the underlying entities or other users’ sidebars.',
	}),
	FavoriteUpdateInput: () => ({
		type: 'object',
		properties: {
			folderName: {
				type: 'string',
				description:
					'New folder name. Only applies to custom folders; predefined live folders cannot be renamed.',
			},
			parentId: {
				type: 'string',
				description:
					'The destination folder UUID. Null moves the favorite to the sidebar’s top level.',
			},
			sortOrder: {
				type: 'number',
				description:
					'Position in the favorites list, in ascending order. Pass 0 to append; collisions are adjusted.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a favorite you own. Omitted fields stay unchanged. Use parentId to move a bookmark into a custom folder or back to the top level; folders cannot be nested.',
	}),
	FeedItemFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'FeedItemFilter' },
				description:
					'Compound filters, all of which need to be matched by the feed item.',
			},
			author: {
				$ref: 'UserFilter',
				description: 'Filters that the feed item author must satisfy.',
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
				items: { $ref: 'FeedItemFilter' },
				description:
					'Compound filters, one of which need to be matched by the feed item.',
			},
			projectUpdate: {
				$ref: 'ProjectUpdateFilter',
				description:
					"Filters that the feed item's project update must satisfy.",
			},
			relatedInitiatives: {
				$ref: 'InitiativeCollectionFilter',
				description:
					'Filters that the related feed item initiatives must satisfy.',
			},
			relatedTeams: {
				$ref: 'TeamCollectionFilter',
				description: 'Filters that the related feed item team must satisfy.',
			},
			updateHealth: {
				$ref: 'StringComparator',
				description:
					'Comparator for the project or initiative update health: onTrack, atRisk, offTrack',
			},
			updateType: {
				$ref: 'StringComparator',
				description:
					'Comparator for the update type: initiative, project, team',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description: 'Feed item filtering options',
	}),
	FeedSummarySchedule: () => ({
		type: 'string',
		enum: ['daily', 'never', 'weekly'],
		description: 'Cadence to generate feed summary',
	}),
	FileUploadDeletePayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
	}),
	FrequencyResolutionType: () => ({
		type: 'string',
		enum: ['daily', 'weekly'],
		description: 'By which resolution is frequency defined.',
	}),
	FrontAttachmentPayload: () => ({
		type: 'object',
		properties: {
			attachment: {
				$ref: 'Attachment',
				description: 'The issue attachment that was created.',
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
		description: 'The result of a Front attachment mutation.',
	}),
	GitAutomationState: () => ({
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
			event: {
				$ref: 'GitAutomationStates',
				description:
					'The Git event that triggers this automation rule (e.g., branch created, PR opened for review, or PR merged).',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			state: {
				$ref: 'WorkflowStateSummary',
				description:
					'The issue status to apply when the event occurs. A branch-specific rule can return null to take no action, overriding the team’s default for the same event. Default rules must have a status.',
			},
			targetBranch: {
				$ref: 'GitAutomationTargetBranchSummary',
				description:
					'Limits this rule to matching pull request target branches. Null makes it the default for branches without a matching rule for this event.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that this automation rule belongs to. Issues must belong to this team for the automation to apply.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A team rule that moves linked issues to an issue status after a Git event. A rule for a matching target branch overrides the team’s default rule for that event. A branch-specific rule can have a null status to explicitly take no action.',
	}),
	GitAutomationStateCreateInput: () => ({
		type: 'object',
		properties: {
			event: {
				$ref: 'GitAutomationStates',
				description: 'The event that triggers the automation.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			stateId: {
				type: 'string',
				description:
					'The UUID of the issue status to apply. Null is allowed only when targetBranchId selects a branch-specific rule, and means no action for that branch and event. Default rules must specify a status.',
			},
			targetBranchId: {
				type: 'string',
				description:
					'The UUID of a target branch pattern. Omit or use null to create the team’s default rule for this event. A matching branch-specific rule overrides the default.',
			},
			teamId: {
				type: 'string',
				description: 'The team associated with the automation state.',
			},
		},
		required: ['event', 'teamId'],
		additionalProperties: false,
		description:
			'The team, Git event, and issue status for a new automation rule. Set targetBranchId to restrict the rule to a branch pattern. A branch-specific rule can use a null stateId to suppress the default automation; a default rule requires a status.',
	}),
	GitAutomationStatePayload: () => ({
		type: 'object',
		properties: {
			gitAutomationState: {
				$ref: 'GitAutomationState',
				description: 'The automation state that was created or updated.',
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
		description: 'The result of a git automation state mutation.',
	}),
	GitAutomationStateUpdateInput: () => ({
		type: 'object',
		properties: {
			event: {
				$ref: 'GitAutomationStates',
				description: 'The event that triggers the automation.',
			},
			stateId: {
				type: 'string',
				description:
					'The UUID of the issue status to apply. For a branch-specific rule, null disables the action and overrides the team’s default. A default rule cannot have a null status; omit to keep the current status.',
			},
			targetBranchId: {
				type: 'string',
				description:
					'The UUID of a target branch pattern. Null makes this the team’s default rule for the event; matching branch-specific rules override it. Omit to keep the current target.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing Git automation rule. Omitted fields remain unchanged. A null targetBranchId makes the rule a default, which requires a non-null stateId.',
	}),
	GitAutomationStates: () => ({
		type: 'string',
		enum: ['draft', 'merge', 'mergeable', 'review', 'start'],
		description:
			'The Git events that can trigger an automation rule. Each value corresponds to a pull/merge request lifecycle event (e.g., branch created, PR opened for review, PR merged).',
	}),
	GitAutomationTargetBranch: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			branchPattern: {
				type: 'string',
				description:
					'An exact target-branch name, or an RE2 regular expression when isRegex is true. Use anchors such as ^release/ to constrain regular-expression matches.',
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
			isRegex: {
				type: 'boolean',
				description:
					'Whether the branch pattern should be interpreted as a regular expression. When false, the pattern is matched as an exact branch name.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that this target branch definition belongs to. The branch pattern is unique within a team.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A team’s target-branch rule for Git automation. Exact names or regular expressions select pull request target branches; matching rules override defaults for the same event.',
	}),
	GitAutomationTargetBranchCreateInput: () => ({
		type: 'object',
		properties: {
			branchPattern: {
				type: 'string',
				description:
					'An exact target-branch name, or an RE2 regular expression when isRegex is true. Regular expressions do not need to match the whole name.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			isRegex: {
				type: 'boolean',
				description: 'Whether the branch pattern is a regular expression.',
			},
			teamId: {
				type: 'string',
				description:
					'The team associated with the Git target branch automation.',
			},
		},
		required: ['branchPattern', 'teamId'],
		additionalProperties: false,
		description:
			'A target-branch pattern that groups a team’s Git automation rules. By default the pattern is an exact branch name; set isRegex to true for an RE2 regular expression.',
	}),
	GitAutomationTargetBranchPayload: () => ({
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
			targetBranch: {
				$ref: 'GitAutomationTargetBranch',
				description:
					'The Git target branch automation that was created or updated.',
			},
		},
		description: 'The result of a git automation target branch mutation.',
	}),
	GitAutomationTargetBranchSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A team’s target-branch rule for Git automation. Exact names or regular expressions select pull request target branches; matching rules override defaults for the same event.',
	}),
	GitAutomationTargetBranchUpdateInput: () => ({
		type: 'object',
		properties: {
			branchPattern: {
				type: 'string',
				description:
					'An exact target-branch name, or an RE2 regular expression when isRegex is true. Regular expressions do not need to match the whole name.',
			},
			isRegex: {
				type: 'boolean',
				description: 'Whether the branch pattern is a regular expression.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a target-branch pattern. Omitted fields keep their values. Changing the pattern or matching mode changes which pull requests use all automation rules linked to this definition.',
	}),
	GitHubCommitIntegrationPayload: () => ({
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
			webhookSecret: {
				type: 'string',
				description: 'The webhook secret to provide to GitHub.',
			},
		},
		description:
			'GitHub commit connection and its webhook verification secret.',
	}),
	GitHubEnterpriseServerInstallVerificationPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description:
					'Whether Linear has received a connection from the app during this setup attempt.',
			},
		},
		description:
			'Whether the GitHub Enterprise Server app has connected during setup.',
	}),
	GitHubEnterpriseServerPayload: () => ({
		type: 'object',
		properties: {
			gitHub: {
				$ref: 'GitHubIntegrationConnectDetails',
				description:
					'GitHub-specific details for the operation. Populated by GitHub-related mutations only.',
			},
			installUrl: {
				type: 'string',
				description: 'URL to install the registered GitHub App.',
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
			setupUrl: {
				type: 'string',
				description: 'URL to register the GitHub App on the Enterprise Server.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
			webhookSecret: {
				type: 'string',
				description: 'The webhook secret to provide to GitHub.',
			},
		},
		description:
			'Connection record and URLs needed to finish GitHub Enterprise Server setup.',
	}),
	GitHubIntegrationConnectDetails: () => ({
		type: 'object',
		properties: {
			lostRepositoryNames: {
				type: 'array',
				items: { type: 'string' },
				description:
					"Full names ('owner/repo') of repositories whose existing GitHub Issues sync mappings would become inaccessible if the new GitHub App installation replaces the existing one. When non-empty the connect was halted; the client should surface the impact and re-call the mutation with `confirmReplace: true` to commit, or do nothing to leave the integration unchanged. Capped at a small constant; longer lists are truncated.",
			},
		},
		description:
			'GitHub-specific details that some integration mutations may return alongside the standard payload. Populated only by GitHub-related mutations.',
	}),
	GitHubRemoveCodeAccessAction: () => ({
		type: 'string',
		enum: ['Done', 'InstallBasicApp'],
		description:
			'Instruction for the client after attempting to remove code access from a GitHub integration.',
	}),
	GitLabIntegrationCreatePayload: () => ({
		type: 'object',
		properties: {
			error: {
				type: 'string',
				description: 'Error message if the connection failed.',
			},
			errorRequest: {
				type: 'string',
				description:
					'Method and post-encoding upstream URI of the failed request, for debugging proxy allowlist rules (e.g. `GET /api/v4/projects/aire%2Fagents`).',
			},
			errorResponseBody: {
				type: 'string',
				description: 'Response body from GitLab for debugging.',
			},
			errorResponseHeaders: {
				type: 'string',
				description:
					'Response headers from GitLab for debugging (JSON stringified).',
			},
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
			webhookSecret: {
				type: 'string',
				description: 'The webhook secret to provide to GitLab.',
			},
		},
		description:
			'Result of connecting GitLab. On success, use webhookSecret to configure the GitLab webhook. If success is false, the integration was not created and error fields explain the failed token or connectivity check; webhookSecret is then an empty string.',
	}),
	GitLabTestConnectionPayload: () => ({
		type: 'object',
		properties: {
			error: {
				type: 'string',
				description: 'Error message if the connection test failed.',
			},
			errorRequest: {
				type: 'string',
				description:
					'Method and post-encoding upstream URI of the failed request, for debugging proxy allowlist rules (e.g. `GET /api/v4/projects/aire%2Fagents`).',
			},
			errorResponseBody: {
				type: 'string',
				description: 'Response body from GitLab for debugging.',
			},
			errorResponseHeaders: {
				type: 'string',
				description:
					'Response headers from GitLab for debugging (JSON stringified).',
			},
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
			'GitLab connectivity check result, with diagnostic details when the check fails.',
	}),
	GitLinkKind: () => ({
		type: 'string',
		enum: ['closes', 'contributes', 'links'],
		description:
			'[Internal] The kind of link between an issue and a pull request.',
	}),
	IDComparator: () => ({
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
			'Compares resource UUIDs by equality or list membership. All supplied conditions must match. Use `in` to fetch a known set of resources; an empty `in` list matches nothing. Human-readable identifiers are accepted only by the entity-specific ID comparators.',
	}),
	ImageUploadFromUrlPayload: () => ({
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
			url: {
				type: 'string',
				description:
					'The Linear asset URL after the image has been copied. Null if no upload is returned.',
			},
		},
		description: 'The result of copying an external image into Linear storage.',
	}),
	ImportUsersOption: () => ({
		type: 'string',
		enum: ['matchAndInvite', 'matchOnly', 'skip'],
		description:
			'Which users of the source service an import maps to Linear users.',
	}),
	InboxNotificationUpdateInput: () => ({
		type: 'object',
		properties: {
			read: {
				type: 'boolean',
				description:
					'True marks the group read; false marks it unread. Null or omission leaves the read state unchanged.',
			},
			snoozedUntilAt: {
				type: 'string',
				description:
					'The time until which to snooze the notification stack. Null unsnoozes it.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a group of related inbox notifications. Supply read or snoozedUntilAt; omitted fields remain unchanged.',
	}),
	InboxNotificationUpdatePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			notification: {
				$ref: 'Notification',
				description: 'The requested notification after the update.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
			updatedNotifications: {
				type: 'array',
				items: { $ref: 'Notification' },
				description: 'The notifications changed by the stack update.',
			},
		},
		description: 'Return type for inbox notification updates.',
	}),
	InheritanceEntityMapping: () => ({
		type: 'object',
		properties: {
			issueLabels: {
				description: 'Mapping of the IssueLabel ID to the new IssueLabel name.',
			},
			projectLabels: {
				description:
					'Mapping of the ProjectLabel ID to the new ProjectLabel name.',
			},
			workflowStates: {
				type: ['object', 'array', 'string', 'number', 'boolean'],
				description:
					'Mapping of the WorkflowState ID to the new WorkflowState ID.',
			},
		},
		required: ['workflowStates'],
		additionalProperties: false,
		description:
			'Maps existing team states and labels when changing which resources the team inherits.',
	}),
	Initiative: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			color: { type: 'string', description: "The initiative's color." },
			completedAt: {
				type: 'string',
				description:
					'The time the initiative entered Completed status. Changing to any other status clears this value. Null when the initiative has no current completion time.',
			},
			content: {
				type: 'string',
				description:
					'The full initiative overview in Markdown. Null if no overview has been set; description is the separate short summary.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description: 'The user who created the initiative.',
			},
			description: {
				type: 'string',
				description:
					'A short plain-text summary of the initiative. Use content for its longer Markdown overview. Null if no summary is set.',
			},
			documentContent: {
				$ref: 'DocumentContentSummary',
				description:
					'The document backing the initiative overview. Null if no overview has been set.',
			},
			frequencyResolution: {
				$ref: 'FrequencyResolutionType',
				description: 'The resolution of the reminder frequency.',
			},
			health: {
				$ref: 'InitiativeUpdateHealthType',
				description:
					'The overall health of the initiative, derived from the most recent initiative update. Possible values are onTrack, atRisk, or offTrack. Null if no health has been reported.',
			},
			healthUpdatedAt: {
				type: 'string',
				description:
					'The time at which the initiative health was last updated, typically when a new initiative update is posted. Null if health has never been set.',
			},
			icon: {
				type: 'string',
				description:
					'The icon of the initiative. Can be an emoji or a decorative icon type.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			integrationsSettings: {
				$ref: 'IntegrationsSettingsSummary',
				description:
					'Settings for all integrations associated with that initiative.',
			},
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The IDs of the initiative labels associated with this initiative.',
			},
			lastUpdate: {
				$ref: 'InitiativeUpdateSummary',
				description:
					'The most recent status update posted for this initiative. Null if no updates have been posted.',
			},
			leadTeam: {
				$ref: 'TeamSummary',
				description:
					'The team that leads the initiative and determines its visibility. An initiative without a lead team is visible at workspace level. Null if no lead team is assigned.',
			},
			name: { type: 'string', description: 'The name of the initiative.' },
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace of the initiative.',
			},
			owner: {
				$ref: 'UserSummary',
				description:
					'The user responsible for the initiative and its status updates. Null if no owner is assigned.',
			},
			parentInitiative: {
				$ref: 'InitiativeSummary',
				description:
					'The immediate parent initiative. Null if this is a top-level initiative.',
			},
			priority: {
				type: 'integer',
				description:
					'The priority of the initiative. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
			prioritySortOrder: {
				type: 'number',
				description:
					'The sort order of the initiative within the workspace when ordered by priority.',
			},
			slugId: {
				type: 'string',
				description:
					"The initiative's unique URL slug, used to construct human-readable URLs.",
			},
			sortOrder: {
				type: 'number',
				description: 'The sort order of the initiative within the workspace.',
			},
			startedAt: {
				type: 'string',
				description:
					'The time the initiative most recently entered Active status. This is refreshed if the initiative leaves Active and later returns to it. Null if no activation time has been recorded.',
			},
			status: {
				$ref: 'InitiativeStatus',
				description:
					'The lifecycle status of the initiative. One of Proposed, Planned, Active, Completed, Canceled.',
			},
			targetDate: {
				type: 'string',
				description:
					'The estimated completion date of the initiative. Null if no target date is set.',
			},
			targetDateResolution: {
				$ref: 'DateResolutionType',
				description:
					'The precision of targetDate: month, quarter, halfYear, or year. Null means an exact date or no target date.',
			},
			trashed: {
				type: 'boolean',
				description:
					'Whether the initiative is in the trash. Trashed initiatives are also archived and can be restored with initiativeUnarchive while they remain available. Null means the initiative is not trashed.',
			},
			updateReminderFrequency: {
				type: 'number',
				description:
					'The frequency at which to prompt for updates. When not set, reminders are inherited from workspace.',
			},
			updateReminderFrequencyInWeeks: {
				type: 'number',
				description:
					'The n-weekly frequency at which to prompt for updates. When not set, reminders are inherited from workspace.',
			},
			updateRemindersDay: {
				$ref: 'Day',
				description: 'The day at which to prompt for updates.',
			},
			updateRemindersHour: {
				type: 'number',
				description: 'The hour at which to prompt for updates.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: { type: 'string', description: 'The initiative’s URL in Linear.' },
			visibility: {
				$ref: 'InitiativeVisibility',
				description:
					'The initiative’s visibility, inherited from its lead team. Without a lead team, the initiative is public within the workspace. This does not make it accessible outside the workspace.',
			},
		},
		description:
			'A strategic goal supported by projects and, optionally, sub-initiatives. An initiative has its own owner, lifecycle status, target date, and written updates. Linking a project to an initiative does not change the project’s teams or issue workflow.',
	}),
	InitiativeArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'Initiative',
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
	InitiativeCollectionFilter: () => ({
		type: 'object',
		properties: {
			activityType: {
				$ref: 'StringComparator',
				description:
					'Not supported. Initiative activity is not stored on the server, so filters that set this field are rejected.',
			},
			ancestors: {
				$ref: 'InitiativeCollectionFilter',
				description:
					'Conditions on this initiative’s parent initiatives and their ancestors. For example, some: { id: { eq: ID } } finds descendants of the specified initiative.',
			},
			and: {
				type: 'array',
				items: { $ref: 'InitiativeCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative canceled at date.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative completed at date.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the initiative creator must satisfy.',
			},
			customIdentifier: {
				$ref: 'NullableStringComparator',
				description: "Comparator for the initiative's custom identifier.",
			},
			every: {
				$ref: 'InitiativeFilter',
				description: 'Filters that needs to be matched by all initiatives.',
			},
			health: {
				$ref: 'StringComparator',
				description:
					'Comparator for the initiative health: onTrack, atRisk, offTrack',
			},
			healthWithAge: {
				$ref: 'StringComparator',
				description:
					'The initiative’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate.',
			},
			id: {
				$ref: 'EntityIdentifierIDComparator',
				description: 'Comparator for the identifier.',
			},
			initiativeUpdates: {
				$ref: 'InitiativeUpdatesCollectionFilter',
				description:
					'Conditions on updates published directly to this initiative. Updates on sub-initiatives are not included in this collection.',
			},
			labels: {
				$ref: 'InitiativeLabelCollectionFilter',
				description: 'Filters that the initiative labels must satisfy.',
			},
			leadTeam: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the initiative’s own lead team. Use { null: true } to find workspace-level initiatives.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the initiative name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'InitiativeCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			owner: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the initiative owner must satisfy.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description: 'Comparator for the initiative priority.',
			},
			projects: {
				$ref: 'ProjectCollectionFilter',
				description:
					'Conditions on distinct accessible projects linked to this initiative or its sub-initiatives. A project linked through several sub-initiatives is counted once.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: "Comparator for the initiative's name and summary.",
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the initiative slug ID.',
			},
			some: {
				$ref: 'InitiativeFilter',
				description: 'Filters that needs to be matched by some initiatives.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative started at date.',
			},
			status: {
				$ref: 'StringComparator',
				description:
					'Comparator for the initiative status: Proposed, Planned, Active, Completed, Canceled',
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative target date.',
			},
			teams: {
				$ref: 'TeamCollectionFilter',
				description:
					'Conditions on teams contributing through projects or lead-team associations. When team initiatives are available, this also accounts for sub-initiative projects and lead teams in the initiative hierarchy. Use leadTeam to filter only the initiative’s own lead team.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of initiatives. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	InitiativeConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Initiative' },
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
	InitiativeCreateInput: () => ({
		type: 'object',
		properties: {
			color: { type: 'string', description: "The initiative's color." },
			content: {
				type: 'string',
				description:
					'The full initiative overview in Markdown, separate from the short description.',
			},
			description: {
				type: 'string',
				description:
					'A short plain-text summary. Use content for the full Markdown overview.',
			},
			icon: { type: 'string', description: "The initiative's icon." },
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'UUIDs of initiative labels to apply. Label groups themselves cannot be applied.',
			},
			leadTeamId: {
				type: 'string',
				description:
					'The UUID of the team that leads the initiative and determines its visibility. Omit or use null for a workspace initiative. Any assigned owner must be able to access a private or restricted lead team.',
			},
			name: { type: 'string', description: 'The name of the initiative.' },
			ownerId: {
				type: 'string',
				description:
					'The UUID of a workspace member who will own the initiative. Guests cannot be owners. If the lead team is private or restricted, the owner must be able to access that team.',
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
				description:
					'The initiative’s lifecycle status. Defaults to Active when omitted.',
			},
			targetDate: {
				type: 'string',
				description:
					'Planned completion date in YYYY-MM-DD format. Use targetDateResolution for a month, quarter, half-year, or year.',
			},
			targetDateResolution: {
				$ref: 'DateResolutionType',
				description:
					'The precision of targetDate: month, quarter, halfYear, or year. Omit for an exact date.',
			},
		},
		required: ['name'],
		additionalProperties: false,
		description:
			'The details for a new initiative. Provide a name and optionally an owner, lead team, overview, and target date. Projects are linked separately with initiativeToProjectCreate.',
	}),
	InitiativeCreatedAtSort: () => ({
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
		description: 'Initiative creation date sorting options.',
	}),
	InitiativeFilter: () => ({
		type: 'object',
		properties: {
			activityType: {
				$ref: 'StringComparator',
				description:
					'Not supported. Initiative activity is not stored on the server, so filters that set this field are rejected.',
			},
			ancestors: {
				$ref: 'InitiativeCollectionFilter',
				description:
					'Conditions on this initiative’s parent initiatives and their ancestors. For example, some: { id: { eq: ID } } finds descendants of the specified initiative.',
			},
			and: {
				type: 'array',
				items: { $ref: 'InitiativeFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative canceled at date.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative completed at date.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the initiative creator must satisfy.',
			},
			customIdentifier: {
				$ref: 'NullableStringComparator',
				description: "Comparator for the initiative's custom identifier.",
			},
			health: {
				$ref: 'StringComparator',
				description:
					'Comparator for the initiative health: onTrack, atRisk, offTrack',
			},
			healthWithAge: {
				$ref: 'StringComparator',
				description:
					'The initiative’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate.',
			},
			id: {
				$ref: 'EntityIdentifierIDComparator',
				description: 'Comparator for the identifier.',
			},
			initiativeUpdates: {
				$ref: 'InitiativeUpdatesCollectionFilter',
				description:
					'Conditions on updates published directly to this initiative. Updates on sub-initiatives are not included in this collection.',
			},
			labels: {
				$ref: 'InitiativeLabelCollectionFilter',
				description: 'Filters that the initiative labels must satisfy.',
			},
			leadTeam: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the initiative’s own lead team. Use { null: true } to find workspace-level initiatives.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the initiative name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'InitiativeFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			owner: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the initiative owner must satisfy.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description: 'Comparator for the initiative priority.',
			},
			projects: {
				$ref: 'ProjectCollectionFilter',
				description:
					'Conditions on distinct accessible projects linked to this initiative or its sub-initiatives. A project linked through several sub-initiatives is counted once.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: "Comparator for the initiative's name and summary.",
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the initiative slug ID.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative started at date.',
			},
			status: {
				$ref: 'StringComparator',
				description:
					'Comparator for the initiative status: Proposed, Planned, Active, Completed, Canceled',
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative target date.',
			},
			teams: {
				$ref: 'TeamCollectionFilter',
				description:
					'Conditions on teams contributing through projects or lead-team associations. When team initiatives are available, this also accounts for sub-initiative projects and lead teams in the initiative hierarchy. Use leadTeam to filter only the initiative’s own lead team.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters initiatives by status, health, dates, ownership, labels, hierarchy, or related projects. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	InitiativeFilterSuggestionPayload: () => ({
		type: 'object',
		properties: {
			filter: { description: 'The json filter that is suggested.' },
			logId: {
				type: 'string',
				description: 'The log id of the prompt that created this filter.',
			},
		},
		description:
			'The result of an AI-generated initiative filter suggestion based on a text prompt.',
	}),
	InitiativeHealthSort: () => ({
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
		description: 'Initiative health sorting options.',
	}),
	InitiativeHealthUpdatedAtSort: () => ({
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
		description: 'Initiative health update date sorting options.',
	}),
	InitiativeLabel: () => ({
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
				description: 'The user who created the label.',
			},
			description: { type: 'string', description: "The label's description." },
			groupType: {
				$ref: 'LabelGroupType',
				description:
					'The selection mode of this label group. Null for regular labels. Groups without a type use single-select behavior.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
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
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the initiative label belongs to.',
			},
			parent: {
				$ref: 'InitiativeLabelSummary',
				description:
					'The parent label group. Null for labels outside a group. The group’s groupType controls whether multiple children can be applied together.',
			},
			retiredBy: {
				$ref: 'UserSummary',
				description:
					'The user who retired the label. Retired labels cannot be applied to new initiatives but remain on existing ones. Null if the label is active.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A workspace label for categorizing initiatives. Labels can belong to groups; the group’s selection mode controls how many child labels can be applied together.',
	}),
	InitiativeLabelCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'InitiativeLabelCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the initiative labels creator must satisfy.',
			},
			every: {
				$ref: 'InitiativeLabelFilter',
				description:
					'Filters that needs to be matched by all initiative labels.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			isGroup: {
				$ref: 'BooleanComparator',
				description: 'Comparator for whether the label is a group label.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the name.',
			},
			null: {
				type: 'boolean',
				description:
					'True matches an unset label list, which is different from an empty list. Use length: { eq: 0 } to find initiatives without labels.',
			},
			or: {
				type: 'array',
				items: { $ref: 'InitiativeLabelCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			parent: {
				$ref: 'InitiativeLabelFilter',
				description:
					'Conditions on the label group containing this label. This filters group properties, such as its name, rather than the child label itself.',
			},
			some: {
				$ref: 'InitiativeLabelCollectionFilter',
				description:
					'Filters that needs to be matched by some initiative labels.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of initiative labels. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	InitiativeLabelConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'InitiativeLabel' },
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
	InitiativeLabelCreateInput: () => ({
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
					'How children of a label group can be applied to an initiative. singleSelect allows one child; multiSelect allows several. Omission or null uses single-select behavior. This setting applies to groups.',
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
		},
		required: ['name'],
		additionalProperties: false,
		description:
			'Input for creating a new initiative label. A name is required. The label is created as a workspace-level label available to all initiatives.',
	}),
	InitiativeLabelFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'InitiativeLabelFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the initiative labels creator must satisfy.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			isGroup: {
				$ref: 'BooleanComparator',
				description: 'Comparator for whether the label is a group label.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'InitiativeLabelFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			parent: {
				$ref: 'InitiativeLabelFilter',
				description:
					'Conditions on the label group containing this label. This filters group properties, such as its name, rather than the child label itself.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters initiative labels by name, creator, or parent label group. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	InitiativeLabelPayload: () => ({
		type: 'object',
		properties: {
			initiativeLabel: {
				$ref: 'InitiativeLabel',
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
		description: 'The result of an initiative label mutation.',
	}),
	InitiativeLabelSummary: () => ({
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
			'A workspace label for categorizing initiatives. Labels can belong to groups; the group’s selection mode controls how many child labels can be applied together.',
	}),
	InitiativeLabelUpdateInput: () => ({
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
					'How children of this label group can be applied to an initiative: singleSelect allows one child and multiSelect allows several. Omit to keep the current setting; null uses single-select behavior.',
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
			'Input for updating an existing initiative label. All fields are optional; only provided fields will be updated.',
	}),
	InitiativeManualSort: () => ({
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
		description: 'Initiative manual sorting options.',
	}),
	InitiativeNameSort: () => ({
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
		description: 'Initiative name sorting options.',
	}),
	InitiativeOwnerSort: () => ({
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
		description: 'Initiative owner sorting options.',
	}),
	InitiativePayload: () => ({
		type: 'object',
		properties: {
			initiative: {
				$ref: 'Initiative',
				description: 'The initiative that was created or updated.',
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
		description: 'The payload returned by the initiative mutations.',
	}),
	InitiativePrioritySort: () => ({
		type: 'object',
		properties: {
			noPriorityFirst: {
				type: 'boolean',
				description:
					'Whether to consider no priority as the highest or lowest priority',
			},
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
		description: 'Initiative priority sorting options.',
	}),
	InitiativeRelation: () => ({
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
			initiative: {
				$ref: 'InitiativeSummary',
				description: 'The parent initiative in this hierarchical relation.',
			},
			relatedInitiative: {
				$ref: 'InitiativeSummary',
				description: 'The child initiative in this hierarchical relation.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The sort order of the child initiative within its parent initiative.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			user: {
				$ref: 'UserSummary',
				description:
					'The user who created the parent-child relation. Null if no creator was recorded or the user was deleted.',
			},
		},
		description:
			'A parent-child relation between two initiatives, forming a hierarchy. The initiative field is the parent and relatedInitiative is the child. Cycles and excessive nesting depth are prevented.',
	}),
	InitiativeRelationConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'InitiativeRelation' },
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
	InitiativeRelationCreateInput: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			initiativeId: {
				type: 'string',
				description:
					'The identifier of the parent initiative in the hierarchy.',
			},
			relatedInitiativeId: {
				type: 'string',
				description: 'The identifier of the child initiative in the hierarchy.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The sort order of the child initiative within its parent.',
			},
		},
		required: ['initiativeId', 'relatedInitiativeId'],
		additionalProperties: false,
		description:
			'The parent and child initiatives for a new hierarchy link. Both must be accessible and unarchived, and the workspace must support sub-initiatives. The link cannot create a cycle or exceed the hierarchy’s nesting limit.',
	}),
	InitiativeRelationPayload: () => ({
		type: 'object',
		properties: {
			initiativeRelation: {
				$ref: 'InitiativeRelation',
				description: 'The initiative relation that was created or updated.',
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
		description: 'The result of an initiative relation mutation.',
	}),
	InitiativeRelationUpdateInput: () => ({
		type: 'object',
		properties: {
			sortOrder: {
				type: 'number',
				description:
					'The sort order of the child initiative within its parent.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to the ordering of an existing parent-child link. Omit sortOrder to leave it unchanged. The parent and child cannot be changed through this input; create a new relation to move an initiative.',
	}),
	InitiativeSortInput: () => ({
		type: 'object',
		properties: {
			createdAt: {
				$ref: 'InitiativeCreatedAtSort',
				description: 'Sort by initiative creation date.',
			},
			health: {
				$ref: 'InitiativeHealthSort',
				description: 'Sort by initiative health status.',
			},
			healthUpdatedAt: {
				$ref: 'InitiativeHealthUpdatedAtSort',
				description: 'Sort by initiative health update date.',
			},
			manual: {
				$ref: 'InitiativeManualSort',
				description: 'Sort by manual order.',
			},
			name: {
				$ref: 'InitiativeNameSort',
				description: 'Sort by initiative name.',
			},
			owner: {
				$ref: 'InitiativeOwnerSort',
				description: 'Sort by initiative owner name.',
			},
			priority: {
				$ref: 'InitiativePrioritySort',
				description: 'Sort by initiative priority.',
			},
			targetDate: {
				$ref: 'InitiativeTargetDateSort',
				description: 'Sort by initiative target date.',
			},
			updatedAt: {
				$ref: 'InitiativeUpdatedAtSort',
				description: 'Sort by initiative update date.',
			},
		},
		additionalProperties: false,
		description: 'Initiative sorting options.',
	}),
	InitiativeStatus: () => ({
		type: 'string',
		enum: ['Active', 'Canceled', 'Completed', 'Planned', 'Proposed'],
		description:
			'Initiative lifecycle stage, from proposed and planned through active to completed or canceled.',
	}),
	InitiativeSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the initiative.' },
		},
		description:
			'A strategic goal supported by projects and, optionally, sub-initiatives. An initiative has its own owner, lifecycle status, target date, and written updates. Linking a project to an initiative does not change the project’s teams or issue workflow.',
	}),
	InitiativeTab: () => ({
		type: 'string',
		enum: ['overview', 'projects', 'updates'],
		description: 'Different tabs available inside an initiative.',
	}),
	InitiativeTargetDateSort: () => ({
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
		description: 'Initiative target date sorting options.',
	}),
	InitiativeToProject: () => ({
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
			initiative: {
				$ref: 'InitiativeSummary',
				description: 'The initiative that the project is associated with.',
			},
			project: {
				$ref: 'ProjectSummary',
				description: 'The project that the initiative is associated with.',
			},
			sortOrder: {
				type: 'string',
				description:
					'The project’s manual position within the initiative, returned as a numeric string. Lower values appear first.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'The association that includes a project in an initiative and stores its manual ordering there. A project can support multiple initiatives, but cannot be linked to both an initiative and one of its ancestors or descendants.',
	}),
	InitiativeToProjectConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'InitiativeToProject' },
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
	InitiativeToProjectCreateInput: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			initiativeId: {
				type: 'string',
				description: 'The identifier of the initiative.',
			},
			projectId: {
				type: 'string',
				description: 'The identifier of the project.',
			},
			sortOrder: {
				type: 'number',
				description:
					'Manual position within the initiative. Lower values appear first; omit or use 0 to append.',
			},
		},
		required: ['initiativeId', 'projectId'],
		additionalProperties: false,
		description:
			'The project and initiative to link, with an optional position for the project. Both must be active and editable. The project must not already belong to that initiative or to one of its ancestors or descendants.',
	}),
	InitiativeToProjectPayload: () => ({
		type: 'object',
		properties: {
			initiativeToProject: {
				$ref: 'InitiativeToProject',
				description:
					'The initiative-to-project association that was created or updated.',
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
		description: 'The result of an initiative-to-project mutation.',
	}),
	InitiativeToProjectUpdateInput: () => ({
		type: 'object',
		properties: {
			sortOrder: {
				type: 'number',
				description:
					'Manual position within the initiative. Lower values appear first; 0 appends the project.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a project’s ordering within an initiative. This input does not move the project to another initiative; create or delete associations for that.',
	}),
	InitiativeUpdate: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			body: {
				type: 'string',
				description: 'The update content in markdown format.',
			},
			commentCount: {
				type: 'integer',
				description:
					'Number of comments associated with the initiative update.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			diff: {
				description:
					'Changes between the project snapshots captured by this initiative update and the previous update. These are changes at publication time, rather than changes since your last API request. Null if snapshot data is unavailable.',
			},
			diffMarkdown: {
				type: 'string',
				description:
					"Changes in the initiative's project snapshots since the previous update, in Markdown. Null if snapshot data is unavailable.",
			},
			editedAt: {
				type: 'string',
				description: 'The time the update was edited.',
			},
			health: {
				$ref: 'InitiativeUpdateHealthType',
				description:
					'The health of the initiative at the time this update was posted. Possible values are onTrack, atRisk, or offTrack.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiative: {
				$ref: 'InitiativeSummary',
				description: 'The initiative that this status update was posted to.',
			},
			isDiffHidden: {
				type: 'boolean',
				description:
					'Whether the diff between this update and the previous one should be hidden in the UI. Only used for legacy updates. Not settable in the UI.',
			},
			isStale: {
				type: 'boolean',
				description:
					"Whether this update's health is outdated based on its age and the initiative's update reminder schedule.",
			},
			reactionData: {
				description: 'Emoji reaction summary, grouped by emoji type.',
			},
			reactions: {
				type: 'array',
				items: { $ref: 'ReactionSummary' },
				description: 'Reactions associated with the initiative update.',
			},
			slugId: { type: 'string', description: "The update's unique URL slug." },
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: { type: 'string', description: 'The URL to the initiative update.' },
			user: {
				$ref: 'UserSummary',
				description: 'The user who wrote the update.',
			},
		},
		description:
			'A published status report for an initiative. It combines a written message and reported health with a snapshot of the initiative’s projects, so readers can see what changed since the previous update.',
	}),
};
