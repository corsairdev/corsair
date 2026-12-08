// Generated from Hive's OpenAPI spec (https://developers.hive.com/reference/introduction,
// fetched 2026-12-08); hive-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type HiveJsonValue =
	| null
	| boolean
	| number
	| string
	| HiveJsonValue[]
	| { [key: string]: HiveJsonValue | undefined };

export const HIVE_OPERATION_IDS = [
	'actions.actionHistory.list',
	'actions.applyTemplate',
	'actions.attachments.create',
	'actions.attachments.get',
	'actions.attachments.list',
	'actions.comments.create',
	'actions.comments.list',
	'actions.create',
	'actions.delete',
	'actions.get',
	'actions.subactions.list',
	'actions.update',
	'actions.updateMany',
	'agileSprints.get',
	'appWorkflows.trigger',
	'dashboardWidgetExportJobs.get',
	'dashboardWidgets.data.get',
	'dashboardWidgets.export',
	'dashboardWidgets.listExport',
	'formSubmissions.list',
	'messages.create',
	'projectStatuses.create',
	'projectStatuses.get',
	'projects.copy',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.projectCustomField.create',
	'projects.projectCustomField.delete',
	'projects.projectCustomField.update',
	'projects.update',
	'projects.users.list',
	'resourceAssignments.create',
	'resourceAssignments.delete',
	'resourceAssignments.get',
	'resourceAssignments.update',
	'teams.create',
	'teams.delete',
	'teams.members.create',
	'teams.members.delete',
	'teams.update',
	'users.get',
	'users.list',
	'users.update',
	'webhooks.create',
	'webhooks.delete',
	'workflows.trigger',
	'workspaces.actions.list',
	'workspaces.actions.search',
	'workspaces.activityFeeds.create',
	'workspaces.agileSprints.list',
	'workspaces.customFields.create',
	'workspaces.customFields.get',
	'workspaces.customFields.list',
	'workspaces.customTags.create',
	'workspaces.customTags.delete',
	'workspaces.customTags.get',
	'workspaces.customTags.list',
	'workspaces.customTags.update',
	'workspaces.externalUsers.list',
	'workspaces.groups.list',
	'workspaces.labels.create',
	'workspaces.labels.delete',
	'workspaces.labels.get',
	'workspaces.labels.list',
	'workspaces.labels.update',
	'workspaces.list',
	'workspaces.projectStatuses.list',
	'workspaces.projects.list',
	'workspaces.projectsProjectTags.get',
	'workspaces.projectsProjectTags.list',
	'workspaces.projectsProjectTags.update',
	'workspaces.removedUsers.list',
	'workspaces.resourceAssignments.list',
	'workspaces.roleTags.create',
	'workspaces.roleTags.delete',
	'workspaces.roleTags.list',
	'workspaces.roleTags.update',
	'workspaces.tables.list',
	'workspaces.tablesRecords.create',
	'workspaces.tablesRecords.delete',
	'workspaces.tablesRecords.get',
	'workspaces.tablesRecords.list',
	'workspaces.tablesRecords.update',
	'workspaces.teams.list',
	'workspaces.userSettings.get',
	'workspaces.userSettings.update',
	'workspaces.users.create',
	'workspaces.users.delete',
	'workspaces.users.list',
	'workspaces.usersRoleTags.get',
	'workspaces.usersRoleTags.update',
	'workspaces.usersUserTags.get',
	'workspaces.usersUserTags.list',
	'workspaces.usersUserTags.update',
	'workspaces.versionedFiles.list',
	'workspaces.workflows.list',
] as const;

export type HiveOperationId = (typeof HIVE_OPERATION_IDS)[number];

export type HivePatchActionsActionUpdateInput = {
	_id: string;
	status?: string;
	title?: string;
	projectId?: string;
	assignees?: Array<string>;
	labels?: Array<string>;
	description?: string;
	urgent?: boolean;
	privacy?: string;
	checked?: boolean;
	scheduledDate?: string;
	deadline?: string;
	parent?: string;
	customFields?: Array<Record<string, HiveJsonValue>>;
	shiftSubactionsDeadline?: boolean;
	archived?: boolean;
	phaseId?: string;
	phaseName?: string;
	followingUserIds?: Array<string>;
	agileStoryPoints?: number;
	agileSprintId?: string;
	milestone?: boolean;
	restrictExternalAccess?: boolean;
};

/** Canonical project layout. For example: status for Status view, team for Assignee view, label for Label view, list for List view, and table for Table view. Host markers and application-only layouts are not supported. */
export type HivePostProjects1ViewLayoutInput =
	| 'myActionsList'
	| 'myActionsKanban'
	| 'myApprovalsList'
	| 'myListSnoozed'
	| 'myListAssignedByMe'
	| 'myListFollowing'
	| 'myListCompleted'
	| 'list'
	| 'status'
	| 'team'
	| 'calendar'
	| 'label'
	| 'gantt'
	| 'table'
	| 'timeline'
	| 'matrix'
	| 'goalsList'
	| 'diagram';

