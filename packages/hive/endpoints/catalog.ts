// Generated with endpoints/operation-types.ts from Hive's OpenAPI spec:
// one entry per operation in hive-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { hiveSchemaEntry } from './openapi-schema';
import { createHiveOperation as op } from './operations';

export const hiveEndpointsNested = {
	actions: {
		actionHistory: {
			list: op('actions.actionHistory.list'),
		},
		applyTemplate: op('actions.applyTemplate'),
		attachments: {
			create: op('actions.attachments.create'),
			get: op('actions.attachments.get'),
			list: op('actions.attachments.list'),
		},
		comments: {
			create: op('actions.comments.create'),
			list: op('actions.comments.list'),
		},
		create: op('actions.create'),
		delete: op('actions.delete'),
		get: op('actions.get'),
		subactions: {
			list: op('actions.subactions.list'),
		},
		update: op('actions.update'),
		updateMany: op('actions.updateMany'),
	},
	agileSprints: {
		get: op('agileSprints.get'),
	},
	appWorkflows: {
		trigger: op('appWorkflows.trigger'),
	},
	dashboardWidgetExportJobs: {
		get: op('dashboardWidgetExportJobs.get'),
	},
	dashboardWidgets: {
		data: {
			get: op('dashboardWidgets.data.get'),
		},
		export: op('dashboardWidgets.export'),
		listExport: op('dashboardWidgets.listExport'),
	},
	formSubmissions: {
		list: op('formSubmissions.list'),
	},
	messages: {
		create: op('messages.create'),
	},
	projectStatuses: {
		create: op('projectStatuses.create'),
		get: op('projectStatuses.get'),
	},
	projects: {
		copy: op('projects.copy'),
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		projectCustomField: {
			create: op('projects.projectCustomField.create'),
			delete: op('projects.projectCustomField.delete'),
			update: op('projects.projectCustomField.update'),
		},
		update: op('projects.update'),
		users: {
			list: op('projects.users.list'),
		},
	},
	resourceAssignments: {
		create: op('resourceAssignments.create'),
		delete: op('resourceAssignments.delete'),
		get: op('resourceAssignments.get'),
		update: op('resourceAssignments.update'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		members: {
			create: op('teams.members.create'),
			delete: op('teams.members.delete'),
		},
		update: op('teams.update'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
	},
	workflows: {
		trigger: op('workflows.trigger'),
	},
	workspaces: {
		actions: {
			list: op('workspaces.actions.list'),
			search: op('workspaces.actions.search'),
		},
		activityFeeds: {
			create: op('workspaces.activityFeeds.create'),
		},
		agileSprints: {
			list: op('workspaces.agileSprints.list'),
		},
		customFields: {
			create: op('workspaces.customFields.create'),
			get: op('workspaces.customFields.get'),
			list: op('workspaces.customFields.list'),
		},
		customTags: {
			create: op('workspaces.customTags.create'),
			delete: op('workspaces.customTags.delete'),
			get: op('workspaces.customTags.get'),
			list: op('workspaces.customTags.list'),
			update: op('workspaces.customTags.update'),
		},
		externalUsers: {
			list: op('workspaces.externalUsers.list'),
		},
		groups: {
			list: op('workspaces.groups.list'),
		},
		labels: {
			create: op('workspaces.labels.create'),
			delete: op('workspaces.labels.delete'),
			get: op('workspaces.labels.get'),
			list: op('workspaces.labels.list'),
			update: op('workspaces.labels.update'),
		},
		list: op('workspaces.list'),
		projectStatuses: {
			list: op('workspaces.projectStatuses.list'),
		},
		projects: {
			list: op('workspaces.projects.list'),
			projectTags: {
				get: op('workspaces.projects.projectTags.get'),
				list: op('workspaces.projects.projectTags.list'),
				update: op('workspaces.projects.projectTags.update'),
			},
		},
		removedUsers: {
			list: op('workspaces.removedUsers.list'),
		},
		resourceAssignments: {
			list: op('workspaces.resourceAssignments.list'),
		},
		roleTags: {
			create: op('workspaces.roleTags.create'),
			delete: op('workspaces.roleTags.delete'),
			list: op('workspaces.roleTags.list'),
			update: op('workspaces.roleTags.update'),
		},
		tables: {
			list: op('workspaces.tables.list'),
			records: {
				create: op('workspaces.tables.records.create'),
				delete: op('workspaces.tables.records.delete'),
				get: op('workspaces.tables.records.get'),
				list: op('workspaces.tables.records.list'),
				update: op('workspaces.tables.records.update'),
			},
		},
		teams: {
			list: op('workspaces.teams.list'),
		},
		userSettings: {
			get: op('workspaces.userSettings.get'),
			update: op('workspaces.userSettings.update'),
		},
		users: {
			create: op('workspaces.users.create'),
			delete: op('workspaces.users.delete'),
			list: op('workspaces.users.list'),
			roleTags: {
				get: op('workspaces.users.roleTags.get'),
				update: op('workspaces.users.roleTags.update'),
			},
			userTags: {
				get: op('workspaces.users.userTags.get'),
				list: op('workspaces.users.userTags.list'),
				update: op('workspaces.users.userTags.update'),
			},
		},
		versionedFiles: {
			list: op('workspaces.versionedFiles.list'),
		},
		workflows: {
			list: op('workspaces.workflows.list'),
		},
	},
} as const;

export const hiveEndpointSchemas = {
	'actions.actionHistory.list': hiveSchemaEntry('actions.actionHistory.list'),
	'actions.applyTemplate': hiveSchemaEntry('actions.applyTemplate'),
	'actions.attachments.create': hiveSchemaEntry('actions.attachments.create'),
	'actions.attachments.get': hiveSchemaEntry('actions.attachments.get'),
	'actions.attachments.list': hiveSchemaEntry('actions.attachments.list'),
	'actions.comments.create': hiveSchemaEntry('actions.comments.create'),
	'actions.comments.list': hiveSchemaEntry('actions.comments.list'),
	'actions.create': hiveSchemaEntry('actions.create'),
	'actions.delete': hiveSchemaEntry('actions.delete'),
	'actions.get': hiveSchemaEntry('actions.get'),
	'actions.subactions.list': hiveSchemaEntry('actions.subactions.list'),
	'actions.update': hiveSchemaEntry('actions.update'),
	'actions.updateMany': hiveSchemaEntry('actions.updateMany'),
	'agileSprints.get': hiveSchemaEntry('agileSprints.get'),
	'appWorkflows.trigger': hiveSchemaEntry('appWorkflows.trigger'),
	'dashboardWidgetExportJobs.get': hiveSchemaEntry(
		'dashboardWidgetExportJobs.get',
	),
	'dashboardWidgets.data.get': hiveSchemaEntry('dashboardWidgets.data.get'),
	'dashboardWidgets.export': hiveSchemaEntry('dashboardWidgets.export'),
	'dashboardWidgets.listExport': hiveSchemaEntry('dashboardWidgets.listExport'),
	'formSubmissions.list': hiveSchemaEntry('formSubmissions.list'),
	'messages.create': hiveSchemaEntry('messages.create'),
	'projectStatuses.create': hiveSchemaEntry('projectStatuses.create'),
	'projectStatuses.get': hiveSchemaEntry('projectStatuses.get'),
	'projects.copy': hiveSchemaEntry('projects.copy'),
	'projects.create': hiveSchemaEntry('projects.create'),
	'projects.delete': hiveSchemaEntry('projects.delete'),
	'projects.get': hiveSchemaEntry('projects.get'),
	'projects.list': hiveSchemaEntry('projects.list'),
	'projects.projectCustomField.create': hiveSchemaEntry(
		'projects.projectCustomField.create',
	),
	'projects.projectCustomField.delete': hiveSchemaEntry(
		'projects.projectCustomField.delete',
	),
	'projects.projectCustomField.update': hiveSchemaEntry(
		'projects.projectCustomField.update',
	),
	'projects.update': hiveSchemaEntry('projects.update'),
	'projects.users.list': hiveSchemaEntry('projects.users.list'),
	'resourceAssignments.create': hiveSchemaEntry('resourceAssignments.create'),
	'resourceAssignments.delete': hiveSchemaEntry('resourceAssignments.delete'),
	'resourceAssignments.get': hiveSchemaEntry('resourceAssignments.get'),
	'resourceAssignments.update': hiveSchemaEntry('resourceAssignments.update'),
	'teams.create': hiveSchemaEntry('teams.create'),
	'teams.delete': hiveSchemaEntry('teams.delete'),
	'teams.members.create': hiveSchemaEntry('teams.members.create'),
	'teams.members.delete': hiveSchemaEntry('teams.members.delete'),
	'teams.update': hiveSchemaEntry('teams.update'),
	'users.get': hiveSchemaEntry('users.get'),
	'users.list': hiveSchemaEntry('users.list'),
	'users.update': hiveSchemaEntry('users.update'),
	'webhooks.create': hiveSchemaEntry('webhooks.create'),
	'webhooks.delete': hiveSchemaEntry('webhooks.delete'),
	'workflows.trigger': hiveSchemaEntry('workflows.trigger'),
	'workspaces.actions.list': hiveSchemaEntry('workspaces.actions.list'),
	'workspaces.actions.search': hiveSchemaEntry('workspaces.actions.search'),
	'workspaces.activityFeeds.create': hiveSchemaEntry(
		'workspaces.activityFeeds.create',
	),
	'workspaces.agileSprints.list': hiveSchemaEntry(
		'workspaces.agileSprints.list',
	),
	'workspaces.customFields.create': hiveSchemaEntry(
		'workspaces.customFields.create',
	),
	'workspaces.customFields.get': hiveSchemaEntry('workspaces.customFields.get'),
	'workspaces.customFields.list': hiveSchemaEntry(
		'workspaces.customFields.list',
	),
	'workspaces.customTags.create': hiveSchemaEntry(
		'workspaces.customTags.create',
	),
	'workspaces.customTags.delete': hiveSchemaEntry(
		'workspaces.customTags.delete',
	),
	'workspaces.customTags.get': hiveSchemaEntry('workspaces.customTags.get'),
	'workspaces.customTags.list': hiveSchemaEntry('workspaces.customTags.list'),
	'workspaces.customTags.update': hiveSchemaEntry(
		'workspaces.customTags.update',
	),
	'workspaces.externalUsers.list': hiveSchemaEntry(
		'workspaces.externalUsers.list',
	),
	'workspaces.groups.list': hiveSchemaEntry('workspaces.groups.list'),
	'workspaces.labels.create': hiveSchemaEntry('workspaces.labels.create'),
	'workspaces.labels.delete': hiveSchemaEntry('workspaces.labels.delete'),
	'workspaces.labels.get': hiveSchemaEntry('workspaces.labels.get'),
	'workspaces.labels.list': hiveSchemaEntry('workspaces.labels.list'),
	'workspaces.labels.update': hiveSchemaEntry('workspaces.labels.update'),
	'workspaces.list': hiveSchemaEntry('workspaces.list'),
	'workspaces.projectStatuses.list': hiveSchemaEntry(
		'workspaces.projectStatuses.list',
	),
	'workspaces.projects.list': hiveSchemaEntry('workspaces.projects.list'),
	'workspaces.projects.projectTags.get': hiveSchemaEntry(
		'workspaces.projects.projectTags.get',
	),
	'workspaces.projects.projectTags.list': hiveSchemaEntry(
		'workspaces.projects.projectTags.list',
	),
	'workspaces.projects.projectTags.update': hiveSchemaEntry(
		'workspaces.projects.projectTags.update',
	),
	'workspaces.removedUsers.list': hiveSchemaEntry(
		'workspaces.removedUsers.list',
	),
	'workspaces.resourceAssignments.list': hiveSchemaEntry(
		'workspaces.resourceAssignments.list',
	),
	'workspaces.roleTags.create': hiveSchemaEntry('workspaces.roleTags.create'),
	'workspaces.roleTags.delete': hiveSchemaEntry('workspaces.roleTags.delete'),
	'workspaces.roleTags.list': hiveSchemaEntry('workspaces.roleTags.list'),
	'workspaces.roleTags.update': hiveSchemaEntry('workspaces.roleTags.update'),
	'workspaces.tables.list': hiveSchemaEntry('workspaces.tables.list'),
	'workspaces.tables.records.create': hiveSchemaEntry(
		'workspaces.tables.records.create',
	),
	'workspaces.tables.records.delete': hiveSchemaEntry(
		'workspaces.tables.records.delete',
	),
	'workspaces.tables.records.get': hiveSchemaEntry(
		'workspaces.tables.records.get',
	),
	'workspaces.tables.records.list': hiveSchemaEntry(
		'workspaces.tables.records.list',
	),
	'workspaces.tables.records.update': hiveSchemaEntry(
		'workspaces.tables.records.update',
	),
	'workspaces.teams.list': hiveSchemaEntry('workspaces.teams.list'),
	'workspaces.userSettings.get': hiveSchemaEntry('workspaces.userSettings.get'),
	'workspaces.userSettings.update': hiveSchemaEntry(
		'workspaces.userSettings.update',
	),
	'workspaces.users.create': hiveSchemaEntry('workspaces.users.create'),
	'workspaces.users.delete': hiveSchemaEntry('workspaces.users.delete'),
	'workspaces.users.list': hiveSchemaEntry('workspaces.users.list'),
	'workspaces.users.roleTags.get': hiveSchemaEntry(
		'workspaces.users.roleTags.get',
	),
	'workspaces.users.roleTags.update': hiveSchemaEntry(
		'workspaces.users.roleTags.update',
	),
	'workspaces.users.userTags.get': hiveSchemaEntry(
		'workspaces.users.userTags.get',
	),
	'workspaces.users.userTags.list': hiveSchemaEntry(
		'workspaces.users.userTags.list',
	),
	'workspaces.users.userTags.update': hiveSchemaEntry(
		'workspaces.users.userTags.update',
	),
	'workspaces.versionedFiles.list': hiveSchemaEntry(
		'workspaces.versionedFiles.list',
	),
	'workspaces.workflows.list': hiveSchemaEntry('workspaces.workflows.list'),
} satisfies RequiredPluginEndpointSchemas<typeof hiveEndpointsNested>;

export const hiveEndpointMeta = {
	'actions.actionHistory.list': {
		riskLevel: 'read',
		description: 'Returns cursor-paginated history items for an action.',
	},
	'actions.applyTemplate': {
		riskLevel: 'write',
		description:
			'Applies a workflow/template to an existing action. Body requires processId.',
	},
	'actions.attachments.create': {
		riskLevel: 'write',
		description:
			'Adds an attachment from a URL. Body requires url and may include filename.',
	},
	'actions.attachments.get': {
		riskLevel: 'read',
		description: 'Retrieves one action attachment by ID.',
	},
	'actions.attachments.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated file and Hive Drive attachments for an action.',
	},
	'actions.comments.create': {
		riskLevel: 'write',
		description: 'Creates a comment on an action. Body requires body.',
	},
	'actions.comments.list': {
		riskLevel: 'read',
		description: 'Returns cursor-paginated comments for an action.',
	},
	'actions.create': {
		riskLevel: 'write',
		description:
			'Creates an action using the v2 action resource endpoint. Supply one section selector to assign the new action to a project section. Unknown or wrong-project sections are rejected.',
	},
	'actions.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes one action by ID, preserving Hive soft-delete semantics.',
	},
	'actions.get': {
		riskLevel: 'read',
		description:
			'Retrieves one action by ID. Returns projectSectionId (or null) and caller-visible project sectionIds (or an empty array).',
	},
	'actions.subactions.list': {
		riskLevel: 'read',
		description: 'Returns cursor-paginated subactions for an action.',
	},
	'actions.update': {
		riskLevel: 'write',
		description:
			'Updates one action by ID. Supply projectSectionId or sectionName to assign a section in the effective project. Unknown, ambiguous, and wrong-project sections are rejected before the move. On a project move with no selector, clearOldProjectSections opts into removing old project hierarchy memberships.',
	},
	'actions.updateMany': {
		riskLevel: 'write',
		description:
			'Bulk updates up to 1000 actions. Each action object must include _id and may include allowed update fields.',
	},
	'agileSprints.get': {
		riskLevel: 'read',
		description: 'Retrieves one agile sprint by ID.',
	},
	'appWorkflows.trigger': {
		riskLevel: 'destructive',
		description:
			"Triggers an enabled app workflow whose trigger is an API request. The payload is validated against the workflow's declared fields.",
	},
	'dashboardWidgetExportJobs.get': {
		riskLevel: 'read',
		description:
			'Returns the status of a dashboard widget export job and, when finished, the download URL.',
	},
	'dashboardWidgets.data.get': {
		riskLevel: 'read',
		description:
			'Returns processed dashboard widget data. Provide user_filter_id, or provide workspace_id so the server can locate the dashboard user filter.',
	},
	'dashboardWidgets.export': {
		riskLevel: 'write',
		description:
			'Returns a temporary download URL for a CSV export of dashboard widget data. Large exports may take several minutes.',
	},
	'dashboardWidgets.listExport': {
		riskLevel: 'write',
		description: "Exports a list widget's rows.",
	},
	'formSubmissions.list': {
		riskLevel: 'read',
		description:
			"Lists a form's submissions, cursor paginated. Requires workspace membership and the Forms feature; restricted forms are visible to their viewer teams, creator and admins.",
	},
	'messages.create': {
		riskLevel: 'destructive',
		description:
			'Posts an automated message to a group the authenticated user belongs to.',
	},
	'projectStatuses.create': {
		riskLevel: 'write',
		description: 'Creates a project status.',
	},
	'projectStatuses.get': {
		riskLevel: 'read',
		description: 'Retrieves one project status by ID.',
	},
	'projects.copy': {
		riskLevel: 'write',
		description:
			'Copies an existing project. Body requires projectId and name.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Creates a project. Send layout for the initial view. The legacy viewType input remains supported; layout takes precedence when both are supplied. Without either field, new projects use status. With copyFrom, existing source tabs retain their layouts. If the source has no tabs, layout or legacy viewType selects the initial default view; when neither is supplied, the source container layout is used.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one project by ID.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Retrieves one project by ID.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'Returns projects accessible to the authenticated user.',
	},
	'projects.projectCustomField.create': {
		riskLevel: 'write',
		description:
			'Adds or reuses a project custom field and attaches it to the project.',
	},
	'projects.projectCustomField.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disables a custom field on a project.',
	},
	'projects.projectCustomField.update': {
		riskLevel: 'write',
		description: 'Updates a project custom field value or label.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Updates mutable project fields such as name, dates, color, sharing, budget, archive state, and owners.',
	},
	'projects.users.list': {
		riskLevel: 'read',
		description: 'Returns users visible on a project.',
	},
	'resourceAssignments.create': {
		riskLevel: 'write',
		description: 'Creates a resource assignment.',
	},
	'resourceAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one resource assignment.',
	},
	'resourceAssignments.get': {
		riskLevel: 'read',
		description: 'Retrieves one resource assignment.',
	},
	'resourceAssignments.update': {
		riskLevel: 'write',
		description: 'Updates one resource assignment.',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Creates a team (POST /teams).',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a team. Answers 204 with no body.',
	},
	'teams.members.create': {
		riskLevel: 'write',
		description: 'Adds users to a team and returns the team.',
	},
	'teams.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes users from a team and returns the team.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Renames a team or replaces its members.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Returns a user who shares a workspace with the authenticated user.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Lists users who share a workspace with the authenticated user, cursor paginated. Sort by createdAt.',
	},
	'users.update': {
		riskLevel: 'write',
		description:
			'Updates a user profile using a nested profile object. Users may update themselves. To update another user, the caller must be an organization admin and a full member of a shared, active workspace in that organization; the target may be a full or external member. Workspace-admin and field-specific permissions also apply. Accepted profile fields: firstName, lastName, email, photo, phone, managers, firstDayOfWork, lastDayOfWork, utilizationTarget, billRate, costRate, dateFormat, startOfWeek, language, githubUsername. Other profile fields, and any top-level body key other than profile, are rejected with 400. Manage custom user tags separately with PUT /workspaces/{workspaceId}/users/{userId}/user-tags/{userTagId}, using selectedOptions for one tag group at a time.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Creates a webhook endpoint.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a webhook owned by the authenticated user.',
	},
	'workflows.trigger': {
		riskLevel: 'destructive',
		description:
			'Triggers a workflow by ID and creates/runs its action from the workflow template.',
	},
	'workspaces.actions.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated actions accessible to the authenticated user, as edges and pageInfo.',
	},
	'workspaces.actions.search': {
		riskLevel: 'read',
		description:
			'Searches workspace actions by title. This endpoint uses limit/skip and returns an array, not cursor pagination.',
	},
	'workspaces.activityFeeds.create': {
		riskLevel: 'write',
		description:
			'Creates an activity feed item in a workspace. Body must include a valid type, bucket, and attachedItemType.',
	},
	'workspaces.agileSprints.list': {
		riskLevel: 'read',
		description: 'Returns cursor-paginated agile sprints for a workspace.',
	},
	'workspaces.customFields.create': {
		riskLevel: 'write',
		description: 'Creates a workspace custom field.',
	},
	'workspaces.customFields.get': {
		riskLevel: 'read',
		description:
			'Retrieves one workspace custom field. Note: if workspace lookup fails, current server behavior may return no response; prefer valid workspace-scoped IDs.',
	},
	'workspaces.customFields.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated workspace custom fields. Supports label filter and sortBy.',
	},
	'workspaces.customTags.create': {
		riskLevel: 'write',
		description: 'Creates a custom tag and optional options.',
	},
	'workspaces.customTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one custom tag.',
	},
	'workspaces.customTags.get': {
		riskLevel: 'read',
		description: 'Retrieves one custom tag.',
	},
	'workspaces.customTags.list': {
		riskLevel: 'read',
		description:
			'Lists workspace custom tags. Optional type query filters by tag type.',
	},
	'workspaces.customTags.update': {
		riskLevel: 'write',
		description: 'Updates a custom tag name, multi-select setting, or options.',
	},
	'workspaces.externalUsers.list': {
		riskLevel: 'read',
		description:
			'Lists the external members of a workspace, cursor paginated. Sort by createdAt.',
	},
	'workspaces.groups.list': {
		riskLevel: 'read',
		description: 'Returns cursor-paginated groups for a workspace.',
	},
	'workspaces.labels.create': {
		riskLevel: 'write',
		description: 'Creates a workspace label.',
	},
	'workspaces.labels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one label by ID.',
	},
	'workspaces.labels.get': {
		riskLevel: 'read',
		description: 'Retrieves one label by ID.',
	},
	'workspaces.labels.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated labels. totalCount is always included by the current implementation.',
	},
	'workspaces.labels.update': {
		riskLevel: 'write',
		description: 'Updates one label by ID.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated workspaces accessible to the authenticated user.',
	},
	'workspaces.projectStatuses.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated project statuses sorted by createdAt. totalCount is always included by the current implementation; sortBy is not supported.',
	},
	'workspaces.projects.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated projects accessible to the authenticated user. Archived projects are included by default; use filters[archived] to narrow.',
	},
	'workspaces.projects.projectTags.get': {
		riskLevel: 'read',
		description: 'Retrieves one custom tag assignment for a project.',
	},
	'workspaces.projects.projectTags.list': {
		riskLevel: 'read',
		description: 'Lists custom tag assignments for a project.',
	},
	'workspaces.projects.projectTags.update': {
		riskLevel: 'write',
		description: 'Updates selected options for a project custom tag.',
	},
	'workspaces.removedUsers.list': {
		riskLevel: 'read',
		description:
			'Lists users removed from the workspace, newest removal first (removedAt).',
	},
	'workspaces.resourceAssignments.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated resource assignments sorted by createdAt. totalCount is always included by the current implementation; sortBy is not supported.',
	},
	'workspaces.roleTags.create': {
		riskLevel: 'destructive',
		description:
			'Creates a role tag (POST /workspaces/{workspaceId}/role-tags).',
	},
	'workspaces.roleTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a role tag (DELETE /workspaces/{workspaceId}/role-tags/{roleTagId}).',
	},
	'workspaces.roleTags.list': {
		riskLevel: 'read',
		description: 'Lists workspace role tags.',
	},
	'workspaces.roleTags.update': {
		riskLevel: 'destructive',
		description:
			'Updates a role tag (PUT /workspaces/{workspaceId}/role-tags/{roleTagId}).',
	},
	'workspaces.tables.list': {
		riskLevel: 'read',
		description:
			"Lists the tables in the workspace that you can read. Each node has the table's id, name, slug, primaryFieldKey and its active fields: key, label and type, plus options and allowMultiple for select fields. Use a field key as the column name for the table's records.",
	},
	'workspaces.tables.records.create': {
		riskLevel: 'write',
		description:
			'Creates one record from a flat row of field values and returns it as a row. Fields that are not in the body stay empty.',
	},
	'workspaces.tables.records.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one record. Hive keeps deleted records, so they can be restored in the app or with the restoreRecords GraphQL mutation.',
	},
	'workspaces.tables.records.get': {
		riskLevel: 'read',
		description:
			'Returns one record as a flat row, the same shape as a node from List table records.',
	},
	'workspaces.tables.records.list': {
		riskLevel: 'read',
		description:
			'Lists the records of a table as flat rows for reporting tools such as Power BI, Excel and Tableau. Each node has `_id`, `_createdAt` and `_modifiedAt`, plus one property for each active field, keyed by field key. Every row has every field, with null for an empty cell. Select cells show option labels. A cell with more than one value (options, users, linked records) is one string, joined with ", ". To get the next page, send `pageInfo.endCursor` as `after`, or send `offset`.',
	},
	'workspaces.tables.records.update': {
		riskLevel: 'write',
		description:
			'Sets the fields in the body and leaves the other fields as they are. Returns the updated record as a row.',
	},
	'workspaces.teams.list': {
		riskLevel: 'read',
		description: "Lists the workspace's teams, cursor paginated.",
	},
	'workspaces.userSettings.get': {
		riskLevel: 'read',
		description:
			"Returns a member's workspace settings: firstDayOfWork, lastDayOfWork, billRate, costRate and managers.",
	},
	'workspaces.userSettings.update': {
		riskLevel: 'write',
		description:
			'Updates firstDayOfWork, lastDayOfWork, billRate, costRate or managers. Other fields are rejected.',
	},
	'workspaces.users.create': {
		riskLevel: 'destructive',
		description: 'Invites a user by email. External members cannot invite.',
	},
	'workspaces.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a member from the workspace. Requires the workspace.edit permission.',
	},
	'workspaces.users.list': {
		riskLevel: 'read',
		description:
			'Lists the members of a workspace, cursor paginated. Sort by createdAt.',
	},
	'workspaces.users.roleTags.get': {
		riskLevel: 'read',
		description: 'Gets the role tag assigned to a user.',
	},
	'workspaces.users.roleTags.update': {
		riskLevel: 'destructive',
		description: 'Assigns or changes a user role tag.',
	},
	'workspaces.users.userTags.get': {
		riskLevel: 'read',
		description: 'Retrieves one custom tag assignment for a user.',
	},
	'workspaces.users.userTags.list': {
		riskLevel: 'read',
		description:
			'Returns user tag assignments. External workspace members are allowed by this API route when authenticated.',
	},
	'workspaces.users.userTags.update': {
		riskLevel: 'write',
		description: 'Updates selected options for a user custom tag.',
	},
	'workspaces.versionedFiles.list': {
		riskLevel: 'read',
		description:
			'Returns cursor-paginated proofing versioned files accessible to the authenticated user.',
	},
	'workspaces.workflows.list': {
		riskLevel: 'read',
		description: 'Returns cursor-paginated workflows for a workspace.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hiveEndpointsNested>;
