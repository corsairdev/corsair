import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { OpenProjectContext } from '../index';
import { routes } from './routes';
import {
	openprojectEndpointInputSchemas as inputs,
	openprojectEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OpenProjectContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid OpenProject ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty OpenProject ' +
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
	projects: {
		copy: operation('projects.copy'),
		getCopyStatus: operation('projects.getCopyStatus'),
		list: operation('projects.list'),
		create: operation('projects.create'),
		validateCreateForm: operation('projects.validateCreateForm'),
		delete: operation('projects.delete'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		validateUpdateForm: operation('projects.validateUpdateForm'),
		validateCopyForm: operation('projects.validateCopyForm'),
		getStatus: operation('projects.getStatus'),
		listAvailableParentCandidates: operation(
			'projects.listAvailableParentCandidates',
		),
	},
	root: { get: operation('root.get') },
	actionsCapabilities: {
		listActions: operation('actionsCapabilities.listActions'),
		getAction: operation('actionsCapabilities.getAction'),
		listCapabilities: operation('actionsCapabilities.listCapabilities'),
		getGlobalContext: operation('actionsCapabilities.getGlobalContext'),
		getCapabilities: operation('actionsCapabilities.getCapabilities'),
	},
	activities: {
		getActivity: operation('activities.getActivity'),
		updateActivity: operation('activities.updateActivity'),
		listActivityAttachments: operation('activities.listActivityAttachments'),
		createActivityAttachment: operation('activities.createActivityAttachment'),
		listActivityEmojiReactions: operation(
			'activities.listActivityEmojiReactions',
		),
		toggleActivityEmojiReaction: operation(
			'activities.toggleActivityEmojiReaction',
		),
		listWorkPackageEmojiReactions: operation(
			'activities.listWorkPackageEmojiReactions',
		),
	},
	attachments: {
		create: operation('attachments.create'),
		delete: operation('attachments.delete'),
		get: operation('attachments.get'),
		completeUpload: operation('attachments.completeUpload'),
		listByMeeting: operation('attachments.listByMeeting'),
		addToMeeting: operation('attachments.addToMeeting'),
		listByPost: operation('attachments.listByPost'),
		addToPost: operation('attachments.addToPost'),
		listWorkPackage: operation('attachments.listWorkPackage'),
		createWorkPackage: operation('attachments.createWorkPackage'),
	},
	budgets: {
		get: operation('budgets.get'),
		getOfAProject: operation('budgets.getOfAProject'),
	},
	categories: {
		getCategory: operation('categories.getCategory'),
		listOfAWorkspace: operation('categories.listOfAWorkspace'),
	},
	configuration: {
		get: operation('configuration.get'),
		getProject: operation('configuration.getProject'),
	},
	customActions: {
		get: operation('customActions.get'),
		execute: operation('customActions.execute'),
	},
	customFields: {
		get: operation('customFields.get'),
		getItems: operation('customFields.getItems'),
		getItem: operation('customFields.getItem'),
		getItemBranch: operation('customFields.getItemBranch'),
	},
	customOptions: { get: operation('customOptions.get') },
	workSchedule: {
		listNonWorkingDays: operation('workSchedule.listNonWorkingDays'),
		getNonWorkingDay: operation('workSchedule.getNonWorkingDay'),
		listWeekDays: operation('workSchedule.listWeekDays'),
		getWeekDay: operation('workSchedule.getWeekDay'),
		listDays: operation('workSchedule.listDays'),
		getDay: operation('workSchedule.getDay'),
	},
	documents: {
		list: operation('documents.list'),
		get: operation('documents.get'),
		update: operation('documents.update'),
	},
	fileLinks: {
		get: operation('fileLinks.get'),
		delete: operation('fileLinks.delete'),
	},
	grids: {
		list: operation('grids.list'),
		create: operation('grids.create'),
		validateCreateForm: operation('grids.validateCreateForm'),
		get: operation('grids.get'),
		update: operation('grids.update'),
		validateUpdateForm: operation('grids.validateUpdateForm'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		delete: operation('groups.delete'),
		get: operation('groups.get'),
		update: operation('groups.update'),
	},
	helpTexts: {
		list: operation('helpTexts.list'),
		get: operation('helpTexts.get'),
	},
	labels: {
		listAll: operation('labels.listAll'),
		create: operation('labels.create'),
		get: operation('labels.get'),
		listByWorkspace: operation('labels.listByWorkspace'),
	},
	meetings: {
		list: operation('meetings.list'),
		create: operation('meetings.create'),
		get: operation('meetings.get'),
		update: operation('meetings.update'),
		delete: operation('meetings.delete'),
		listAgendaItems: operation('meetings.listAgendaItems'),
		getAgendaItemBy: operation('meetings.getAgendaItemBy'),
		createAgendaItem: operation('meetings.createAgendaItem'),
		getAgendaItem: operation('meetings.getAgendaItem'),
		updateAgendaItem: operation('meetings.updateAgendaItem'),
		deleteAgendaItem: operation('meetings.deleteAgendaItem'),
		moveAgendaItemToNext: operation('meetings.moveAgendaItemToNext'),
		upvoteAgendaItem: operation('meetings.upvoteAgendaItem'),
		downvoteAgendaItem: operation('meetings.downvoteAgendaItem'),
		upvoteAgendaItemBy: operation('meetings.upvoteAgendaItemBy'),
		downvoteAgendaItemBy: operation('meetings.downvoteAgendaItemBy'),
		listOutcomes: operation('meetings.listOutcomes'),
		getOutcomeByAgendaItem: operation('meetings.getOutcomeByAgendaItem'),
		createOutcome: operation('meetings.createOutcome'),
		getOutcome: operation('meetings.getOutcome'),
		updateOutcome: operation('meetings.updateOutcome'),
		deleteOutcome: operation('meetings.deleteOutcome'),
		validateUpdateForm: operation('meetings.validateUpdateForm'),
		listSections: operation('meetings.listSections'),
		getSectionBy: operation('meetings.getSectionBy'),
		createSection: operation('meetings.createSection'),
		getSection: operation('meetings.getSection'),
		updateSection: operation('meetings.updateSection'),
		deleteSection: operation('meetings.deleteSection'),
		validateCreateForm: operation('meetings.validateCreateForm'),
		getSchema: operation('meetings.getSchema'),
	},
	memberships: {
		list: operation('memberships.list'),
		create: operation('memberships.create'),
		listAvailableProjectsFor: operation('memberships.listAvailableProjectsFor'),
		validateCreateForm: operation('memberships.validateCreateForm'),
		getSchema: operation('memberships.getSchema'),
		delete: operation('memberships.delete'),
		get: operation('memberships.get'),
		update: operation('memberships.update'),
		validateUpdateForm: operation('memberships.validateUpdateForm'),
	},
	userPreferences: {
		getMyPreferences: operation('userPreferences.getMyPreferences'),
		updateMyPreferences: operation('userPreferences.updateMyPreferences'),
	},
	news: {
		list: operation('news.list'),
		create: operation('news.create'),
		get: operation('news.get'),
		update: operation('news.update'),
		delete: operation('news.delete'),
	},
	notifications: {
		list: operation('notifications.list'),
		read: operation('notifications.read'),
		unread: operation('notifications.unread'),
		get: operation('notifications.get'),
		getDetail: operation('notifications.getDetail'),
		readNotification: operation('notifications.readNotification'),
		unreadNotification: operation('notifications.unreadNotification'),
	},
	placeholderUsers: {
		list: operation('placeholderUsers.list'),
		create: operation('placeholderUsers.create'),
		delete: operation('placeholderUsers.delete'),
		get: operation('placeholderUsers.get'),
		update: operation('placeholderUsers.update'),
	},
	portfolios: {
		list: operation('portfolios.list'),
		get: operation('portfolios.get'),
		update: operation('portfolios.update'),
		delete: operation('portfolios.delete'),
		validateUpdateForm: operation('portfolios.validateUpdateForm'),
	},
	posts: { get: operation('posts.get') },
	principals: { list: operation('principals.list') },
	hourlyRates: {
		listPrincipal: operation('hourlyRates.listPrincipal'),
		createPrincipal: operation('hourlyRates.createPrincipal'),
		getPrincipal: operation('hourlyRates.getPrincipal'),
		updatePrincipal: operation('hourlyRates.updatePrincipal'),
		deletePrincipal: operation('hourlyRates.deletePrincipal'),
	},
	priorities: {
		listAll: operation('priorities.listAll'),
		getPriority: operation('priorities.getPriority'),
	},
	programs: {
		list: operation('programs.list'),
		get: operation('programs.get'),
		update: operation('programs.update'),
		delete: operation('programs.delete'),
		validateUpdateForm: operation('programs.validateUpdateForm'),
	},
	projectPhases: { get: operation('projectPhases.get') },
	projectPhaseDefinitions: {
		list: operation('projectPhaseDefinitions.list'),
		get: operation('projectPhaseDefinitions.get'),
	},
	storages: {
		listProject: operation('storages.listProject'),
		getProject: operation('storages.getProject'),
		list: operation('storages.list'),
		create: operation('storages.create'),
		get: operation('storages.get'),
		update: operation('storages.update'),
		delete: operation('storages.delete'),
		getFiles: operation('storages.getFiles'),
		getFile: operation('storages.getFile'),
		createFolder: operation('storages.createFolder'),
	},
	sprints: {
		listInProject: operation('sprints.listInProject'),
		list: operation('sprints.list'),
		get: operation('sprints.get'),
	},
	queries: {
		list: operation('queries.list'),
		createQuery: operation('queries.createQuery'),
		listAvailableProjectsForQuery: operation(
			'queries.listAvailableProjectsForQuery',
		),
		getDefaultQuery: operation('queries.getDefaultQuery'),
		validateQueryCreateForm: operation('queries.validateQueryCreateForm'),
		getSchemaForGlobal: operation('queries.getSchemaForGlobal'),
		deleteQuery: operation('queries.deleteQuery'),
		getQuery: operation('queries.getQuery'),
		updateQuery: operation('queries.updateQuery'),
		validateQueryUpdateForm: operation('queries.validateQueryUpdateForm'),
		starQuery: operation('queries.starQuery'),
		unstarQuery: operation('queries.unstarQuery'),
		getDefaultQueryForWorkspace: operation(
			'queries.getDefaultQueryForWorkspace',
		),
		getSchemaForWorkspace: operation('queries.getSchemaForWorkspace'),
	},
	queryColumns: { get: operation('queryColumns.get') },
	queryFilterInstanceSchema: {
		listQueryFilterInstanceSchemas: operation(
			'queryFilterInstanceSchema.listQueryFilterInstanceSchemas',
		),
		get: operation('queryFilterInstanceSchema.get'),
		listQueryFilterInstanceSchemasForWorkspace: operation(
			'queryFilterInstanceSchema.listQueryFilterInstanceSchemasForWorkspace',
		),
	},
	queryFilters: { get: operation('queryFilters.get') },
	queryOperators: { get: operation('queryOperators.get') },
	querySortBys: { get: operation('querySortBys.get') },
	recurringMeetings: {
		list: operation('recurringMeetings.list'),
		create: operation('recurringMeetings.create'),
		get: operation('recurringMeetings.get'),
		update: operation('recurringMeetings.update'),
		delete: operation('recurringMeetings.delete'),
		end: operation('recurringMeetings.end'),
		completeTemplate: operation('recurringMeetings.completeTemplate'),
		listOccurrencesUpcoming: operation(
			'recurringMeetings.listOccurrencesUpcoming',
		),
		listOccurrencesPast: operation('recurringMeetings.listOccurrencesPast'),
		listOccurrencesCancelled: operation(
			'recurringMeetings.listOccurrencesCancelled',
		),
		listOccurrencesOpen: operation('recurringMeetings.listOccurrencesOpen'),
		cancelOccurrence: operation('recurringMeetings.cancelOccurrence'),
		createOccurrence: operation('recurringMeetings.createOccurrence'),
	},
	relations: {
		list: operation('relations.list'),
		get: operation('relations.get'),
		delete: operation('relations.delete'),
		update: operation('relations.update'),
		create: operation('relations.create'),
	},
	repositories: {
		getRepositoryBranch: operation('repositories.getRepositoryBranch'),
		getRepositoryCommit: operation('repositories.getRepositoryCommit'),
		getRepositoryIssue: operation('repositories.getRepositoryIssue'),
		getRepositoryMergeRequest: operation(
			'repositories.getRepositoryMergeRequest',
		),
		listRepositoryMergeRequestPipelines: operation(
			'repositories.listRepositoryMergeRequestPipelines',
		),
		getRepositoryPipeline: operation('repositories.getRepositoryPipeline'),
	},
	revisions: { get: operation('revisions.get') },
	reminders: {
		list: operation('reminders.list'),
		update: operation('reminders.update'),
		delete: operation('reminders.delete'),
	},
	roles: { list: operation('roles.list'), get: operation('roles.get') },
	statuses: {
		list: operation('statuses.list'),
		getStatus: operation('statuses.getStatus'),
	},
	timeEntries: {
		list: operation('timeEntries.list'),
		createTimeEntry: operation('timeEntries.createTimeEntry'),
		validateTimeEntryUpdateForm: operation(
			'timeEntries.validateTimeEntryUpdateForm',
		),
		listAvailableProjectsFor: operation('timeEntries.listAvailableProjectsFor'),
		validateTimeEntryCreateForm: operation(
			'timeEntries.validateTimeEntryCreateForm',
		),
		getTimeEntrySchema: operation('timeEntries.getTimeEntrySchema'),
		deleteTimeEntry: operation('timeEntries.deleteTimeEntry'),
		getTimeEntry: operation('timeEntries.getTimeEntry'),
		updateTimeEntry: operation('timeEntries.updateTimeEntry'),
	},
	timeEntryActivities: {
		getTimeEntriesActivity: operation(
			'timeEntryActivities.getTimeEntriesActivity',
		),
	},
	types: {
		listAll: operation('types.listAll'),
		get: operation('types.get'),
		listAvailableInAWorkspace: operation('types.listAvailableInAWorkspace'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		getSchema: operation('users.getSchema'),
		delete: operation('users.delete'),
		get: operation('users.get'),
		update: operation('users.update'),
		validateUpdateForm: operation('users.validateUpdateForm'),
		unlock: operation('users.unlock'),
		lock: operation('users.lock'),
	},
	userWorkingTimes: {
		listUserNonWorkingTimes: operation(
			'userWorkingTimes.listUserNonWorkingTimes',
		),
		createUserNonWorkingTime: operation(
			'userWorkingTimes.createUserNonWorkingTime',
		),
		getUserNonWorkingTime: operation('userWorkingTimes.getUserNonWorkingTime'),
		updateUserNonWorkingTime: operation(
			'userWorkingTimes.updateUserNonWorkingTime',
		),
		deleteUserNonWorkingTime: operation(
			'userWorkingTimes.deleteUserNonWorkingTime',
		),
		listUserWorkingHours: operation('userWorkingTimes.listUserWorkingHours'),
		createUserWorkingHours: operation(
			'userWorkingTimes.createUserWorkingHours',
		),
		getUserWorkingHoursRecord: operation(
			'userWorkingTimes.getUserWorkingHoursRecord',
		),
		updateUserWorkingHoursRecord: operation(
			'userWorkingTimes.updateUserWorkingHoursRecord',
		),
		deleteUserWorkingHoursRecord: operation(
			'userWorkingTimes.deleteUserWorkingHoursRecord',
		),
	},
	values: { getSchema: operation('values.getSchema') },
	versions: {
		list: operation('versions.list'),
		create: operation('versions.create'),
		listAvailableProjectsFor: operation('versions.listAvailableProjectsFor'),
		validateCreateForm: operation('versions.validateCreateForm'),
		getSchema: operation('versions.getSchema'),
		get: operation('versions.get'),
		delete: operation('versions.delete'),
		update: operation('versions.update'),
		validateUpdateForm: operation('versions.validateUpdateForm'),
		listWorkspacesWith: operation('versions.listWorkspacesWith'),
		listAvailableInAWorkspace: operation('versions.listAvailableInAWorkspace'),
	},
	views: {
		list: operation('views.list'),
		get: operation('views.get'),
		create: operation('views.create'),
	},
	wikiPages: {
		get: operation('wikiPages.get'),
		listAttachmentsBy: operation('wikiPages.listAttachmentsBy'),
		addAttachmentTo: operation('wikiPages.addAttachmentTo'),
	},
	workPackages: {
		list: operation('workPackages.list'),
		create: operation('workPackages.create'),
		delete: operation('workPackages.delete'),
		get: operation('workPackages.get'),
		update: operation('workPackages.update'),
		listActivities: operation('workPackages.listActivities'),
		createActivity: operation('workPackages.createActivity'),
		listAvailableAssigneesFor: operation(
			'workPackages.listAvailableAssigneesFor',
		),
		listAvailableProjectsFor: operation(
			'workPackages.listAvailableProjectsFor',
		),
		listAvailableRelationCandidates: operation(
			'workPackages.listAvailableRelationCandidates',
		),
		listAvailableWatchersFor: operation(
			'workPackages.listAvailableWatchersFor',
		),
		createFileLink: operation('workPackages.createFileLink'),
		listFileLinks: operation('workPackages.listFileLinks'),
		validateUpdateForm: operation('workPackages.validateUpdateForm'),
		getPdf: operation('workPackages.getPdf'),
		listRevisions: operation('workPackages.listRevisions'),
		listRepositoryBranches: operation('workPackages.listRepositoryBranches'),
		listRepositoryCommits: operation('workPackages.listRepositoryCommits'),
		listRepositoryIssues: operation('workPackages.listRepositoryIssues'),
		listRepositoryMergeRequests: operation(
			'workPackages.listRepositoryMergeRequests',
		),
		listReminders: operation('workPackages.listReminders'),
		createReminder: operation('workPackages.createReminder'),
		listWatchers: operation('workPackages.listWatchers'),
		addWatcher: operation('workPackages.addWatcher'),
		removeWatcher: operation('workPackages.removeWatcher'),
		validateCreateForm: operation('workPackages.validateCreateForm'),
		listSchemas: operation('workPackages.listSchemas'),
		getSchema: operation('workPackages.getSchema'),
		getWorkspaceCollection: operation('workPackages.getWorkspaceCollection'),
		createWorkspace: operation('workPackages.createWorkspace'),
		validateWorkspaceCreateForm: operation(
			'workPackages.validateWorkspaceCreateForm',
		),
		createAndNotify: operation('workPackages.createAndNotify'),
		updateAndNotify: operation('workPackages.updateAndNotify'),
		createWorkspaceAndNotify: operation(
			'workPackages.createWorkspaceAndNotify',
		),
	},
	workspaces: {
		list: operation('workspaces.list'),
		get: operation('workspaces.get'),
		update: operation('workspaces.update'),
		delete: operation('workspaces.delete'),
		listAvailableAssigneesFor: operation(
			'workspaces.listAvailableAssigneesFor',
		),
		unfavorite: operation('workspaces.unfavorite'),
		favorite: operation('workspaces.favorite'),
		getSchema: operation('workspaces.getSchema'),
	},
};