export type HiveDeleteActionsActionid1MessageResponse = {
	message?: string | null;
};

export type HiveDeleteProjectsProjectid1MessageResponse = {
	message?: string | null;
};

export type HiveDeleteProjectsProjectidProjectCustomFieldFieldid1MessageResponse =
	{
		message?: string | null;
	};

export type HiveDeleteResourceAssignmentsResourceassignmentid1MessageResponse =
	{
		message?: string | null;
	};

export type HiveDeleteWebhooksWebhookid1MessageResponse = {
	message?: string | null;
};

export type HiveDeleteWorkspacesWorkspaceidCustomTagsCustomtagid1MessageResponse =
	{
		message?: string | null;
	};

export type HiveDeleteWorkspacesWorkspaceidLabelsLabelid1MessageResponse = {
	message?: string | null;
};

export type HiveDeleteWorkspacesWorkspaceidRoleTagsRoletagid1MessageResponse = {
	message?: string | null;
};

export type HiveGetActionsActionidActionHistory1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetActionsActionidActionHistory1PageInfo | null;
};

export type HiveGetActionsActionidActionHistory1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetActionsActionidAttachments1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetActionsActionidAttachments1PageInfo | null;
};

export type HiveGetActionsActionidAttachments1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetActionsActionidComments1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetActionsActionidComments1PageInfo | null;
};

export type HiveGetActionsActionidComments1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetActionsActionidSubactions1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetActionsActionidSubactions1PageInfo | null;
};

export type HiveGetActionsActionidSubactions1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetFormSubmissionsFormidConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetFormSubmissionsFormidPageInfo | null;
};

export type HiveGetFormSubmissionsFormidPageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetResourceAssignmentsResourceassignmentid1ResourceAssignmentEnvelope =
	{
		message?: string | null;
		resourceAssignment?: Record<string, HiveJsonValue> | null;
	};

export type HiveGetWorkspaces1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspaces1PageInfo | null;
};

export type HiveGetWorkspaces1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidActions1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidActions1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidActions1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidAgileSprints1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidAgileSprints1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidAgileSprints1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidCustomFields1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidCustomFields1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidCustomFields1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidExternalUsersConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidExternalUsersPageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidExternalUsersPageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidGroups1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidGroups1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidGroups1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidLabels1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidLabels1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidLabels1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidProjectStatuses1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidProjectStatuses1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidProjectStatuses1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidProjects1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidProjects1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidProjects1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidRemovedUsersConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidRemovedUsersPageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidRemovedUsersPageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidResourceAssignments1ConnectionResponse =
	{
		edges?: Array<{
			cursor?: string | null;
			node?: Record<string, HiveJsonValue> | null;
		}> | null;
		pageInfo?: HiveGetWorkspacesWorkspaceidResourceAssignments1PageInfo | null;
	};

export type HiveGetWorkspacesWorkspaceidResourceAssignments1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidTablesConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidTablesPageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidTablesPageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidTablesTableidRecordsConnectionResponse =
	{
		edges?: Array<{
			cursor?: string | null;
			node?: Record<string, HiveJsonValue> | null;
		}> | null;
		pageInfo?: HiveGetWorkspacesWorkspaceidTablesTableidRecordsPageInfo | null;
	};

export type HiveGetWorkspacesWorkspaceidTablesTableidRecordsPageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidTeams1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidTeams1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidTeams1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidUsers1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidUsers1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidUsers1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidVersionedFiles1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidVersionedFiles1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidVersionedFiles1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveGetWorkspacesWorkspaceidWorkflows1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveGetWorkspacesWorkspaceidWorkflows1PageInfo | null;
};

export type HiveGetWorkspacesWorkspaceidWorkflows1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HiveListusers1ConnectionResponse = {
	edges?: Array<{
		cursor?: string | null;
		node?: Record<string, HiveJsonValue> | null;
	}> | null;
	pageInfo?: HiveListusers1PageInfo | null;
};

export type HiveListusers1PageInfo = {
	startCursor?: string | null;
	endCursor?: string | null;
	hasPreviousPage?: boolean | null;
	hasNextPage?: boolean | null;
	totalCount?: number | null;
};

export type HivePostResourceAssignments1ResourceAssignmentEnvelope = {
	message?: string | null;
	resourceAssignment?: Record<string, HiveJsonValue> | null;
};

export type HivePostWebhooks1WebhookCreateResponse = {
	message?: string | null;
	webhook?: Record<string, HiveJsonValue> | null;
};

export type HivePutResourceAssignmentsResourceassignmentid1ResourceAssignmentEnvelope =
	{
		message?: string | null;
		resourceAssignment?: Record<string, HiveJsonValue> | null;
	};

