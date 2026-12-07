// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearOperation values; manifest.ts reads them (generated.test.ts checks every one).
export const operationData3: Record<string, () => unknown> = {
	'viewPreferences.create': () => ({
		id: 'viewPreferences.create',
		kind: 'mutation',
		field: 'viewPreferencesCreate',
		document:
			'mutation ViewPreferencesCreate($input: ViewPreferencesCreateInput!) { viewPreferencesCreate(input: $input) { lastSyncId success viewPreferences { archivedAt createdAt id preferences { automationFieldLastExecuted automationFieldStats automationFieldTeam automationFieldTrigger automationGrouping automationOrdering automationRunHistoryGroupNoChanges automationRunHistoryShowChangeCount automationRunHistoryShowDuration automationRunHistoryShowInitiativeIdentifier automationRunHistoryShowIssueIdentifier automationRunHistoryShowProjectIdentifier automationShowDescendants automationShowDisabled automationShowTemplates automationStatsPeriod closedIssuesOrderedByRecency columnOrderBoard columnOrderList continuousPipelineReleaseFieldReleaseDate continuousPipelineReleaseFieldReleaseNote continuousPipelineReleaseFieldVersion continuousPipelineReleasesViewGrouping customViewFieldDateCreated customViewFieldDateUpdated customViewFieldOwner customViewFieldVisibility customViewsOrdering customerFieldDomains customerFieldOwner customerFieldRequestCount customerFieldRevenue customerFieldSize customerFieldSource customerFieldStatus customerFieldTier customerPageNeedsFieldIssueIdentifier customerPageNeedsFieldIssuePriority customerPageNeedsFieldIssueStatus customerPageNeedsFieldIssueTargetDueDate customerPageNeedsShowCompletedIssuesAndProjects customerPageNeedsShowImportantFirst customerPageNeedsViewGrouping customerPageNeedsViewOrdering customersViewOrdering dashboardFieldDateCreated dashboardFieldDateUpdated dashboardFieldOwner dashboardsOrdering documentFieldCreator documentFieldDateCreated documentFieldDateUpdated documentFieldOwner documentFieldParent embeddedCustomerNeedsShowImportantFirst embeddedCustomerNeedsViewOrdering fieldAssignee fieldCustomerCount fieldCustomerRevenue fieldCycle fieldDateArchived fieldDateCreated fieldDateMyActivity fieldDateUpdated fieldDueDate fieldEstimate fieldId fieldLabels fieldLinkCount fieldMilestone fieldPreviewLinks fieldPriority fieldProject fieldPullRequests fieldRelease fieldSentryIssues fieldSla fieldStatus fieldTimeInCurrentStatus fieldUserPresence groupOrderingMode hiddenColumns hiddenGroupsList hiddenRows inboxViewGrouping inboxViewOrdering initiativeFieldActivity initiativeFieldDateCompleted initiativeFieldDateCreated initiativeFieldDateUpdated initiativeFieldDescription initiativeFieldHealth initiativeFieldId initiativeFieldInitiativeHealth initiativeFieldLabels initiativeFieldLeadTeam initiativeFieldOwner initiativeFieldPriority initiativeFieldProjects initiativeFieldStartDate initiativeFieldStatus initiativeFieldTargetDate initiativeFieldTeams initiativeGrouping initiativeGroupingLabelGroupId initiativesViewOrdering issueGrouping issueGroupingLabelGroupId issueNesting issueSubGrouping issueSubGroupingLabelGroupId layout memberFieldJoined memberFieldStatus memberFieldTeams openInSplitView projectCustomerNeedsShowCompletedIssuesLast projectCustomerNeedsShowImportantFirst projectCustomerNeedsViewGrouping projectCustomerNeedsViewOrdering projectFieldActivity projectFieldCustomerCount projectFieldCustomerRevenue projectFieldDateCompleted projectFieldDateCreated projectFieldDateUpdated projectFieldDescription projectFieldDescriptionBoard projectFieldHealth projectFieldHealthTimeline projectFieldId projectFieldInitiatives projectFieldIssues projectFieldLabels projectFieldLead projectFieldLeadTimeline projectFieldMembers projectFieldMembersBoard projectFieldMembersList projectFieldMembersTimeline projectFieldMilestone projectFieldMilestoneTimeline projectFieldPredictions projectFieldPredictionsTimeline projectFieldPriority projectFieldRelations projectFieldRelationsTimeline projectFieldRoadmaps projectFieldRoadmapsBoard projectFieldRoadmapsList projectFieldRoadmapsTimeline projectFieldRolloutStage projectFieldStartDate projectFieldStatus projectFieldStatusTimeline projectFieldTargetDate projectFieldTeams projectFieldTeamsBoard projectFieldTeamsList projectFieldTeamsTimeline projectGrouping projectGroupingDateResolution projectGroupingLabelGroupId projectLayout projectShowEmptyGroups projectShowEmptyGroupsBoard projectShowEmptyGroupsList projectShowEmptyGroupsTimeline projectShowEmptySubGroups projectShowEmptySubGroupsBoard projectShowEmptySubGroupsList projectShowEmptySubGroupsTimeline projectSubGrouping projectSubGroupingLabelGroupId projectViewOrdering releasePipelineFieldLatestRelease releasePipelineFieldReleases releasePipelineFieldTeams releasePipelineFieldType releasePipelineGrouping releasePipelinesViewOrdering reviewFieldAgentActivity reviewFieldAvatar reviewFieldChecks reviewFieldGithubTeam reviewFieldIdentifier reviewFieldLabels reviewFieldOpenedAt reviewFieldPreviewLinks reviewFieldQuickToReview reviewFieldRepository reviewFieldReviewers reviewFieldRisk reviewFieldSla reviewFieldStatusDetails reviewGrouping reviewViewOrdering scheduledPipelineReleaseFieldCompletion scheduledPipelineReleaseFieldDescription scheduledPipelineReleaseFieldReleaseDate scheduledPipelineReleaseFieldReleaseNote scheduledPipelineReleaseFieldVersion scheduledPipelineReleasesViewGrouping scheduledPipelineReleasesViewOrdering searchResultType searchViewOrdering showArchivedItems showCompletedAgentSessions showCompletedIssues showCompletedProjects showCompletedReviews showDraftReviews showEmptyGroups showEmptyGroupsBoard showEmptyGroupsList showEmptySubGroups showEmptySubGroupsBoard showEmptySubGroupsList showNestedInitiatives showOnlyLeadTeamProjects showOnlySnoozedItems showParents showReadItems showSnoozedItems showSubInitiativeProjects showSubIssues showSubTeamIssues showSubTeamProjects showSupervisedIssues showTeamInitiatives showTeamReviews showTriageIssues showUnreadItemsFirst teamFieldCycle teamFieldDateCreated teamFieldDateUpdated teamFieldIdentifier teamFieldMembers teamFieldMembership teamFieldOwner teamFieldProjects teamViewOrdering timelineChronologyShowCycleTeamIds timelineChronologyShowWeekNumbers timelineShowProjectsAside timelineZoomScale triageViewOrdering viewOrdering viewOrderingDirection workspaceMembersViewOrdering } type updatedAt viewType } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ViewPreferencesCreateInput',
					description: 'The ViewPreferences object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ViewPreferencesPayload' },
	}),
	'viewPreferences.delete': () => ({
		id: 'viewPreferences.delete',
		kind: 'mutation',
		field: 'viewPreferencesDelete',
		document:
			'mutation ViewPreferencesDelete($id: String!) { viewPreferencesDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the ViewPreferences to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'viewPreferences.getForUser': () => ({
		id: 'viewPreferences.getForUser',
		kind: 'query',
		field: 'userViewPreferences',
		document:
			'query ViewPreferencesGetForUser($viewType: ViewType!) { userViewPreferences(viewType: $viewType) { archivedAt createdAt id preferences { automationFieldLastExecuted automationFieldStats automationFieldTeam automationFieldTrigger automationGrouping automationOrdering automationRunHistoryGroupNoChanges automationRunHistoryShowChangeCount automationRunHistoryShowDuration automationRunHistoryShowInitiativeIdentifier automationRunHistoryShowIssueIdentifier automationRunHistoryShowProjectIdentifier automationShowDescendants automationShowDisabled automationShowTemplates automationStatsPeriod closedIssuesOrderedByRecency columnOrderBoard columnOrderList continuousPipelineReleaseFieldReleaseDate continuousPipelineReleaseFieldReleaseNote continuousPipelineReleaseFieldVersion continuousPipelineReleasesViewGrouping customViewFieldDateCreated customViewFieldDateUpdated customViewFieldOwner customViewFieldVisibility customViewsOrdering customerFieldDomains customerFieldOwner customerFieldRequestCount customerFieldRevenue customerFieldSize customerFieldSource customerFieldStatus customerFieldTier customerPageNeedsFieldIssueIdentifier customerPageNeedsFieldIssuePriority customerPageNeedsFieldIssueStatus customerPageNeedsFieldIssueTargetDueDate customerPageNeedsShowCompletedIssuesAndProjects customerPageNeedsShowImportantFirst customerPageNeedsViewGrouping customerPageNeedsViewOrdering customersViewOrdering dashboardFieldDateCreated dashboardFieldDateUpdated dashboardFieldOwner dashboardsOrdering documentFieldCreator documentFieldDateCreated documentFieldDateUpdated documentFieldOwner documentFieldParent embeddedCustomerNeedsShowImportantFirst embeddedCustomerNeedsViewOrdering fieldAssignee fieldCustomerCount fieldCustomerRevenue fieldCycle fieldDateArchived fieldDateCreated fieldDateMyActivity fieldDateUpdated fieldDueDate fieldEstimate fieldId fieldLabels fieldLinkCount fieldMilestone fieldPreviewLinks fieldPriority fieldProject fieldPullRequests fieldRelease fieldSentryIssues fieldSla fieldStatus fieldTimeInCurrentStatus fieldUserPresence groupOrderingMode hiddenColumns hiddenGroupsList hiddenRows inboxViewGrouping inboxViewOrdering initiativeFieldActivity initiativeFieldDateCompleted initiativeFieldDateCreated initiativeFieldDateUpdated initiativeFieldDescription initiativeFieldHealth initiativeFieldId initiativeFieldInitiativeHealth initiativeFieldLabels initiativeFieldLeadTeam initiativeFieldOwner initiativeFieldPriority initiativeFieldProjects initiativeFieldStartDate initiativeFieldStatus initiativeFieldTargetDate initiativeFieldTeams initiativeGrouping initiativeGroupingLabelGroupId initiativesViewOrdering issueGrouping issueGroupingLabelGroupId issueNesting issueSubGrouping issueSubGroupingLabelGroupId layout memberFieldJoined memberFieldStatus memberFieldTeams openInSplitView projectCustomerNeedsShowCompletedIssuesLast projectCustomerNeedsShowImportantFirst projectCustomerNeedsViewGrouping projectCustomerNeedsViewOrdering projectFieldActivity projectFieldCustomerCount projectFieldCustomerRevenue projectFieldDateCompleted projectFieldDateCreated projectFieldDateUpdated projectFieldDescription projectFieldDescriptionBoard projectFieldHealth projectFieldHealthTimeline projectFieldId projectFieldInitiatives projectFieldIssues projectFieldLabels projectFieldLead projectFieldLeadTimeline projectFieldMembers projectFieldMembersBoard projectFieldMembersList projectFieldMembersTimeline projectFieldMilestone projectFieldMilestoneTimeline projectFieldPredictions projectFieldPredictionsTimeline projectFieldPriority projectFieldRelations projectFieldRelationsTimeline projectFieldRoadmaps projectFieldRoadmapsBoard projectFieldRoadmapsList projectFieldRoadmapsTimeline projectFieldRolloutStage projectFieldStartDate projectFieldStatus projectFieldStatusTimeline projectFieldTargetDate projectFieldTeams projectFieldTeamsBoard projectFieldTeamsList projectFieldTeamsTimeline projectGrouping projectGroupingDateResolution projectGroupingLabelGroupId projectLayout projectShowEmptyGroups projectShowEmptyGroupsBoard projectShowEmptyGroupsList projectShowEmptyGroupsTimeline projectShowEmptySubGroups projectShowEmptySubGroupsBoard projectShowEmptySubGroupsList projectShowEmptySubGroupsTimeline projectSubGrouping projectSubGroupingLabelGroupId projectViewOrdering releasePipelineFieldLatestRelease releasePipelineFieldReleases releasePipelineFieldTeams releasePipelineFieldType releasePipelineGrouping releasePipelinesViewOrdering reviewFieldAgentActivity reviewFieldAvatar reviewFieldChecks reviewFieldGithubTeam reviewFieldIdentifier reviewFieldLabels reviewFieldOpenedAt reviewFieldPreviewLinks reviewFieldQuickToReview reviewFieldRepository reviewFieldReviewers reviewFieldRisk reviewFieldSla reviewFieldStatusDetails reviewGrouping reviewViewOrdering scheduledPipelineReleaseFieldCompletion scheduledPipelineReleaseFieldDescription scheduledPipelineReleaseFieldReleaseDate scheduledPipelineReleaseFieldReleaseNote scheduledPipelineReleaseFieldVersion scheduledPipelineReleasesViewGrouping scheduledPipelineReleasesViewOrdering searchResultType searchViewOrdering showArchivedItems showCompletedAgentSessions showCompletedIssues showCompletedProjects showCompletedReviews showDraftReviews showEmptyGroups showEmptyGroupsBoard showEmptyGroupsList showEmptySubGroups showEmptySubGroupsBoard showEmptySubGroupsList showNestedInitiatives showOnlyLeadTeamProjects showOnlySnoozedItems showParents showReadItems showSnoozedItems showSubInitiativeProjects showSubIssues showSubTeamIssues showSubTeamProjects showSupervisedIssues showTeamInitiatives showTeamReviews showTriageIssues showUnreadItemsFirst teamFieldCycle teamFieldDateCreated teamFieldDateUpdated teamFieldIdentifier teamFieldMembers teamFieldMembership teamFieldOwner teamFieldProjects teamViewOrdering timelineChronologyShowCycleTeamIds timelineChronologyShowWeekNumbers timelineShowProjectsAside timelineZoomScale triageViewOrdering viewOrdering viewOrderingDirection workspaceMembersViewOrdering } type updatedAt viewType } }',
		input: {
			type: 'object',
			properties: {
				viewType: {
					$ref: 'ViewType',
					description: 'The view type the preferences are associated with.',
				},
			},
			additionalProperties: false,
			required: ['viewType'],
		},
		output: { anyOf: [{ $ref: 'ViewPreferences' }, { type: 'null' }] },
	}),
	'viewPreferences.update': () => ({
		id: 'viewPreferences.update',
		kind: 'mutation',
		field: 'viewPreferencesUpdate',
		document:
			'mutation ViewPreferencesUpdate($id: String!, $input: ViewPreferencesUpdateInput!) { viewPreferencesUpdate(id: $id, input: $input) { lastSyncId success viewPreferences { archivedAt createdAt id preferences { automationFieldLastExecuted automationFieldStats automationFieldTeam automationFieldTrigger automationGrouping automationOrdering automationRunHistoryGroupNoChanges automationRunHistoryShowChangeCount automationRunHistoryShowDuration automationRunHistoryShowInitiativeIdentifier automationRunHistoryShowIssueIdentifier automationRunHistoryShowProjectIdentifier automationShowDescendants automationShowDisabled automationShowTemplates automationStatsPeriod closedIssuesOrderedByRecency columnOrderBoard columnOrderList continuousPipelineReleaseFieldReleaseDate continuousPipelineReleaseFieldReleaseNote continuousPipelineReleaseFieldVersion continuousPipelineReleasesViewGrouping customViewFieldDateCreated customViewFieldDateUpdated customViewFieldOwner customViewFieldVisibility customViewsOrdering customerFieldDomains customerFieldOwner customerFieldRequestCount customerFieldRevenue customerFieldSize customerFieldSource customerFieldStatus customerFieldTier customerPageNeedsFieldIssueIdentifier customerPageNeedsFieldIssuePriority customerPageNeedsFieldIssueStatus customerPageNeedsFieldIssueTargetDueDate customerPageNeedsShowCompletedIssuesAndProjects customerPageNeedsShowImportantFirst customerPageNeedsViewGrouping customerPageNeedsViewOrdering customersViewOrdering dashboardFieldDateCreated dashboardFieldDateUpdated dashboardFieldOwner dashboardsOrdering documentFieldCreator documentFieldDateCreated documentFieldDateUpdated documentFieldOwner documentFieldParent embeddedCustomerNeedsShowImportantFirst embeddedCustomerNeedsViewOrdering fieldAssignee fieldCustomerCount fieldCustomerRevenue fieldCycle fieldDateArchived fieldDateCreated fieldDateMyActivity fieldDateUpdated fieldDueDate fieldEstimate fieldId fieldLabels fieldLinkCount fieldMilestone fieldPreviewLinks fieldPriority fieldProject fieldPullRequests fieldRelease fieldSentryIssues fieldSla fieldStatus fieldTimeInCurrentStatus fieldUserPresence groupOrderingMode hiddenColumns hiddenGroupsList hiddenRows inboxViewGrouping inboxViewOrdering initiativeFieldActivity initiativeFieldDateCompleted initiativeFieldDateCreated initiativeFieldDateUpdated initiativeFieldDescription initiativeFieldHealth initiativeFieldId initiativeFieldInitiativeHealth initiativeFieldLabels initiativeFieldLeadTeam initiativeFieldOwner initiativeFieldPriority initiativeFieldProjects initiativeFieldStartDate initiativeFieldStatus initiativeFieldTargetDate initiativeFieldTeams initiativeGrouping initiativeGroupingLabelGroupId initiativesViewOrdering issueGrouping issueGroupingLabelGroupId issueNesting issueSubGrouping issueSubGroupingLabelGroupId layout memberFieldJoined memberFieldStatus memberFieldTeams openInSplitView projectCustomerNeedsShowCompletedIssuesLast projectCustomerNeedsShowImportantFirst projectCustomerNeedsViewGrouping projectCustomerNeedsViewOrdering projectFieldActivity projectFieldCustomerCount projectFieldCustomerRevenue projectFieldDateCompleted projectFieldDateCreated projectFieldDateUpdated projectFieldDescription projectFieldDescriptionBoard projectFieldHealth projectFieldHealthTimeline projectFieldId projectFieldInitiatives projectFieldIssues projectFieldLabels projectFieldLead projectFieldLeadTimeline projectFieldMembers projectFieldMembersBoard projectFieldMembersList projectFieldMembersTimeline projectFieldMilestone projectFieldMilestoneTimeline projectFieldPredictions projectFieldPredictionsTimeline projectFieldPriority projectFieldRelations projectFieldRelationsTimeline projectFieldRoadmaps projectFieldRoadmapsBoard projectFieldRoadmapsList projectFieldRoadmapsTimeline projectFieldRolloutStage projectFieldStartDate projectFieldStatus projectFieldStatusTimeline projectFieldTargetDate projectFieldTeams projectFieldTeamsBoard projectFieldTeamsList projectFieldTeamsTimeline projectGrouping projectGroupingDateResolution projectGroupingLabelGroupId projectLayout projectShowEmptyGroups projectShowEmptyGroupsBoard projectShowEmptyGroupsList projectShowEmptyGroupsTimeline projectShowEmptySubGroups projectShowEmptySubGroupsBoard projectShowEmptySubGroupsList projectShowEmptySubGroupsTimeline projectSubGrouping projectSubGroupingLabelGroupId projectViewOrdering releasePipelineFieldLatestRelease releasePipelineFieldReleases releasePipelineFieldTeams releasePipelineFieldType releasePipelineGrouping releasePipelinesViewOrdering reviewFieldAgentActivity reviewFieldAvatar reviewFieldChecks reviewFieldGithubTeam reviewFieldIdentifier reviewFieldLabels reviewFieldOpenedAt reviewFieldPreviewLinks reviewFieldQuickToReview reviewFieldRepository reviewFieldReviewers reviewFieldRisk reviewFieldSla reviewFieldStatusDetails reviewGrouping reviewViewOrdering scheduledPipelineReleaseFieldCompletion scheduledPipelineReleaseFieldDescription scheduledPipelineReleaseFieldReleaseDate scheduledPipelineReleaseFieldReleaseNote scheduledPipelineReleaseFieldVersion scheduledPipelineReleasesViewGrouping scheduledPipelineReleasesViewOrdering searchResultType searchViewOrdering showArchivedItems showCompletedAgentSessions showCompletedIssues showCompletedProjects showCompletedReviews showDraftReviews showEmptyGroups showEmptyGroupsBoard showEmptyGroupsList showEmptySubGroups showEmptySubGroupsBoard showEmptySubGroupsList showNestedInitiatives showOnlyLeadTeamProjects showOnlySnoozedItems showParents showReadItems showSnoozedItems showSubInitiativeProjects showSubIssues showSubTeamIssues showSubTeamProjects showSupervisedIssues showTeamInitiatives showTeamReviews showTriageIssues showUnreadItemsFirst teamFieldCycle teamFieldDateCreated teamFieldDateUpdated teamFieldIdentifier teamFieldMembers teamFieldMembership teamFieldOwner teamFieldProjects teamViewOrdering timelineChronologyShowCycleTeamIds timelineChronologyShowWeekNumbers timelineShowProjectsAside timelineZoomScale triageViewOrdering viewOrdering viewOrderingDirection workspaceMembersViewOrdering } type updatedAt viewType } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the ViewPreferences object.',
				},
				input: {
					$ref: 'ViewPreferencesUpdateInput',
					description: 'The properties of the view preferences.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ViewPreferencesPayload' },
	}),
	'webhooks.create': () => ({
		id: 'webhooks.create',
		kind: 'mutation',
		field: 'webhookCreate',
		document:
			'mutation WebhooksCreate($input: WebhookCreateInput!) { webhookCreate(input: $input) { lastSyncId success webhook { allPublicTeams archivedAt createdAt creator { id name title } enabled failures { id } id label resourceTypes secret team { id key name } updatedAt url } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'WebhookCreateInput',
					description: 'The webhook object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'WebhookPayload' },
	}),
	'webhooks.delete': () => ({
		id: 'webhooks.delete',
		kind: 'mutation',
		field: 'webhookDelete',
		document:
			'mutation WebhooksDelete($id: String!) { webhookDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the Webhook to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'webhooks.get': () => ({
		id: 'webhooks.get',
		kind: 'query',
		field: 'webhook',
		document:
			'query WebhooksGet($id: String!) { webhook(id: $id) { allPublicTeams archivedAt createdAt creator { id name title } enabled failures { id } id label resourceTypes secret team { id key name } updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the webhook to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Webhook' },
	}),
	'webhooks.list': () => ({
		id: 'webhooks.list',
		kind: 'query',
		field: 'webhooks',
		document:
			'query WebhooksList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { webhooks(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { allPublicTeams archivedAt createdAt creator { id name title } enabled failures { id } id label resourceTypes secret team { id key name } updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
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
		output: { $ref: 'WebhookConnection' },
	}),
	'webhooks.rotateSecret': () => ({
		id: 'webhooks.rotateSecret',
		kind: 'mutation',
		field: 'webhookRotateSecret',
		document:
			'mutation WebhooksRotateSecret($id: String!) { webhookRotateSecret(id: $id) { lastSyncId secret success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the Webhook to rotate the secret for.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'WebhookRotateSecretPayload' },
	}),
	'webhooks.update': () => ({
		id: 'webhooks.update',
		kind: 'mutation',
		field: 'webhookUpdate',
		document:
			'mutation WebhooksUpdate($id: String!, $input: WebhookUpdateInput!) { webhookUpdate(id: $id, input: $input) { lastSyncId success webhook { allPublicTeams archivedAt createdAt creator { id name title } enabled failures { id } id label resourceTypes secret team { id key name } updatedAt url } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The identifier of the Webhook.' },
				input: {
					$ref: 'WebhookUpdateInput',
					description: 'The properties of the Webhook.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'WebhookPayload' },
	}),
	'workflowStates.archive': () => ({
		id: 'workflowStates.archive',
		kind: 'mutation',
		field: 'workflowStateArchive',
		document:
			'mutation WorkflowStatesArchive($id: String!) { workflowStateArchive(id: $id) { entity { archivedAt color createdAt description id inheritedFrom { id name } name position team { id key name } type updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the state to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'WorkflowStateArchivePayload' },
	}),
	'workflowStates.create': () => ({
		id: 'workflowStates.create',
		kind: 'mutation',
		field: 'workflowStateCreate',
		document:
			'mutation WorkflowStatesCreate($input: WorkflowStateCreateInput!) { workflowStateCreate(input: $input) { lastSyncId success workflowState { archivedAt color createdAt description id inheritedFrom { id name } name position team { id key name } type updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'WorkflowStateCreateInput',
					description: 'The state to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'WorkflowStatePayload' },
	}),
	'workflowStates.get': () => ({
		id: 'workflowStates.get',
		kind: 'query',
		field: 'workflowState',
		document:
			'query WorkflowStatesGet($id: String!) { workflowState(id: $id) { archivedAt color createdAt description id inheritedFrom { id name } name position team { id key name } type updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the workflow state to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'WorkflowState' },
	}),
	'workflowStates.update': () => ({
		id: 'workflowStates.update',
		kind: 'mutation',
		field: 'workflowStateUpdate',
		document:
			'mutation WorkflowStatesUpdate($id: String!, $input: WorkflowStateUpdateInput!) { workflowStateUpdate(id: $id, input: $input) { lastSyncId success workflowState { archivedAt color createdAt description id inheritedFrom { id name } name position team { id key name } type updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the state to update.',
				},
				input: {
					$ref: 'WorkflowStateUpdateInput',
					description: 'A partial state object to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'WorkflowStatePayload' },
	}),
};
