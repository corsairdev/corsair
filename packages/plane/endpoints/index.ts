import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PlaneContext } from '../index';
import { routes } from './routes';
import {
	planeEndpointInputSchemas as inputs,
	planeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PlaneContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Plane ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Plane ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	customerProperties: {
		create: operation('customerProperties.create'),
		list: operation('customerProperties.list'),
		delete: operation('customerProperties.delete'),
		get: operation('customerProperties.get'),
		update: operation('customerProperties.update'),
	},
	customerPropertyValues: {
		list: operation('customerPropertyValues.list'),
		set: operation('customerPropertyValues.set'),
	},
	customerRequests: {
		create: operation('customerRequests.create'),
		list: operation('customerRequests.list'),
		delete: operation('customerRequests.delete'),
		get: operation('customerRequests.get'),
		update: operation('customerRequests.update'),
	},
	customers: {
		create: operation('customers.create'),
		list: operation('customers.list'),
		delete: operation('customers.delete'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		listWorkItems: operation('customers.listWorkItems'),
		manageWorkItems: operation('customers.manageWorkItems'),
		upsert: operation('customers.upsert'),
	},
	cycles: {
		archive: operation('cycles.archive'),
		bulkCreate: operation('cycles.bulkCreate'),
		bulkDelete: operation('cycles.bulkDelete'),
		bulkUpdate: operation('cycles.bulkUpdate'),
		create: operation('cycles.create'),
		list: operation('cycles.list'),
		delete: operation('cycles.delete'),
		get: operation('cycles.get'),
		update: operation('cycles.update'),
		manageWorkItems: operation('cycles.manageWorkItems'),
		transferWorkItems: operation('cycles.transferWorkItems'),
		unarchive: operation('cycles.unarchive'),
		upsert: operation('cycles.upsert'),
	},
	estimatePoints: {
		bulkCreate: operation('estimatePoints.bulkCreate'),
		bulkDelete: operation('estimatePoints.bulkDelete'),
		bulkUpdate: operation('estimatePoints.bulkUpdate'),
		create: operation('estimatePoints.create'),
		list: operation('estimatePoints.list'),
		delete: operation('estimatePoints.delete'),
		get: operation('estimatePoints.get'),
		update: operation('estimatePoints.update'),
		upsert: operation('estimatePoints.upsert'),
	},
	estimates: {
		bulkCreate: operation('estimates.bulkCreate'),
		bulkDelete: operation('estimates.bulkDelete'),
		bulkUpdate: operation('estimates.bulkUpdate'),
		create: operation('estimates.create'),
		list: operation('estimates.list'),
		delete: operation('estimates.delete'),
		get: operation('estimates.get'),
		update: operation('estimates.update'),
		upsert: operation('estimates.upsert'),
	},
	initiativeLabels: {
		create: operation('initiativeLabels.create'),
		list: operation('initiativeLabels.list'),
		delete: operation('initiativeLabels.delete'),
		get: operation('initiativeLabels.get'),
		update: operation('initiativeLabels.update'),
	},
	initiatives: {
		create: operation('initiatives.create'),
		list: operation('initiatives.list'),
		delete: operation('initiatives.delete'),
		get: operation('initiatives.get'),
		update: operation('initiatives.update'),
		listLabels: operation('initiatives.listLabels'),
		manageLabels: operation('initiatives.manageLabels'),
		listProjects: operation('initiatives.listProjects'),
		manageProjects: operation('initiatives.manageProjects'),
		listWorkItems: operation('initiatives.listWorkItems'),
		manageWorkItems: operation('initiatives.manageWorkItems'),
	},
	intakeWorkItems: {
		create: operation('intakeWorkItems.create'),
		list: operation('intakeWorkItems.list'),
		delete: operation('intakeWorkItems.delete'),
		get: operation('intakeWorkItems.get'),
		update: operation('intakeWorkItems.update'),
	},
	invitations: {
		bulkInvitations: operation('invitations.bulkInvitations'),
		create: operation('invitations.create'),
		list: operation('invitations.list'),
		delete: operation('invitations.delete'),
		get: operation('invitations.get'),
	},
	labels: {
		bulkCreate: operation('labels.bulkCreate'),
		bulkDelete: operation('labels.bulkDelete'),
		bulkUpdate: operation('labels.bulkUpdate'),
		create: operation('labels.create'),
		list: operation('labels.list'),
		delete: operation('labels.delete'),
		get: operation('labels.get'),
		update: operation('labels.update'),
		upsert: operation('labels.upsert'),
	},
	members: {
		createProject: operation('members.createProject'),
		listProject: operation('members.listProject'),
		deleteProject: operation('members.deleteProject'),
		getProject: operation('members.getProject'),
		updateProject: operation('members.updateProject'),
		getProjectRoleDistribution: operation('members.getProjectRoleDistribution'),
		listWorkspace: operation('members.listWorkspace'),
		removeWorkspace: operation('members.removeWorkspace'),
		updateWorkspace: operation('members.updateWorkspace'),
	},
	milestones: {
		bulkCreate: operation('milestones.bulkCreate'),
		bulkDelete: operation('milestones.bulkDelete'),
		bulkUpdate: operation('milestones.bulkUpdate'),
		create: operation('milestones.create'),
		list: operation('milestones.list'),
		delete: operation('milestones.delete'),
		get: operation('milestones.get'),
		update: operation('milestones.update'),
		manageWorkItems: operation('milestones.manageWorkItems'),
		upsert: operation('milestones.upsert'),
	},
	modules: {
		archive: operation('modules.archive'),
		bulkCreate: operation('modules.bulkCreate'),
		bulkDelete: operation('modules.bulkDelete'),
		bulkUpdate: operation('modules.bulkUpdate'),
		create: operation('modules.create'),
		list: operation('modules.list'),
		delete: operation('modules.delete'),
		get: operation('modules.get'),
		update: operation('modules.update'),
		manageWorkItems: operation('modules.manageWorkItems'),
		unarchive: operation('modules.unarchive'),
		upsert: operation('modules.upsert'),
	},
	notifications: {
		get: operation('notifications.get'),
		list: operation('notifications.list'),
		markAllRead: operation('notifications.markAllRead'),
		markRead: operation('notifications.markRead'),
		markUnread: operation('notifications.markUnread'),
	},
	projectFeatures: {
		get: operation('projectFeatures.get'),
		update: operation('projectFeatures.update'),
	},
	projectLabels: {
		create: operation('projectLabels.create'),
		list: operation('projectLabels.list'),
		delete: operation('projectLabels.delete'),
		get: operation('projectLabels.get'),
		update: operation('projectLabels.update'),
	},
	projectPages: {
		archive: operation('projectPages.archive'),
		create: operation('projectPages.create'),
		list: operation('projectPages.list'),
		delete: operation('projectPages.delete'),
		get: operation('projectPages.get'),
		update: operation('projectPages.update'),
		unarchive: operation('projectPages.unarchive'),
		createPrivate: operation('projectPages.createPrivate'),
		updatePrivate: operation('projectPages.updatePrivate'),
	},
	projectReleaseComments: {
		create: operation('projectReleaseComments.create'),
		list: operation('projectReleaseComments.list'),
		delete: operation('projectReleaseComments.delete'),
		get: operation('projectReleaseComments.get'),
		update: operation('projectReleaseComments.update'),
	},
	projectReleaseLinks: {
		create: operation('projectReleaseLinks.create'),
		list: operation('projectReleaseLinks.list'),
		delete: operation('projectReleaseLinks.delete'),
		get: operation('projectReleaseLinks.get'),
		update: operation('projectReleaseLinks.update'),
	},
	projectReleases: {
		create: operation('projectReleases.create'),
		list: operation('projectReleases.list'),
		delete: operation('projectReleases.delete'),
		get: operation('projectReleases.get'),
		update: operation('projectReleases.update'),
		getChangelog: operation('projectReleases.getChangelog'),
		updateChangelog: operation('projectReleases.updateChangelog'),
		listLabels: operation('projectReleases.listLabels'),
		manageLabels: operation('projectReleases.manageLabels'),
		listWorkItems: operation('projectReleases.listWorkItems'),
		manageWorkItems: operation('projectReleases.manageWorkItems'),
	},
	projectStates: {
		create: operation('projectStates.create'),
		list: operation('projectStates.list'),
		delete: operation('projectStates.delete'),
		get: operation('projectStates.get'),
		update: operation('projectStates.update'),
		markDefault: operation('projectStates.markDefault'),
	},
	projectViews: {
		create: operation('projectViews.create'),
		list: operation('projectViews.list'),
		delete: operation('projectViews.delete'),
		get: operation('projectViews.get'),
		update: operation('projectViews.update'),
		createPrivate: operation('projectViews.createPrivate'),
		updatePrivate: operation('projectViews.updatePrivate'),
	},
	projects: {
		archive: operation('projects.archive'),
		bulkCreate: operation('projects.bulkCreate'),
		bulkUpdate: operation('projects.bulkUpdate'),
		create: operation('projects.create'),
		list: operation('projects.list'),
		delete: operation('projects.delete'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		getSummary: operation('projects.getSummary'),
		unarchive: operation('projects.unarchive'),
		upsert: operation('projects.upsert'),
	},
	publishedPages: { get: operation('publishedPages.get') },
	recurringWorkItems: {
		create: operation('recurringWorkItems.create'),
		list: operation('recurringWorkItems.list'),
		delete: operation('recurringWorkItems.delete'),
		get: operation('recurringWorkItems.get'),
		update: operation('recurringWorkItems.update'),
	},
	releaseComments: {
		create: operation('releaseComments.create'),
		list: operation('releaseComments.list'),
		delete: operation('releaseComments.delete'),
		get: operation('releaseComments.get'),
		update: operation('releaseComments.update'),
	},
	releaseLabels: {
		create: operation('releaseLabels.create'),
		list: operation('releaseLabels.list'),
		delete: operation('releaseLabels.delete'),
		get: operation('releaseLabels.get'),
		update: operation('releaseLabels.update'),
	},
	releaseLinks: {
		create: operation('releaseLinks.create'),
		list: operation('releaseLinks.list'),
		delete: operation('releaseLinks.delete'),
		get: operation('releaseLinks.get'),
		update: operation('releaseLinks.update'),
	},
	releaseTags: {
		create: operation('releaseTags.create'),
		list: operation('releaseTags.list'),
		delete: operation('releaseTags.delete'),
		get: operation('releaseTags.get'),
		update: operation('releaseTags.update'),
	},
	releases: {
		create: operation('releases.create'),
		list: operation('releases.list'),
		delete: operation('releases.delete'),
		get: operation('releases.get'),
		update: operation('releases.update'),
		getChangelog: operation('releases.getChangelog'),
		updateChangelog: operation('releases.updateChangelog'),
		listLabels: operation('releases.listLabels'),
		manageLabels: operation('releases.manageLabels'),
		listWorkItems: operation('releases.listWorkItems'),
		manageWorkItems: operation('releases.manageWorkItems'),
	},
	states: {
		bulkCreate: operation('states.bulkCreate'),
		bulkDelete: operation('states.bulkDelete'),
		bulkUpdate: operation('states.bulkUpdate'),
		create: operation('states.create'),
		list: operation('states.list'),
		delete: operation('states.delete'),
		get: operation('states.get'),
		update: operation('states.update'),
		upsert: operation('states.upsert'),
	},
	users: { getCurrent: operation('users.getCurrent') },
	webhooks: {
		create: operation('webhooks.create'),
		list: operation('webhooks.list'),
		delete: operation('webhooks.delete'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		regenerateSecret: operation('webhooks.regenerateSecret'),
	},
	workItemActivities: {
		getActivity: operation('workItemActivities.getActivity'),
		listActivities: operation('workItemActivities.listActivities'),
	},
	workItemComments: {
		bulkCreateComments: operation('workItemComments.bulkCreateComments'),
		bulkDeleteComments: operation('workItemComments.bulkDeleteComments'),
		bulkUpdateComments: operation('workItemComments.bulkUpdateComments'),
		createComment: operation('workItemComments.createComment'),
		listComments: operation('workItemComments.listComments'),
		deleteComment: operation('workItemComments.deleteComment'),
		getComment: operation('workItemComments.getComment'),
		updateComment: operation('workItemComments.updateComment'),
		upsertComment: operation('workItemComments.upsertComment'),
		createCommentInternal: operation('workItemComments.createCommentInternal'),
		updateCommentInternal: operation('workItemComments.updateCommentInternal'),
	},
	workItemDependencies: {
		create: operation('workItemDependencies.create'),
		list: operation('workItemDependencies.list'),
		delete: operation('workItemDependencies.delete'),
	},
	workItemLinks: {
		createLink: operation('workItemLinks.createLink'),
		listLinks: operation('workItemLinks.listLinks'),
		deleteLink: operation('workItemLinks.deleteLink'),
		getLink: operation('workItemLinks.getLink'),
		updateLink: operation('workItemLinks.updateLink'),
	},
	workItemPages: {
		create: operation('workItemPages.create'),
		list: operation('workItemPages.list'),
		delete: operation('workItemPages.delete'),
		get: operation('workItemPages.get'),
	},
	workItemProperties: {
		create: operation('workItemProperties.create'),
		list: operation('workItemProperties.list'),
		delete: operation('workItemProperties.delete'),
		get: operation('workItemProperties.get'),
		update: operation('workItemProperties.update'),
	},
	workItemPropertyContexts: {
		createPropertyContext: operation(
			'workItemPropertyContexts.createPropertyContext',
		),
		listPropertyContexts: operation(
			'workItemPropertyContexts.listPropertyContexts',
		),
		deletePropertyContext: operation(
			'workItemPropertyContexts.deletePropertyContext',
		),
		getPropertyContext: operation(
			'workItemPropertyContexts.getPropertyContext',
		),
		updatePropertyContext: operation(
			'workItemPropertyContexts.updatePropertyContext',
		),
	},
	workItemPropertyOptions: {
		createPropertyOption: operation(
			'workItemPropertyOptions.createPropertyOption',
		),
		listPropertyOptions: operation(
			'workItemPropertyOptions.listPropertyOptions',
		),
		deletePropertyOption: operation(
			'workItemPropertyOptions.deletePropertyOption',
		),
		getPropertyOption: operation('workItemPropertyOptions.getPropertyOption'),
		updatePropertyOption: operation(
			'workItemPropertyOptions.updatePropertyOption',
		),
	},
	workItemRelationDefinitions: {
		create: operation('workItemRelationDefinitions.create'),
		list: operation('workItemRelationDefinitions.list'),
		delete: operation('workItemRelationDefinitions.delete'),
		get: operation('workItemRelationDefinitions.get'),
		update: operation('workItemRelationDefinitions.update'),
	},
	workItemRelations: {
		create: operation('workItemRelations.create'),
		list: operation('workItemRelations.list'),
		delete: operation('workItemRelations.delete'),
	},
	workItemSubscribers: {
		getSubscribersByIdentifier: operation(
			'workItemSubscribers.getSubscribersByIdentifier',
		),
		updateSubscribersByIdentifier: operation(
			'workItemSubscribers.updateSubscribersByIdentifier',
		),
		getSubscribers: operation('workItemSubscribers.getSubscribers'),
		updateSubscribers: operation('workItemSubscribers.updateSubscribers'),
	},
	workItemTypeProperties: {
		attachTypeProperty: operation('workItemTypeProperties.attachTypeProperty'),
		listTypeProperties: operation('workItemTypeProperties.listTypeProperties'),
		detachTypeProperty: operation('workItemTypeProperties.detachTypeProperty'),
		getTypeProperty: operation('workItemTypeProperties.getTypeProperty'),
	},
	workItemTypes: {
		create: operation('workItemTypes.create'),
		list: operation('workItemTypes.list'),
		delete: operation('workItemTypes.delete'),
		get: operation('workItemTypes.get'),
		update: operation('workItemTypes.update'),
		enable: operation('workItemTypes.enable'),
		getAudiences: operation('workItemTypes.getAudiences'),
		updateAudiences: operation('workItemTypes.updateAudiences'),
		getSchema: operation('workItemTypes.getSchema'),
		import: operation('workItemTypes.import'),
		removeImported: operation('workItemTypes.removeImported'),
		markDefault: operation('workItemTypes.markDefault'),
	},
	workItemVotes: {
		cast: operation('workItemVotes.cast'),
		list: operation('workItemVotes.list'),
		retract: operation('workItemVotes.retract'),
	},
	workItemWorklogs: {
		createWorklog: operation('workItemWorklogs.createWorklog'),
		listWorklogs: operation('workItemWorklogs.listWorklogs'),
		deleteWorklog: operation('workItemWorklogs.deleteWorklog'),
		getWorklog: operation('workItemWorklogs.getWorklog'),
		updateWorklog: operation('workItemWorklogs.updateWorklog'),
		getProjectWorklogSummary: operation(
			'workItemWorklogs.getProjectWorklogSummary',
		),
		listProjectWorklogs: operation('workItemWorklogs.listProjectWorklogs'),
		listWorkspaceWorklogs: operation('workItemWorklogs.listWorkspaceWorklogs'),
	},
	workItems: {
		archive: operation('workItems.archive'),
		bulkCreate: operation('workItems.bulkCreate'),
		bulkDelete: operation('workItems.bulkDelete'),
		bulkUpdate: operation('workItems.bulkUpdate'),
		create: operation('workItems.create'),
		list: operation('workItems.list'),
		delete: operation('workItems.delete'),
		get: operation('workItems.get'),
		update: operation('workItems.update'),
		getAudiences: operation('workItems.getAudiences'),
		updateAudiences: operation('workItems.updateAudiences'),
		getByIdentifier: operation('workItems.getByIdentifier'),
		listWorkspace: operation('workItems.listWorkspace'),
		reorder: operation('workItems.reorder'),
		unarchive: operation('workItems.unarchive'),
		upsert: operation('workItems.upsert'),
	},
	workspaceFeatures: {
		get: operation('workspaceFeatures.get'),
		update: operation('workspaceFeatures.update'),
	},
	workspacePages: {
		archive: operation('workspacePages.archive'),
		create: operation('workspacePages.create'),
		list: operation('workspacePages.list'),
		delete: operation('workspacePages.delete'),
		get: operation('workspacePages.get'),
		update: operation('workspacePages.update'),
		unarchive: operation('workspacePages.unarchive'),
		createPrivate: operation('workspacePages.createPrivate'),
		updatePrivate: operation('workspacePages.updatePrivate'),
	},
	workspaceViews: {
		create: operation('workspaceViews.create'),
		list: operation('workspaceViews.list'),
		delete: operation('workspaceViews.delete'),
		get: operation('workspaceViews.get'),
		update: operation('workspaceViews.update'),
		createPrivate: operation('workspaceViews.createPrivate'),
		updatePrivate: operation('workspaceViews.updatePrivate'),
	},
	workspaces: { get: operation('workspaces.get') },
	audiences: {
		list: operation('audiences.list'),
		get: operation('audiences.get'),
		listAudienceEffectiveUsers: operation(
			'audiences.listAudienceEffectiveUsers',
		),
		listAudienceWorkItemTypes: operation('audiences.listAudienceWorkItemTypes'),
		listAudienceWorkItems: operation('audiences.listAudienceWorkItems'),
	},
	auditLogs: {
		get: operation('auditLogs.get'),
		list: operation('auditLogs.list'),
	},
	collections: {
		list: operation('collections.list'),
		get: operation('collections.get'),
		listCollectionMembers: operation('collections.listCollectionMembers'),
		listCollectionPages: operation('collections.listCollectionPages'),
		search: operation('collections.search'),
	},
	dashboards: {
		list: operation('dashboards.list'),
		get: operation('dashboards.get'),
		listWidgetTypes: operation('dashboards.listWidgetTypes'),
	},
	permissionGrants: {
		list: operation('permissionGrants.list'),
		get: operation('permissionGrants.get'),
	},
	permissionSchemes: {
		list: operation('permissionSchemes.list'),
		get: operation('permissionSchemes.get'),
	},
	permissions: {
		check: operation('permissions.check'),
		getProjectPermissions: operation('permissions.getProjectPermissions'),
		getResourceRelation: operation('permissions.getResourceRelation'),
		getWorkspacePermissions: operation('permissions.getWorkspacePermissions'),
		listAccessibleResources: operation('permissions.listAccessibleResources'),
		listResourcePermissions: operation('permissions.listResourcePermissions'),
	},
	projectPageAttachments: {
		upload: operation('projectPageAttachments.upload'),
		list: operation('projectPageAttachments.list'),
		remove: operation('projectPageAttachments.remove'),
		get: operation('projectPageAttachments.get'),
		confirm: operation('projectPageAttachments.confirm'),
	},
	roles: { list: operation('roles.list'), get: operation('roles.get') },
	stickies: {
		list: operation('stickies.list'),
		get: operation('stickies.get'),
	},
	teamspaces: {
		list: operation('teamspaces.list'),
		get: operation('teamspaces.get'),
		listTeamspaceMembers: operation('teamspaces.listTeamspaceMembers'),
		listTeamspaceProjects: operation('teamspaces.listTeamspaceProjects'),
	},
	workItemAttachments: {
		confirm: operation('workItemAttachments.confirm'),
		remove: operation('workItemAttachments.remove'),
		get: operation('workItemAttachments.get'),
		upload: operation('workItemAttachments.upload'),
		list: operation('workItemAttachments.list'),
	},
	workItemTypeGovernance: {
		list: operation('workItemTypeGovernance.list'),
		get: operation('workItemTypeGovernance.get'),
		getWorkItemTypeGovernance: operation(
			'workItemTypeGovernance.getWorkItemTypeGovernance',
		),
	},
	workflowStates: {
		list: operation('workflowStates.list'),
		get: operation('workflowStates.get'),
	},
	workflowTransitions: {
		list: operation('workflowTransitions.list'),
		get: operation('workflowTransitions.get'),
	},
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
	},
	workspacePageAttachments: {
		upload: operation('workspacePageAttachments.upload'),
		list: operation('workspacePageAttachments.list'),
		remove: operation('workspacePageAttachments.remove'),
		get: operation('workspacePageAttachments.get'),
		confirm: operation('workspacePageAttachments.confirm'),
	},
	workspaceStates: {
		list: operation('workspaceStates.list'),
		get: operation('workspaceStates.get'),
	},
	workspaceWorkItemProperties: {
		list: operation('workspaceWorkItemProperties.list'),
		get: operation('workspaceWorkItemProperties.get'),
	},
	workspaceWorkItemPropertyOptions: {
		list: operation('workspaceWorkItemPropertyOptions.list'),
		get: operation('workspaceWorkItemPropertyOptions.get'),
	},
	workspaceWorkItemTypeProperties: {
		list: operation('workspaceWorkItemTypeProperties.list'),
		get: operation('workspaceWorkItemTypeProperties.get'),
	},
	workspaceWorkItemTypes: {
		list: operation('workspaceWorkItemTypes.list'),
		get: operation('workspaceWorkItemTypes.get'),
		getWorkspaceWorkItemTypeAudiences: operation(
			'workspaceWorkItemTypes.getWorkspaceWorkItemTypeAudiences',
		),
	},
	workspaceWorkflowStates: {
		list: operation('workspaceWorkflowStates.list'),
		get: operation('workspaceWorkflowStates.get'),
	},
	workspaceWorkflowTransitions: {
		list: operation('workspaceWorkflowTransitions.list'),
		get: operation('workspaceWorkflowTransitions.get'),
	},
	workspaceWorkflows: {
		list: operation('workspaceWorkflows.list'),
		get: operation('workspaceWorkflows.get'),
		getWorkspaceWorkflowUsage: operation(
			'workspaceWorkflows.getWorkspaceWorkflowUsage',
		),
	},
};