export type HiveOperationInputs = {
	'actions.actionHistory.list': {
		/** actionId identifier. */
		actionId: string;
		/** Number of results to return from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results to return from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, includes totalCount in pageInfo where supported. */
		total_count?: boolean;
		/** Sort expression in the form "field asc" or "field desc". Supported fields vary by endpoint. */
		sortBy?: string;
	};
	'actions.applyTemplate': {
		/** actionId identifier. */
		actionId: string;
		processId: string;
	};
	'actions.attachments.create': {
		/** actionId identifier. */
		actionId: string;
		url: string;
		filename?: string;
	};
	'actions.attachments.get': {
		/** actionId identifier. */
		actionId: string;
		/** attachmentId identifier. */
		attachmentId: string;
	};
	'actions.attachments.list': {
		/** actionId identifier. */
		actionId: string;
		/** Number of results to return from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results to return from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, includes totalCount in pageInfo where supported. */
		total_count?: boolean;
		/** Sort expression in the form "field asc" or "field desc". Supported fields vary by endpoint. */
		sortBy?: string;
	};
	'actions.comments.create': {
		/** actionId identifier. */
		actionId: string;
		body: string;
	};
	'actions.comments.list': {
		/** actionId identifier. */
		actionId: string;
		/** Number of results to return from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results to return from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, includes totalCount in pageInfo where supported. */
		total_count?: boolean;
		/** Sort expression in the form "field asc" or "field desc". Supported fields vary by endpoint. */
		sortBy?: string;
	};
	'actions.create': {
		title: string;
		workspace?: string;
		projectId?: string;
		description?: string;
		assignees?: Array<string>;
		/** Single assignee id, as sent by the Zapier integration. */
		assigned_to?: string;
		/** Hive user ID to record as the action creator. Set this to the original submitter's Hive user ID when creating an action with a shared integration API key. If omitted, the creator defaults to the authenticated user. This sets creator attribution; it does not authenticate as the submitter or… */
		createdBy?: string;
		/** ID of a section in the effective project. Use either this field or sectionName. */
		projectSectionId?: string;
		/** Exact section name in the effective project. Unknown or duplicate names are rejected. */
		sectionName?: string;
	};
	'actions.delete': {
		/** actionId identifier. */
		actionId: string;
	};
	'actions.get': {
		/** actionId identifier. */
		actionId: string;
	};
	'actions.subactions.list': {
		/** actionId identifier. */
		actionId: string;
		/** Number of results to return from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results to return from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, includes totalCount in pageInfo where supported. */
		total_count?: boolean;
		/** Sort expression in the form "field asc" or "field desc". Supported fields vary by endpoint. */
		sortBy?: string;
	};
	'actions.update': {
		/** actionId identifier. */
		actionId: string;
		projectId?: string | null;
		/** ID of a section in the effective project. Use either this field or sectionName. */
		projectSectionId?: string;
		/** Exact section name in the effective project. Unknown or duplicate names are rejected. */
		sectionName?: string;
		/** Opt in to removing old project hierarchy memberships on a project move without a section selector. */
		clearOldProjectSections?: boolean;
	};
	'actions.updateMany': {
		actions: Array<HivePatchActionsActionUpdateInput>;
		update_children?: boolean;
	};
	'agileSprints.get': {
		/** sprintId identifier. */
		sprintId: string;
	};
	'appWorkflows.trigger': {
		workspace: string;
		/** App workflow ID (appWorkflowId is accepted too). */
		appWorkflow?: string;
		payload?: Record<string, HiveJsonValue>;
		/** Workflow ID. Alternative to appWorkflow. */
		appWorkflowId?: string;
	};
	'dashboardWidgetExportJobs.get': {
		/** Export job ID. */
		jobId: string;
	};
	'dashboardWidgets.data.get': {
		/** widgetId identifier. */
		widgetId: string;
		/** Workspace ID that owns the widget. Required when user_filter_id is not supplied. */
		workspace_id?: string;
		/** Optional saved filter ID. If omitted, workspace_id is required. */
		user_filter_id?: string;
	};
	'dashboardWidgets.export': {
		/** widgetId identifier. */
		widgetId: string;
		/** Export detail level. */
		type?: 'default' | 'detailed';
		/** Export format. */
		format?: 'csv' | 'json';
	};
	'dashboardWidgets.listExport': {
		/** Dashboard widget ID. */
		widgetId: string;
	};
	'formSubmissions.list': {
		/** Form ID. */
		formId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor from a previous response for forward pagination. */
		after?: string;
		/** Cursor from a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Sort expression: field asc|desc. Supported fields depend on the endpoint. */
		sortBy?: string;
	};
	'messages.create': {
		workspace: string;
		/** Group ID. */
		containerId: string;
		/** Message HTML. */
		body: string;
		senderFirstName?: string;
		/** Public URL. */
		senderPicture?: string;
		color?: 'yellow' | 'purple' | 'green' | 'red' | 'gray';
	};
	'projectStatuses.create': {
		workspaceId: string;
		name: string;
		color: string;
	};
	'projectStatuses.get': {
		/** projectStatusId identifier. */
		projectStatusId: string;
	};
	'projects.copy': {
		projectId: string;
		name: string;
		startDate?: string;
		deadline?: string;
		copyActionStatuses?: boolean;
		copyAssignees?: boolean;
	};
	'projects.create': {
		layout?: HivePostProjects1ViewLayoutInput;
		/** Legacy initial view selector, also supported with copyFrom. Prefer layout. Existing viewType-only requests retain their behavior. These values are not interchangeable: listView maps to label, while list maps to list. */
		viewType?: string;
		/** Source project ID. Existing source tabs keep their layouts. When the source has no tabs, layout selects the initial default view, then viewType, then the source container layout. */
		copyFrom?: string;
	};
	'projects.delete': {
		/** projectId identifier. */
		projectId: string;
	};
	'projects.get': {
		/** projectId identifier. */
		projectId: string;
	};
	'projects.list': {
		/** Comma-separated field projection list. */
		fields?: string;
	};
	'projects.projectCustomField.create': {
		/** projectId identifier. */
		projectId: string;
		field: Record<string, HiveJsonValue>;
	};
	'projects.projectCustomField.delete': {
		/** projectId identifier. */
		projectId: string;
		/** fieldId identifier. */
		fieldId: string;
	};
	'projects.projectCustomField.update': {
		/** projectId identifier. */
		projectId: string;
		/** fieldId identifier. */
		fieldId: string;
		field: Record<string, HiveJsonValue>;
	};
	'projects.update': {
		/** projectId identifier. */
		projectId: string;
		name?: string;
	};
	'projects.users.list': {
		/** projectId identifier. */
		projectId: string;
	};
	'resourceAssignments.create': {
		workspace?: string;
		resourceId?: string;
		projectId?: string;
		startDate?: string;
		endDate?: string;
		allocationType?: string;
		assignmentType?: string;
		hoursPerDay?: number;
		fixedHours?: number;
		fixedDisplayType?: string;
		notes?: string;
	};
	'resourceAssignments.delete': {
		/** resourceAssignmentId identifier. */
		resourceAssignmentId: string;
	};
	'resourceAssignments.get': {
		/** resourceAssignmentId identifier. */
		resourceAssignmentId: string;
	};
	'resourceAssignments.update': {
		/** resourceAssignmentId identifier. */
		resourceAssignmentId: string;
		workspace?: string;
		resourceId?: string;
		projectId?: string;
		startDate?: string;
		endDate?: string;
		allocationType?: string;
		assignmentType?: string;
		hoursPerDay?: number;
		fixedHours?: number;
		fixedDisplayType?: string;
		notes?: string;
	};
	'teams.create': {
		name: string;
		workspace: string;
		members?: Array<string>;
	};
	'teams.delete': {
		/** Team ID. */
		teamId: string;
	};
	'teams.members.create': {
		/** Team ID. */
		teamId: string;
		members: Array<string>;
	};
	'teams.members.delete': {
		/** Team ID. */
		teamId: string;
		members: Array<string>;
	};
	'teams.update': {
		/** Team ID. */
		teamId: string;
		name?: string;
		members?: Array<string>;
	};
	'users.get': {
		/** User ID. */
		userId: string;
	};
	'users.list': {
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor from a previous response for forward pagination. */
		after?: string;
		/** Cursor from a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Sort expression: field asc|desc. Supported fields depend on the endpoint. */
		sortBy?: string;
		/** Return only the user with this main email address. */
		email?: string;
	};
	'users.update': {
		/** User ID. */
		userId: string;
		profile: {
			firstName?: string;
			lastName?: string;
			email?: string;
			photo?: string;
			phone?: string;
			managers?: Array<string>;
			firstDayOfWork?: string;
			lastDayOfWork?: string;
			utilizationTarget?: number;
			billRate?: number;
			costRate?: number;
			dateFormat?: string;
			startOfWeek?: string;
			language?: string;
			githubUsername?: string;
		};
	};
	'webhooks.create': {
		workspaceId: string;
		trigger: string;
		name?: string;
		projectIds?: Array<string>;
		formIds?: Array<string>;
		fields?: Array<string>;
		filters?: Record<string, HiveJsonValue>;
		operator?: string;
		url?: string;
		additionalHeaders?: Record<string, HiveJsonValue>;
	};
	'webhooks.delete': {
		/** webhookId identifier. */
		webhookId: string;
	};
	'workflows.trigger': {
		workspace: string;
		workflow: string;
		payload?: Record<string, HiveJsonValue>;
	};
	'workspaces.actions.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When present, include totalCount. This route treats any non-empty query-string value, including false, as enabled. */
		total_count?: boolean;
		/** Sort expression: field asc|desc. Allowed fields: _id, rank, description, workspace, deleted, deadline, parent, projectId, archived, modifiedAt, createdAt, priorityLevelId, checkedDate. */
		sortBy?: string;
		/** Optional project ID to restrict actions to one project. */
		projectId?: string;
		/** Optional lower deadline bound. Use date format 'yyyy-mm-dd'. */
		startDate?: string;
		/** Optional upper deadline bound. Use date format 'yyyy-mm-dd'. */
		endDate?: string;
		/** Filter by action status. */
		filterStatus?: string;
		/** Filter by parent action ID. */
		filterParent?: string;
		/** Filter by archived state. */
		filterArchived?: boolean;
		/** Filter by milestone flag. */
		filterMilestone?: boolean;
		/** Filter by root action ID. */
		filterRoot?: string;
		/** Filter by recurring action ID. */
		filterRecurringId?: string;
		/** Filter by team assignee ID. */
		filterTeamAssignee?: string;
		/** Filter by placeholder assignee ID. */
		filterPlaceholderAssignees?: string;
		/** Filter by priority level ID. */
		filterPriorityLevelId?: string;
		/** Filter by following user ID. */
		filterFollowingUserIds?: string;
		/** Filter by custom field value. Formula fields are not supported. */
		customFieldFilters?: { [key: string]: string };
	};
	'workspaces.actions.search': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Search text. Required. */
		searchTerm: string;
		/** Optional project ID to restrict search. */
		projectId?: string;
		/** Optional lower date bound. Use date format 'yyyy-mm-dd'. */
		startDate?: string;
		/** Optional upper date bound. Use date format 'yyyy-mm-dd'. */
		endDate?: string;
		/** Maximum results, clamped between 1 and 200. Defaults to 20. */
		limit?: number;
		/** Number of results to skip. Defaults to 0. */
		skip?: number;
		/** Search sort type. Supported values: modifiedAt, urgency, deadline, priority. Defaults to modifiedAt. */
		sortBy?: 'modifiedAt' | 'urgency' | 'deadline' | 'priority';
		/** Filter by label. */
		filterLabel?: string;
		/** Filter by assignee. */
		filterAssignee?: string;
		/** Filter by placeholder assignee. */
		filterPlaceholderAssignee?: string;
		/** Filter by team. */
		filterTeam?: string;
		/** Filter by status. */
		filterStatus?: string;
		/** Include archived results when true. */
		filterArchived?: boolean;
	};
	'workspaces.activityFeeds.create': {
		/** workspaceId identifier. */
		workspaceId: string;
		type: string;
		bucket: string;
		attachedItemType: 'action' | 'project';
		attachedItemId?: string;
		body?: string;
		title?: string;
	};
	'workspaces.agileSprints.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When present, include totalCount. This route treats any non-empty query-string value, including false, as enabled. */
		total_count?: boolean;
		/** Filter by one or more sprint IDs. */
		filterSprintIds?: string;
	};
	'workspaces.customFields.create': {
		/** workspaceId identifier. */
		workspaceId: string;
		label: string;
		type: string;
		itemType: string;
		defaultValue?: HiveJsonValue;
		dropdownValues?: Array<string>;
		allowMultiSelect?: boolean;
		onlyAdminEditable?: boolean;
	};
	'workspaces.customFields.get': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** customfieldId identifier. */
		customfieldId: string;
	};
	'workspaces.customFields.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Sort expression. Supported fields: rank, createdAt, modifiedAt, label. */
		sortBy?: string;
		/** Filter by exact custom field label. */
		filterLabel?: string;
	};
	'workspaces.customTags.create': {
		/** workspaceId identifier. */
		workspaceId: string;
		name: string;
		type: string;
		isMulti?: boolean;
		options?: Array<string>;
	};
	'workspaces.customTags.delete': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** customTagId identifier. */
		customTagId: string;
	};
	'workspaces.customTags.get': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** customTagId identifier. */
		customTagId: string;
	};
	'workspaces.customTags.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Optional custom tag type filter: user or project. */
		type?: string;
	};
	'workspaces.customTags.update': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** customTagId identifier. */
		customTagId: string;
		name?: string;
		isMulti?: boolean;
		options?: Array<string>;
	};
	'workspaces.externalUsers.list': {
		/** Workspace ID. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor from a previous response for forward pagination. */
		after?: string;
		/** Cursor from a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Sort expression: field asc|desc. Supported fields depend on the endpoint. */
		sortBy?: string;
	};
	'workspaces.groups.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Supported fields: createdAt, modifiedAt. */
		sortBy?: string;
	};
	'workspaces.labels.create': {
		/** workspaceId identifier. */
		workspaceId: string;
		name: string;
		/** Hex color such as #3390dc. */
		color: string;
		parent?: string;
	};
	'workspaces.labels.delete': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** labelId identifier. */
		labelId: string;
	};
	'workspaces.labels.get': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** labelId identifier. */
		labelId: string;
	};
	'workspaces.labels.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** Supported fields: name, createdAt. Direction: asc or desc. */
		sortBy?: string;
	};
	'workspaces.labels.update': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** labelId identifier. */
		labelId: string;
		name?: string;
		color?: string;
		parent?: string;
	};
	'workspaces.list': {
		/** Number of results to return from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results to return from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, includes totalCount in pageInfo where supported. */
		total_count?: boolean;
		/** Sort expression in the form "field asc" or "field desc". Supported fields vary by endpoint. */
		sortBy?: string;
	};
	'workspaces.projectStatuses.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
	};
	'workspaces.projects.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Sort expression: field asc|desc. Common fields: createdAt, modifiedAt, rank. */
		sortBy?: string;
		/** Filter by archived state. V2 includes archived projects by default unless filtered. */
		filterArchived?: boolean;
		/** Filter by parent project ID. */
		filterParentProject?: string;
	};
	'workspaces.projectsProjectTags.get': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** projectId identifier. */
		projectId: string;
		/** projectTagId identifier. */
		projectTagId: string;
	};
	'workspaces.projectsProjectTags.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** projectId identifier. */
		projectId: string;
	};
	'workspaces.projectsProjectTags.update': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** projectId identifier. */
		projectId: string;
		/** projectTagId identifier. */
		projectTagId: string;
		selectedOptions?: Array<string>;
	};
	'workspaces.removedUsers.list': {
		/** Workspace ID. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor from a previous response for forward pagination. */
		after?: string;
		/** Cursor from a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Sort expression: field asc|desc. Supported fields depend on the endpoint. */
		sortBy?: string;
	};
	'workspaces.resourceAssignments.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** Filter by resource ID. */
		filterResourceId?: string;
		/** Filter by exact start date. */
		filterStartDate?: string;
		/** Filter by exact end date. */
		filterEndDate?: string;
		/** Case-insensitive notes search. */
		filterNotes?: string;
	};
	'workspaces.roleTags.create': {
		/** workspaceId identifier. */
		workspaceId: string;
		name: string;
	};
	'workspaces.roleTags.delete': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** roleTagId identifier. */
		roleTagId: string;
	};
	'workspaces.roleTags.list': {
		/** workspaceId identifier. */
		workspaceId: string;
	};
	'workspaces.roleTags.update': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** roleTagId identifier. */
		roleTagId: string;
		name: string;
	};
	'workspaces.tables.list': {
		/** Workspace ID. */
		workspaceId: string;
	};
	'workspaces.tablesRecords.create': {
		/** Workspace ID. */
		workspaceId: string;
		/** Table ID, from List tables. */
		tableId: string;
		values: Record<string, HiveJsonValue>;
	};
	'workspaces.tablesRecords.delete': {
		/** Workspace ID. */
		workspaceId: string;
		/** Table ID, from List tables. */
		tableId: string;
		/** Record ID: the row's `_id`. */
		recordId: string;
	};
	'workspaces.tablesRecords.get': {
		/** Workspace ID. */
		workspaceId: string;
		/** Table ID, from List tables. */
		tableId: string;
		/** Record ID: the row's `_id`. */
		recordId: string;
	};
	'workspaces.tablesRecords.list': {
		/** Workspace ID. */
		workspaceId: string;
		/** Table ID, from List tables. */
		tableId: string;
		/** Number of records in the page. Default 50. */
		first?: number;
		/** Number of records to skip from the start. Do not combine with after. */
		offset?: number;
		/** pageInfo.endCursor from the previous page. Do not combine with offset. */
		after?: string;
		/** JSON array of conditions that all must match, for example `[{"key":"capacity","operator":"gt","value":{"number":3}}]`. Operators: equals, notEquals, contains, notContains, gt, gte, lt, lte, isEmpty, isNotEmpty, anyOf, notAnyOf. The value has one property for the field type, for example text,… */
		filter?: string;
		/** Text to find in the record's cells. */
		search?: string;
		/** JSON array of sort keys, for example `[{"key":"capacity","dir":"desc"}]`. */
		sort?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
	};
	'workspaces.tablesRecords.update': {
		/** Workspace ID. */
		workspaceId: string;
		/** Table ID, from List tables. */
		tableId: string;
		/** Record ID: the row's `_id`. */
		recordId: string;
		values: Record<string, HiveJsonValue>;
	};
	'workspaces.teams.list': {
		/** Workspace ID. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor from a previous response for forward pagination. */
		after?: string;
		/** Cursor from a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Sort expression: field asc|desc. Supported fields depend on the endpoint. */
		sortBy?: string;
	};
	'workspaces.userSettings.get': {
		/** Workspace ID. */
		workspaceId: string;
		/** User ID. */
		userId: string;
	};
	'workspaces.userSettings.update': {
		/** Workspace ID. */
		workspaceId: string;
		/** User ID. */
		userId: string;
		firstDayOfWork?: string;
		lastDayOfWork?: string;
		billRate?: number;
		costRate?: number;
		managers?: Array<string>;
	};
	'workspaces.users.create': {
		/** Workspace ID. */
		workspaceId: string;
		email: string;
		fullName?: string;
		shouldSendInvite?: boolean;
		isExternal?: boolean;
		projectIds?: Array<string>;
	};
	'workspaces.users.delete': {
		/** Workspace ID. */
		workspaceId: string;
		userId: string;
	};
	'workspaces.users.list': {
		/** Workspace ID. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor from a previous response for forward pagination. */
		after?: string;
		/** Cursor from a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Sort expression: field asc|desc. Supported fields depend on the endpoint. */
		sortBy?: string;
	};
	'workspaces.usersRoleTags.get': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** userId identifier. */
		userId: string;
	};
	'workspaces.usersRoleTags.update': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** userId identifier. */
		userId: string;
		/** roleTagId identifier. */
		roleTagId: string;
	};
	'workspaces.usersUserTags.get': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** userId identifier. */
		userId: string;
		/** userTagId identifier. */
		userTagId: string;
	};
	'workspaces.usersUserTags.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** userId identifier. */
		userId: string;
	};
	'workspaces.usersUserTags.update': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** userId identifier. */
		userId: string;
		/** userTagId identifier. */
		userTagId: string;
		selectedOptions: Array<string>;
	};
	'workspaces.versionedFiles.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When present, include totalCount. This route treats any non-empty query-string value, including false, as enabled. */
		total_count?: boolean;
		/** Filter by one action ID. Arrays are rejected. */
		filterActionId?: string;
		/** Filter by one or more project IDs. */
		filterProjectIDs?: string;
	};
	'workspaces.workflows.list': {
		/** workspaceId identifier. */
		workspaceId: string;
		/** Number of results from the start of the list. Do not combine with last. */
		first?: number;
		/** Number of results from the end of the list. Do not combine with first. */
		last?: number;
		/** Cursor returned by a previous response for forward pagination. */
		after?: string;
		/** Cursor returned by a previous response for backward pagination. */
		before?: string;
		/** When true, include totalCount in pageInfo. */
		total_count?: boolean;
		/** Supported fields: createdAt, modifiedAt, name. */
		sortBy?: string;
	};
};

