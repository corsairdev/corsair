import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { YouTrackContext } from '../index';
import { routes } from './routes';
import {
	youtrackEndpointInputSchemas as inputs,
	youtrackEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<YouTrackContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid YouTrack ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const request = input.data as Record<string, unknown>;
		const refresh = (
			ctx as YouTrackContext & { _refreshAuth?: () => Promise<string> }
		)._refreshAuth;
		// Core retries reads. For writes retry only an explicit authentication refusal,
		// using the same validated arguments. A second refusal propagates.
		const raw = await send(ctx.key, id, request).catch(async (error) => {
			if (
				riskLevel === 'read' ||
				!refresh ||
				!(error instanceof ApiError) ||
				error.status !== 401
			)
				throw error;
			return send(await refresh(), id, request);
		});
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty YouTrack ' +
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
	activities: {
		list: operation('activities.list'),
		get: operation('activities.get'),
	},
	activitiesPage: { get: operation('activitiesPage.get') },
	buildBundles: {
		list: operation('buildBundles.list'),
		create: operation('buildBundles.create'),
		get: operation('buildBundles.get'),
		update: operation('buildBundles.update'),
		remove: operation('buildBundles.remove'),
		listValues: operation('buildBundles.listValues'),
		createValue: operation('buildBundles.createValue'),
		getValue: operation('buildBundles.getValue'),
		updateValue: operation('buildBundles.updateValue'),
		removeValue: operation('buildBundles.removeValue'),
	},
	enumBundles: {
		list: operation('enumBundles.list'),
		create: operation('enumBundles.create'),
		get: operation('enumBundles.get'),
		update: operation('enumBundles.update'),
		remove: operation('enumBundles.remove'),
		listValues: operation('enumBundles.listValues'),
		createValue: operation('enumBundles.createValue'),
		getValue: operation('enumBundles.getValue'),
		updateValue: operation('enumBundles.updateValue'),
		removeValue: operation('enumBundles.removeValue'),
	},
	ownedFieldBundles: {
		list: operation('ownedFieldBundles.list'),
		create: operation('ownedFieldBundles.create'),
		get: operation('ownedFieldBundles.get'),
		update: operation('ownedFieldBundles.update'),
		remove: operation('ownedFieldBundles.remove'),
		listValues: operation('ownedFieldBundles.listValues'),
		createValue: operation('ownedFieldBundles.createValue'),
		getValue: operation('ownedFieldBundles.getValue'),
		updateValue: operation('ownedFieldBundles.updateValue'),
		removeValue: operation('ownedFieldBundles.removeValue'),
	},
	stateBundles: {
		list: operation('stateBundles.list'),
		create: operation('stateBundles.create'),
		get: operation('stateBundles.get'),
		update: operation('stateBundles.update'),
		remove: operation('stateBundles.remove'),
		listValues: operation('stateBundles.listValues'),
		createValue: operation('stateBundles.createValue'),
		getValue: operation('stateBundles.getValue'),
		updateValue: operation('stateBundles.updateValue'),
		removeValue: operation('stateBundles.removeValue'),
	},
	userBundles: {
		list: operation('userBundles.list'),
		create: operation('userBundles.create'),
		get: operation('userBundles.get'),
		update: operation('userBundles.update'),
		remove: operation('userBundles.remove'),
		listAggregatedUsers: operation('userBundles.listAggregatedUsers'),
		listGroups: operation('userBundles.listGroups'),
		createGroup: operation('userBundles.createGroup'),
		getGroup: operation('userBundles.getGroup'),
		removeGroup: operation('userBundles.removeGroup'),
		listIndividuals: operation('userBundles.listIndividuals'),
		createIndividual: operation('userBundles.createIndividual'),
		getIndividual: operation('userBundles.getIndividual'),
		removeIndividual: operation('userBundles.removeIndividual'),
	},
	versionBundles: {
		list: operation('versionBundles.list'),
		create: operation('versionBundles.create'),
		get: operation('versionBundles.get'),
		update: operation('versionBundles.update'),
		remove: operation('versionBundles.remove'),
		listValues: operation('versionBundles.listValues'),
		createValue: operation('versionBundles.createValue'),
		getValue: operation('versionBundles.getValue'),
		updateValue: operation('versionBundles.updateValue'),
		removeValue: operation('versionBundles.removeValue'),
	},
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		get: operation('customFields.get'),
		update: operation('customFields.update'),
		remove: operation('customFields.remove'),
		getFieldDefault: operation('customFields.getFieldDefault'),
		updateFieldDefault: operation('customFields.updateFieldDefault'),
		listInstances: operation('customFields.listInstances'),
	},
	types: { list: operation('types.list') },
	globalSettings: {
		get: operation('globalSettings.get'),
		update: operation('globalSettings.update'),
		getAppearanceSetting: operation('globalSettings.getAppearanceSetting'),
		updateAppearanceSetting: operation(
			'globalSettings.updateAppearanceSetting',
		),
		getLocaleSetting: operation('globalSettings.getLocaleSetting'),
		updateLocaleSetting: operation('globalSettings.updateLocaleSetting'),
		getNotificationSetting: operation('globalSettings.getNotificationSetting'),
		updateNotificationSetting: operation(
			'globalSettings.updateNotificationSetting',
		),
		getRestSetting: operation('globalSettings.getRestSetting'),
		updateRestSetting: operation('globalSettings.updateRestSetting'),
		getSystemSetting: operation('globalSettings.getSystemSetting'),
		updateSystemSetting: operation('globalSettings.updateSystemSetting'),
	},
	organizations: {
		list: operation('organizations.list'),
		create: operation('organizations.create'),
		get: operation('organizations.get'),
		update: operation('organizations.update'),
		remove: operation('organizations.remove'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		remove: operation('projects.remove'),
		listArticles: operation('projects.listArticles'),
		listCustomFields: operation('projects.listCustomFields'),
		createCustomField: operation('projects.createCustomField'),
		getCustomField: operation('projects.getCustomField'),
		updateCustomField: operation('projects.updateCustomField'),
		removeCustomField: operation('projects.removeCustomField'),
		listIssues: operation('projects.listIssues'),
		createIssue: operation('projects.createIssue'),
		getIssue: operation('projects.getIssue'),
		updateIssue: operation('projects.updateIssue'),
		removeIssue: operation('projects.removeIssue'),
		getTeam: operation('projects.getTeam'),
		updateTeam: operation('projects.updateTeam'),
		listTeamGroups: operation('projects.listTeamGroups'),
		createTeamGroup: operation('projects.createTeamGroup'),
		removeTeamGroup: operation('projects.removeTeamGroup'),
		listTeamOwnUsers: operation('projects.listTeamOwnUsers'),
		createTeamOwnUser: operation('projects.createTeamOwnUser'),
		removeTeamOwnUser: operation('projects.removeTeamOwnUser'),
		listTeamUsers: operation('projects.listTeamUsers'),
		getTimeTrackingSetting: operation('projects.getTimeTrackingSetting'),
		updateTimeTrackingSetting: operation('projects.updateTimeTrackingSetting'),
		listTimeTrackingSettingsWorkItemTypes: operation(
			'projects.listTimeTrackingSettingsWorkItemTypes',
		),
		createTimeTrackingWorkItemType: operation(
			'projects.createTimeTrackingWorkItemType',
		),
		getTimeTrackingSettingsWorkItemType: operation(
			'projects.getTimeTrackingSettingsWorkItemType',
		),
		removeTimeTrackingSettingsWorkItemType: operation(
			'projects.removeTimeTrackingSettingsWorkItemType',
		),
	},
	telemetry: { get: operation('telemetry.get') },
	timeTrackingSettings: {
		get: operation('timeTrackingSettings.get'),
		listWorkItemTypes: operation('timeTrackingSettings.listWorkItemTypes'),
		createWorkItemType: operation('timeTrackingSettings.createWorkItemType'),
		getWorkItemType: operation('timeTrackingSettings.getWorkItemType'),
		updateWorkItemType: operation('timeTrackingSettings.updateWorkItemType'),
		removeWorkItemType: operation('timeTrackingSettings.removeWorkItemType'),
		getWorkTimeSetting: operation('timeTrackingSettings.getWorkTimeSetting'),
		updateWorkTimeSetting: operation(
			'timeTrackingSettings.updateWorkTimeSetting',
		),
	},
	agiles: {
		list: operation('agiles.list'),
		create: operation('agiles.create'),
		get: operation('agiles.get'),
		update: operation('agiles.update'),
		remove: operation('agiles.remove'),
		listSprints: operation('agiles.listSprints'),
		createSprint: operation('agiles.createSprint'),
		getSprint: operation('agiles.getSprint'),
		updateSprint: operation('agiles.updateSprint'),
		removeSprint: operation('agiles.removeSprint'),
	},
	articles: {
		list: operation('articles.list'),
		create: operation('articles.create'),
		get: operation('articles.get'),
		update: operation('articles.update'),
		remove: operation('articles.remove'),
		listAttachments: operation('articles.listAttachments'),
		createAttachment: operation('articles.createAttachment'),
		getAttachment: operation('articles.getAttachment'),
		updateAttachment: operation('articles.updateAttachment'),
		removeAttachment: operation('articles.removeAttachment'),
		listChildArticles: operation('articles.listChildArticles'),
		createChildArticle: operation('articles.createChildArticle'),
		getChildArticle: operation('articles.getChildArticle'),
		updateChildArticle: operation('articles.updateChildArticle'),
		removeChildArticle: operation('articles.removeChildArticle'),
		listComments: operation('articles.listComments'),
		createComment: operation('articles.createComment'),
		getComment: operation('articles.getComment'),
		updateComment: operation('articles.updateComment'),
		removeComment: operation('articles.removeComment'),
		listCommentReactions: operation('articles.listCommentReactions'),
		createCommentReaction: operation('articles.createCommentReaction'),
		getCommentReaction: operation('articles.getCommentReaction'),
		removeCommentReaction: operation('articles.removeCommentReaction'),
		getParentArticle: operation('articles.getParentArticle'),
		listTags: operation('articles.listTags'),
		addTag: operation('articles.addTag'),
		getTag: operation('articles.getTag'),
		removeTag: operation('articles.removeTag'),
	},
	assignedRoles: {
		list: operation('assignedRoles.list'),
		create: operation('assignedRoles.create'),
		get: operation('assignedRoles.get'),
		remove: operation('assignedRoles.remove'),
	},
	commands: {
		apply: operation('commands.apply'),
		suggest: operation('commands.suggest'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		listOwnUsers: operation('groups.listOwnUsers'),
		updateOwnUser: operation('groups.updateOwnUser'),
		listSubGroups: operation('groups.listSubGroups'),
		listUsers: operation('groups.listUsers'),
	},
	issueLinkTypes: {
		list: operation('issueLinkTypes.list'),
		create: operation('issueLinkTypes.create'),
		get: operation('issueLinkTypes.get'),
		update: operation('issueLinkTypes.update'),
		remove: operation('issueLinkTypes.remove'),
	},
	issues: {
		list: operation('issues.list'),
		create: operation('issues.create'),
		get: operation('issues.get'),
		update: operation('issues.update'),
		remove: operation('issues.remove'),
		listActivities: operation('issues.listActivities'),
		getActivity: operation('issues.getActivity'),
		getActivitiesPage: operation('issues.getActivitiesPage'),
		listAttachments: operation('issues.listAttachments'),
		uploadAttachments: operation('issues.uploadAttachments'),
		getAttachment: operation('issues.getAttachment'),
		updateAttachment: operation('issues.updateAttachment'),
		removeAttachment: operation('issues.removeAttachment'),
		listComments: operation('issues.listComments'),
		createComment: operation('issues.createComment'),
		getComment: operation('issues.getComment'),
		updateComment: operation('issues.updateComment'),
		removeComment: operation('issues.removeComment'),
		listCommentReactions: operation('issues.listCommentReactions'),
		createCommentReaction: operation('issues.createCommentReaction'),
		getCommentReaction: operation('issues.getCommentReaction'),
		removeCommentReaction: operation('issues.removeCommentReaction'),
		listCustomFields: operation('issues.listCustomFields'),
		getCustomField: operation('issues.getCustomField'),
		updateCustomField: operation('issues.updateCustomField'),
		listLinks: operation('issues.listLinks'),
		getLink: operation('issues.getLink'),
		listLinkedIssues: operation('issues.listLinkedIssues'),
		linkIssue: operation('issues.linkIssue'),
		unlinkIssue: operation('issues.unlinkIssue'),
		getProject: operation('issues.getProject'),
		updateProject: operation('issues.updateProject'),
		listSprints: operation('issues.listSprints'),
		listTags: operation('issues.listTags'),
		addTag: operation('issues.addTag'),
		getTag: operation('issues.getTag'),
		removeTag: operation('issues.removeTag'),
		getTimeTracking: operation('issues.getTimeTracking'),
		listWorkItems: operation('issues.listWorkItems'),
		createWorkItem: operation('issues.createWorkItem'),
		getWorkItem: operation('issues.getWorkItem'),
		updateWorkItem: operation('issues.updateWorkItem'),
		removeWorkItem: operation('issues.removeWorkItem'),
		listVcsChanges: operation('issues.listVcsChanges'),
		createVcsChange: operation('issues.createVcsChange'),
		getVcsChange: operation('issues.getVcsChange'),
		updateVcsChange: operation('issues.updateVcsChange'),
		removeVcsChange: operation('issues.removeVcsChange'),
		count: operation('issues.count'),
		createAndNotify: operation('issues.createAndNotify'),
		updateAndNotify: operation('issues.updateAndNotify'),
		createCommentAndNotify: operation('issues.createCommentAndNotify'),
		updateCommentAndNotify: operation('issues.updateCommentAndNotify'),
		updateCustomFieldAndNotify: operation('issues.updateCustomFieldAndNotify'),
	},
	permissions: { list: operation('permissions.list') },
	roles: {
		list: operation('roles.list'),
		create: operation('roles.create'),
		get: operation('roles.get'),
		update: operation('roles.update'),
		remove: operation('roles.remove'),
	},
	savedQueries: {
		list: operation('savedQueries.list'),
		create: operation('savedQueries.create'),
		get: operation('savedQueries.get'),
		update: operation('savedQueries.update'),
		remove: operation('savedQueries.remove'),
		createWithSharing: operation('savedQueries.createWithSharing'),
	},
	search: { suggest: operation('search.suggest') },
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		update: operation('tags.update'),
		remove: operation('tags.remove'),
		listIssues: operation('tags.listIssues'),
		createWithSharing: operation('tags.createWithSharing'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		remove: operation('users.remove'),
		getProfilesGeneral: operation('users.getProfilesGeneral'),
		updateProfilesGeneral: operation('users.updateProfilesGeneral'),
		getProfilesNotification: operation('users.getProfilesNotification'),
		updateProfilesNotification: operation('users.updateProfilesNotification'),
		getProfilesTimetracking: operation('users.getProfilesTimetracking'),
		updateProfilesTimetracking: operation('users.updateProfilesTimetracking'),
		listSavedQueries: operation('users.listSavedQueries'),
		listTags: operation('users.listTags'),
		me: operation('users.me'),
	},
	workItems: {
		list: operation('workItems.list'),
		get: operation('workItems.get'),
	},
};
