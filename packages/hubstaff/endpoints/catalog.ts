// Generated with endpoints/operation-types.ts from Hubstaff's OpenAPI spec:
// one entry per operation in hubstaff-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { hubstaffSchemaEntry } from './openapi-schema';
import { createHubstaffOperation as op } from './operations';

export const hubstaffEndpointsNested = {
	activities: {
		list: op('activities.list'),
		listDaily: op('activities.listDaily'),
		listDailyForProject: op('activities.listDailyForProject'),
		listForProject: op('activities.listForProject'),
		listLastActivities: op('activities.listLastActivities'),
		listLastActivitiesForProject: op('activities.listLastActivitiesForProject'),
		listUpdates: op('activities.listUpdates'),
		listUpdatesForOrganizationDaily: op(
			'activities.listUpdatesForOrganizationDaily',
		),
		listUpdatesForProjectDaily: op('activities.listUpdatesForProjectDaily'),
		listUpdatesForProjectHourly: op('activities.listUpdatesForProjectHourly'),
	},
	appAndUrlTrackingSettings: {
		list: op('appAndUrlTrackingSettings.list'),
		update: op('appAndUrlTrackingSettings.update'),
	},
	attendanceSchedules: {
		create: op('attendanceSchedules.create'),
		list: op('attendanceSchedules.list'),
		update: op('attendanceSchedules.update'),
	},
	attendanceShifts: {
		list: op('attendanceShifts.list'),
	},
	auditLogEntries: {
		list: op('auditLogEntries.list'),
	},
	budgets: {
		get: op('budgets.get'),
		listBudgetHistories: op('budgets.listBudgetHistories'),
		listBudgetHistoriesForOrganization: op(
			'budgets.listBudgetHistoriesForOrganization',
		),
		listBudgetHistoriesForProject: op('budgets.listBudgetHistoriesForProject'),
	},
	clientInvoices: {
		list: op('clientInvoices.list'),
	},
	clients: {
		create: op('clients.create'),
		get: op('clients.get'),
		list: op('clients.list'),
		update: op('clients.update'),
		updateMetadata: op('clients.updateMetadata'),
	},
	errors: {
		list: op('errors.list'),
	},
	globalTodos: {
		create: op('globalTodos.create'),
		delete: op('globalTodos.delete'),
		list: op('globalTodos.list'),
		update: op('globalTodos.update'),
	},
	holidays: {
		list: op('holidays.list'),
	},
	ignoredUserMatches: {
		list: op('ignoredUserMatches.list'),
	},
	ignoredUserPatterns: {
		list: op('ignoredUserPatterns.list'),
	},
	insights: {
		listActivity: op('insights.listActivity'),
		listFocusTime: op('insights.listFocusTime'),
		listIdleTime: op('insights.listIdleTime'),
		listMeetings: op('insights.listMeetings'),
		listWorkTimeClassification: op('insights.listWorkTimeClassification'),
	},
	integrations: {
		list: op('integrations.list'),
		listIntegrationLinks: op('integrations.listIntegrationLinks'),
		listProjectLinks: op('integrations.listProjectLinks'),
		listUserLinks: op('integrations.listUserLinks'),
	},
	inviteLinks: {
		create: op('inviteLinks.create'),
		delete: op('inviteLinks.delete'),
		update: op('inviteLinks.update'),
	},
	invites: {
		bulk: op('invites.bulk'),
		create: op('invites.create'),
		delete: op('invites.delete'),
		get: op('invites.get'),
		list: op('invites.list'),
		update: op('invites.update'),
	},
	jobSites: {
		addRules: op('jobSites.addRules'),
		create: op('jobSites.create'),
		get: op('jobSites.get'),
		list: op('jobSites.list'),
		removeRules: op('jobSites.removeRules'),
		update: op('jobSites.update'),
		updateRules: op('jobSites.updateRules'),
	},
	jobTypes: {
		list: op('jobTypes.list'),
	},
	limits: {
		get: op('limits.get'),
		listLimitHistories: op('limits.listLimitHistories'),
	},
	manualTimeRequests: {
		get: op('manualTimeRequests.get'),
		list: op('manualTimeRequests.list'),
		status: op('manualTimeRequests.status'),
	},
	memberLimits: {
		create: op('memberLimits.create'),
		delete: op('memberLimits.delete'),
		get: op('memberLimits.get'),
		list: op('memberLimits.list'),
		update: op('memberLimits.update'),
	},
	members: {
		create: op('members.create'),
		list: op('members.list'),
		listForProject: op('members.listForProject'),
		listForTeam: op('members.listForTeam'),
		updateMembers: op('members.updateMembers'),
		updateMembersForProject: op('members.updateMembersForProject'),
		updateMembersForTeam: op('members.updateMembersForTeam'),
	},
	networkLocations: {
		create: op('networkLocations.create'),
		delete: op('networkLocations.delete'),
		get: op('networkLocations.get'),
		list: op('networkLocations.list'),
		update: op('networkLocations.update'),
	},
	notes: {
		get: op('notes.get'),
		list: op('notes.list'),
		listForProject: op('notes.listForProject'),
	},
	organizations: {
		create: op('organizations.create'),
		get: op('organizations.get'),
		list: op('organizations.list'),
		listSeats: op('organizations.listSeats'),
		listWorkBreakProjects: op('organizations.listWorkBreakProjects'),
		updateMetadata: op('organizations.updateMetadata'),
	},
	overtimePolicies: {
		archive: op('overtimePolicies.archive'),
		create: op('overtimePolicies.create'),
		get: op('overtimePolicies.get'),
		list: op('overtimePolicies.list'),
		restore: op('overtimePolicies.restore'),
		update: op('overtimePolicies.update'),
	},
	payrollAdjustments: {
		create: op('payrollAdjustments.create'),
		delete: op('payrollAdjustments.delete'),
		get: op('payrollAdjustments.get'),
		list: op('payrollAdjustments.list'),
		update: op('payrollAdjustments.update'),
	},
	payrollMembers: {
		get: op('payrollMembers.get'),
		list: op('payrollMembers.list'),
		update: op('payrollMembers.update'),
	},
	projects: {
		create: op('projects.create'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
		updateMetadata: op('projects.updateMetadata'),
	},
	rates: {
		list: op('rates.list'),
	},
	screenshotSettings: {
		list: op('screenshotSettings.list'),
		update: op('screenshotSettings.update'),
	},
	smartNotificationRules: {
		create: op('smartNotificationRules.create'),
		delete: op('smartNotificationRules.delete'),
		get: op('smartNotificationRules.get'),
		list: op('smartNotificationRules.list'),
		toggleStatus: op('smartNotificationRules.toggleStatus'),
		update: op('smartNotificationRules.update'),
	},
	smartNotifications: {
		list: op('smartNotifications.list'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		listForOrganization: op('tasks.listForOrganization'),
		listForProject: op('tasks.listForProject'),
		update: op('tasks.update'),
		updateMetadata: op('tasks.updateMetadata'),
	},
	teamInvoices: {
		list: op('teamInvoices.list'),
	},
	teamPayments: {
		create: op('teamPayments.create'),
		get: op('teamPayments.get'),
		list: op('teamPayments.list'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		listProjects: op('teams.listProjects'),
		update: op('teams.update'),
		updateMetadata: op('teams.updateMetadata'),
		updateProjects: op('teams.updateProjects'),
	},
	timeEditLogs: {
		list: op('timeEditLogs.list'),
		listForProject: op('timeEditLogs.listForProject'),
	},
	timeEntries: {
		create: op('timeEntries.create'),
	},
	timeOffBalances: {
		create: op('timeOffBalances.create'),
		list: op('timeOffBalances.list'),
	},
	timeOffPolicies: {
		archive: op('timeOffPolicies.archive'),
		create: op('timeOffPolicies.create'),
		delete: op('timeOffPolicies.delete'),
		get: op('timeOffPolicies.get'),
		list: op('timeOffPolicies.list'),
		listUserPolicies: op('timeOffPolicies.listUserPolicies'),
		restore: op('timeOffPolicies.restore'),
		update: op('timeOffPolicies.update'),
	},
	timeOffRequests: {
		create: op('timeOffRequests.create'),
		delete: op('timeOffRequests.delete'),
		get: op('timeOffRequests.get'),
		list: op('timeOffRequests.list'),
		status: op('timeOffRequests.status'),
		update: op('timeOffRequests.update'),
	},
	timesheets: {
		list: op('timesheets.list'),
		update: op('timesheets.update'),
	},
	toolClassifications: {
		list: op('toolClassifications.list'),
		listToolCategories: op('toolClassifications.listToolCategories'),
		update: op('toolClassifications.update'),
	},
	toolUsages: {
		list: op('toolUsages.list'),
		listDaily: op('toolUsages.listDaily'),
		listDailyForProject: op('toolUsages.listDailyForProject'),
		listForProject: op('toolUsages.listForProject'),
	},
	trackingStates: {
		list: op('trackingStates.list'),
	},
	unusualActivities: {
		list: op('unusualActivities.list'),
	},
	users: {
		get: op('users.get'),
		me: op('users.me'),
	},
	webhooks: {
		activate: op('webhooks.activate'),
		createForOrganization: op('webhooks.createForOrganization'),
		createForProject: op('webhooks.createForProject'),
		createForUser: op('webhooks.createForUser'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
	},
} as const;

export const hubstaffEndpointSchemas = {
	'activities.list': hubstaffSchemaEntry('activities.list'),
	'activities.listDaily': hubstaffSchemaEntry('activities.listDaily'),
	'activities.listDailyForProject': hubstaffSchemaEntry(
		'activities.listDailyForProject',
	),
	'activities.listForProject': hubstaffSchemaEntry('activities.listForProject'),
	'activities.listLastActivities': hubstaffSchemaEntry(
		'activities.listLastActivities',
	),
	'activities.listLastActivitiesForProject': hubstaffSchemaEntry(
		'activities.listLastActivitiesForProject',
	),
	'activities.listUpdates': hubstaffSchemaEntry('activities.listUpdates'),
	'activities.listUpdatesForOrganizationDaily': hubstaffSchemaEntry(
		'activities.listUpdatesForOrganizationDaily',
	),
	'activities.listUpdatesForProjectDaily': hubstaffSchemaEntry(
		'activities.listUpdatesForProjectDaily',
	),
	'activities.listUpdatesForProjectHourly': hubstaffSchemaEntry(
		'activities.listUpdatesForProjectHourly',
	),
	'appAndUrlTrackingSettings.list': hubstaffSchemaEntry(
		'appAndUrlTrackingSettings.list',
	),
	'appAndUrlTrackingSettings.update': hubstaffSchemaEntry(
		'appAndUrlTrackingSettings.update',
	),
	'attendanceSchedules.create': hubstaffSchemaEntry(
		'attendanceSchedules.create',
	),
	'attendanceSchedules.list': hubstaffSchemaEntry('attendanceSchedules.list'),
	'attendanceSchedules.update': hubstaffSchemaEntry(
		'attendanceSchedules.update',
	),
	'attendanceShifts.list': hubstaffSchemaEntry('attendanceShifts.list'),
	'auditLogEntries.list': hubstaffSchemaEntry('auditLogEntries.list'),
	'budgets.get': hubstaffSchemaEntry('budgets.get'),
	'budgets.listBudgetHistories': hubstaffSchemaEntry(
		'budgets.listBudgetHistories',
	),
	'budgets.listBudgetHistoriesForOrganization': hubstaffSchemaEntry(
		'budgets.listBudgetHistoriesForOrganization',
	),
	'budgets.listBudgetHistoriesForProject': hubstaffSchemaEntry(
		'budgets.listBudgetHistoriesForProject',
	),
	'clientInvoices.list': hubstaffSchemaEntry('clientInvoices.list'),
	'clients.create': hubstaffSchemaEntry('clients.create'),
	'clients.get': hubstaffSchemaEntry('clients.get'),
	'clients.list': hubstaffSchemaEntry('clients.list'),
	'clients.update': hubstaffSchemaEntry('clients.update'),
	'clients.updateMetadata': hubstaffSchemaEntry('clients.updateMetadata'),
	'errors.list': hubstaffSchemaEntry('errors.list'),
	'globalTodos.create': hubstaffSchemaEntry('globalTodos.create'),
	'globalTodos.delete': hubstaffSchemaEntry('globalTodos.delete'),
	'globalTodos.list': hubstaffSchemaEntry('globalTodos.list'),
	'globalTodos.update': hubstaffSchemaEntry('globalTodos.update'),
	'holidays.list': hubstaffSchemaEntry('holidays.list'),
	'ignoredUserMatches.list': hubstaffSchemaEntry('ignoredUserMatches.list'),
	'ignoredUserPatterns.list': hubstaffSchemaEntry('ignoredUserPatterns.list'),
	'insights.listActivity': hubstaffSchemaEntry('insights.listActivity'),
	'insights.listFocusTime': hubstaffSchemaEntry('insights.listFocusTime'),
	'insights.listIdleTime': hubstaffSchemaEntry('insights.listIdleTime'),
	'insights.listMeetings': hubstaffSchemaEntry('insights.listMeetings'),
	'insights.listWorkTimeClassification': hubstaffSchemaEntry(
		'insights.listWorkTimeClassification',
	),
	'integrations.list': hubstaffSchemaEntry('integrations.list'),
	'integrations.listIntegrationLinks': hubstaffSchemaEntry(
		'integrations.listIntegrationLinks',
	),
	'integrations.listProjectLinks': hubstaffSchemaEntry(
		'integrations.listProjectLinks',
	),
	'integrations.listUserLinks': hubstaffSchemaEntry(
		'integrations.listUserLinks',
	),
	'inviteLinks.create': hubstaffSchemaEntry('inviteLinks.create'),
	'inviteLinks.delete': hubstaffSchemaEntry('inviteLinks.delete'),
	'inviteLinks.update': hubstaffSchemaEntry('inviteLinks.update'),
	'invites.bulk': hubstaffSchemaEntry('invites.bulk'),
	'invites.create': hubstaffSchemaEntry('invites.create'),
	'invites.delete': hubstaffSchemaEntry('invites.delete'),
	'invites.get': hubstaffSchemaEntry('invites.get'),
	'invites.list': hubstaffSchemaEntry('invites.list'),
	'invites.update': hubstaffSchemaEntry('invites.update'),
	'jobSites.addRules': hubstaffSchemaEntry('jobSites.addRules'),
	'jobSites.create': hubstaffSchemaEntry('jobSites.create'),
	'jobSites.get': hubstaffSchemaEntry('jobSites.get'),
	'jobSites.list': hubstaffSchemaEntry('jobSites.list'),
	'jobSites.removeRules': hubstaffSchemaEntry('jobSites.removeRules'),
	'jobSites.update': hubstaffSchemaEntry('jobSites.update'),
	'jobSites.updateRules': hubstaffSchemaEntry('jobSites.updateRules'),
	'jobTypes.list': hubstaffSchemaEntry('jobTypes.list'),
	'limits.get': hubstaffSchemaEntry('limits.get'),
	'limits.listLimitHistories': hubstaffSchemaEntry('limits.listLimitHistories'),
	'manualTimeRequests.get': hubstaffSchemaEntry('manualTimeRequests.get'),
	'manualTimeRequests.list': hubstaffSchemaEntry('manualTimeRequests.list'),
	'manualTimeRequests.status': hubstaffSchemaEntry('manualTimeRequests.status'),
	'memberLimits.create': hubstaffSchemaEntry('memberLimits.create'),
	'memberLimits.delete': hubstaffSchemaEntry('memberLimits.delete'),
	'memberLimits.get': hubstaffSchemaEntry('memberLimits.get'),
	'memberLimits.list': hubstaffSchemaEntry('memberLimits.list'),
	'memberLimits.update': hubstaffSchemaEntry('memberLimits.update'),
	'members.create': hubstaffSchemaEntry('members.create'),
	'members.list': hubstaffSchemaEntry('members.list'),
	'members.listForProject': hubstaffSchemaEntry('members.listForProject'),
	'members.listForTeam': hubstaffSchemaEntry('members.listForTeam'),
	'members.updateMembers': hubstaffSchemaEntry('members.updateMembers'),
	'members.updateMembersForProject': hubstaffSchemaEntry(
		'members.updateMembersForProject',
	),
	'members.updateMembersForTeam': hubstaffSchemaEntry(
		'members.updateMembersForTeam',
	),
	'networkLocations.create': hubstaffSchemaEntry('networkLocations.create'),
	'networkLocations.delete': hubstaffSchemaEntry('networkLocations.delete'),
	'networkLocations.get': hubstaffSchemaEntry('networkLocations.get'),
	'networkLocations.list': hubstaffSchemaEntry('networkLocations.list'),
	'networkLocations.update': hubstaffSchemaEntry('networkLocations.update'),
	'notes.get': hubstaffSchemaEntry('notes.get'),
	'notes.list': hubstaffSchemaEntry('notes.list'),
	'notes.listForProject': hubstaffSchemaEntry('notes.listForProject'),
	'organizations.create': hubstaffSchemaEntry('organizations.create'),
	'organizations.get': hubstaffSchemaEntry('organizations.get'),
	'organizations.list': hubstaffSchemaEntry('organizations.list'),
	'organizations.listSeats': hubstaffSchemaEntry('organizations.listSeats'),
	'organizations.listWorkBreakProjects': hubstaffSchemaEntry(
		'organizations.listWorkBreakProjects',
	),
	'organizations.updateMetadata': hubstaffSchemaEntry(
		'organizations.updateMetadata',
	),
	'overtimePolicies.archive': hubstaffSchemaEntry('overtimePolicies.archive'),
	'overtimePolicies.create': hubstaffSchemaEntry('overtimePolicies.create'),
	'overtimePolicies.get': hubstaffSchemaEntry('overtimePolicies.get'),
	'overtimePolicies.list': hubstaffSchemaEntry('overtimePolicies.list'),
	'overtimePolicies.restore': hubstaffSchemaEntry('overtimePolicies.restore'),
	'overtimePolicies.update': hubstaffSchemaEntry('overtimePolicies.update'),
	'payrollAdjustments.create': hubstaffSchemaEntry('payrollAdjustments.create'),
	'payrollAdjustments.delete': hubstaffSchemaEntry('payrollAdjustments.delete'),
	'payrollAdjustments.get': hubstaffSchemaEntry('payrollAdjustments.get'),
	'payrollAdjustments.list': hubstaffSchemaEntry('payrollAdjustments.list'),
	'payrollAdjustments.update': hubstaffSchemaEntry('payrollAdjustments.update'),
	'payrollMembers.get': hubstaffSchemaEntry('payrollMembers.get'),
	'payrollMembers.list': hubstaffSchemaEntry('payrollMembers.list'),
	'payrollMembers.update': hubstaffSchemaEntry('payrollMembers.update'),
	'projects.create': hubstaffSchemaEntry('projects.create'),
	'projects.get': hubstaffSchemaEntry('projects.get'),
	'projects.list': hubstaffSchemaEntry('projects.list'),
	'projects.update': hubstaffSchemaEntry('projects.update'),
	'projects.updateMetadata': hubstaffSchemaEntry('projects.updateMetadata'),
	'rates.list': hubstaffSchemaEntry('rates.list'),
	'screenshotSettings.list': hubstaffSchemaEntry('screenshotSettings.list'),
	'screenshotSettings.update': hubstaffSchemaEntry('screenshotSettings.update'),
	'smartNotificationRules.create': hubstaffSchemaEntry(
		'smartNotificationRules.create',
	),
	'smartNotificationRules.delete': hubstaffSchemaEntry(
		'smartNotificationRules.delete',
	),
	'smartNotificationRules.get': hubstaffSchemaEntry(
		'smartNotificationRules.get',
	),
	'smartNotificationRules.list': hubstaffSchemaEntry(
		'smartNotificationRules.list',
	),
	'smartNotificationRules.toggleStatus': hubstaffSchemaEntry(
		'smartNotificationRules.toggleStatus',
	),
	'smartNotificationRules.update': hubstaffSchemaEntry(
		'smartNotificationRules.update',
	),
	'smartNotifications.list': hubstaffSchemaEntry('smartNotifications.list'),
	'tasks.create': hubstaffSchemaEntry('tasks.create'),
	'tasks.delete': hubstaffSchemaEntry('tasks.delete'),
	'tasks.get': hubstaffSchemaEntry('tasks.get'),
	'tasks.list': hubstaffSchemaEntry('tasks.list'),
	'tasks.listForOrganization': hubstaffSchemaEntry('tasks.listForOrganization'),
	'tasks.listForProject': hubstaffSchemaEntry('tasks.listForProject'),
	'tasks.update': hubstaffSchemaEntry('tasks.update'),
	'tasks.updateMetadata': hubstaffSchemaEntry('tasks.updateMetadata'),
	'teamInvoices.list': hubstaffSchemaEntry('teamInvoices.list'),
	'teamPayments.create': hubstaffSchemaEntry('teamPayments.create'),
	'teamPayments.get': hubstaffSchemaEntry('teamPayments.get'),
	'teamPayments.list': hubstaffSchemaEntry('teamPayments.list'),
	'teams.create': hubstaffSchemaEntry('teams.create'),
	'teams.delete': hubstaffSchemaEntry('teams.delete'),
	'teams.get': hubstaffSchemaEntry('teams.get'),
	'teams.list': hubstaffSchemaEntry('teams.list'),
	'teams.listProjects': hubstaffSchemaEntry('teams.listProjects'),
	'teams.update': hubstaffSchemaEntry('teams.update'),
	'teams.updateMetadata': hubstaffSchemaEntry('teams.updateMetadata'),
	'teams.updateProjects': hubstaffSchemaEntry('teams.updateProjects'),
	'timeEditLogs.list': hubstaffSchemaEntry('timeEditLogs.list'),
	'timeEditLogs.listForProject': hubstaffSchemaEntry(
		'timeEditLogs.listForProject',
	),
	'timeEntries.create': hubstaffSchemaEntry('timeEntries.create'),
	'timeOffBalances.create': hubstaffSchemaEntry('timeOffBalances.create'),
	'timeOffBalances.list': hubstaffSchemaEntry('timeOffBalances.list'),
	'timeOffPolicies.archive': hubstaffSchemaEntry('timeOffPolicies.archive'),
	'timeOffPolicies.create': hubstaffSchemaEntry('timeOffPolicies.create'),
	'timeOffPolicies.delete': hubstaffSchemaEntry('timeOffPolicies.delete'),
	'timeOffPolicies.get': hubstaffSchemaEntry('timeOffPolicies.get'),
	'timeOffPolicies.list': hubstaffSchemaEntry('timeOffPolicies.list'),
	'timeOffPolicies.listUserPolicies': hubstaffSchemaEntry(
		'timeOffPolicies.listUserPolicies',
	),
	'timeOffPolicies.restore': hubstaffSchemaEntry('timeOffPolicies.restore'),
	'timeOffPolicies.update': hubstaffSchemaEntry('timeOffPolicies.update'),
	'timeOffRequests.create': hubstaffSchemaEntry('timeOffRequests.create'),
	'timeOffRequests.delete': hubstaffSchemaEntry('timeOffRequests.delete'),
	'timeOffRequests.get': hubstaffSchemaEntry('timeOffRequests.get'),
	'timeOffRequests.list': hubstaffSchemaEntry('timeOffRequests.list'),
	'timeOffRequests.status': hubstaffSchemaEntry('timeOffRequests.status'),
	'timeOffRequests.update': hubstaffSchemaEntry('timeOffRequests.update'),
	'timesheets.list': hubstaffSchemaEntry('timesheets.list'),
	'timesheets.update': hubstaffSchemaEntry('timesheets.update'),
	'toolClassifications.list': hubstaffSchemaEntry('toolClassifications.list'),
	'toolClassifications.listToolCategories': hubstaffSchemaEntry(
		'toolClassifications.listToolCategories',
	),
	'toolClassifications.update': hubstaffSchemaEntry(
		'toolClassifications.update',
	),
	'toolUsages.list': hubstaffSchemaEntry('toolUsages.list'),
	'toolUsages.listDaily': hubstaffSchemaEntry('toolUsages.listDaily'),
	'toolUsages.listDailyForProject': hubstaffSchemaEntry(
		'toolUsages.listDailyForProject',
	),
	'toolUsages.listForProject': hubstaffSchemaEntry('toolUsages.listForProject'),
	'trackingStates.list': hubstaffSchemaEntry('trackingStates.list'),
	'unusualActivities.list': hubstaffSchemaEntry('unusualActivities.list'),
	'users.get': hubstaffSchemaEntry('users.get'),
	'users.me': hubstaffSchemaEntry('users.me'),
	'webhooks.activate': hubstaffSchemaEntry('webhooks.activate'),
	'webhooks.createForOrganization': hubstaffSchemaEntry(
		'webhooks.createForOrganization',
	),
	'webhooks.createForProject': hubstaffSchemaEntry('webhooks.createForProject'),
	'webhooks.createForUser': hubstaffSchemaEntry('webhooks.createForUser'),
	'webhooks.delete': hubstaffSchemaEntry('webhooks.delete'),
	'webhooks.get': hubstaffSchemaEntry('webhooks.get'),
} satisfies RequiredPluginEndpointSchemas<typeof hubstaffEndpointsNested>;

export const hubstaffEndpointMeta = {
	'activities.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of activities (10-minute time blocks) for the given organization. Results can be filtered by user, task, project, and time range (time_slot[start], time_slot[stop]). For aggregated daily data, use the daily_activities endpoint instead. Note: Data may be delayed up to 20 minutes. Note: Date range limit is 7 days. Earliest date is 6 months ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listDaily': {
		riskLevel: 'read',
		description:
			'Returns daily aggregated time tracking data for the given organization. Results can be filtered by user_ids[], task_ids[], project_ids[], and date[start]/[stop]. Data is aggregated by organization timezone date. Note: Date range limit is 31 days. Earliest date is 3 years ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listDailyForProject': {
		riskLevel: 'read',
		description:
			'Returns daily aggregated time tracking data for the given project. Results can be filtered by user_ids[], task_ids[], project_ids[], and date[start]/[stop]. Data is aggregated by organization timezone date. Note: Date range limit is 31 days. Earliest date is 3 years ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listForProject': {
		riskLevel: 'read',
		description:
			'Returns a collection of activities (10-minute time blocks) for the given project. Results can be filtered by user, task, project, and time range (time_slot[start], time_slot[stop]). For aggregated daily data, use the daily_activities endpoint instead. Note: Data may be delayed up to 20 minutes. Note: Date range limit is 7 days. Earliest date is 6 months ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listLastActivities': {
		riskLevel: 'read',
		description:
			'Returns the most recent activity for each member in the organization . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listLastActivitiesForProject': {
		riskLevel: 'read',
		description:
			'Returns the most recent activity for each member in the project . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listUpdates': {
		riskLevel: 'read',
		description:
			'Returns activities that were updated within the given time range. Useful for syncing changes. Results can be filtered by updated[start]/[stop], user_ids[], task_ids[], global_todo_ids[], and project_ids[]. Note: Data may be delayed up to 20 minutes. Date range limit is 7 days. Earliest date is 45 days ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listUpdatesForOrganizationDaily': {
		riskLevel: 'read',
		description:
			'Returns daily activities that were modified within the specified time range. Useful for syncing changes. Data is aggregated by organization timezone date. Use updated[start] and updated[stop] to specify the modification time range. Results can also be filtered by user_ids[], task_ids[], and project_ids[]. Note: Updated time range limit is 31 days. Only returns activities from the last month . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listUpdatesForProjectDaily': {
		riskLevel: 'read',
		description:
			'Returns daily activities that were modified within the specified time range. Useful for syncing changes. Data is aggregated by organization timezone date. Use updated[start] and updated[stop] to specify the modification time range. Results can also be filtered by user_ids[], task_ids[], and project_ids[]. Note: Updated time range limit is 31 days. Only returns activities from the last month . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'activities.listUpdatesForProjectHourly': {
		riskLevel: 'read',
		description:
			'Returns activities that were updated within the given time range. Useful for syncing changes. Results can be filtered by updated[start]/[stop], user_ids[], task_ids[], global_todo_ids[], and project_ids[]. Note: Data may be delayed up to 20 minutes. Date range limit is 7 days. Earliest date is 45 days ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'appAndUrlTrackingSettings.list': {
		riskLevel: 'read',
		description:
			"Returns the Track Apps & URLs setting for the organization's members. Results can be filtered to specific members with `user_ids`. When no filter is given, all members are returned. Only organization Owners and Managers may use this endpoint . Send pagination.next_page_start_id as page_start_id for the following page.",
	},
	'appAndUrlTrackingSettings.update': {
		riskLevel: 'destructive',
		description:
			'Sets the Track Apps & URLs setting for the organization\'s members. Allowed values: `off`, `apps`, `apps_and_urls`. Available only to organizations whose plan includes Apps & URLs tracking. Provide `user_ids` to update specific members. To change the organization-wide default instead — which cascades to every current and future member — set `apply_to_all_members` to `true` and omit `user_ids`. The organization-wide change is cautionary and irreversible in bulk: the response reports `scope: "global"`, and for large organizations it is applied in the background. `user_ids` and `apply_to_all_members` are mutually exclusive, and exactly one of them must be given (this prevents an accidental org-wide change when filters are omitted). When targeting `user_ids`, omit `apply_to_all_members` entirely — sending it as `false` is rejected. Only organization Owners and Managers may use this endpoint.',
	},
	'attendanceSchedules.create': {
		riskLevel: 'destructive',
		description:
			'Creates an expected work shift for a user. Returns the created attendance schedule. For repeating schedules, specify repeat_schedule (weekly/bi_weekly) and weekdays. Use repeat_until to set an end date. Use excluded_dates to skip specific dates.',
	},
	'attendanceSchedules.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of attendance schedules (expected work shifts) for the given organization. Use date[start] and date[stop] to filter schedules that cover the specified date range. Repeating schedules are included if any occurrence falls within the range . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'attendanceSchedules.update': {
		riskLevel: 'write',
		description:
			'Updates an attendance schedule. Returns the updated attendance schedule. Only pass in the fields you want to change. Use add_excluded_dates/remove_excluded_dates to modify exclusions incrementally, or excluded_dates to replace them entirely.',
	},
	'attendanceShifts.list': {
		riskLevel: 'read',
		description:
			'Returns actual work shifts (clock-in/clock-out records) for the given organization. Use date[start] and date[stop] to filter shifts that fall within the specified date range. Note: The maximum allowed difference between date[start] and date[stop] is 31 days. Data is only available within organization’s retention period. If date[start] falls outside this window, the request will fail . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'auditLogEntries.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of audit log entries for the given organization. Requires the organization to be on an Enterprise plan. Requires Owner or Organization Manager role (with view others data permission). Payment-scoped entries are visible only to Owners and Managers with the manage billing permission. Results can be filtered by created[start]/[stop], event_action, record_type, subject_user_id, and ip. Date range limit is 7 days. To walk a longer history, slide the `created[start]`/`created[stop]` window across the retention range . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'budgets.get': {
		riskLevel: 'read',
		description: 'Returns the budget history with the given ID.',
	},
	'budgets.listBudgetHistories': {
		riskLevel: 'read',
		description:
			'Returns budget configuration history (changes to budget settings over time) for the given client . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'budgets.listBudgetHistoriesForOrganization': {
		riskLevel: 'read',
		description:
			"Returns budget configuration history (changes to budget settings over time) for the given organization. The project_ids and client_ids filters are processed as a complete set. - If project_ids 1,2,3 and client_ids 4,5,6 are provided then all budget histories for those project and clients will be returned. - If only project_ids 1,2,3 (no client_ids filter) are provided then only budget histories for those projects will be returned (no client budgets at all). - If only client_ids 1,2,3 (no project_ids filter) are provided then only budget histories for those clients will be returned (no project budgets at all). Further resource may be specified to restrict only returning budget histories for either projects or clients. The resource filter is combined with the project_ids/client_ids filters thus - If only project_ids is provided and resource = 'client' then no records will be returned The start_date filters only apply to the starting date of the start_date of the budget history records. Thus to fetch only budget histories for this month for all projects specify this filter - resource=project and start_date[start]=2026-12-01 . Send pagination.next_page_start_id as page_start_id for the following page.",
	},
	'budgets.listBudgetHistoriesForProject': {
		riskLevel: 'read',
		description:
			'Returns budget configuration history (changes to budget settings over time) for the given project . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'clientInvoices.list': {
		riskLevel: 'read',
		description:
			'Returns invoices sent to clients for the given organization. Results can be filtered by client_ids[], issue_date[start]/[stop], and status. Use include_line_items=true to include invoice line items . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'clients.create': {
		riskLevel: 'destructive',
		description: 'Creates a new client. Returns the created client.',
	},
	'clients.get': {
		riskLevel: 'read',
		description: 'Returns the client with the given ID.',
	},
	'clients.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of clients for the given organization. Results can be filtered by status . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'clients.update': {
		riskLevel: 'write',
		description:
			'Updates a client. Returns the updated client. Only pass in the fields you want to change. To unset the budget, specify null as the value. To update the budget, you must specify the complete budget configuration. To clear invoice_notes or net_terms (to use organization defaults), specify null as the value.',
	},
	'clients.updateMetadata': {
		riskLevel: 'write',
		description:
			'Updates metadata on the client. Returns the updated client. Only specify the metadata keys you want to change. If the metadata key does not exist, it will be created. To remove a key, specify null as the value. Key requirements: - 2-30 characters - Lowercase letters, numbers, and underscores only Value requirements: - Valid UTF-8 string - Maximum 200 characters.',
	},
	'errors.list': {
		riskLevel: 'read',
		description:
			'Returns all available error codes with their descriptions. Use these codes for programmatic error handling and i18n support. Error code ranges: - 10000-10999: Authentication & Authorization - 11000-11999: Validation - 12000-12999: Resource - 13000-13999: Rate Limiting - 14000-14999: Time Entries / Activities / Time Off - 15000-15999: System.',
	},
	'globalTodos.create': {
		riskLevel: 'destructive',
		description:
			'Creates a global to-do. Returns the created global to-do. Global to-dos can be added to multiple projects. All members of those projects can track time to them, and they cannot be marked as complete.',
	},
	'globalTodos.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a global to-do. Note: This action is irreversible. Deleted global to-dos cannot be combined and reported with any new global to-dos, even if they have the same name.',
	},
	'globalTodos.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of global to-dos for the given organization . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'globalTodos.update': {
		riskLevel: 'destructive',
		description:
			'Updates a global to-do. Returns the updated global to-do. Global to-dos can be added to multiple projects. All members of those projects can track time to them, and they cannot be marked as complete.',
	},
	'holidays.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of holidays for the given organization. Results can be filtered by created[start]/[stop] and date[start]/[stop] . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'ignoredUserMatches.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of Silent app ignored user matches for the given organization. A match records a real value (the OS username today) seen on a device that matched an ignored user pattern and was skipped during provisioning. Results can be filtered by `pattern_id` . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'ignoredUserPatterns.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of Silent app ignored user patterns for the given organization. Each pattern is a wildcard string the Silent app uses to skip a user during device provisioning. `match_type` names the attribute the pattern is matched against . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'insights.listActivity': {
		riskLevel: 'read',
		description:
			'Returns active and input-tracked seconds per date, user, and project. Requires the Insights add-on and organization owner or manager access. Rate limited to 120 requests per hour, separately from the global API limit.',
	},
	'insights.listFocusTime': {
		riskLevel: 'read',
		description:
			'Returns focus session totals and tracked seconds per date, user, and project. Requires the Insights add-on and organization owner or manager access. Rate limited to 120 requests per hour, separately from the global API limit.',
	},
	'insights.listIdleTime': {
		riskLevel: 'read',
		description:
			'Returns idle and worked seconds per date, user, and project. Requires the Insights add-on and organization owner or manager access. Rate limited to 120 requests per hour, separately from the global API limit.',
	},
	'insights.listMeetings': {
		riskLevel: 'read',
		description:
			'Returns meeting time, meeting count, and cost per date and user. Empty when no calendar integration has synced. Requires the Insights add-on and organization owner or manager access. Rate limited to 120 requests per hour, separately from the global API limit.',
	},
	'insights.listWorkTimeClassification': {
		riskLevel: 'read',
		description:
			'Returns tracked seconds split by productivity (core, non-core, unproductive) per date, user, and project. Requires the Insights add-on and organization owner or manager access. Rate limited to 120 requests per hour, separately from the global API limit.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of integrations for the given organization . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'integrations.listIntegrationLinks': {
		riskLevel: 'read',
		description:
			'Returns a collection of active project links (mappings between Hubstaff projects and integration projects) . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'integrations.listProjectLinks': {
		riskLevel: 'read',
		description:
			'Returns a collection of active project links (mappings between Hubstaff projects and integration projects) . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'integrations.listUserLinks': {
		riskLevel: 'read',
		description:
			'Returns a collection of active user links (mappings between Hubstaff users and integration users) . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'inviteLinks.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new invite link. Anyone with the returned url can join the organization. At least one project or team must be assigned to the link. Only available to organization owners and managers with the invite members permission. Available roles: - project_user - Invited as a project user - project_viewer - Invited as a project viewer.',
	},
	'inviteLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an invite link. The link stops working immediately; members who already joined stay in the organization. Note: The organization's default invite link cannot be deleted. Only available to organization owners and managers with the invite members permission.",
	},
	'inviteLinks.update': {
		riskLevel: 'destructive',
		description:
			'Updates an invite link. Only pass in the fields you want to change. Pass `enabled: false` to disable the link and `enabled: true` to enable it back. A link can only be enabled while it is assigned to at least one active project or a team. Pass `pay_rate: null` to remove the pay rate (requires the manage financials permission). Only available to organization owners and managers with the invite members permission. Available roles: - project_user - Invited as a project user - project_viewer - Invited as a project viewer.',
	},
	'invites.bulk': {
		riskLevel: 'destructive',
		description:
			"Creates multiple invites at once (max 50 per request). Returns counts of successful and failed invites (rate-limited invites count as failed), a rate_limited flag, and per-invite results. Invites are processed sequentially. Individual failures don't stop remaining invites. If rate limit is exceeded, processing stops and remaining invites are marked as rate-limited. Available roles: - organization_manager - Organization manager with manager access to specified projects - project_manager - Organization user with manager access to specified projects - project_user - Organization user with user access to specified projects - project_viewer - Organization user with viewer access to specified projects Common failure reasons: - validation_error - Invalid email, already a member, or other validation issues - create_action_error - Business rule violations (plan limits, blacklisted user) - rate_limited - Rate limit exceeded during processing - system_error - Unexpected system errors Note: Invalid project IDs are automatically filtered out. Emails are automatically lowercased.",
	},
	'invites.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new invite. Returns the created invite. Note: If there is an account for the email in Hubstaff, the invite will be auto accepted. Note: There is a rate limit on how many invites you may create. Available roles: - organization_manager - Invited as an organization manager - project_manager - Invited as a project manager - project_user - Invited as a project user - project_viewer - Invited as a project viewer If no project_ids are set, any project_* role will default to project_viewer (no projects assigned).',
	},
	'invites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an invite. Note: Accepted invites cannot be deleted.',
	},
	'invites.get': {
		riskLevel: 'read',
		description: 'Returns the invite with the given ID.',
	},
	'invites.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of invites for the given organization. Results can be filtered by email and status . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'invites.update': {
		riskLevel: 'destructive',
		description:
			"Updates an invite. Returns the updated invite. Only pass in the fields you want to change. To clear project_ids or pay_rate, send the value 'none'. Available roles: - organization_manager - Invited as an organization manager - project_manager - Invited as a project manager - project_user - Invited as a project user - project_viewer - Invited as a project viewer If no project_ids are set, any project_* role will default to project_viewer (no projects assigned). Note: Accepted invites cannot be updated.",
	},
	'jobSites.addRules': {
		riskLevel: 'write',
		description: 'Adds new rules to a job site. Returns the updated job site.',
	},
	'jobSites.create': {
		riskLevel: 'destructive',
		description: 'Creates a new job site. Returns the created job site.',
	},
	'jobSites.get': {
		riskLevel: 'read',
		description: 'Returns the job site with the given ID.',
	},
	'jobSites.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of job sites (geofenced locations) for the organization. Results can be filtered by created[start]/[stop] . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'jobSites.removeRules': {
		riskLevel: 'write',
		description: 'Removes rules from a job site. Returns the updated job site.',
	},
	'jobSites.update': {
		riskLevel: 'write',
		description: 'Updates a job site. Returns the updated job site.',
	},
	'jobSites.updateRules': {
		riskLevel: 'write',
		description: 'Updates rules on a job site. Returns the updated job site.',
	},
	'jobTypes.list': {
		riskLevel: 'read',
		description:
			'Returns the list of job type names available for the given organization. Job types are used to scope productivity classifications per role — for example, "LinkedIn" might be core for HR but non-core for Engineering. The list is filtered by the organization\'s industry. Organizations with no industry set return a generic set of job types. Requires Owner or Organization Manager role. Requires the Insights add-on.',
	},
	'limits.get': {
		riskLevel: 'read',
		description: 'Returns the limit history with the given ID.',
	},
	'limits.listLimitHistories': {
		riskLevel: 'read',
		description:
			'Returns a collection of limit histories (tracking limit configuration changes) for the given organization. Results can be filtered by user_ids[], date[start], and limit_type . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'manualTimeRequests.get': {
		riskLevel: 'read',
		description: 'Returns the manual time request with the given ID.',
	},
	'manualTimeRequests.list': {
		riskLevel: 'read',
		description:
			"Date range filter (`date[start]`/`date[stop]`) returns requests whose *time span* overlaps the given organization-local dates: it converts the dates to the org's day range and applies `in_range` (overlap on `starts_at`/`stops_at`). This is *not* an exact filter on the `date` response field (see entity docs). Overnight entries or tz shifts may cause an entry to overlap a date even if its `date` column differs. Both bounds are required (otherwise 400) . Send pagination.next_page_start_id as page_start_id for the following page.",
	},
	'manualTimeRequests.status': {
		riskLevel: 'destructive',
		description: 'Approves or denies a submitted manual time request.',
	},
	'memberLimits.create': {
		riskLevel: 'destructive',
		description:
			'Creates a member budget limit group for the given project. All `member_ids` must already be project members. Users assigned to another group are moved to the new group. `alerts` are optional and update project-level notification settings shared by every group on the project. Example request body: ```json { "type": "cost", "cost": 250.25, "recurrence": "weekly", "recurrence_start": 0, "alerts": {"near_limit": 75, "notify_members": true}, "member_ids": [101, 102] } ``` Returns the created member limit group.',
	},
	'memberLimits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a member budget limit group for the given project. Assigned members are removed from the group. Project-level `alerts` settings are not changed. Returns `204 No Content` on success.',
	},
	'memberLimits.get': {
		riskLevel: 'read',
		description:
			"Returns the member budget limit group with the given ID. Requires organization owner or organization manager for the project's organization. `alerts` reflect the project's shared notification settings, not a per-group value.",
	},
	'memberLimits.list': {
		riskLevel: 'read',
		description:
			"Returns paginated member budget limit groups for the given project. Requires organization owner or organization manager for the project's organization. Each group includes project-level `alerts` settings shared across all groups on the project . Send pagination.next_page_start_id as page_start_id for the following page.",
	},
	'memberLimits.update': {
		riskLevel: 'destructive',
		description:
			"Updates a member budget limit group for the given project. At least one of `member_ids`, `alerts`, or a complete budget configuration must be provided. - `member_ids` — when provided, fully replaces the group's members. Omit to leave members unchanged. - `alerts` — when provided, updates project-level settings shared by all groups. Omit to preserve alerts. - Budget fields — provide the full set (`type` plus `cost` or `hours`, and optional `rate`, `recurrence`, `recurrence_start`, `start_date`) or omit them entirely. Mixed budget payloads are rejected. Users moved from another group are reassigned automatically. Returns the updated member limit group.",
	},
	'members.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new user and adds them to the organization as a member. Returns the created member. Available roles: - organization_manager - Organization manager - project_manager - Project manager - project_user - Project user - project_viewer - Project viewer Available pay periods: - none - Disables automatic payments - weekly - Pay users weekly - twice_per_month - Pay users twice a month - biweekly - Pay users bi-weekly - monthly - Pay users monthly.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of members for the given organization. Results can be filtered by search, user IDs, membership role, and date range. *trackable* - Whether the user can track time. This is one of 3 values - *false* -- meaning tracking has been explicitly disabled for this user regardless of their role - *true* -- meaning they are allowed to track time - *viewer* -- meaning they are allowed to track time, however as they are only a project viewer (or no memberships) they implicitly can not track on any project *membership_role* - The basic role in this organization - *owner* - An owner of the organization. This member can do anything within the organization. - *manager* - An manager of the organization. This member can do anything within the organization except things to do with money. (payroll, invoicing, account billing) - *user* - (By project). A member of the organization where permissions are defined by their project memberships *effective_role* - represents an effective role that combines a member\'s organization role and their project roles - *organization_owner* - The member is an organization owner - *organization_manager* - The member is an organization manager - *project_manager* - The member is an organization user and a manager on all projects and teams - *project_user* - The member is an organization user and a user on all projects and teams - *project_viewer* - The member is an organization user and a viewer on all projects and teams - *by_project* - The member is an organization user and has mixed roles on their projects and team memberships (advanced in the web UI) - *unassigned* - The member has no assigned role and no project memberships (No role in the web UI) *profile* - The profile information for the user. Only organization owners and managers may see this information. - *custom_fields* - The custom fields, defined for organization, in format of "key": "value". The meaning of keys is defined in organization.member_profile_fields. **Filtering by dates:** You can filter members by when they were added to the organization using the `created_at` parameter: - Use `created_at[start]` to get members added on or after a specific date - Use `created_at[stop]` to get members added before a specific date - Use both to get members added within a date range You can also filter by when membership was last updated using the `updated_at` parameter: - Use `updated_at[start]` to get members updated on or after a specific date - Use `updated_at[stop]` to get members updated before a specific date - Use both to get members updated within a date range . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'members.listForProject': {
		riskLevel: 'read',
		description:
			'Returns a collection of members for the given project. Results can be filtered by search, user IDs, membership role, and date range. *membership_role* - The permission role the member has in this project - *manager* - An manager can track time, see data for any member within the project, can change settings, and manage membership within the project - *user* - A user can track time against the project and see only their own data within the project - *viewer* - A viewer can access reports based on data for any member within the project but can not change anything **Note**: A member must have membership within a project in order to track on that project, even if they are an organization owner or manager **Filtering by dates:** You can filter members by when they were added to the project using the `created_at` parameter: - Use `created_at[start]` to get members added on or after a specific date - Use `created_at[stop]` to get members added before a specific date - Use both to get members added within a date range You can also filter by when membership was last updated using the `updated_at` parameter: - Use `updated_at[start]` to get members updated on or after a specific date - Use `updated_at[stop]` to get members updated before a specific date - Use both to get members updated within a date range . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'members.listForTeam': {
		riskLevel: 'read',
		description:
			'Returns a collection of members for the given team. Membership roles: - manager - Can track time, view all data, change settings, and manage membership - user - Can track time and view only their own data - viewer - Can view reports but cannot make changes . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'members.updateMembers': {
		riskLevel: 'destructive',
		description:
			'Updates organization members. Returns {success: true} on success. Only pass in the members you want to change. Available roles: - user - Member role determined by project membership - manager - Organization manager - owner - Organization owner - remove - Removes user from organization (and all projects/teams) Limits: Specify full limits config. Missing limits will be removed. Empty "limits" removes all limits. Projects: Specify project memberships to change. Available project roles: viewer, user, manager, remove. Metadata: Only specify keys to change. Non-existent keys are created. Use null to remove a key. Key requirements: - 2-30 characters - Lowercase letters, numbers, and underscores only Value requirements: - Valid UTF-8 string - Maximum 200 characters Batch size: Up to 150 members per request. Larger requests are rejected with HTTP 400 and code "too_many_members".',
	},
	'members.updateMembersForProject': {
		riskLevel: 'destructive',
		description:
			'Updates project members. Returns {success: true} on success. Only pass in the members you want to change. Available roles: - viewer - View-only access - user - Standard member access - manager - Project manager access - remove - Removes user from project You can also specify pay_rate and bill_rate for each member. To remove a rate, pass null.',
	},
	'members.updateMembersForTeam': {
		riskLevel: 'destructive',
		description:
			'Updates team members. Returns {success: true} on success. Only pass in the members you want to change. Available roles: - viewer - View-only access - user - Standard member access - manager - Team manager access - remove - Removes user from team Note: A team lead must have the manager role. Only organization owners or managers can adjust the lead option. Batch size: Up to 150 members per request. Larger requests are rejected with HTTP 400 and code "too_many_members".',
	},
	'networkLocations.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new on_site or remote network location for the organization. on_site locations identify office networks (by IP range or MAC address). Remote locations identify non-office networks. Requires Owner or Organization Manager role. Requires the Insights add-on.',
	},
	'networkLocations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a network location. Requires Owner or Organization Manager role. Requires the Insights add-on.',
	},
	'networkLocations.get': {
		riskLevel: 'read',
		description:
			'Returns a single network location by ID. Requires Owner or Organization Manager role. Requires the Insights add-on.',
	},
	'networkLocations.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of network-defined locations for the given organization. Locations classify network environments as "office" or "remote" for Insights tracking. Requires Owner or Organization Manager role. Requires the Insights add-on . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'networkLocations.update': {
		riskLevel: 'destructive',
		description:
			'Updates name, IP addresses, and/or MAC addresses for a network location. Only provided fields are updated; omitted fields keep their current values. Requires Owner or Organization Manager role. Requires the Insights add-on.',
	},
	'notes.get': {
		riskLevel: 'read',
		description: 'Returns the note with the given ID.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of notes for the given organization. Results can be filtered by user_ids[], task_ids[], project_ids[], and time_slot[start]/[stop]. Note: Date range limit is 31 days. Earliest date is 3 years ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'notes.listForProject': {
		riskLevel: 'read',
		description:
			'Returns a collection of notes for the given project. Results can be filtered by user_ids[], task_ids[], project_ids[], and time_slot[start]/[stop]. Note: Date range limit is 31 days. Earliest date is 3 years ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'organizations.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new organization. Returns the created organization.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Returns the organization with the given ID.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of organizations the authenticated user is an active member of . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'organizations.listSeats': {
		riskLevel: 'read',
		description:
			'Returns billing seat counters for the specified organization. - Paid seats are the total number of seats you are currently paying for. - Occupied is the total number of seats that are currently filled. - Open seats will be filled automatically when new members are added. Any open seats will be removed automatically when a new billing cycle starts, bringing down the number of paid seats to match the number of seats occupied.',
	},
	'organizations.listWorkBreakProjects': {
		riskLevel: 'read',
		description:
			'Returns a collection of work break projects and their policies for the organization. Results can be filtered by project_ids[] . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'organizations.updateMetadata': {
		riskLevel: 'destructive',
		description:
			'Updates metadata on the organization. Returns the updated organization. Only specify the metadata keys you want to change. If the metadata key does not exist, it will be created. To remove a key, specify null as the value. Key requirements: - 2-30 characters - Lowercase letters, numbers, and underscores only Value requirements: - Valid UTF-8 string - Maximum 200 characters.',
	},
	'overtimePolicies.archive': {
		riskLevel: 'destructive',
		description:
			"Archives the overtime policy by closing it. A policy that is in use is closed at the start of the organization's next week; an unused policy is closed immediately. Overtime policies are never deleted, only archived. Only organization Owners and Managers may use this endpoint.",
	},
	'overtimePolicies.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new overtime policy for the given organization and assigns the given members. `threshold` is the number of hours worked per period (week for `weekly`, day for `daily`) before tracked time is considered overtime. `pay_rate_multiplier` is applied to the member's pay rate after the threshold is reached. At least one member (`user_ids`) is required, and every assigned member must have a pay rate set. `daily` policies require the flexible overtime feature. A member can only belong to one policy of a given type at a time. If any member in `user_ids` is already assigned to another active policy of the same type, the request fails unless `override` is `true`, in which case those members are moved into this policy. Notifications are enabled by default but go to no one unless `notification_role_ids` is provided. The policy becomes effective at the start of the organization's next week (for `weekly` policies) or the next day (for `daily` policies). Pass `starts_on` to schedule a later start aligned to that boundary. Only organization Owners and Managers may use this endpoint.",
	},
	'overtimePolicies.get': {
		riskLevel: 'read',
		description:
			'Returns the overtime policy with the given ID. Only organization Owners and Managers may use this endpoint.',
	},
	'overtimePolicies.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of overtime policies for the given organization. Only organization Owners and Managers may use this endpoint . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'overtimePolicies.restore': {
		riskLevel: 'write',
		description:
			"Restores an archived overtime policy. A policy that was used is restored as a new copy effective at the start of the organization's next week (the original stays archived); an unused policy is reopened in place. Restoring fails if any of its members are already assigned to another active policy of the same type. Only organization Owners and Managers may use this endpoint.",
	},
	'overtimePolicies.update': {
		riskLevel: 'write',
		description:
			"Updates an overtime policy. Only pass in the fields you want to change. **Updatable fields:** `name`, `threshold`, `pay_rate_multiplier`, `auto_add_new_users`, `notification_enabled`, `notification_role_ids`, and `user_ids` (member assignments). **Immutable after creation:** `policy_type`. Editing an archived policy is not allowed. Changes apply at the start of the organization's next week (for `weekly` policies) or the next day (for `daily` policies). A policy that is already in use is not edited in place — a new version is created and the current one is archived. A member can only belong to one policy of a given type at a time. If any member in `user_ids` is already assigned to another active policy of the same type, the request fails unless `override` is `true`, in which case those members are moved into this policy. Only organization Owners and Managers may use this endpoint.",
	},
	'payrollAdjustments.create': {
		riskLevel: 'destructive',
		description:
			"Creates a payroll adjustment and assigns it to the given members. A fixed adjustment needs `amount`; a percent adjustment needs `percentage`. Percent adjustments are only available to organizations with the percentage-based adjustments feature, and a member can only be on one active percent adjustment at a time. A percent deduction cannot exceed 100. `user_ids` must be active members of the organization. `end_date` must be after the current date in the organization's time zone, and cannot be set on a one-time adjustment. Members without a pay period do not receive adjustments; `missing_pay_period_count` in the response shows how many members of the adjustment are missing one. Send an `Idempotency-Key` header to make retries safe: a repeated request with the same key returns the adjustment created by the first one. Available adjustment types: - addition - Adds the amount to the payment - deduction - Subtracts the amount from the payment Available frequencies: - once - On the member's next payroll run - each_payroll - Every pay period (automatic payments only) - monthly_payroll - First payroll of the month (automatic payments only) Adjustments are applied by automatic payroll and by timesheets payments; a timesheets payment created by hand applies `once` adjustments only. Team payments of type `hours` or `one_time` do not apply adjustments. Only available to organization owners and managers with the manage financials permission, on plans that include team payments.",
	},
	'payrollAdjustments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a payroll adjustment and its member assignments. This cannot be undone. Payments already made keep their adjustment history, but it no longer links back to the deleted adjustment. Returns 409 `update_in_progress` while another change of the same adjustment is running. Only available to organization owners and managers with the manage financials permission, on plans that include team payments.',
	},
	'payrollAdjustments.get': {
		riskLevel: 'read',
		description:
			'Returns the payroll adjustment with the given ID. Only available to organization owners and managers with the manage financials permission, on plans that include team payments.',
	},
	'payrollAdjustments.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of payroll adjustments for the given organization, including ones that are locked. Pass `user_ids` to only return the adjustments assigned to at least one of those users. Only available to organization owners and managers with the manage financials permission, on plans that include team payments . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'payrollAdjustments.update': {
		riskLevel: 'destructive',
		description:
			"Updates a payroll adjustment. Only pass in the fields you want to change. **Warning:** `user_ids` replaces the whole member list. Members missing from it are removed from the adjustment, so always send every member you want to keep. `adjustment_type`, `amount_type`, `frequency` and `percentage` cannot be changed after creation; sending any of them returns 400. `amount` can only be changed on fixed adjustments. `end_date` must be after the current date in the organization's time zone, and cannot be set on a one-time adjustment. A finished adjustment (`locked: true`) cannot be updated; the request returns 422. Only available to organization owners and managers with the manage financials permission, on plans that include team payments.",
	},
	'payrollMembers.get': {
		riskLevel: 'read',
		description:
			'Returns the payroll status of an active member. Only organization Owners and Managers with the manage billing permission may use this endpoint.',
	},
	'payrollMembers.list': {
		riskLevel: 'read',
		description:
			'Returns the payroll status of active members, one record per row of the Manage payroll page, ordered by user ID. Results can be filtered by user_ids[], payroll_status, payment_automation, pay_type, pay_period and timesheet_approval. Only organization Owners and Managers with the manage billing permission may use this endpoint . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'payrollMembers.update': {
		riskLevel: 'destructive',
		description:
			"Changes the member's payout methods. Send exactly one of `payouts_enabled`, `primary_provider` and `backup_provider` per request. Only one payroll update runs at a time in an organization; a request that arrives meanwhile fails with 409 `update_in_progress` and can be retried later. - `payouts_enabled` enables or disables payouts on the primary payout method. A request that matches the current state changes nothing. - `primary_provider` makes a provider the primary payout method. If the member has no account with that provider, one is created and the member is invited by email to connect it. By default the current primary becomes the backup and any previous backup is deleted; with `existing_primary_action: remove` the current primary is deleted instead. `none` clears the primary and keeps its account as a payout method without a slot; with `existing_primary_action: remove` it deletes the primary instead. - `backup_provider` makes a provider the backup payout method and replaces any previous backup. `none` removes the backup. **Consequences:** - Deleting a payout method is permanent. The member has to be invited again to restore it. - A new primary can be paid only once the member has connected it. - Members are emailed when they are invited to a provider or when payouts are enabled for them. Providers: wise, paypal, payoneer, bitwage, gusto, deel, remote, none. The organization needs a connected payer account for the provider, otherwise the request fails with `provider_not_connected`, or with `payer_not_ready` while that payer account is still being set up. Errors (422) carry a `code`: - `opted_out` - the member opted out of the Wise email migration without a replacement method - `payer_not_ready` - the payer account for this provider is not fully connected - `no_primary_payout_method` - the member has no primary payout method to enable or disable - `provider_not_connected` - the organization has no connected payer account for the provider - `invalid_params` - the change could not be applied Only organization Owners and Managers with the manage billing permission may use this endpoint.",
	},
	'projects.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new project. Returns the created project. Only name is required. Members can optionally be added with roles: viewer, user, or manager.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Returns the project with the given ID.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of projects for the given organization. Results can be filtered by status (active/archived/all) and project_ids[] . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Updates a project. Returns the updated project. Only pass in the fields you want to change. To unset the budget, specify null. To update the budget, you must specify the complete budget configuration. When restoring an archived project, you can only change the status column. Rate handling for pay_rate and bill_rate: - To remove a rate, pass null (e.g., pay_rate: null) - Custom user rates take precedence over default project rates - To apply default project rate to a user, remove their custom rate first.',
	},
	'projects.updateMetadata': {
		riskLevel: 'write',
		description:
			'Updates metadata on the project. Returns the updated project. Only specify the metadata keys you want to change. If the metadata key does not exist, it will be created. To remove a key, specify null as the value. Key requirements: - 2-30 characters - Lowercase letters, numbers, and underscores only Value requirements: - Valid UTF-8 string - Maximum 200 characters.',
	},
	'rates.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of rates (pay/bill rates) for the given organization. Results can be filtered by user_ids[], kind[], rate_type[], status, start_date, and end_date . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'screenshotSettings.list': {
		riskLevel: 'read',
		description:
			"Returns the screenshot frequency setting for the organization's members. Results can be filtered to specific members with `user_ids`. When no filter is given, all members are returned. Only organization Owners and Managers may use this endpoint . Send pagination.next_page_start_id as page_start_id for the following page.",
	},
	'screenshotSettings.update': {
		riskLevel: 'destructive',
		description:
			'Sets the screenshot frequency for the organization\'s members. Allowed values depend on the plan: 0 (none) and 1, up to 3 with custom screenshot frequency, or up to 10 with the More Screenshots add-on. Values not permitted by the plan are rejected. Provide `user_ids` to update specific members. To change the organization-wide default instead — which cascades to every current and future member — set `apply_to_all_members` to `true` and omit `user_ids`. The organization-wide change is cautionary: the response reports `scope: "global"`, and for large organizations it is applied in the background. `user_ids` and `apply_to_all_members` are mutually exclusive, and exactly one of them must be given (this prevents an accidental org-wide change when filters are omitted). Only organization Owners and Managers may use this endpoint.',
	},
	'smartNotificationRules.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new smart notification rule. Returns the created smart notification rule. New rules are enabled by default. Note: The `metric_type` of type `time_spent_in_tool` (used to measure time spent in an app/url) is not yet supported. Target field options: - To target all members: `{"all_members": true}` - To target specific teams: `{"team_ids": [team_id]}` - To target specific members: `{"user_ids": [user_id_1, user_id_2]}` - You can combine `team_ids` and `user_ids` Recipients field options: - To notify by role: `{"roles": ["owner", "manager"]}` - To notify specific members: `{"user_ids": [user_id_1, user_id_2]}` - You can combine `roles` and `user_ids` - Only owners, managers, and team leads can be recipients Deliver_by field: - The value \'insights\' is always included (notifications appear on the insights page) - You can also include \'email\' and \'slack\'.',
	},
	'smartNotificationRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a smart notification rule.',
	},
	'smartNotificationRules.get': {
		riskLevel: 'read',
		description: 'Returns the smart notification rule with the given ID.',
	},
	'smartNotificationRules.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of smart notification rules for the given organization . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'smartNotificationRules.toggleStatus': {
		riskLevel: 'destructive',
		description:
			"Sets the status of a smart notification rule to either enabled or disabled. The 'enabled' parameter determines the new status of the rule.",
	},
	'smartNotificationRules.update': {
		riskLevel: 'destructive',
		description:
			'Updates a smart notification rule. Returns the updated smart notification rule. Only pass in the fields you want to change.',
	},
	'smartNotifications.list': {
		riskLevel: 'read',
		description:
			'Returns the smart notification ocurrences for the given organization. By default, the API returns only the occurrences for which the API caller (current user) is a recipient of the notification. Start and stop dates are required, the remaining parameters are optional. When using the `user_ids` or `team_ids` filter, the API will filter the results based on the users who triggered the notification, not the users who will receive the notification . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description:
			'Creates a new task for this project. Returns the created task. Note: If this project is integrated with a 3rd party tool, you must create the task in that tool instead. Projects linked to Hubstaff Tasks count as integrated: the request fails with a 400 and error_code 12004, and the error_description names the integration. For Hubstaff Tasks it also gives the Hubstaff Tasks API endpoint to use: POST /v1/lists/{list_id}/tasks.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a task. Note: Only simple todos can be deleted. 3rd party tasks must be deleted in their system.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Returns the task with the given ID.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of tasks (to-dos) for the given integration. Results can be filtered by status[] (active/completed/deleted), user_ids[], project_ids[], and global_todo_ids[] . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'tasks.listForOrganization': {
		riskLevel: 'read',
		description:
			'Returns a collection of tasks (to-dos) for the given organization. Results can be filtered by status[] (active/completed/deleted), user_ids[], project_ids[], and global_todo_ids[] . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'tasks.listForProject': {
		riskLevel: 'read',
		description:
			'Returns a collection of tasks (to-dos) for the given project. Results can be filtered by status[] (active/completed/deleted), user_ids[], project_ids[], and global_todo_ids[] . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Updates a task. Returns the updated task. Only pass in the fields you want to change. Requires passing lock_version from the task fetch. Note: Only simple todos can be updated. 3rd party tasks must be updated in their system.',
	},
	'tasks.updateMetadata': {
		riskLevel: 'write',
		description:
			'Updates metadata on the task. Returns the updated task. Only specify the metadata keys you want to change. If the metadata key does not exist, it will be created. To remove a key, specify null as the value. Requires passing lock_version from the task fetch. Key requirements: - 2-30 characters - Lowercase letters, numbers, and underscores only Value requirements: - Valid UTF-8 string - Maximum 200 characters.',
	},
	'teamInvoices.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of team invoices (internal payroll invoices) for the given organization. Results can be filtered by user_ids[], issue_date[start]/[stop], and status . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'teamPayments.create': {
		riskLevel: 'destructive',
		description:
			'Creates a team payment. The payment is only created, it is not sent. The `type` decides how the payment is built: - hours - Pays the tracked hours of the period. Needs `start_date` and `stop_date`, at most 31 days apart. `user_ids` and `project_ids` narrow it down, all active members are paid when `user_ids` is omitted. Time tracked on archived projects is counted, as on the web page; send `include_archived` false to leave it out. Payroll adjustments are not applied. - one_time - Pays a fixed amount to each of the `members`. Every amount must be greater than 0 and have at most 2 decimals, and every `user_id` must be an active member. `note` is optional, and each member can have its own `note` for their payment line. Payroll adjustments are not applied. - timesheets - Pays the approved, unpaid `timesheet_ids`. Payroll adjustments with the `once` frequency are applied. Hours and timesheets payments are returned as `draft` while they are being calculated. Fetch them again until they are final: `pending` when ready, `error` when the calculation failed, or a 404 when there turned out to be nothing to pay and the draft was deleted. Hours payments are rejected while an overlapping draft is being calculated, and timesheets payments when any of the timesheets is already part of a payment. One-time payments are returned as `pending`. Send an `Idempotency-Key` header to make retries safe: a repeated request with the same key returns the payment created by the first one, even with different parameters. The key stays with the payment, also when its calculation failed, until the payment is deleted. A 409 means another payment is being created for the organization: retry after 10 seconds with the same key. Only available to organization owners, on plans that include team payments.',
	},
	'teamPayments.get': {
		riskLevel: 'read',
		description: 'Returns the team payment with the given ID.',
	},
	'teamPayments.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of team payments (payroll disbursements) for the given organization. Results can be filtered by created[start]/[stop], user_ids[], and project_ids[]. Note: If date filters are not provided, defaults to the last 3 years. Earliest date is 3 years ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'teams.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new team. Returns the created team. Only name is required. Members can optionally be added with roles: viewer, user, or manager. Note: When a member lead is set to true, the role is forced to manager.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a team. Note: SCIM-managed teams cannot be deleted.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Returns the team with the given ID.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of teams for the given organization . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'teams.listProjects': {
		riskLevel: 'read',
		description:
			'Returns a collection of projects for the given team . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'teams.update': {
		riskLevel: 'write',
		description:
			'Updates a team. Returns the updated team. Only pass in the fields you want to change. Only organization owners or managers can update team details.',
	},
	'teams.updateMetadata': {
		riskLevel: 'write',
		description:
			'Updates metadata on the team. Returns the updated team. Only specify the metadata keys you want to change. If the metadata key does not exist, it will be created. To remove a key, specify null as the value. Key requirements: - 2-30 characters - Lowercase letters, numbers, and underscores only Value requirements: - Valid UTF-8 string - Maximum 200 characters.',
	},
	'teams.updateProjects': {
		riskLevel: 'write',
		description:
			'Updates team projects. Returns {success: true} on success. After adding or removing projects, member roles in those projects are updated based on team membership.',
	},
	'timeEditLogs.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of time edit logs (manual time additions/edits/deletions) for the given organization. Results can be filtered by created[start]/[stop], user_ids[], task_ids[], and project_ids[]. Note: Date range limit is 31 days. Earliest date is 3 years ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'timeEditLogs.listForProject': {
		riskLevel: 'read',
		description:
			'Returns a collection of time edit logs (manual time additions/edits/deletions) for the given project. Results can be filtered by created[start]/[stop], user_ids[], task_ids[], and project_ids[]. Note: Date range limit is 31 days. Earliest date is 3 years ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'timeEntries.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new time entry. Returns {success: true} on success. Note: Manual time entries that require approval cannot be added through the API.',
	},
	'timeOffBalances.create': {
		riskLevel: 'destructive',
		description:
			'Applies manual balance adjustments for the given organization. Each entry in balance_adjustments specifies a policy, a list of users, an amount (in seconds), and whether to add to or replace the current balance. If a user is not yet assigned to the specified policy, they are auto-assigned before the adjustment.',
	},
	'timeOffBalances.list': {
		riskLevel: 'read',
		description:
			"Returns time off balances for the given organization. Each entry represents one user's balance for one time off policy in the requested year. Use `year` to query balances for a specific year (defaults to current year in the organization's timezone). Use `include[]` to sideload related users and time_off_policies . Send pagination.next_page_start_id as page_start_id for the following page.",
	},
	'timeOffPolicies.archive': {
		riskLevel: 'destructive',
		description:
			'Archives the time off policy. Returns the archived time off policy.',
	},
	'timeOffPolicies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new time off policy for the given organization. `accrual_policy` fields by `accrual_type`: `maximum_to_accrue` is required for `hours_worked`, `annual`, and `joined_date`. - `none` — `starting_balance` (optional) - `hours_worked` — `hours_per` (required), `hours_worked` (required), `maximum_to_accrue` (required) - `annual` — `hours_per_year` (required), `maximum_to_accrue` (required) - `joined_date` — `hours_per_year` (required), `maximum_to_accrue` (required) - `monthly` — `accrual_period` (required: `month` or `year`), `accrual_day` (required: `first_day_of_month`, `monthly_anniversary`, or `last_day_of_month`), `prorate_on_start` (optional); plus `hours_per_month` (required when `accrual_period=month`) or `hours_per_year` (required when `accrual_period=year`) When `membership_rules` are provided, they take precedence over `time_off_policy_user_ids`. Additionally, `auto_add_new_users` defaults to `true` when `membership_rules` are provided. Returns the created time off policy.',
	},
	'timeOffPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the time off policy. A policy cannot be deleted if any of its members have: - paid time off requests, - approved time off requests, or - used time off hours (time off adjustments). Other balance adjustments (accruals, manual adjustments) do not prevent deletion and are removed along with the policy. Use the archive endpoint instead to retire a policy that has been used.',
	},
	'timeOffPolicies.get': {
		riskLevel: 'read',
		description:
			'Returns the time off policy with the given ID. Callers without an organization management role can only access policies they are an active member of. Other policies return 404.',
	},
	'timeOffPolicies.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of time off policies for the given organization. Callers without an organization management role see only the policies they are an active member of . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'timeOffPolicies.listUserPolicies': {
		riskLevel: 'read',
		description:
			'Returns active time off policies that the specified user is a member of. Used to determine which policies are available when creating a time off request . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'timeOffPolicies.restore': {
		riskLevel: 'destructive',
		description:
			'Restores an archived time off policy. The policy name will be appended with a restoration date suffix. Returns the restored time off policy.',
	},
	'timeOffPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Updates a time off policy. Only pass in the fields you want to change. **Updatable fields:** `name`, `accrual_policy`, `allow_negative_balances`, `requires_approval`, `balance_rolls_over_annually`, `paid`, `auto_add_new_users`, and `time_off_policy_user_ids` (list-based policies only). **Immutable after creation:** `accrual_type` and `membership_rules`. Use `accrual_policy` to update the configuration within the existing accrual type. For rules-based policies, member assignment cannot be modified via the API. Returns the updated time off policy.',
	},
	'timeOffRequests.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new time off request. Returns the created time off request with a balance_preview showing the policy balance impact. time_off_request_days must include one entry for every date from starts_at to stops_at. Each entry requires a date and amount_used in seconds (typically 28800 for an 8-hour day). Set amount_used to 0 for excluded weekend or holiday days. Set require_no_shift_overlap to true to reject the request if it overlaps with scheduled attendance shifts. remove_shifts deletes overlapping attendance shifts only when the policy does not require approval (the request is auto-approved on creation). When the policy requires approval, this field is ignored — use the status endpoint to remove shifts at approval time instead. Note: starts_at and stops_at are interpreted as wall-clock times in the target user's configured timezone (any timezone offset in the value is ignored). When all_day is true, the response covers the whole local day, 00:00:00.000–23:59:59.999 in the timezone saved with the request when it was created.",
	},
	'timeOffRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the time off request. Approved or paid time off requests cannot be deleted.',
	},
	'timeOffRequests.get': {
		riskLevel: 'read',
		description:
			'Returns the time off request with the given ID. Includes time_off_request_days with per-day breakdown of dates, amounts, and holiday/paid status. Also includes balance_preview showing the policy balance impact. Callers without an organization management role can only access their own requests and those of members of teams they lead with time off approval enabled. Other requests return 404.',
	},
	'timeOffRequests.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of time off requests for the given organization. Results can be filtered by created[start]/[stop], starts_at[start]/[stop], approved_at[start]/[stop], status, and user_ids[]. status filters by request status. Requests waiting for approval (pending) have the status submitted. Use include[] to sideload related users and time_off_policies. Callers without an organization management role see only their own requests and those of members of teams they lead with time off approval enabled . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'timeOffRequests.status': {
		riskLevel: 'destructive',
		description:
			'Approves or denies the time off request. Allowed transitions: submitted → approved, submitted → denied, approved → denied, denied → approved. Paid or partially paid time off requests cannot be modified through this endpoint. When approving, use remove_shifts to automatically remove overlapping attendance shifts. This parameter is ignored when denying. A response (reason) is required when denying a request.',
	},
	'timeOffRequests.update': {
		riskLevel: 'destructive',
		description:
			"Updates a time off request's details (dates, message, days, policy). This is a full replacement — all fields must be provided, including time_off_request_days with one entry per date (amount_used in seconds, typically 28800 for an 8-hour day). Approved, paid, or partially paid requests cannot be edited. If the request was denied, updating it automatically resubmits it (status → submitted). If the policy does not require approval, the request is auto-approved on update. Set require_no_shift_overlap to true to reject the update if it overlaps with scheduled attendance shifts. remove_shifts deletes overlapping attendance shifts only when the policy does not require approval (the request is auto-approved on update). When the policy requires approval, this field is ignored — use the status endpoint to remove shifts at approval time instead. Note: starts_at and stops_at are interpreted as wall-clock times in the user's configured timezone (any timezone offset in the value is ignored). When all_day is true, the response covers the whole local day, 00:00:00.000–23:59:59.999 in the timezone saved with the request when it was created.",
	},
	'timesheets.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of timesheets (aggregate approval records) for the given organization. Results can be filtered by date[start]/[stop], approved[start], and status. Note: Timesheets are aggregate records used by the timesheet approval system, not individual time entries . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'timesheets.update': {
		riskLevel: 'destructive',
		description:
			'Updates a timesheet status or updates the denial reason on an already denied timesheet. Allowed statuses are open, submitted, approved, and denied. A denial_reason is required when transitioning a timesheet to denied. Approving a timesheet can require explicit confirmation when the period has pending manual time requests or pending time off requests. If pending manual time requests would be denied, the endpoint returns 422 with error_code 14905; repeat the request with confirm_pending_manual_time_request_denial set to true. If the period has pending time off requests, the endpoint returns 422 with error_code 14906; repeat the request with acknowledge_pending_time_off_requests set to true.',
	},
	'toolClassifications.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of Applications or URL sites (one tool_type per request) with their productivity and category classifications for the given organization. tool_type is required. Results can be further filtered by name (search), productivity, and job_type. Use GET /organizations/:id/job_types to discover valid job_type values for this organization. Pagination is id-based within the chosen tool_type: to get the next page, pass pagination.next_page_start_id from the previous response as page_start_id. Requires Owner or Organization Manager role. Requires the Insights add-on . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'toolClassifications.listToolCategories': {
		riskLevel: 'read',
		description:
			'Returns the list of available category names for tool classifications. Categories are global and shared across all organizations. Use the returned names in the `category` field when updating tool classifications via PATCH /organizations/:id/insights/tool_classifications. Requires Owner or Organization Manager role. Requires the Insights add-on.',
	},
	'toolClassifications.update': {
		riskLevel: 'destructive',
		description:
			'Batch updates productivity classifications and categories for up to 100 tools. Each item must include id and tool_type. Provide productivity and/or category to update. Use job_type to scope a productivity change to a specific role (see GET /organizations/:id/job_types). category and job_type are mutually exclusive within an item: category applies globally, so it can only be set when job_type is omitted. Changes are applied atomically — if any item fails validation, no changes are saved. On success, returns 204 No Content. Note: productivity changes only affect future tool usage data, not historical records. Requires Owner or Organization Manager role. Requires the Insights add-on.',
	},
	'toolUsages.list': {
		riskLevel: 'read',
		description:
			'Returns a collection of tool usages (productivity tool usage) for the given organization. Results can be filtered by time_slot[start]/[stop], user_ids[], task_ids[], project_ids[], and tool_type. The preferred endpoints to fetch tool usage data are the daily endpoints. Requires Owner or Organization Manager role (with view others data permission). Note: Date range limit is 7 days. Earliest date is 1 month ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'toolUsages.listDaily': {
		riskLevel: 'read',
		description:
			'Returns daily aggregated time spent using productivity tools (apps and websites categorized by Hubstaff). Results can be filtered by user_ids[], task_ids[], project_ids[], tool_type, and date[start]/[stop]. Data is aggregated by organization timezone date. Requires Owner or Organization Manager role (with view others data permission). Note: Date range limit is 14 days. Earliest date is 1 month ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'toolUsages.listDailyForProject': {
		riskLevel: 'read',
		description:
			'Returns daily aggregated time spent using productivity tools (apps and websites categorized by Hubstaff). Results can be filtered by user_ids[], task_ids[], project_ids[], tool_type, and date[start]/[stop]. Data is aggregated by organization timezone date. Requires Owner or Organization Manager role (with view others data permission). Note: Date range limit is 14 days. Earliest date is 1 month ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'toolUsages.listForProject': {
		riskLevel: 'read',
		description:
			'Returns a collection of tool usages (productivity tool usage) for the given project. Results can be filtered by time_slot[start]/[stop], user_ids[], task_ids[], project_ids[], and tool_type. The preferred endpoints to fetch tool usage data are the daily endpoints. Requires Owner or Organization Manager role (with view others data permission). Note: Date range limit is 7 days. Earliest date is 1 month ago . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'trackingStates.list': {
		riskLevel: 'read',
		description:
			'Returns timer start/stop events for members in the organization. Each event has a `type` of `start` or `stop`, derived from the client-reported tracking state. Both the desktop and web timers report these events. Results can be filtered by user_ids[], project_ids[], and task_ids[], within a required occurred[start]/[stop] time range (maximum 7 days). Events on deleted projects are excluded. Events from members who have been removed from the organization are excluded by default; pass include_removed=true to include them. Note: `occurred_at` is client-reported and may be backdated, so results are returned in insertion order (by id). Sort by `occurred_at` client-side to build a chronological timeline . Send pagination.next_page_start_id as page_start_id for the following page.',
	},
	'unusualActivities.list': {
		riskLevel: 'read',
		description:
			"Returns a collection of unusual activities (anomalous behavior patterns) for the given organization. Results can be filtered by user_ids[], time_slot[start]/[stop], confidence_level, and unusual_activity_type. Note: Unusual activities can be removed automatically by the system (e.g. after silent app member merging). screenshot_ids lists only the screenshots the caller may see, as on the Screenshots page. top_apps_in_use, top_urls_visited and suspicious_apps are empty when the caller may not see the member's screenshots or the member hides their apps and URLs . Send pagination.next_page_start_id as page_start_id for the following page.",
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Returns the user with the given ID.',
	},
	'users.me': {
		riskLevel: 'read',
		description: 'Returns the authenticated user.',
	},
	'webhooks.activate': {
		riskLevel: 'destructive',
		description:
			'Activates a webhook after endpoint verification. You must include the `X-Hook-Secret` header with the secret value you received during the verification step. Once activated, the webhook will start receiving events.',
	},
	'webhooks.createForOrganization': {
		riskLevel: 'destructive',
		description:
			"Creates a new webhook subscription for the organization. After creation, Hubstaff will send a POST request to your `target_url` with an empty body and an `X-Hook-Secret` header. Your endpoint must respond with HTTP 200 and echo the same `X-Hook-Secret` header to verify ownership. Store the secret value - you'll need it to activate the webhook.",
	},
	'webhooks.createForProject': {
		riskLevel: 'destructive',
		description:
			"Creates a new webhook subscription for the project. After creation, Hubstaff will send a POST request to your `target_url` with an empty body and an `X-Hook-Secret` header. Your endpoint must respond with HTTP 200 and echo the same `X-Hook-Secret` header to verify ownership. Store the secret value - you'll need it to activate the webhook.",
	},
	'webhooks.createForUser': {
		riskLevel: 'destructive',
		description:
			"Creates a new webhook subscription for the me. After creation, Hubstaff will send a POST request to your `target_url` with an empty body and an `X-Hook-Secret` header. Your endpoint must respond with HTTP 200 and echo the same `X-Hook-Secret` header to verify ownership. Store the secret value - you'll need it to activate the webhook.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a webhook. The webhook will stop receiving events immediately.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Returns the details of a specific webhook including its status, events, and target URL.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hubstaffEndpointsNested>;