export type HiveOperationOutputs = {
	'actions.actionHistory.list': HiveGetActionsActionidActionHistory1ConnectionResponse;
	'actions.applyTemplate': Record<string, HiveJsonValue>;
	'actions.attachments.create': Record<string, HiveJsonValue>;
	'actions.attachments.get': Record<string, HiveJsonValue>;
	'actions.attachments.list': HiveGetActionsActionidAttachments1ConnectionResponse;
	'actions.comments.create': Record<string, HiveJsonValue>;
	'actions.comments.list': HiveGetActionsActionidComments1ConnectionResponse;
	'actions.create': Record<string, HiveJsonValue>;
	'actions.delete': HiveDeleteActionsActionid1MessageResponse;
	'actions.get': Record<string, HiveJsonValue>;
	'actions.subactions.list': HiveGetActionsActionidSubactions1ConnectionResponse;
	'actions.update': Record<string, HiveJsonValue>;
	'actions.updateMany': Record<string, HiveJsonValue>;
	'agileSprints.get': Record<string, HiveJsonValue>;
	'appWorkflows.trigger': Record<string, HiveJsonValue>;
	'dashboardWidgetExportJobs.get': Record<string, HiveJsonValue>;
	'dashboardWidgets.data.get': Record<string, HiveJsonValue>;
	'dashboardWidgets.export': {
		fileUrl?: string | null;
		metadata?: Record<string, HiveJsonValue> | null;
	};
	'dashboardWidgets.listExport': Record<string, HiveJsonValue>;
	'formSubmissions.list': HiveGetFormSubmissionsFormidConnectionResponse;
	'messages.create': Record<string, HiveJsonValue>;
	'projectStatuses.create': Record<string, HiveJsonValue>;
	'projectStatuses.get': Record<string, HiveJsonValue>;
	'projects.copy': Record<string, HiveJsonValue>;
	'projects.create': Record<string, HiveJsonValue>;
	'projects.delete': HiveDeleteProjectsProjectid1MessageResponse;
	'projects.get': Record<string, HiveJsonValue>;
	'projects.list': Array<Record<string, HiveJsonValue>>;
	'projects.projectCustomField.create': Record<string, HiveJsonValue>;
	'projects.projectCustomField.delete': HiveDeleteProjectsProjectidProjectCustomFieldFieldid1MessageResponse;
	'projects.projectCustomField.update': Record<string, HiveJsonValue>;
	'projects.update': Record<string, HiveJsonValue>;
	'projects.users.list': Array<Record<string, HiveJsonValue>>;
	'resourceAssignments.create': HivePostResourceAssignments1ResourceAssignmentEnvelope;
	'resourceAssignments.delete': HiveDeleteResourceAssignmentsResourceassignmentid1MessageResponse;
	'resourceAssignments.get': HiveGetResourceAssignmentsResourceassignmentid1ResourceAssignmentEnvelope;
	'resourceAssignments.update': HivePutResourceAssignmentsResourceassignmentid1ResourceAssignmentEnvelope;
	'teams.create': Record<string, HiveJsonValue>;
	'teams.delete': {
		/** Hive accepted the call; it answered with no body. */
		success: true;
	};
	'teams.members.create': Record<string, HiveJsonValue>;
	'teams.members.delete': Record<string, HiveJsonValue>;
	'teams.update': Record<string, HiveJsonValue>;
	'users.get': Record<string, HiveJsonValue>;
	'users.list': HiveListusers1ConnectionResponse;
	'users.update': Record<string, HiveJsonValue>;
	'webhooks.create': HivePostWebhooks1WebhookCreateResponse;
	'webhooks.delete': HiveDeleteWebhooksWebhookid1MessageResponse;
	'workflows.trigger': Record<string, HiveJsonValue>;
	'workspaces.actions.list': HiveGetWorkspacesWorkspaceidActions1ConnectionResponse;
	'workspaces.actions.search': Array<Record<string, HiveJsonValue>>;
	'workspaces.activityFeeds.create': Record<string, HiveJsonValue>;
	'workspaces.agileSprints.list': HiveGetWorkspacesWorkspaceidAgileSprints1ConnectionResponse;
	'workspaces.customFields.create': Record<string, HiveJsonValue>;
	'workspaces.customFields.get': Record<string, HiveJsonValue>;
	'workspaces.customFields.list': HiveGetWorkspacesWorkspaceidCustomFields1ConnectionResponse;
	'workspaces.customTags.create': Record<string, HiveJsonValue>;
	'workspaces.customTags.delete': HiveDeleteWorkspacesWorkspaceidCustomTagsCustomtagid1MessageResponse;
	'workspaces.customTags.get': Record<string, HiveJsonValue>;
	'workspaces.customTags.list': Array<Record<string, HiveJsonValue>>;
	'workspaces.customTags.update': Record<string, HiveJsonValue>;
	'workspaces.externalUsers.list': HiveGetWorkspacesWorkspaceidExternalUsersConnectionResponse;
	'workspaces.groups.list': HiveGetWorkspacesWorkspaceidGroups1ConnectionResponse;
	'workspaces.labels.create': Record<string, HiveJsonValue>;
	'workspaces.labels.delete': HiveDeleteWorkspacesWorkspaceidLabelsLabelid1MessageResponse;
	'workspaces.labels.get': Record<string, HiveJsonValue>;
	'workspaces.labels.list': HiveGetWorkspacesWorkspaceidLabels1ConnectionResponse;
	'workspaces.labels.update': Record<string, HiveJsonValue>;
	'workspaces.list': HiveGetWorkspaces1ConnectionResponse;
	'workspaces.projectStatuses.list': HiveGetWorkspacesWorkspaceidProjectStatuses1ConnectionResponse;
	'workspaces.projects.list': HiveGetWorkspacesWorkspaceidProjects1ConnectionResponse;
	'workspaces.projectsProjectTags.get': Record<string, HiveJsonValue>;
	'workspaces.projectsProjectTags.list': Array<Record<string, HiveJsonValue>>;
	'workspaces.projectsProjectTags.update': Record<string, HiveJsonValue>;
	'workspaces.removedUsers.list': HiveGetWorkspacesWorkspaceidRemovedUsersConnectionResponse;
	'workspaces.resourceAssignments.list': HiveGetWorkspacesWorkspaceidResourceAssignments1ConnectionResponse;
	'workspaces.roleTags.create': Record<string, HiveJsonValue>;
	'workspaces.roleTags.delete': HiveDeleteWorkspacesWorkspaceidRoleTagsRoletagid1MessageResponse;
	'workspaces.roleTags.list': Array<Record<string, HiveJsonValue>>;
	'workspaces.roleTags.update': Record<string, HiveJsonValue>;
	'workspaces.tables.list': HiveGetWorkspacesWorkspaceidTablesConnectionResponse;
	'workspaces.tablesRecords.create': Record<string, HiveJsonValue>;
	'workspaces.tablesRecords.delete': {
		/** Hive accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.tablesRecords.get': Record<string, HiveJsonValue>;
	'workspaces.tablesRecords.list': HiveGetWorkspacesWorkspaceidTablesTableidRecordsConnectionResponse;
	'workspaces.tablesRecords.update': Record<string, HiveJsonValue>;
	'workspaces.teams.list': HiveGetWorkspacesWorkspaceidTeams1ConnectionResponse;
	'workspaces.userSettings.get': Record<string, HiveJsonValue>;
	'workspaces.userSettings.update': Record<string, HiveJsonValue>;
	'workspaces.users.create': Record<string, HiveJsonValue>;
	'workspaces.users.delete': Record<string, HiveJsonValue>;
	'workspaces.users.list': HiveGetWorkspacesWorkspaceidUsers1ConnectionResponse;
	'workspaces.usersRoleTags.get': Record<string, HiveJsonValue>;
	'workspaces.usersRoleTags.update': Record<string, HiveJsonValue>;
	'workspaces.usersUserTags.get': Record<string, HiveJsonValue>;
	'workspaces.usersUserTags.list': Array<Record<string, HiveJsonValue>>;
	'workspaces.usersUserTags.update': Record<string, HiveJsonValue>;
	'workspaces.versionedFiles.list': HiveGetWorkspacesWorkspaceidVersionedFiles1ConnectionResponse;
	'workspaces.workflows.list': HiveGetWorkspacesWorkspaceidWorkflows1ConnectionResponse;
};
