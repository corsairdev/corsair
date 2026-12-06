// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearJsonSchema values; manifest.ts reads them (generated.test.ts checks every one).
export const definitionData4: Record<string, () => unknown> = {
	ProjectFilter: () => ({
		type: 'object',
		properties: {
			accessibleTeams: {
				$ref: 'TeamCollectionFilter',
				description:
					'Conditions on the project’s associated teams that you can access. This can match any associated team, not just the lead team.',
			},
			activityType: {
				$ref: 'StringComparator',
				description:
					'[ALPHA] Comparator for the project activity type: buzzin, active, some, none',
			},
			and: {
				type: 'array',
				items: { $ref: 'ProjectFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project cancelation date.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project completion date.',
			},
			completedProjectMilestones: {
				$ref: 'ProjectMilestoneCollectionFilter',
				description:
					'Conditions on milestones with at least one unarchived issue and no open, non-triage issues. Canceled and completed issues do not keep a milestone open.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'UserFilter',
				description: 'Filters that the projects creator must satisfy.',
			},
			customIdentifier: {
				$ref: 'NullableStringComparator',
				description: "Comparator for the project's custom identifier.",
			},
			customerCount: {
				$ref: 'NumberComparator',
				description:
					'The number of distinct customers with unarchived needs associated with this project. Several needs from the same customer count once.',
			},
			customerImportantCount: {
				$ref: 'NumberComparator',
				description:
					'The number of distinct customers with unarchived needs associated with this project and priority of at least 1. Several qualifying needs from one customer count once.',
			},
			hasBlockedByRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects which are blocked.',
			},
			hasBlockingRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects which are blocking.',
			},
			hasDependedOnByRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'[Deprecated] Comparator for filtering projects which this is depended on by.',
			},
			hasDependsOnRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'[Deprecated]Comparator for filtering projects which this depends on.',
			},
			hasRelatedRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects with relations.',
			},
			hasViolatedRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering projects with violated dependencies.',
			},
			health: {
				$ref: 'StringComparator',
				description:
					'Comparator for the project health: onTrack, atRisk, offTrack',
			},
			healthWithAge: {
				$ref: 'StringComparator',
				description:
					'The project’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate.',
			},
			id: {
				$ref: 'EntityIdentifierIDComparator',
				description: 'Comparator for the identifier.',
			},
			initiatives: {
				$ref: 'InitiativeCollectionFilter',
				description: 'Filters that the projects initiatives must satisfy.',
			},
			issues: {
				$ref: 'IssueCollectionFilter',
				description: 'Filters that the projects issues must satisfy.',
			},
			labels: {
				$ref: 'ProjectLabelCollectionFilter',
				description: 'Filters that project labels must satisfy.',
			},
			lastAppliedTemplate: {
				$ref: 'NullableTemplateFilter',
				description: 'Filters that the last applied template must satisfy.',
			},
			lead: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the projects lead must satisfy.',
			},
			leadTeam: {
				$ref: 'NullableTeamFilter',
				description:
					"[ALPHA] Filters that the project's lead team must satisfy.",
			},
			members: {
				$ref: 'UserCollectionFilter',
				description: 'Filters that the projects members must satisfy.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the project name.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description: "Filters that the project's customer needs must satisfy.",
			},
			nextProjectMilestone: {
				$ref: 'ProjectMilestoneFilter',
				description: "Filters that the project's next milestone must satisfy.",
			},
			or: {
				type: 'array',
				items: { $ref: 'ProjectFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description:
					'The project priority: 0 for no priority, 1 for Urgent, 2 for High, 3 for Medium, or 4 for Low.',
			},
			projectMilestones: {
				$ref: 'ProjectMilestoneCollectionFilter',
				description: "Filters that the project's milestones must satisfy.",
			},
			projectUpdates: {
				$ref: 'ProjectUpdatesCollectionFilter',
				description:
					'Conditions on updates published directly to this project. Use some to find a matching update or length to test whether updates exist.',
			},
			roadmaps: {
				$ref: 'RoadmapCollectionFilter',
				description: 'Filters that the projects roadmaps must satisfy.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: "Comparator for the project's content.",
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the project slug ID.',
			},
			startDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project start date.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Comparator for the project started date (when it was moved to an "In Progress" status).',
			},
			state: {
				$ref: 'StringComparator',
				description: '[DEPRECATED] Comparator for the project state.',
			},
			status: {
				$ref: 'ProjectStatusFilter',
				description: 'Filters that the project status must satisfy.',
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project target date.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters projects by status, health, dates, people, teams, milestones, dependencies, or customer needs. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ProjectFilterSuggestionPayload: () => ({
		type: 'object',
		properties: {
			filter: { description: 'The json filter that is suggested.' },
			logId: {
				type: 'string',
				description: 'The log id of the prompt, that created this filter.',
			},
		},
		description: 'The result of a project filter suggestion query.',
	}),
	ProjectLabel: () => ({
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
			inheritedFrom: {
				$ref: 'ProjectLabelSummary',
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
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the project label belongs to.',
			},
			parent: {
				$ref: 'ProjectLabelSummary',
				description:
					'The parent label group. Null for labels outside a group. The group’s groupType controls whether multiple children can be applied together.',
			},
			retiredBy: {
				$ref: 'UserSummary',
				description:
					'The user who retired the label. Retired labels cannot be applied to new projects but remain on existing ones. Null if the label is active.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that the label is scoped to. If null, the label is a workspace-level label available to all teams in the workspace.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A label for organizing and filtering projects. Labels can apply across the workspace or be scoped to a team. A label group contains related labels; projects use the labels within the group, rather than the group itself.',
	}),
	ProjectLabelCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ProjectLabelCollectionFilter' },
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
				description: 'Filters that the project labels creator must satisfy.',
			},
			every: {
				$ref: 'ProjectLabelFilter',
				description: 'Filters that needs to be matched by all project labels.',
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
					'True matches an unset label list, which is different from an empty list. Use length: { eq: 0 } to find projects without labels.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ProjectLabelCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			parent: {
				$ref: 'ProjectLabelFilter',
				description:
					'Conditions on the label group containing this label. This filters group properties, such as its name, rather than the child label itself.',
			},
			some: {
				$ref: 'ProjectLabelCollectionFilter',
				description: 'Filters that needs to be matched by some project labels.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					"Filters that the project label's team must satisfy. Use `{ null: true }` to filter workspace-level labels.",
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of project labels. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	ProjectLabelConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ProjectLabel' },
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
	ProjectLabelCreateInput: () => ({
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
					'How children of a label group can be applied to a project. singleSelect allows one child; multiSelect allows several. Omission or null uses single-select behavior. This setting applies to groups.',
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
					'The identifier of the team to scope the label to. If not given, the label is a workspace-level label available to all teams.',
			},
		},
		required: ['name'],
		additionalProperties: false,
		description:
			'A project label or label group to create. Omit teamId for a workspace label, or supply a team UUID to limit the label to that team and its inherited copies. Use parentId to place a label in a group; a group’s children must share its scope.',
	}),
	ProjectLabelFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ProjectLabelFilter' },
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
				description: 'Filters that the project labels creator must satisfy.',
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
				items: { $ref: 'ProjectLabelFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			parent: {
				$ref: 'ProjectLabelFilter',
				description:
					'Conditions on the label group containing this label. This filters group properties, such as its name, rather than the child label itself.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					"Filters that the project label's team must satisfy. Use `{ null: true }` to filter workspace-level labels.",
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters project labels by name, creator, team, or parent label group. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ProjectLabelPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			projectLabel: {
				$ref: 'ProjectLabel',
				description: 'The label that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a project label mutation.',
	}),
	ProjectLabelSummary: () => ({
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
			'A label for organizing and filtering projects. Labels can apply across the workspace or be scoped to a team. A label group contains related labels; projects use the labels within the group, rather than the group itself.',
	}),
	ProjectLabelUpdateInput: () => ({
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
					'How children of this label group can be applied to a project: singleSelect allows one child and multiSelect allows several. Omit to keep the current setting; null uses single-select behavior.',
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
			'Input for updating an existing project label. All fields are optional; only provided fields will be updated.',
	}),
	ProjectMilestone: () => ({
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
			description: {
				type: 'string',
				description:
					'The milestone description in Markdown. Null if no description has been set.',
			},
			documentContent: {
				$ref: 'DocumentContentSummary',
				description:
					'The rich-text content of the milestone description. Null if no description has been set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: {
				type: 'string',
				description:
					'The milestone name, unique among active milestones in the project.',
			},
			progress: {
				type: 'number',
				description:
					'Issue-based completion as a percentage from 0 to 100, rounded to two decimal places. Completed issues contribute their full estimate and started issues contribute 25%. When total estimates are zero, issue counts are used instead. Triage, canceled, and duplicate issues are excluded. Returns 0 when no issues remain in the calculation, and 99.9 instead of 100 when unfinished issues with zero estimates remain.',
			},
			project: {
				$ref: 'ProjectSummary',
				description: 'The project that this milestone belongs to.',
			},
			sortOrder: {
				type: 'number',
				description:
					'The milestone’s manual position within its project. Lower values appear first.',
			},
			status: {
				$ref: 'ProjectMilestoneStatus',
				description:
					'The milestone’s calculated status. An incomplete milestone past its target date is overdue. Otherwise, the first incomplete milestone by sortOrder is next, later incomplete milestones are unstarted, and complete milestones are done.',
			},
			targetDate: {
				type: 'string',
				description:
					'The planned completion date of the milestone. Null if no target date is set.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A checkpoint within a project, with a name, optional description, and target date. Assign project issues to a milestone to track its progress. Milestones are ordered within the project, and their status is calculated from that order, their target dates, and issue progress.',
	}),
	ProjectMilestoneCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ProjectMilestoneCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			every: {
				$ref: 'ProjectMilestoneFilter',
				description: 'Filters that needs to be matched by all milestones.',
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
			name: {
				$ref: 'NullableStringComparator',
				description: 'Comparator for the project milestone name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ProjectMilestoneCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description:
					"Filters that the project milestone's project must satisfy.",
			},
			some: {
				$ref: 'ProjectMilestoneFilter',
				description: 'Filters that needs to be matched by some milestones.',
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project milestone target date.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of project milestones. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	ProjectMilestoneConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ProjectMilestone' },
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
	ProjectMilestoneCreateInput: () => ({
		type: 'object',
		properties: {
			description: {
				type: 'string',
				description:
					'The description of the project milestone in markdown format.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: {
				type: 'string',
				description: 'The name of the project milestone.',
			},
			projectId: {
				type: 'string',
				description:
					"Related project for the project milestone. Can be a UUID or project identifier (e.g., 'P-LIN-123').",
			},
			sortOrder: {
				type: 'number',
				description:
					'Manual position within the project; lower values appear first. Omit or use 0 to append the milestone.',
			},
			targetDate: {
				type: 'string',
				description: 'The planned completion date in YYYY-MM-DD format.',
			},
		},
		required: ['name', 'projectId'],
		additionalProperties: false,
		description:
			'The name and parent project for a new milestone, with optional description, target date, and ordering. The name must be unique among active milestones in that project.',
	}),
	ProjectMilestoneFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ProjectMilestoneFilter' },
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
			name: {
				$ref: 'NullableStringComparator',
				description: 'Comparator for the project milestone name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ProjectMilestoneFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description:
					"Filters that the project milestone's project must satisfy.",
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project milestone target date.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters project milestones by name, target date, or project. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ProjectMilestoneMoveInput: () => ({
		type: 'object',
		properties: {
			addIssueTeamToProject: {
				type: 'boolean',
				description:
					"Whether to add each milestone issue's team to the project. This is needed when there is a mismatch between a project's teams and the milestone's issues' teams. Either this or newIssueTeamId is required in that situation to resolve constraints.",
			},
			newIssueTeamId: {
				type: 'string',
				description:
					"The team id to move the attached issues to. This is needed when there is a mismatch between a project's teams and the milestone's issues' teams. Either this or addIssueTeamToProject is required in that situation to resolve constraints.",
			},
			projectId: {
				type: 'string',
				description: 'The identifier of the project to move the milestone to.',
			},
			undoIssueTeamIds: {
				type: 'array',
				items: { $ref: 'ProjectMilestoneMoveIssueToTeamInput' },
				description:
					'A list of issue id to team ids, used for undoing a previous milestone move where the specified issues were moved from the specified teams.',
			},
			undoProjectTeamIds: {
				$ref: 'ProjectMilestoneMoveProjectTeamsInput',
				description:
					'A mapping of project id to a previous set of team ids, used for undoing a previous milestone move where the specified teams were added to the project.',
			},
		},
		required: ['projectId'],
		additionalProperties: false,
		description: 'Input for moving a project milestone to another project.',
	}),
	ProjectMilestoneMoveIssueToTeam: () => ({
		type: 'object',
		properties: {
			issueId: {
				type: 'string',
				description:
					'The identifier of the issue to restore to its previous team. Must match an issue in the milestone.',
			},
			teamId: {
				type: 'string',
				description: 'The team id in this relationship',
			},
		},
	}),
	ProjectMilestoneMoveIssueToTeamInput: () => ({
		type: 'object',
		properties: {
			issueId: {
				type: 'string',
				description:
					'The identifier of the issue to restore to its previous team. Must match an issue in the milestone.',
			},
			teamId: {
				type: 'string',
				description: 'The team id in this relationship',
			},
		},
		required: ['issueId', 'teamId'],
		additionalProperties: false,
		description:
			'Used for ProjectMilestoneMoveInput to describe a mapping between an issue and its team.',
	}),
	ProjectMilestoneMovePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			previousIssueTeamIds: {
				type: 'array',
				items: { $ref: 'ProjectMilestoneMoveIssueToTeam' },
				description:
					'A snapshot of the issues that were moved to new teams, if the user selected to do it, containing an array of mappings between an issue and its previous team. Store on the client to use for undoing a previous milestone move.',
			},
			previousProjectTeamIds: {
				$ref: 'ProjectMilestoneMoveProjectTeams',
				description:
					'A snapshot of the project that had new teams added to it, if the user selected to do it, containing an array of mappings between a project and its previous teams. Store on the client to use for undoing a previous milestone move.',
			},
			projectMilestone: {
				$ref: 'ProjectMilestone',
				description: 'The project milestone that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a project milestone move mutation.',
	}),
	ProjectMilestoneMoveProjectTeams: () => ({
		type: 'object',
		properties: {
			projectId: { type: 'string', description: 'The project id' },
			teamIds: {
				type: 'array',
				items: { type: 'string' },
				description: 'The team ids for the project',
			},
		},
	}),
	ProjectMilestoneMoveProjectTeamsInput: () => ({
		type: 'object',
		properties: {
			projectId: { type: 'string', description: 'The project id' },
			teamIds: {
				type: 'array',
				items: { type: 'string' },
				description: 'The team ids for the project',
			},
		},
		required: ['projectId', 'teamIds'],
		additionalProperties: false,
		description:
			'Used for ProjectMilestoneMoveInput to describe a snapshot of a project and its team ids',
	}),
	ProjectMilestonePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			projectMilestone: {
				$ref: 'ProjectMilestone',
				description: 'The project milestone that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a project milestone mutation.',
	}),
	ProjectMilestoneStatus: () => ({
		type: 'string',
		enum: ['done', 'next', 'overdue', 'unstarted'],
		description: 'The status of a project milestone.',
	}),
	ProjectMilestoneSummary: () => ({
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
					'The milestone name, unique among active milestones in the project.',
			},
		},
		description:
			'A checkpoint within a project, with a name, optional description, and target date. Assign project issues to a milestone to track its progress. Milestones are ordered within the project, and their status is calculated from that order, their target dates, and issue progress.',
	}),
	ProjectMilestoneUpdateInput: () => ({
		type: 'object',
		properties: {
			description: {
				type: 'string',
				description:
					'The replacement description in Markdown. An empty string or null leaves the description unchanged.',
			},
			name: {
				type: 'string',
				description:
					'The milestone name, unique among active milestones in the project.',
			},
			projectId: {
				type: 'string',
				description:
					'The destination project’s UUID or human-readable identifier, such as P-LIN-123. Changing it moves the milestone and clears references from issue drafts in the previous project. Omit to keep the milestone in its current project.',
			},
			sortOrder: {
				type: 'number',
				description:
					'Manual position within the project; lower values appear first. Colliding positions are adjusted automatically.',
			},
			targetDate: {
				type: 'string',
				description:
					'The planned completion date in YYYY-MM-DD format. Null clears the target date.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing milestone. Omit fields to keep their current values. A null targetDate clears the date, while an empty or null description leaves the existing description unchanged.',
	}),
	ProjectPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			project: {
				$ref: 'Project',
				description: 'The project that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a project mutation.',
	}),
	ProjectRelation: () => ({
		type: 'object',
		properties: {
			anchorType: {
				type: 'string',
				description:
					'The source endpoint: start for the project’s start date, end for its target date, or milestone for projectMilestone.',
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
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			project: {
				$ref: 'ProjectSummary',
				description: 'The source project in the dependency relation.',
			},
			projectMilestone: {
				$ref: 'ProjectMilestoneSummary',
				description:
					'The specific milestone within the source project that the relation is anchored to. Null if the relation applies to the project as a whole.',
			},
			relatedAnchorType: {
				type: 'string',
				description:
					'The related endpoint: start for the project’s start date, end for its target date, or milestone for relatedProjectMilestone.',
			},
			relatedProject: {
				$ref: 'ProjectSummary',
				description: 'The target project in the dependency relation.',
			},
			relatedProjectMilestone: {
				$ref: 'ProjectMilestoneSummary',
				description:
					'The specific milestone within the target project that the relation is anchored to. Null if the relation applies to the target project as a whole.',
			},
			type: {
				type: 'string',
				description: 'The relation type. Currently always dependency.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			user: {
				$ref: 'UserSummary',
				description:
					'The user who last created or modified the relation. Null if the user has been deleted.',
			},
		},
		description:
			'A dependency connecting two projects at their start dates, target dates, or milestones. The source and related anchor types define the dependency’s direction and meaning. The relation describes the connection without merging the projects or their issues.',
	}),
	ProjectRelationConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ProjectRelation' },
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
	ProjectRelationCreateInput: () => ({
		type: 'object',
		properties: {
			anchorType: {
				type: 'string',
				description:
					'Source endpoint: start, end, or milestone. Use projectMilestoneId for a milestone anchor.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			projectId: {
				type: 'string',
				description:
					"The identifier of the project that is related to another project. Can be a UUID or project identifier (e.g., 'P-LIN-123').",
			},
			projectMilestoneId: {
				type: 'string',
				description:
					'UUID of the source milestone when anchorType is milestone.',
			},
			relatedAnchorType: {
				type: 'string',
				description:
					'Related endpoint: start, end, or milestone. Use relatedProjectMilestoneId for a milestone anchor.',
			},
			relatedProjectId: {
				type: 'string',
				description:
					"The identifier of the related project. Can be a UUID or project identifier (e.g., 'P-LIN-123').",
			},
			relatedProjectMilestoneId: {
				type: 'string',
				description:
					'UUID of the related milestone when relatedAnchorType is milestone.',
			},
			type: {
				type: 'string',
				description: 'The relation type. The supported value is dependency.',
			},
		},
		required: [
			'anchorType',
			'projectId',
			'relatedAnchorType',
			'relatedProjectId',
			'type',
		],
		additionalProperties: false,
		description:
			'The two projects and anchor points for a new dependency. The projects must be different and editable. When an anchor type is milestone, provide the corresponding milestone UUID.',
	}),
	ProjectRelationPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			projectRelation: {
				$ref: 'ProjectRelation',
				description: 'The project relation that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a project relation mutation.',
	}),
	ProjectRelationUpdateInput: () => ({
		type: 'object',
		properties: {
			anchorType: {
				type: 'string',
				description:
					'Source endpoint: start, end, or milestone. Use projectMilestoneId for a milestone anchor.',
			},
			projectId: {
				type: 'string',
				description:
					"The identifier of the project that is related to another project. Can be a UUID or project identifier (e.g., 'P-LIN-123').",
			},
			projectMilestoneId: {
				type: 'string',
				description:
					'UUID of the source milestone when anchorType is milestone. Null clears the milestone reference.',
			},
			relatedAnchorType: {
				type: 'string',
				description:
					'Related endpoint: start, end, or milestone. Use relatedProjectMilestoneId for a milestone anchor.',
			},
			relatedProjectId: {
				type: 'string',
				description:
					"The identifier of the related project. Can be a UUID or project identifier (e.g., 'P-LIN-123').",
			},
			relatedProjectMilestoneId: {
				type: 'string',
				description:
					'UUID of the related milestone when relatedAnchorType is milestone. Null clears the milestone reference.',
			},
			type: {
				type: 'string',
				description: 'The relation type. The supported value is dependency.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing project dependency. Omitted fields keep their current values. The resulting projects and anchor points are validated together, so update a milestone reference when changing its anchor.',
	}),
	ProjectSearchPayload: () => ({
		type: 'object',
		properties: {
			archivePayload: {
				$ref: 'ArchiveResponse',
				description:
					'Serialized archived projects on this page and their archived statuses, for Linear’s client. For normal API reads, select the project fields you need from nodes instead.',
			},
			nodes: {
				type: 'array',
				items: { $ref: 'ProjectSearchResult' },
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
					'Number of candidates retrieved before filtering and pagination. Search caps candidates, so this is not an exact count of all matching projects.',
			},
		},
		description:
			'A page of project search results. Read nodes for the matched projects and pageInfo to continue paging. totalCount is the size of the limited candidate set, not an exact workspace-wide match count.',
	}),
	ProjectSearchResult: () => ({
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
					'The time at which the project was automatically archived by the auto-pruning process. Null if the project has not been auto-archived.',
			},
			canceledAt: {
				type: 'string',
				description:
					'The time the project entered a canceled status. Moving to a backlog, planned, started, or completed status clears this value. Null when no cancellation time is recorded.',
			},
			color: {
				type: 'string',
				description:
					"The project's color as a HEX string. Used in the UI to visually identify the project.",
			},
			completedAt: {
				type: 'string',
				description:
					'The time the project entered a completed status. Moving to a backlog, planned, started, or canceled status clears this value. Null when no completion time is recorded.',
			},
			completedIssueCountHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly completed-issue counts since startedAt, in chronological order. Empty before the first full week.',
			},
			completedScopeHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly completed estimate-point totals since startedAt, in chronological order. Empty before the first full week.',
			},
			content: {
				type: 'string',
				description:
					'The full project overview in Markdown. Null if no overview has been set; description is the separate short summary.',
			},
			convertedFromIssue: {
				$ref: 'IssueSummary',
				description:
					'The issue that was converted into this project. Null if the project was not created from an issue.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					'The user who created the project. Null when no user was recorded or the user is no longer available.',
			},
			description: {
				type: 'string',
				description:
					'A short plain-text summary of the project. Use content for the longer Markdown overview, and documents for additional project resources.',
			},
			documentContent: {
				$ref: 'DocumentContentSummary',
				description:
					'The document backing the project overview. Null if no overview has been set.',
			},
			favorite: {
				$ref: 'FavoriteSummary',
				description:
					'The authenticated user’s favorite for this project. Null if the user has not favorited it.',
			},
			frequencyResolution: {
				$ref: 'FrequencyResolutionType',
				description: 'The resolution of the reminder frequency.',
			},
			health: {
				$ref: 'ProjectUpdateHealthType',
				description:
					'The overall health of the project, derived from the most recent project update. Possible values are onTrack, atRisk, or offTrack. Null if no health has been reported.',
			},
			healthUpdatedAt: {
				type: 'string',
				description:
					'The time at which the project health was last updated, typically when a new project update is posted. Null if health has never been set.',
			},
			icon: {
				type: 'string',
				description:
					'The icon of the project. Can be an emoji or a decorative icon type.',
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
					'Weekly started estimate-point totals since startedAt, in chronological order. Empty before the first full week.',
			},
			integrationsSettings: {
				$ref: 'IntegrationsSettingsSummary',
				description:
					'Settings for all integrations associated with that project.',
			},
			issueCountHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly issue-count snapshots since startedAt, excluding triage, canceled, and duplicate issues. Empty before the first full week.',
			},
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The UUIDs of labels applied to this project. Use labels to read their names and colors. These are project labels, separate from labels applied to individual issues.',
			},
			lastAppliedTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The most recently recorded project template. Null if no template is recorded or the template is no longer available. This is a reference to the template, not a snapshot of its contents.',
			},
			lastUpdate: {
				$ref: 'ProjectUpdateSummary',
				description:
					'The most recent status update posted for this project. Null if no updates have been posted.',
			},
			lead: {
				$ref: 'UserSummary',
				description:
					'The user responsible for the project and its status updates. Null if no lead is assigned.',
			},
			metadata: {
				description:
					'score reflects relevance by default, or can contain timestamp milliseconds when orderBy selects createdAt or updatedAt. Compare scores only within the same query and ordering. context is an empty object retained for compatibility.',
			},
			microsoftTeamsChannelId: {
				type: 'string',
				description:
					'The ID of the Microsoft Teams channel connected to the project, if any.',
			},
			name: { type: 'string', description: 'The name of the project.' },
			priority: {
				type: 'integer',
				description:
					'The priority of the project. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
			priorityLabel: {
				type: 'string',
				description:
					'The display label for priority: No priority, Urgent, High, Medium, or Low. Use priority for the corresponding numeric value.',
			},
			prioritySortOrder: {
				type: 'number',
				description:
					'The sort order for the project within the workspace when ordered by priority.',
			},
			progress: {
				type: 'number',
				description:
					'Completion fraction from 0 to 1. Started issues contribute 25% of their estimates; issue counts are used when total estimates are zero. Excludes triage, canceled, and duplicate issues. Returns 0 when no issues remain in the calculation, and 0.999 instead of 1 when unfinished issues with zero estimates remain.',
			},
			projectUpdateRemindersPausedUntilAt: {
				type: 'string',
				description:
					'The time until which update reminders are paused. Null means no project-specific pause is set.',
			},
			resourceCount: {
				type: 'integer',
				description:
					'The number of resources associated with the project, including documents, external links, and attachments.',
			},
			scope: {
				type: 'number',
				description:
					'Total estimate points, excluding triage, canceled, and duplicate issues. Archived projects use their last stored scope snapshot.',
			},
			scopeHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly estimate-point totals since startedAt, excluding triage, canceled, and duplicate issues. Empty before the first full week.',
			},
			slackChannelId: {
				type: 'string',
				description:
					'The ID of the Slack channel connected to the project, if any.',
			},
			slugId: {
				type: 'string',
				description:
					"The project's unique URL slug, used to construct human-readable URLs.",
			},
			sortOrder: {
				type: 'number',
				description:
					'The sort order for the project within the workspace. Used for manual ordering in list views.',
			},
			startDate: {
				type: 'string',
				description:
					'The estimated start date of the project. Null if no start date is set.',
			},
			startDateResolution: {
				$ref: 'DateResolutionType',
				description:
					'The precision of startDate: month, quarter, halfYear, or year. Null means an exact date or no start date.',
			},
			startedAt: {
				type: 'string',
				description:
					'The time the project first entered a started status. Moving back to backlog or planned keeps this time and the progress history. Null if the project has not been started.',
			},
			status: {
				$ref: 'ProjectStatusSummary',
				description:
					'The current project status. Its type places the project in a lifecycle stage, such as planned, started, or completed. Changing the status also updates the corresponding lifecycle timestamps.',
			},
			syncedWith: {
				type: 'array',
				items: { $ref: 'ExternalEntityInfoSummary' },
				description: 'The external services the project is synced with.',
			},
			targetDate: {
				type: 'string',
				description:
					'The estimated completion date of the project. Null if no target date is set.',
			},
			targetDateResolution: {
				$ref: 'DateResolutionType',
				description:
					'The precision of targetDate: month, quarter, halfYear, or year. Null means an exact date or no target date.',
			},
			trashed: {
				type: 'boolean',
				description:
					'Whether the project is in the trash. Trashed projects are also archived and can be restored with projectUnarchive while they remain available. Null means the project is not trashed.',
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
			url: { type: 'string', description: 'The project’s URL in Linear.' },
		},
		description:
			'A project returned by search, with the same fields as Project plus search metadata. The meaning of metadata.score depends on the query’s ordering.',
	}),
	ProjectStatus: () => ({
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
					'The color of the status as a HEX string, used for display in the UI.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			description: {
				type: 'string',
				description:
					'An explanation of when to use the status. Null if none has been set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			indefinite: {
				type: 'boolean',
				description:
					'Whether projects are expected to remain in this status without a planned end.',
			},
			name: { type: 'string', description: 'The name of the status.' },
			position: {
				type: 'number',
				description:
					"The position of the status within its type group in the workspace's project flow. Used for ordering statuses of the same type.",
			},
			type: {
				$ref: 'ProjectStatusType',
				description:
					'The lifecycle category: backlog, planned, started, completed, or canceled. The paused value is deprecated.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A named stage in a project’s lifecycle. Each status belongs to a category such as planned or started, with its own name, color, and position. Projects use statuses available in their lead team’s scope.',
	}),
	ProjectStatusArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'ProjectStatus',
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
	ProjectStatusConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ProjectStatus' },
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
	ProjectStatusCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description: 'The UI color of the status as a HEX string.',
			},
			description: {
				type: 'string',
				description: 'Description of the status.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			indefinite: {
				type: 'boolean',
				description:
					'Whether or not a project can be in this status indefinitely.',
			},
			name: { type: 'string', description: 'The name of the status.' },
			position: {
				type: 'number',
				description:
					'Order within the status’s type group. Lower values appear first.',
			},
			type: {
				$ref: 'ProjectStatusType',
				description:
					'The lifecycle category: backlog, planned, started, completed, or canceled. The deprecated paused type cannot be created.',
			},
		},
		required: ['color', 'name', 'position', 'type'],
		additionalProperties: false,
		description:
			'The name, color, lifecycle category, and position for a new project status. Use the category to define its lifecycle behavior and the name to describe the stage in your workflow.',
	}),
	ProjectStatusFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ProjectStatusFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			description: {
				$ref: 'StringComparator',
				description: 'Comparator for the project status description.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the project status name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ProjectStatusFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			position: {
				$ref: 'NumberComparator',
				description: 'Comparator for the project status position.',
			},
			projects: {
				$ref: 'ProjectCollectionFilter',
				description: 'Filters that the project status projects must satisfy.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					"Filters that the project status's team must satisfy. Use `{ null: true }` to filter workspace-level statuses.",
			},
			type: {
				$ref: 'StringComparator',
				description:
					'The lifecycle category: backlog, planned, started, paused, completed, or canceled. This is separate from the status name.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters project statuses by name, lifecycle type, team, or projects using the status. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ProjectStatusPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			status: {
				$ref: 'ProjectStatus',
				description: 'The project status that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a project status mutation.',
	}),
	ProjectStatusSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the status.' },
		},
		description:
			'A named stage in a project’s lifecycle. Each status belongs to a category such as planned or started, with its own name, color, and position. Projects use statuses available in their lead team’s scope.',
	}),
	ProjectStatusType: () => ({
		type: 'string',
		enum: ['backlog', 'canceled', 'completed', 'paused', 'planned', 'started'],
		description: 'A type of project status.',
	}),
	ProjectStatusUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description: 'The UI color of the status as a HEX string.',
			},
			description: {
				type: 'string',
				description: 'Description of the status.',
			},
			indefinite: {
				type: 'boolean',
				description:
					'Whether or not a project can be in this status indefinitely.',
			},
			name: { type: 'string', description: 'The name of the status.' },
			position: {
				type: 'number',
				description:
					'Order within the status’s type group. Lower values appear first.',
			},
			type: {
				$ref: 'ProjectStatusType',
				description:
					'The lifecycle category: backlog, planned, started, completed, or canceled. The deprecated paused type cannot be assigned.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing project status. Omitted fields keep their current values. Changing a shared status affects how projects using it are presented and classified.',
	}),
	ProjectSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the project.' },
		},
		description:
			'A group of issues that work toward a shared outcome. A project belongs to one or more teams and can be included in initiatives. Use its overview, milestones, status updates, and progress to plan and communicate work across those teams.',
	}),
	ProjectTab: () => ({
		type: 'string',
		enum: ['customers', 'documents', 'issues', 'loops', 'updates'],
		description: 'Different tabs available inside a project.',
	}),
	ProjectUpdate: () => ({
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
				description: 'Number of comments associated with the project update.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			diff: {
				description:
					'Changes in project details and issue progress between this update’s snapshot and the previous update. This describes the change at publication, rather than changes since you last fetched the project. Null if the comparison snapshots are unavailable.',
			},
			diffMarkdown: {
				type: 'string',
				description:
					'Changes in project details and progress since the previous update, in Markdown. Null if comparison data is unavailable.',
			},
			editedAt: {
				type: 'string',
				description: 'The time the update was edited.',
			},
			health: {
				$ref: 'ProjectUpdateHealthType',
				description:
					'The health of the project at the time this update was posted. Possible values are onTrack, atRisk, or offTrack.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			isDiffHidden: {
				type: 'boolean',
				description:
					'Whether the diff between this update and the previous one should be hidden in the UI.',
			},
			isStale: {
				type: 'boolean',
				description:
					'Whether the health reported by this update is considered outdated. This depends on the update’s age and the project’s reminder schedule, rather than whether the update has been read.',
			},
			project: {
				$ref: 'ProjectSummary',
				description: 'The project that this status update was posted to.',
			},
			reactionData: {
				description: 'Emoji reaction summary, grouped by emoji type.',
			},
			reactions: {
				type: 'array',
				items: { $ref: 'ReactionSummary' },
				description: 'Reactions associated with the project update.',
			},
			shortSummary: {
				type: 'string',
				description:
					'A short AI-generated summary of the project update. Null if no short summary is available.',
			},
			slugId: { type: 'string', description: "The update's unique URL slug." },
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: { type: 'string', description: 'The URL to the project update.' },
			user: {
				$ref: 'UserSummary',
				description: 'The user who wrote the update.',
			},
		},
		description:
			'A published status report for a project. It combines a Markdown message and reported health with a snapshot of project details and issue progress, so readers can compare the project with its previous update.',
	}),
	ProjectUpdateArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'ProjectUpdate',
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
	ProjectUpdateConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ProjectUpdate' },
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
	ProjectUpdateCreateInput: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description:
					'Update body in Markdown. Required when creating an update through the public API.',
			},
			health: {
				$ref: 'ProjectUpdateHealthType',
				description:
					'The project health reported by this update: onTrack, atRisk, or offTrack. Defaults to onTrack when omitted; publishing the update refreshes the project’s overall health.',
			},
			id: {
				type: 'string',
				description:
					'The identifier. If none is provided, the backend will generate one.',
			},
			isDiffHidden: {
				type: 'boolean',
				description:
					'Whether the diff between the current update and the previous one should be hidden.',
			},
			projectId: {
				type: 'string',
				description:
					"The project to associate the project update with. Can be a UUID or project identifier (e.g., 'P-LIN-123').",
			},
		},
		required: ['projectId'],
		additionalProperties: false,
		description:
			'The project, message, and optional health for a new status update. The current user becomes the author, and current project progress is captured automatically. Provide body when using the public API.',
	}),
	ProjectUpdateFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ProjectUpdateFilter' },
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
				items: { $ref: 'ProjectUpdateFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			project: {
				$ref: 'ProjectFilter',
				description: 'Filters that the project update project must satisfy.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description: 'Filters that the project updates reactions must satisfy.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description: 'Filters that the project update creator must satisfy.',
			},
		},
		additionalProperties: false,
		description:
			'Filters project updates by author, project, or reactions. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ProjectUpdateHealthType: () => ({
		type: 'string',
		enum: ['atRisk', 'offTrack', 'onTrack'],
		description: 'The health type when the project update is created.',
	}),
	ProjectUpdatePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			projectUpdate: {
				$ref: 'ProjectUpdate',
				description: 'The project update that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a project update mutation.',
	}),
	ProjectUpdateReminderPayload: () => ({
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
		description: 'The result of a project update reminder mutation.',
	}),
	ProjectUpdateSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A published status report for a project. It combines a Markdown message and reported health with a snapshot of project details and issue progress, so readers can compare the project with its previous update.',
	}),
	ProjectUpdateUpdateInput: () => ({
		type: 'object',
		properties: {
			body: {
				type: 'string',
				description:
					'Replacement update body in Markdown. Pass an empty string to clear it.',
			},
			health: {
				$ref: 'ProjectUpdateHealthType',
				description: 'The health of the project at the time of the update.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a published project update. Omitted fields keep their current values. Only the author or a user with permission to manage workspace entities can edit the update.',
	}),
	ProjectUpdatesCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ProjectUpdatesCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			every: {
				$ref: 'ProjectUpdatesFilter',
				description: 'Filters that needs to be matched by all updates.',
			},
			health: {
				$ref: 'StringComparator',
				description: 'Comparator for the project update health.',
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
				items: { $ref: 'ProjectUpdatesCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			some: {
				$ref: 'ProjectUpdatesFilter',
				description: 'Filters that needs to be matched by some updates.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of project updates. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	ProjectUpdatesFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ProjectUpdatesFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			health: {
				$ref: 'StringComparator',
				description: 'Comparator for the project update health.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			or: {
				type: 'array',
				items: { $ref: 'ProjectUpdatesFilter' },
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
			'Filters project updates by health, ID, or creation and update timestamps. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	PullRequestReferenceInput: () => ({
		type: 'object',
		properties: {
			number: { type: 'integer', description: 'The pull request number.' },
			repositoryName: {
				type: 'string',
				description: 'The name of the repository.',
			},
			repositoryOwner: {
				type: 'string',
				description:
					'The owner of the repository (e.g., organization or user name).',
			},
		},
		required: ['number', 'repositoryName', 'repositoryOwner'],
		additionalProperties: false,
		description:
			'Identifies a pull or merge request whose closing or contributing issues should be included in the release. Supplying a reference asserts that it shipped; sync does not wait for the imported pull request’s merge status to catch up.',
	}),
	RateLimitPayload: () => ({
		type: 'object',
		properties: {
			identifier: {
				type: 'string',
				description:
					'Identifier of the credential or caller whose quota is used. Null when no limit identifier was assigned.',
			},
			kind: {
				type: 'string',
				description:
					'How the rate limit was selected: OAuth app, API key, Access key, JWT, Custom, or Default.',
			},
			limits: {
				type: 'array',
				items: { $ref: 'RateLimitResultPayloadSummary' },
				description:
					'The current state of each rate limit type, including remaining quota and reset timing.',
			},
		},
		description:
			'The rate limits applied to the request that contains this query. identifier and kind tell you which caller or credential is being limited; limits reports request-count and query-complexity quotas. Values describe a snapshot after this request, so other requests using the same quota can change what remains.',
	}),
	RateLimitResultPayloadSummary: () => ({
		type: 'object',
		properties: {
			allowedAmount: {
				type: 'number',
				description: 'The total allowed quantity for this type of limit.',
			},
			period: {
				type: 'number',
				description:
					'Refill period in milliseconds. Quota replenishes gradually throughout this period.',
			},
			remainingAmount: {
				type: 'number',
				description:
					'The remaining quantity for this type of limit after this request.',
			},
			requestedAmount: {
				type: 'number',
				description:
					'Amount consumed by this GraphQL request: one request or its calculated query complexity.',
			},
			reset: {
				type: 'number',
				description:
					'Unix time in milliseconds one refill period after this request. Quota refills gradually, so requests may be possible before this time.',
			},
			type: {
				type: 'string',
				description: 'The measured quota: requests or complexity.',
			},
		},
		description:
			'The state of a specific rate limit type, including remaining quota and reset timing.',
	}),
	Reaction: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			comment: {
				$ref: 'CommentSummary',
				description:
					'The comment that the reaction is associated with. Null if the reaction belongs to a different parent entity type.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			emoji: {
				type: 'string',
				description:
					'Normalized emoji name, such as +1, or the name of a custom workspace emoji.',
			},
			externalUser: {
				$ref: 'ExternalUserSummary',
				description:
					'The external user that created the reaction through an integration. Null if the reaction was created by a workspace user.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiativeUpdate: {
				$ref: 'InitiativeUpdateSummary',
				description:
					'The initiative update that the reaction is associated with. Null if the reaction belongs to a different parent entity type.',
			},
			issue: {
				$ref: 'IssueSummary',
				description:
					'The issue that the reaction is associated with. Null if the reaction belongs to a different parent entity type.',
			},
			projectUpdate: {
				$ref: 'ProjectUpdateSummary',
				description:
					'The project update that the reaction is associated with. Null if the reaction belongs to a different parent entity type.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			user: {
				$ref: 'UserSummary',
				description:
					'The workspace user that created the reaction. Null if the reaction was created by an external user through an integration.',
			},
		},
		description:
			'An emoji reaction from one user on an issue, comment, or update. The target’s reactionData groups reactions by emoji for display; each Reaction identifies a single user’s contribution and can be removed by its UUID.',
	}),
	ReactionCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ReactionCollectionFilter' },
				description:
					'Collection conditions that must all match. Different some branches can be satisfied by different reactions.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			customEmojiId: {
				$ref: 'IDComparator',
				description:
					'Conditions on the custom Emoji record’s UUID. Standard Unicode emoji do not have a custom emoji ID.',
			},
			emoji: {
				$ref: 'StringComparator',
				description:
					'Conditions on the normalized emoji name stored on the reaction, such as +1. Custom workspace emoji use their names.',
			},
			every: {
				$ref: 'ReactionFilter',
				description:
					'Requires at least one related reaction and requires every related reaction to match these conditions. Use length: { eq: 0 } to find an empty collection.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the total number of related reactions, independent of some or every. Use eq: 0 to find an empty collection.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ReactionCollectionFilter' },
				description:
					'Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition.',
			},
			some: {
				$ref: 'ReactionFilter',
				description:
					'Requires at least one related reaction to match these conditions. An empty collection does not match.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on a collection of reactions. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct reaction fields act as some only when no and, or, some, every, or length clause is supplied.',
	}),
	ReactionCreateInput: () => ({
		type: 'object',
		properties: {
			commentId: {
				type: 'string',
				description:
					'UUID of the comment to react to. Supply exactly one target.',
			},
			emoji: {
				type: 'string',
				description:
					'A standard emoji name, alias, or Unicode emoji, or the name of a custom workspace emoji. Linear normalizes standard emoji to their canonical names; use the returned reaction.emoji when comparing stored reactions.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			initiativeUpdateId: {
				type: 'string',
				description:
					'UUID of the initiative update to react to. Supply exactly one target.',
			},
			issueId: {
				type: 'string',
				description:
					"The issue to associate the reaction with. Can be a UUID or issue identifier (e.g., 'LIN-123').",
			},
			projectUpdateId: {
				type: 'string',
				description:
					'UUID of the project update to react to. Supply exactly one target.',
			},
		},
		required: ['emoji'],
		additionalProperties: false,
		description:
			'The emoji and resource to react to as the current user. Supply exactly one target: an issue, comment, project update, or initiative update. Repeating the same emoji on the same resource returns your existing reaction.',
	}),
	ReactionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ReactionFilter' },
				description:
					'Conditions that the reaction must all match. These are combined with the other fields in this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			customEmojiId: {
				$ref: 'IDComparator',
				description:
					'Conditions on the custom Emoji record’s UUID. Standard Unicode emoji do not have a custom emoji ID.',
			},
			emoji: {
				$ref: 'StringComparator',
				description:
					'Conditions on the normalized emoji name stored on the reaction, such as +1. Custom workspace emoji use their names.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			or: {
				type: 'array',
				items: { $ref: 'ReactionFilter' },
				description:
					'Alternative conditions; the reaction must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions used to select reactions. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions.',
	}),
	ReactionPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			reaction: {
				$ref: 'Reaction',
				description: 'The reaction that was created.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a reaction mutation.',
	}),
	ReactionSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'An emoji reaction from one user on an issue, comment, or update. The target’s reactionData groups reactions by emoji for display; each Reaction identifies a single user’s contribution and can be removed by its UUID.',
	}),
	RelationExistsComparator: () => ({
		type: 'object',
		properties: {
			eq: {
				type: 'boolean',
				description:
					'True requires at least one related record; false requires none.',
			},
			neq: {
				type: 'boolean',
				description:
					'True requires no related records; false requires at least one.',
			},
		},
		additionalProperties: false,
		description: 'Tests whether any related records exist.',
	}),
	Release: () => ({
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
					'When the release was automatically archived. Null if it has not been automatically archived.',
			},
			canceledAt: {
				type: 'string',
				description:
					'The time at which the release was canceled. Set automatically when the release moves to a canceled stage. Reset to null if the release moves back to a non-canceled stage.',
			},
			commitSha: {
				type: 'string',
				description:
					'The Git commit SHA for the release. Used to identify repeated sync or completion requests. Null if no commit is set.',
			},
			completedAt: {
				type: 'string',
				description:
					'The time at which the release was completed. Set automatically when the release moves to a completed stage. Reset to null if the release moves back to a non-completed stage.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					'The user who created the release. Null if the release was created by a non-user context such as an access key or automation.',
			},
			currentProgress: {
				description:
					'The current progress summary for the release, including counts of issues by workflow state type (e.g., completed, in progress, unstarted).',
			},
			description: {
				type: 'string',
				description:
					'The description of the release in plain text or markdown. Null if no description has been set.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			issueCount: {
				type: 'integer',
				description: 'Number of issues associated with the release.',
			},
			name: { type: 'string', description: 'The name of the release.' },
			pipeline: {
				$ref: 'ReleasePipelineSummary',
				description:
					'The pipeline that owns the release. A release cannot move between pipelines.',
			},
			progressHistory: {
				description:
					'The historical progress snapshots for the release, tracking how issue completion has evolved over time.',
			},
			releaseNotes: {
				type: 'array',
				items: { $ref: 'ReleaseNoteSummary' },
				description: 'Release notes for the release.',
			},
			slugId: {
				type: 'string',
				description:
					"The release's unique URL slug, used to construct human-readable URLs for the release.",
			},
			stage: {
				$ref: 'ReleaseStageSummary',
				description:
					'The current stage. Stage changes update lifecycle dates; completing a scheduled release can move open issues to the next release.',
			},
			startDate: {
				type: 'string',
				description:
					'The planned start date in YYYY-MM-DD format. Set to today when the release first enters a started stage if no date is set.',
			},
			startedAt: {
				type: 'string',
				description:
					'The time at which the release first entered a started stage. Null if the release has not yet been started.',
			},
			targetDate: {
				type: 'string',
				description:
					'The planned completion date in YYYY-MM-DD format. Null if no target date is set.',
			},
			trashed: {
				type: 'boolean',
				description:
					'A flag that indicates whether the release is in the trash bin. Trashed releases are archived and will be permanently deleted after a retention period. Null when the release is not trashed.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description: 'The URL to the release page in the Linear app.',
			},
			version: {
				type: 'string',
				description:
					"The version identifier for this release (e.g., 'v1.2.3' or a short commit hash). Must be unique within the pipeline. Null if no version has been assigned.",
			},
		},
		description:
			'A software deployment or version tracked in a release pipeline. It groups the issues included in that release and records its stage, planned dates, and actual lifecycle times. Release notes and documents provide the written context for what shipped.',
	}),
	ReleaseArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'Release',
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
	ReleaseChannel: () => ({
		type: 'string',
		enum: [
			'beta',
			'development',
			'internal',
			'preRelease',
			'privateBeta',
			'public',
		],
		description: 'Features release channel.',
	}),
	ReleaseCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ReleaseCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the release completion date.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			every: {
				$ref: 'ReleaseFilter',
				description: 'Filters that needs to be matched by all releases.',
			},
			hasReleaseNotes: {
				$ref: 'BooleanComparator',
				description:
					'Comparator for whether the release is covered by any (non-archived) release note. Filter with `{ eq: false }` to retrieve releases that do not yet have release notes attached.',
			},
			id: {
				$ref: 'IDComparator',
				description: 'Comparator for the identifier.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the release name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ReleaseCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			pipeline: {
				$ref: 'ReleasePipelineFilter',
				description: "Filters that the release's pipeline must satisfy.",
			},
			some: {
				$ref: 'ReleaseFilter',
				description: 'Filters that needs to be matched by some releases.',
			},
			stage: {
				$ref: 'ReleaseStageFilter',
				description: "Filters that the release's stage must satisfy.",
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			version: {
				$ref: 'StringComparator',
				description: 'Comparator for the release version.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of releases. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	ReleaseCompleteInput: () => ({
		type: 'object',
		properties: {
			commitSha: {
				type: 'string',
				description:
					"The commit SHA to store when moving a release to completed. With a version, an existing SHA is preserved. Without a version, this SHA replaces the started release's SHA and is used to detect retries.",
			},
			description: {
				type: 'string',
				description:
					'Optional release description to apply when completing the release. Pass null to clear it.',
			},
			documents: {
				type: 'array',
				items: { $ref: 'ReleaseDocumentInput' },
				description:
					'Documents to attach to the completed release. Existing documents with the same title are updated.',
			},
			links: {
				type: 'array',
				items: { $ref: 'ReleaseLinkInput' },
				description: 'External links to attach to the completed release.',
			},
			name: {
				type: 'string',
				description:
					'Optional release name to apply when completing the release.',
			},
			pipelineId: {
				type: 'string',
				description:
					'The identifier of the pipeline to mark a release as completed.',
			},
			releaseNotes: {
				$ref: 'ReleaseNoteInput',
				description: 'Release notes covering the completed release.',
			},
			version: {
				type: 'string',
				description:
					'The version of the release to complete. If not provided, the latest started release will be completed.',
			},
		},
		required: ['pipelineId'],
		additionalProperties: false,
		description:
			'Selects a release in a pipeline to complete. Supply version to select a specific release, or omit it to use the latest started release. You can also update its name, description, and attached content as part of completion.',
	}),
	ReleaseConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Release' },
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
	ReleaseCreateInput: () => ({
		type: 'object',
		properties: {
			commitSha: {
				type: 'string',
				description: 'The commit SHA associated with this release.',
			},
			completedAt: {
				type: 'string',
				description:
					'The actual completion time, for example when importing a release. Requires createdAt and must be in the past, on or after createdAt and any startedAt. Requires a completed stage.',
			},
			createdAt: {
				type: 'string',
				description:
					'The time at which the release was created (e.g. if importing from another system). Must be a time in the past. If none is provided, the backend will generate the time as now.',
			},
			description: {
				type: 'string',
				description: 'The description of the release.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: { type: 'string', description: 'The name of the release.' },
			pipelineId: {
				type: 'string',
				description: 'UUID or slug of the pipeline that will own the release.',
			},
			stageId: {
				type: 'string',
				description:
					'UUID of a stage in this pipeline. Defaults to its first completed stage for continuous pipelines or first started stage for scheduled pipelines.',
			},
			startDate: {
				type: 'string',
				description: 'Planned start date in YYYY-MM-DD format.',
			},
			startedAt: {
				type: 'string',
				description:
					'The actual start time, for example when importing a release. Requires createdAt and must be in the past, on or after createdAt.',
			},
			targetDate: {
				type: 'string',
				description: 'Planned completion date in YYYY-MM-DD format.',
			},
			version: {
				type: 'string',
				description:
					'The version label, such as v1.2.3. An active or archived release in the same pipeline cannot already use it. If a trashed release holds the version, that release is permanently deleted to free the label.',
			},
		},
		required: ['name', 'pipelineId'],
		additionalProperties: false,
		description:
			'Details for a new release in an existing pipeline. Provide its name and pipeline; if stageId is omitted, continuous pipelines use their first completed stage and scheduled pipelines use their first started stage. Version labels must be unique within the pipeline.',
	}),
	ReleaseDebugSinkInput: () => ({
		type: 'object',
		properties: {
			includePaths: {
				type: 'array',
				items: { type: 'string' },
				description: 'List of paths applied during commit scanning.',
			},
			includeSubjects: {
				type: 'array',
				items: { type: 'string' },
				description: 'Regex used to filter commit subjects during scanning.',
			},
			inspectedShas: {
				type: 'array',
				items: { type: 'string' },
				description: 'List of commit SHAs that were inspected.',
			},
			issuePattern: {
				type: 'string',
				description:
					'Custom regex used to extract issue identifiers from commit subjects.',
			},
			issues: {
				type: ['object', 'array', 'string', 'number', 'boolean'],
				description: 'Map of issue identifiers to their source information.',
			},
			pullRequests: {
				type: 'array',
				items: {},
				description: 'Pull request debug information.',
			},
			revertedIssues: {
				description:
					'Map of reverted issue identifiers to their source information.',
			},
		},
		required: ['inspectedShas', 'issues', 'pullRequests'],
		additionalProperties: false,
		description:
			'Diagnostic data captured during release sync, including inspected commits, discovered issue references, and pull request metadata. Stored on the release for debugging release association issues.',
	}),
	ReleaseDocumentInput: () => ({
		type: 'object',
		properties: {
			content: {
				type: 'string',
				description: 'The document body as markdown.',
			},
			title: {
				type: 'string',
				description:
					'The title of the document. Used to match existing documents on the release for upsert.',
			},
		},
		required: ['content', 'title'],
		additionalProperties: false,
		description:
			'A document to attach to the release. Existing documents on the release with the same title are updated in place. Bad rows (empty title, oversized title/body) are skipped with a warning rather than failing the release command.',
	}),
	ReleaseFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ReleaseFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the release completion date.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			hasReleaseNotes: {
				$ref: 'BooleanComparator',
				description:
					'Comparator for whether the release is covered by any (non-archived) release note. Filter with `{ eq: false }` to retrieve releases that do not yet have release notes attached.',
			},
			id: {
				$ref: 'IDComparator',
				description: 'Comparator for the identifier.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the release name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ReleaseFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			pipeline: {
				$ref: 'ReleasePipelineFilter',
				description: "Filters that the release's pipeline must satisfy.",
			},
			stage: {
				$ref: 'ReleaseStageFilter',
				description: "Filters that the release's stage must satisfy.",
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			version: {
				$ref: 'StringComparator',
				description: 'Comparator for the release version.',
			},
		},
		additionalProperties: false,
		description:
			'Filters releases by name, version, pipeline, stage, completion date, or release-note coverage. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ReleaseLinkInput: () => ({
		type: 'object',
		properties: {
			label: {
				type: 'string',
				description:
					'Optional label for the link. If omitted, the API derives one from the URL.',
			},
			url: { type: 'string', description: 'The URL of the link.' },
		},
		required: ['url'],
		additionalProperties: false,
		description: 'An external link to attach to the release.',
	}),
	ReleaseNote: () => ({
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
			documentContent: {
				$ref: 'DocumentContentSummary',
				description: 'The note body. Null if no content has been written.',
			},
			firstRelease: {
				$ref: 'ReleaseSummary',
				description:
					'The first covered release when ordered by completion time, using creation time for releases without a completion time. Null if no covered release is available.',
			},
			generationStatus: {
				$ref: 'ReleaseNoteGenerationStatus',
				description:
					'AI generation status: pending or completed. Null if the note has not been generated by AI.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			lastRelease: {
				$ref: 'ReleaseSummary',
				description:
					'The last covered release when ordered by completion time, using creation time for releases without a completion time. Null if no covered release is available.',
			},
			pipeline: {
				$ref: 'ReleasePipelineSummary',
				description:
					'The release pipeline that this note belongs to. A note always belongs to exactly one pipeline.',
			},
			releaseCount: {
				type: 'integer',
				description: 'The number of releases covered by this note.',
			},
			releases: {
				type: 'array',
				items: { $ref: 'ReleaseSummary' },
				description:
					'Covered releases in completion order, using creation time for incomplete releases. Includes archived releases.',
			},
			slugId: {
				type: 'string',
				description:
					"The release note's unique URL slug, used to construct human-readable URLs for the note.",
			},
			title: {
				type: 'string',
				description:
					'The custom title of the note. Null when no custom title is set; the Linear app then derives a title from the covered releases.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description: 'The URL to the release note page in the Linear app.',
			},
		},
		description:
			'Written notes covering one or more releases in a single pipeline. The covered releases define the note’s range and default title, while the body is stored as document content. Scheduled pipelines allow a note to cover exactly one release.',
	}),
	ReleaseNoteConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ReleaseNote' },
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
	ReleaseNoteCreateInput: () => ({
		type: 'object',
		properties: {
			content: {
				type: 'string',
				description: 'The release note body as markdown.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			pipelineId: {
				type: 'string',
				description: 'Identifier of the release pipeline.',
			},
			rangeFromReleaseId: {
				type: 'string',
				description:
					'UUID of one range endpoint. With rangeToReleaseId, includes unarchived releases between both endpoints by completedAt, falling back to createdAt.',
			},
			rangeToReleaseId: {
				type: 'string',
				description:
					'UUID of the other range endpoint, included in the range. Required with rangeFromReleaseId.',
			},
			releaseIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Release UUIDs to include, all in this pipeline. Must contain at least one release. Cannot be combined with range endpoints.',
			},
			title: {
				type: 'string',
				description:
					'Custom title. Omit to use a title derived from the covered releases in the app.',
			},
		},
		required: ['pipelineId'],
		additionalProperties: false,
		description:
			'The pipeline, covered releases, and optional written content for a new release note. Select releases with releaseIds or with both range endpoints. All selected releases must belong to the pipeline; scheduled pipelines require exactly one.',
	}),
	ReleaseNoteFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ReleaseNoteFilter' },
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
				description: 'Comparator for the identifier.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ReleaseNoteFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			pipeline: {
				$ref: 'ReleasePipelineFilter',
				description: "Filters that the release note's pipeline must satisfy.",
			},
			release: {
				$ref: 'ReleaseFilter',
				description:
					'Filters that a release covered by the release note must satisfy.',
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the release note slug ID.',
			},
			title: {
				$ref: 'StringComparator',
				description: 'Comparator for the release note title.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters release notes by title, slug, pipeline, or covered releases. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ReleaseNoteGenerationStatus: () => ({
		type: 'string',
		enum: ['completed', 'pending'],
		description: "The generation status of a release note's body content.",
	}),
	ReleaseNoteInput: () => ({
		type: 'object',
		properties: {
			content: {
				type: 'string',
				description: 'The release notes body as markdown.',
			},
			title: {
				type: 'string',
				description:
					'Optional title. If omitted, the UI derives one from the release range.',
			},
		},
		required: ['content'],
		additionalProperties: false,
		description:
			'Release notes to attach to the release. Upserts the existing release notes that cover only this release. Bad input (empty title, oversized title/body) is skipped with a warning rather than failing the release command.',
	}),
	ReleaseNotePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			releaseNote: {
				$ref: 'ReleaseNote',
				description: 'The release note that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a release note mutation.',
	}),
	ReleaseNoteSummary: () => ({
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
					'The custom title of the note. Null when no custom title is set; the Linear app then derives a title from the covered releases.',
			},
		},
		description:
			'Written notes covering one or more releases in a single pipeline. The covered releases define the note’s range and default title, while the body is stored as document content. Scheduled pipelines allow a note to cover exactly one release.',
	}),
	ReleaseNoteUpdateInput: () => ({
		type: 'object',
		properties: {
			content: {
				type: 'string',
				description:
					'Replacement body in Markdown. Pass an empty string to clear it; null or omission leaves it unchanged.',
			},
			rangeFromReleaseId: {
				type: 'string',
				description:
					'UUID of one replacement range endpoint. Pair with rangeToReleaseId; includes unarchived releases between both by completedAt, falling back to createdAt.',
			},
			rangeToReleaseId: {
				type: 'string',
				description:
					'UUID of the other replacement range endpoint, included in the range. Required with rangeFromReleaseId.',
			},
			releaseIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Replacement release UUIDs from the same pipeline. Must contain at least one release; scheduled pipelines require exactly one. Takes precedence over range endpoints.',
			},
			title: {
				type: 'string',
				description:
					'Custom title. Pass an empty string or null to restore the title derived from the covered releases in the app.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a release note. Omitted fields keep their values. A supplied release selection replaces the previous selection; an empty content string clears the body, while null content leaves it unchanged.',
	}),
	ReleasePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			release: {
				$ref: 'Release',
				description: 'The release that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'The result of a release mutation, containing the release that was created or updated and a success indicator.',
	}),
	ReleasePipeline: () => ({
		type: 'object',
		properties: {
			approximateReleaseCount: {
				type: 'integer',
				description:
					'Approximate number of unarchived releases. May lag behind recent changes.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			autoGenerateReleaseNotesOnCompletion: {
				type: 'boolean',
				description:
					'Whether to automatically generate a release note when a release is completed.',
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
			includePathPatterns: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Glob patterns to filter commits by file path. When non-empty, only commits that modify files matching at least one pattern will be included in release syncs. An empty array means all commits are included regardless of file paths.',
			},
			isProduction: {
				type: 'boolean',
				description: 'Whether the pipeline targets a production environment.',
			},
			latestReleaseNote: {
				$ref: 'ReleaseNoteSummary',
				description:
					'The release note in this pipeline whose covered range ends with the most recent release.',
			},
			name: { type: 'string', description: 'The name of the pipeline.' },
			releaseNoteTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The document template used to define the release notes format for this pipeline. AI-generated release notes follow the structure and tone of this template. Null if no template has been configured.',
			},
			rolloverIssuesOnCompletion: {
				type: 'boolean',
				description:
					'Whether completing a scheduled release moves its open issues to the next release. When false, open issues remain on the completed release.',
			},
			slugId: {
				type: 'string',
				description:
					"The pipeline's unique slug identifier, used in URLs and for lookup by human-readable identifier instead of UUID.",
			},
			trashed: {
				type: 'boolean',
				description:
					'A flag that indicates whether the pipeline is in the trash bin. Trashed pipelines are archived and will be permanently deleted after a retention period. Null when the pipeline is not trashed.',
			},
			type: {
				$ref: 'ReleasePipelineType',
				description:
					'How the pipeline manages releases. Continuous pipelines create completed releases and reuse them when a sync repeats the same version and commit SHA. Scheduled pipelines accumulate issues in a started release until it is explicitly completed.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: {
				type: 'string',
				description:
					"The URL to the release pipeline's releases list in the Linear app.",
			},
		},
		description:
			'A workflow for tracking releases of a product or environment. Continuous pipelines record completed releases as changes are synced, while scheduled pipelines collect issues in an open release until it is completed. Each pipeline defines its own stages, team associations, and release-note settings.',
	}),
	ReleasePipelineArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'ReleasePipeline',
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
	ReleasePipelineCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ReleasePipelineCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			every: {
				$ref: 'ReleasePipelineFilter',
				description:
					'Filters that needs to be matched by all release pipelines.',
			},
			id: {
				$ref: 'IDComparator',
				description: 'Comparator for the identifier.',
			},
			isProduction: {
				$ref: 'BooleanComparator',
				description: 'Comparator for the pipeline production flag.',
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'The number of pipelines associated with the team. Use { eq: 0 } for no pipelines. To combine this with other collection tests, place each test in a separate and entry.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the pipeline name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ReleasePipelineCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			some: {
				$ref: 'ReleasePipelineFilter',
				description:
					'Filters that needs to be matched by some release pipelines.',
			},
			teams: {
				$ref: 'TeamCollectionFilter',
				description: "Filters that the release pipeline's teams must satisfy.",
			},
			type: {
				$ref: 'ReleasePipelineTypeComparator',
				description: 'Comparator for the pipeline type.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters pipelines related to a team. Use some or every to test pipeline properties, or length to test how many pipelines are associated. Combine separate tests as entries in and; at one level, and takes precedence over or, then length, then every, then some or direct properties.',
	}),
	ReleasePipelineConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ReleasePipeline' },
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
	ReleasePipelineCreateInput: () => ({
		type: 'object',
		properties: {
			autoGenerateReleaseNotesOnCompletion: {
				type: 'boolean',
				description:
					'Whether to automatically generate a release note when a release is completed. Defaults to false.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			includePathPatterns: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Glob patterns that restrict synced commits to matching file paths. Omit or pass [] to include all paths.',
			},
			isProduction: {
				type: 'boolean',
				description:
					'Whether this pipeline targets a production environment. Default to true.',
			},
			name: { type: 'string', description: 'The name of the pipeline.' },
			rolloverIssuesOnCompletion: {
				type: 'boolean',
				description:
					'Whether completing a scheduled release moves its open issues to the next release. Defaults to true. When false, open issues remain on the completed release.',
			},
			slugId: {
				type: 'string',
				description:
					'URL slug. Defaults to the pipeline name converted to a slug. A suffix is added if the slug is already in use.',
			},
			teamIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The identifiers of the teams this pipeline is associated with.',
			},
			type: {
				$ref: 'ReleasePipelineType',
				description:
					'Release workflow. Defaults to continuous; scheduled pipelines collect issues until explicitly completed.',
			},
		},
		required: ['name'],
		additionalProperties: false,
		description:
			'Settings for a new release pipeline. Provide a name and optionally associate teams or choose a scheduled workflow. The pipeline is created with default stages; continuous is the default workflow.',
	}),
	ReleasePipelineFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ReleasePipelineFilter' },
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
				description: 'Comparator for the identifier.',
			},
			isProduction: {
				$ref: 'BooleanComparator',
				description: 'Comparator for the pipeline production flag.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the pipeline name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ReleasePipelineFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			teams: {
				$ref: 'TeamCollectionFilter',
				description: "Filters that the release pipeline's teams must satisfy.",
			},
			type: {
				$ref: 'ReleasePipelineTypeComparator',
				description: 'Comparator for the pipeline type.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters release pipelines by name, production status, pipeline type, or teams. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ReleasePipelineNameSort: () => ({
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
		description: 'Release pipeline name sorting options.',
	}),
	ReleasePipelinePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			releasePipeline: {
				$ref: 'ReleasePipeline',
				description: 'The release pipeline that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a release pipeline mutation.',
	}),
	ReleasePipelineSortInput: () => ({
		type: 'object',
		properties: {
			name: {
				$ref: 'ReleasePipelineNameSort',
				description: 'Sort by release pipeline name.',
			},
		},
		additionalProperties: false,
		description: 'Release pipeline sorting options.',
	}),
	ReleasePipelineSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the pipeline.' },
		},
		description:
			'A workflow for tracking releases of a product or environment. Continuous pipelines record completed releases as changes are synced, while scheduled pipelines collect issues in an open release until it is completed. Each pipeline defines its own stages, team associations, and release-note settings.',
	}),
	ReleasePipelineType: () => ({
		type: 'string',
		enum: ['continuous', 'scheduled'],
		description:
			'How a pipeline creates and manages releases. Continuous pipelines create completed releases and reuse matching version and commit SHA pairs on repeated syncs. Scheduled pipelines accumulate issues into a started release that is explicitly completed.',
	}),
	ReleasePipelineTypeComparator: () => ({
		type: 'object',
		properties: {
			eq: {
				$ref: 'ReleasePipelineType',
				description: 'Matches the given value.',
			},
			in: {
				type: 'array',
				items: { $ref: 'ReleasePipelineType' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			neq: {
				$ref: 'ReleasePipelineType',
				description: 'Excludes the given value.',
			},
			nin: {
				type: 'array',
				items: { $ref: 'ReleasePipelineType' },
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
		description: 'Comparator for release pipeline type.',
	}),
	ReleasePipelineUpdateInput: () => ({
		type: 'object',
		properties: {
			autoGenerateReleaseNotesOnCompletion: {
				type: 'boolean',
				description:
					'Whether to automatically generate a release note when a release is completed.',
			},
			includePathPatterns: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Replaces the glob patterns used to filter synced commits by file path. Pass [] to include all paths.',
			},
			isProduction: {
				type: 'boolean',
				description: 'Whether this pipeline targets a production environment.',
			},
			name: { type: 'string', description: 'The name of the pipeline.' },
			rolloverIssuesOnCompletion: {
				type: 'boolean',
				description:
					'Whether completing a scheduled release moves its open issues to the next release. When false, open issues remain on the completed release.',
			},
			slugId: {
				type: 'string',
				description:
					'URL slug. A suffix is added if the slug is already in use.',
			},
			teamIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Replaces associated team UUIDs. Pass [] or null to remove accessible teams; private teams you cannot access are preserved.',
			},
			type: {
				$ref: 'ReleasePipelineType',
				description: 'The type of the pipeline.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an existing release pipeline. Omitted fields keep their values. Team and path-pattern lists replace their current selections, while teams you cannot access are preserved.',
	}),
	ReleaseSortInput: () => ({
		type: 'object',
		properties: {
			stage: { $ref: 'ReleaseStageSort', description: 'Sort by release stage' },
		},
		additionalProperties: false,
		description: 'Release sorting options.',
	}),
	ReleaseStage: () => ({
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
					"The display color of the stage as a HEX string (e.g., '#0f783c'), used for visual representation in the UI.",
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			frozen: {
				type: 'boolean',
				description:
					'Whether sync skips this stage when choosing a release without an explicit version. A sync that specifies a version can still target its release. Only started stages can be frozen, and at least one started stage must remain unfrozen.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the stage.' },
			pipeline: {
				$ref: 'ReleasePipelineSummary',
				description:
					'The release pipeline that this stage belongs to. A stage always belongs to exactly one pipeline.',
			},
			position: {
				type: 'number',
				description:
					'The position of the stage within its pipeline, used for ordering stages in the UI. Lower values appear first.',
			},
			type: {
				$ref: 'ReleaseStageType',
				description:
					'The lifecycle type of the stage (planned, started, completed, or canceled). The type determines what lifecycle timestamps are set on a release when it enters this stage.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'A step in a release pipeline, such as a planned, started, completed, or canceled stage. The stage type controls the release’s lifecycle timestamps. Custom started stages can be frozen so untargeted syncs do not add new issues to their releases.',
	}),
	ReleaseStageArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'ReleaseStage',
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
	ReleaseStageConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'ReleaseStage' },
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
	ReleaseStageCreateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description: 'The UI color of the stage as a HEX string.',
			},
			frozen: {
				type: 'boolean',
				description:
					'Whether sync skips this stage when no version is supplied. Defaults to false. An explicit version can still target a release here. Only started stages can be frozen, and at least one must remain unfrozen.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			name: { type: 'string', description: 'The name of the stage.' },
			pipelineId: {
				type: 'string',
				description: 'The identifier of the pipeline this stage belongs to.',
			},
			position: {
				type: 'number',
				description:
					'Position among stages in the pipeline, in ascending order.',
			},
			type: { $ref: 'ReleaseStageType', description: 'The type of the stage.' },
		},
		required: ['color', 'name', 'pipelineId', 'position', 'type'],
		additionalProperties: false,
		description:
			'The stage name, display color, type, and position within a pipeline. Custom stages use the started type. Other types use the pipeline’s standard names and colors; only started stages can be frozen.',
	}),
	ReleaseStageFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'ReleaseStageFilter' },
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
				description: 'Comparator for the identifier.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the stage name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'ReleaseStageFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			type: {
				$ref: 'ReleaseStageTypeComparator',
				description: 'Comparator for the stage type.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters release stages by name or lifecycle type. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	ReleaseStagePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			releaseStage: {
				$ref: 'ReleaseStage',
				description: 'The release stage that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a release stage mutation.',
	}),
	ReleaseStageSort: () => ({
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
		description: 'Release stage sorting options.',
	}),
	ReleaseStageSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the stage.' },
		},
		description:
			'A step in a release pipeline, such as a planned, started, completed, or canceled stage. The stage type controls the release’s lifecycle timestamps. Custom started stages can be frozen so untargeted syncs do not add new issues to their releases.',
	}),
	ReleaseStageType: () => ({
		type: 'string',
		enum: ['canceled', 'completed', 'planned', 'started'],
		description:
			"The type of a release stage, which determines the release's lifecycle state. Types include planned, started, completed, and canceled. Each pipeline must have at least one stage of each type, though only started stages may have multiple instances.",
	}),
	ReleaseStageTypeComparator: () => ({
		type: 'object',
		properties: {
			eq: { $ref: 'ReleaseStageType', description: 'Matches the given value.' },
			in: {
				type: 'array',
				items: { $ref: 'ReleaseStageType' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			neq: {
				$ref: 'ReleaseStageType',
				description: 'Excludes the given value.',
			},
			nin: {
				type: 'array',
				items: { $ref: 'ReleaseStageType' },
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
		description: 'Comparator for release stage type.',
	}),
	ReleaseStageUpdateInput: () => ({
		type: 'object',
		properties: {
			color: {
				type: 'string',
				description: 'The UI color of the stage as a HEX string.',
			},
			frozen: {
				type: 'boolean',
				description:
					'Whether sync skips this stage when no version is supplied. An explicit version can still target a release here. At least one started stage must remain unfrozen.',
			},
			name: { type: 'string', description: 'The name of the stage.' },
			position: {
				type: 'number',
				description:
					'Position among stages in the pipeline, in ascending order.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a started stage. Other stage types cannot be edited; omitted fields remain unchanged.',
	}),
	ReleaseSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: 'The name of the release.' },
		},
		description:
			'A software deployment or version tracked in a release pipeline. It groups the issues included in that release and records its stage, planned dates, and actual lifecycle times. Release notes and documents provide the written context for what shipped.',
	}),
	ReleaseSyncInput: () => ({
		type: 'object',
		properties: {
			commitSha: {
				type: 'string',
				description: 'The commit SHA associated with this release.',
			},
			debugSink: {
				$ref: 'ReleaseDebugSinkInput',
				description: 'Debug information for release creation diagnostics.',
			},
			description: {
				type: 'string',
				description:
					'The description of the release. Pass null to clear an existing description.',
			},
			documents: {
				type: 'array',
				items: { $ref: 'ReleaseDocumentInput' },
				description:
					'Documents to add or update, matched by title within the release. Existing documents not listed here are kept, and [] makes no changes. Invalid or oversized document entries can be skipped without failing the release sync.',
			},
			issueReferences: {
				type: 'array',
				items: { $ref: 'IssueReferenceInput' },
				description:
					'Issues to add to the release, identified by their human-readable identifier and the commit where each reference was found. Missing or archived issues are skipped. Existing issue associations are kept, so an empty list does not clear the release.',
			},
			links: {
				type: 'array',
				items: { $ref: 'ReleaseLinkInput' },
				description:
					'External links to add or update, matched by URL. Existing links not listed here are kept, and [] makes no changes. Invalid links can be skipped without failing the release sync.',
			},
			name: { type: 'string', description: 'The name of the release.' },
			pipelineId: {
				type: 'string',
				description: 'The identifier of the pipeline this release belongs to.',
			},
			preserveStoredCommitSha: {
				type: 'boolean',
				description:
					'When true, an existing scheduled release keeps its stored commit SHA instead of taking this sync’s commit. Use this when syncing from a checkout behind the stored commit so the scan baseline does not move backwards. Has no effect on continuous pipelines.',
			},
			pullRequestReferences: {
				type: 'array',
				items: { $ref: 'PullRequestReferenceInput' },
				description:
					'Pull or merge requests whose closing or contributing issues should be added to the release. Missing references are skipped. Supplying a reference indicates that the change shipped, even if its imported merge status has not updated yet.',
			},
			releaseNotes: {
				$ref: 'ReleaseNoteInput',
				description:
					'Release notes covering this release. Upserts the existing release notes that cover only this release.',
			},
			repository: {
				$ref: 'RepositoryDataInput',
				description: 'Information about the source repository.',
			},
			revertedIssueReferences: {
				type: 'array',
				items: { $ref: 'IssueReferenceInput' },
				description:
					'Issues to remove from the current release in a scheduled pipeline. Only existing release associations are removed; the issues themselves are kept. This field has no effect on continuous pipelines.',
			},
			version: {
				type: 'string',
				description:
					'The release version. Continuous pipelines default to the first seven characters of commitSha; a repeated version must have the same full commit SHA. Scheduled pipelines target this version when supplied, or select an open release when omitted.',
			},
		},
		required: ['commitSha', 'pipelineId'],
		additionalProperties: false,
		description:
			'Release data to sync into a pipeline. Provide the pipeline identifier and commit SHA, then add issue or pull request references for work included in the release. Sync adds associations rather than replacing the existing issue list.',
	}),
	ReleaseUpdateByPipelineInput: () => ({
		type: 'object',
		properties: {
			description: {
				type: 'string',
				description:
					'Optional release description to apply when updating the release. Pass null to clear it.',
			},
			documents: {
				type: 'array',
				items: { $ref: 'ReleaseDocumentInput' },
				description:
					'Documents to attach to the updated release. Existing documents with the same title are updated.',
			},
			links: {
				type: 'array',
				items: { $ref: 'ReleaseLinkInput' },
				description: 'External links to attach to the updated release.',
			},
			name: {
				type: 'string',
				description:
					'Optional release name to apply when updating the release.',
			},
			pipelineId: {
				type: 'string',
				description: 'The identifier of the pipeline.',
			},
			releaseNotes: {
				$ref: 'ReleaseNoteInput',
				description: 'Release notes covering the updated release.',
			},
			stage: {
				type: 'string',
				description:
					'The stage name to set. First tries exact match, then falls back to case-insensitive matching with dashes/underscores treated as spaces.',
			},
			version: {
				type: 'string',
				description:
					'The version of the release to update. If not provided, the latest started release is updated, or else the planned release with the earliest target date.',
			},
		},
		required: ['pipelineId'],
		additionalProperties: false,
		description:
			'Selects a release by pipeline and optionally version. Without a version, the latest started release is used, or the planned release with the earliest target date when none is started. Supplied fields update that release; stage selects a stage by name.',
	}),
	ReleaseUpdateInput: () => ({
		type: 'object',
		properties: {
			commitSha: {
				type: 'string',
				description: 'The commit SHA associated with this release.',
			},
			completedAt: {
				type: 'string',
				description:
					'Actual completion time, in the past. If earlier than startedAt and startedAt is omitted, also moves startedAt to this time. Cannot be cleared while the release is completed.',
			},
			description: {
				type: 'string',
				description: 'Release description. Pass null to clear it.',
			},
			name: { type: 'string', description: 'The name of the release.' },
			stageId: {
				type: 'string',
				description:
					"UUID of a stage in this release's pipeline. Changing stages updates lifecycle dates and may roll open issues into the next release.",
			},
			startDate: {
				type: 'string',
				description:
					'Planned start date in YYYY-MM-DD format. Pass null to clear it.',
			},
			startedAt: {
				type: 'string',
				description:
					'Actual start time, in the past. If later than completedAt and completedAt is omitted, also moves completedAt to this time. Supply both dates to require exact ordering.',
			},
			targetDate: {
				type: 'string',
				description:
					'Planned completion date in YYYY-MM-DD format. Pass null to clear it.',
			},
			trashed: {
				type: 'boolean',
				description:
					'The stored trash flag. Set true only on an already archived release; null clears the flag but leaves the release archived. Use releaseDelete to move a release to the trash and releaseUnarchive to restore it.',
			},
			version: {
				type: 'string',
				description:
					'The release’s version label, unique within its pipeline. If another active or archived release uses the label, the request fails. A trashed release holding that label is permanently deleted to free it.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to a release selected by its ID. Omitted fields keep their values, and the release cannot move to another pipeline. Changing stageId updates lifecycle timestamps and may trigger issue rollover when completing a scheduled release. Backdating startedAt or completedAt before createdAt also moves createdAt back to the earliest lifecycle time.',
	}),
	RepositoryDataInput: () => ({
		type: 'object',
		properties: {
			name: { type: 'string', description: 'The name of the repository.' },
			owner: {
				type: 'string',
				description:
					'The owner of the repository (e.g., organization or user name).',
			},
			provider: {
				type: 'string',
				description: 'Repository host: github, gitlab, or bitbucket.',
			},
			url: {
				type: 'string',
				description:
					"The base URL of the repository on the hosting provider (e.g., 'https://github.com/linear/linear-app').",
			},
		},
		required: ['name', 'owner', 'provider', 'url'],
		additionalProperties: false,
		description:
			'Metadata about the source code repository from which a release is being synced, including the hosting provider and repository coordinates.',
	}),
	RepositorySuggestionSummary: () => ({
		type: 'object',
		properties: {
			confidence: {
				type: 'number',
				description: 'Confidence score from 0.0 to 1.0.',
			},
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
		description:
			'A suggested code repository that may be relevant for implementing an issue.',
	}),
	RepositorySuggestionsPayload: () => ({
		type: 'object',
		properties: {
			suggestions: {
				type: 'array',
				items: { $ref: 'RepositorySuggestionSummary' },
				description: 'The suggested repositories.',
			},
		},
		description:
			'The result of a repository suggestions query, containing the list of suggested repositories.',
	}),
	RevenueSort: () => ({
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
		description: 'Customer revenue sorting options.',
	}),
	RoadmapCollectionFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'RoadmapCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'UserFilter',
				description: 'Filters that the roadmap creator must satisfy.',
			},
			every: {
				$ref: 'RoadmapFilter',
				description: 'Filters that needs to be matched by all roadmaps.',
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
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the roadmap name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'RoadmapCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the roadmap slug ID.',
			},
			some: {
				$ref: 'RoadmapFilter',
				description: 'Filters that needs to be matched by some roadmaps.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of legacy roadmaps. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
	RoadmapFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'RoadmapFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'UserFilter',
				description: 'Filters that the roadmap creator must satisfy.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the roadmap name.',
			},
			or: {
				type: 'array',
				items: { $ref: 'RoadmapFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the roadmap slug ID.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters legacy roadmaps by name, slug, or creator. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	SLADayCountType: () => ({
		type: 'string',
		enum: ['all', 'onlyBusinessDays'],
		description: 'Which day count to use for SLA calculations.',
	}),
	SLAStartMode: () => ({
		type: 'string',
		enum: ['issueCreation', 'ruleMatch'],
		description: 'Determines when timing begins for an SLA applied by a rule.',
	}),
	SemanticSearchFilters: () => ({
		type: 'object',
		properties: {
			documents: {
				$ref: 'DocumentFilter',
				description: 'Filters applied to documents.',
			},
			initiatives: {
				$ref: 'InitiativeFilter',
				description: 'Filters applied to initiatives.',
			},
			issues: {
				$ref: 'IssueFilter',
				description: 'Filters applied to issues.',
			},
			projects: {
				$ref: 'ProjectFilter',
				description: 'Filters applied to projects.',
			},
		},
		additionalProperties: false,
		description:
			'Additional conditions for each resource type in a semantic search. Each filter applies only to results of its own type; setting an issue filter does not exclude projects or documents. Use the types argument to restrict which resource types are searched.',
	}),
	SemanticSearchPayload: () => ({
		type: 'object',
		properties: {
			results: {
				type: 'array',
				items: { $ref: 'SemanticSearchResultSummary' },
				description:
					'The list of matching search results, ordered by relevance score.',
			},
		},
		description:
			'A relevance-ordered set of matches across the requested resource types. This endpoint returns one bounded result list rather than a paginated connection; use the type-specific search queries when you need cursor pagination.',
	}),
	SemanticSearchResultSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique, stable identifier. Use this value in queries and mutations that accept the resource's ID.",
			},
		},
		description:
			'One match from a search across several resource types. id identifies the matched resource, and type tells you which of the issue, project, initiative, or document fields to select. The other resource fields return null.',
	}),
	SemanticSearchResultType: () => ({
		type: 'string',
		enum: ['document', 'initiative', 'issue', 'project'],
		description: 'The type of the semantic search result.',
	}),
	SesDomainIdentitySummary: () => ({
		type: 'object',
		properties: {
			canSendFromCustomDomain: {
				type: 'boolean',
				description:
					'Whether domain ownership, DKIM, and MAIL FROM verification are complete and the domain can send email.',
			},
			domain: {
				type: 'string',
				description: 'The domain of the SES domain identity.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A custom domain that Linear can use to send Asks email on behalf of your workspace. Publish the returned dnsRecords in your domain’s DNS configuration, then wait for verification or request a refresh through the intake address. Domain ownership, DKIM, and MAIL FROM verification must all complete before canSendFromCustomDomain becomes true. A record may exist while setup is still pending.',
	}),
	SizeSort: () => ({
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
		description: 'Customer size sorting options.',
	}),
	SlaConfiguration: () => ({
		type: 'object',
		properties: {
			conditions: {
				description:
					'The workflow conditions that determine when this SLA rule applies.',
			},
			id: { type: 'string', description: 'The identifier of the SLA rule.' },
			name: { type: 'string', description: 'The name of the SLA rule.' },
			removesSla: {
				type: 'boolean',
				description: 'Whether the rule removes an SLA instead of setting one.',
			},
			sla: {
				type: 'number',
				description:
					'SLA duration: milliseconds for calendar days, or a count of business days. Null when the rule removes the SLA.',
			},
			slaType: {
				$ref: 'SLADayCountType',
				description:
					'How the SLA duration is counted. Null when the rule removes the SLA.',
			},
			startMode: {
				$ref: 'SLAStartMode',
				description:
					'When SLA timing begins. Defaults to ruleMatch when a stored rule does not specify a start mode. Null when the rule removes an SLA.',
			},
		},
		description:
			"An enabled SLA workflow that may apply to issues in the requested team. The rule either sets an SLA or removes one. Team and status conditions have been checked for the team, but other conditions still need to match an individual issue; this is configuration, not an issue's resolved deadline.",
	}),
	SlaStatus: () => ({
		type: 'string',
		enum: [
			'Breached',
			'Completed',
			'Failed',
			'HighRisk',
			'LowRisk',
			'MediumRisk',
		],
		description:
			"An issue's SLA risk or outcome. Canceled issues and issues without an SLA have no status.",
	}),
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
};
