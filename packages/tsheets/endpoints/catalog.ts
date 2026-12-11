// Generated with endpoints/operation-types.ts from the public QuickBooks Time API reference:
// one entry per operation in tsheets-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tsheetsSchemaEntry } from './openapi-schema';
import { createTsheetsOperation as op } from './operations';

export const tsheetsEndpointsNested = {
	currentUser: {
		get: op('currentUser.get'),
	},
	customFieldItemFilters: {
		create: op('customFieldItemFilters.create'),
		list: op('customFieldItemFilters.list'),
		update: op('customFieldItemFilters.update'),
	},
	customFieldItemJobcodeFilters: {
		list: op('customFieldItemJobcodeFilters.list'),
	},
	customFieldItemUserFilters: {
		list: op('customFieldItemUserFilters.list'),
	},
	customFieldItems: {
		create: op('customFieldItems.create'),
		list: op('customFieldItems.list'),
		update: op('customFieldItems.update'),
	},
	customFields: {
		create: op('customFields.create'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	deletedTimesheets: {
		list: op('deletedTimesheets.list'),
	},
	effectiveSettings: {
		list: op('effectiveSettings.list'),
	},
	estimateItems: {
		create: op('estimateItems.create'),
		list: op('estimateItems.list'),
		update: op('estimateItems.update'),
	},
	estimates: {
		create: op('estimates.create'),
		list: op('estimates.list'),
		update: op('estimates.update'),
	},
	files: {
		delete: op('files.delete'),
		list: op('files.list'),
		update: op('files.update'),
	},
	geofenceConfigs: {
		list: op('geofenceConfigs.list'),
	},
	groups: {
		create: op('groups.create'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	invitations: {
		create: op('invitations.create'),
	},
	jobcodeAssignments: {
		create: op('jobcodeAssignments.create'),
		delete: op('jobcodeAssignments.delete'),
		list: op('jobcodeAssignments.list'),
	},
	jobcodes: {
		create: op('jobcodes.create'),
		list: op('jobcodes.list'),
		update: op('jobcodes.update'),
	},
	lastModified: {
		list: op('lastModified.list'),
	},
	locationMaps: {
		list: op('locationMaps.list'),
	},
	locations: {
		create: op('locations.create'),
		list: op('locations.list'),
		update: op('locations.update'),
	},
	managedClients: {
		list: op('managedClients.list'),
	},
	notifications: {
		create: op('notifications.create'),
		delete: op('notifications.delete'),
		list: op('notifications.list'),
	},
	projectActivities: {
		list: op('projectActivities.list'),
	},
	projectActivityReadTimes: {
		create: op('projectActivityReadTimes.create'),
		list: op('projectActivityReadTimes.list'),
		update: op('projectActivityReadTimes.update'),
	},
	projectActivityReplies: {
		create: op('projectActivityReplies.create'),
		list: op('projectActivityReplies.list'),
		update: op('projectActivityReplies.update'),
	},
	projectNotes: {
		create: op('projectNotes.create'),
		list: op('projectNotes.list'),
		update: op('projectNotes.update'),
	},
	projects: {
		create: op('projects.create'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	reminders: {
		create: op('reminders.create'),
		list: op('reminders.list'),
		update: op('reminders.update'),
	},
	reports: {
		currentTotals: op('reports.currentTotals'),
		payroll: op('reports.payroll'),
		payrollByJobcode: op('reports.payrollByJobcode'),
		project: op('reports.project'),
		projectEstimate: op('reports.projectEstimate'),
		projectEstimateDetail: op('reports.projectEstimateDetail'),
	},
	scheduleCalendars: {
		list: op('scheduleCalendars.list'),
	},
	scheduleEvents: {
		create: op('scheduleEvents.create'),
		list: op('scheduleEvents.list'),
		update: op('scheduleEvents.update'),
	},
	timeOffRequestEntries: {
		create: op('timeOffRequestEntries.create'),
		list: op('timeOffRequestEntries.list'),
		update: op('timeOffRequestEntries.update'),
	},
	timeOffRequests: {
		create: op('timeOffRequests.create'),
		list: op('timeOffRequests.list'),
		update: op('timeOffRequests.update'),
	},
	timesheets: {
		create: op('timesheets.create'),
		delete: op('timesheets.delete'),
		list: op('timesheets.list'),
		update: op('timesheets.update'),
	},
	users: {
		create: op('users.create'),
		list: op('users.list'),
		update: op('users.update'),
	},
} as const;

export const tsheetsEndpointSchemas = {
	'currentUser.get': tsheetsSchemaEntry('currentUser.get'),
	'customFieldItemFilters.create': tsheetsSchemaEntry(
		'customFieldItemFilters.create',
	),
	'customFieldItemFilters.list': tsheetsSchemaEntry(
		'customFieldItemFilters.list',
	),
	'customFieldItemFilters.update': tsheetsSchemaEntry(
		'customFieldItemFilters.update',
	),
	'customFieldItemJobcodeFilters.list': tsheetsSchemaEntry(
		'customFieldItemJobcodeFilters.list',
	),
	'customFieldItemUserFilters.list': tsheetsSchemaEntry(
		'customFieldItemUserFilters.list',
	),
	'customFieldItems.create': tsheetsSchemaEntry('customFieldItems.create'),
	'customFieldItems.list': tsheetsSchemaEntry('customFieldItems.list'),
	'customFieldItems.update': tsheetsSchemaEntry('customFieldItems.update'),
	'customFields.create': tsheetsSchemaEntry('customFields.create'),
	'customFields.list': tsheetsSchemaEntry('customFields.list'),
	'customFields.update': tsheetsSchemaEntry('customFields.update'),
	'deletedTimesheets.list': tsheetsSchemaEntry('deletedTimesheets.list'),
	'effectiveSettings.list': tsheetsSchemaEntry('effectiveSettings.list'),
	'estimateItems.create': tsheetsSchemaEntry('estimateItems.create'),
	'estimateItems.list': tsheetsSchemaEntry('estimateItems.list'),
	'estimateItems.update': tsheetsSchemaEntry('estimateItems.update'),
	'estimates.create': tsheetsSchemaEntry('estimates.create'),
	'estimates.list': tsheetsSchemaEntry('estimates.list'),
	'estimates.update': tsheetsSchemaEntry('estimates.update'),
	'files.delete': tsheetsSchemaEntry('files.delete'),
	'files.list': tsheetsSchemaEntry('files.list'),
	'files.update': tsheetsSchemaEntry('files.update'),
	'geofenceConfigs.list': tsheetsSchemaEntry('geofenceConfigs.list'),
	'groups.create': tsheetsSchemaEntry('groups.create'),
	'groups.list': tsheetsSchemaEntry('groups.list'),
	'groups.update': tsheetsSchemaEntry('groups.update'),
	'invitations.create': tsheetsSchemaEntry('invitations.create'),
	'jobcodeAssignments.create': tsheetsSchemaEntry('jobcodeAssignments.create'),
	'jobcodeAssignments.delete': tsheetsSchemaEntry('jobcodeAssignments.delete'),
	'jobcodeAssignments.list': tsheetsSchemaEntry('jobcodeAssignments.list'),
	'jobcodes.create': tsheetsSchemaEntry('jobcodes.create'),
	'jobcodes.list': tsheetsSchemaEntry('jobcodes.list'),
	'jobcodes.update': tsheetsSchemaEntry('jobcodes.update'),
	'lastModified.list': tsheetsSchemaEntry('lastModified.list'),
	'locationMaps.list': tsheetsSchemaEntry('locationMaps.list'),
	'locations.create': tsheetsSchemaEntry('locations.create'),
	'locations.list': tsheetsSchemaEntry('locations.list'),
	'locations.update': tsheetsSchemaEntry('locations.update'),
	'managedClients.list': tsheetsSchemaEntry('managedClients.list'),
	'notifications.create': tsheetsSchemaEntry('notifications.create'),
	'notifications.delete': tsheetsSchemaEntry('notifications.delete'),
	'notifications.list': tsheetsSchemaEntry('notifications.list'),
	'projectActivities.list': tsheetsSchemaEntry('projectActivities.list'),
	'projectActivityReadTimes.create': tsheetsSchemaEntry(
		'projectActivityReadTimes.create',
	),
	'projectActivityReadTimes.list': tsheetsSchemaEntry(
		'projectActivityReadTimes.list',
	),
	'projectActivityReadTimes.update': tsheetsSchemaEntry(
		'projectActivityReadTimes.update',
	),
	'projectActivityReplies.create': tsheetsSchemaEntry(
		'projectActivityReplies.create',
	),
	'projectActivityReplies.list': tsheetsSchemaEntry(
		'projectActivityReplies.list',
	),
	'projectActivityReplies.update': tsheetsSchemaEntry(
		'projectActivityReplies.update',
	),
	'projectNotes.create': tsheetsSchemaEntry('projectNotes.create'),
	'projectNotes.list': tsheetsSchemaEntry('projectNotes.list'),
	'projectNotes.update': tsheetsSchemaEntry('projectNotes.update'),
	'projects.create': tsheetsSchemaEntry('projects.create'),
	'projects.list': tsheetsSchemaEntry('projects.list'),
	'projects.update': tsheetsSchemaEntry('projects.update'),
	'reminders.create': tsheetsSchemaEntry('reminders.create'),
	'reminders.list': tsheetsSchemaEntry('reminders.list'),
	'reminders.update': tsheetsSchemaEntry('reminders.update'),
	'reports.currentTotals': tsheetsSchemaEntry('reports.currentTotals'),
	'reports.payroll': tsheetsSchemaEntry('reports.payroll'),
	'reports.payrollByJobcode': tsheetsSchemaEntry('reports.payrollByJobcode'),
	'reports.project': tsheetsSchemaEntry('reports.project'),
	'reports.projectEstimate': tsheetsSchemaEntry('reports.projectEstimate'),
	'reports.projectEstimateDetail': tsheetsSchemaEntry(
		'reports.projectEstimateDetail',
	),
	'scheduleCalendars.list': tsheetsSchemaEntry('scheduleCalendars.list'),
	'scheduleEvents.create': tsheetsSchemaEntry('scheduleEvents.create'),
	'scheduleEvents.list': tsheetsSchemaEntry('scheduleEvents.list'),
	'scheduleEvents.update': tsheetsSchemaEntry('scheduleEvents.update'),
	'timeOffRequestEntries.create': tsheetsSchemaEntry(
		'timeOffRequestEntries.create',
	),
	'timeOffRequestEntries.list': tsheetsSchemaEntry(
		'timeOffRequestEntries.list',
	),
	'timeOffRequestEntries.update': tsheetsSchemaEntry(
		'timeOffRequestEntries.update',
	),
	'timeOffRequests.create': tsheetsSchemaEntry('timeOffRequests.create'),
	'timeOffRequests.list': tsheetsSchemaEntry('timeOffRequests.list'),
	'timeOffRequests.update': tsheetsSchemaEntry('timeOffRequests.update'),
	'timesheets.create': tsheetsSchemaEntry('timesheets.create'),
	'timesheets.delete': tsheetsSchemaEntry('timesheets.delete'),
	'timesheets.list': tsheetsSchemaEntry('timesheets.list'),
	'timesheets.update': tsheetsSchemaEntry('timesheets.update'),
	'users.create': tsheetsSchemaEntry('users.create'),
	'users.list': tsheetsSchemaEntry('users.list'),
	'users.update': tsheetsSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof tsheetsEndpointsNested>;

export const tsheetsEndpointMeta = {
	'currentUser.get': {
		riskLevel: 'read',
		description:
			'Retrieves the user object for the currently authenticated user. This is the user that authenticated to TSheets during the OAuth2 authentication process.',
	},
	'customFieldItemFilters.create': {
		riskLevel: 'write',
		description:
			'Add one or more customfielditemfilters. Inspect the per-item status before retrying a batch.',
	},
	'customFieldItemFilters.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all `customfielditem_filters` associated with a jobcode, user, or group with options to narrow down the results. Increment page while more is true.',
	},
	'customFieldItemFilters.update': {
		riskLevel: 'write',
		description:
			'Edit one or more customfielditemfilters. Inspect the per-item status before retrying a batch.',
	},
	'customFieldItemJobcodeFilters.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all customfielditem filters associated with a jobcode with options to narrow down the results. Increment page while more is true.',
	},
	'customFieldItemUserFilters.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all customfielditem filters associated with a user or group with options to narrow down the results. Increment page while more is true.',
	},
	'customFieldItems.create': {
		riskLevel: 'write',
		description:
			'Add one or more customfielditems to a customfield. Inspect the per-item status before retrying a batch.',
	},
	'customFieldItems.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all customfielditems associated with a customfield, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'customFieldItems.update': {
		riskLevel: 'write',
		description:
			'Edit one or more customfielditems for a customfield. Inspect the per-item status before retrying a batch.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description:
			'Add one or more customfields. Inspect the per-item status before retrying a batch.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all customfields associated with your company, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description:
			'Edit one or more customfields. Inspect the per-item status before retrying a batch.',
	},
	'deletedTimesheets.list': {
		riskLevel: 'read',
		description:
			'Gets deleted timesheets records. Increment page while more is true.',
	},
	'effectiveSettings.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all effective settings associated with a single user, with optional filters to narrow down the results.',
	},
	'estimateItems.create': {
		riskLevel: 'write',
		description:
			'Add one or more estimate items to your company. Inspect the per-item status before retrying a batch.',
	},
	'estimateItems.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all estimate items associated with your company, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'estimateItems.update': {
		riskLevel: 'write',
		description:
			'Edit one or more estimate items in your company. Inspect the per-item status before retrying a batch.',
	},
	'estimates.create': {
		riskLevel: 'write',
		description:
			'Create one or more TSheets Estimates. Inspect the per-item status before retrying a batch.',
	},
	'estimates.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of estimates, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'estimates.update': {
		riskLevel: 'write',
		description:
			'Edit one or more TSheets Estimates. Inspect the per-item status before retrying a batch.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one or more files. Inspect the per-item status before retrying a batch.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all uploaded files, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'files.update': {
		riskLevel: 'write',
		description:
			'Update Files. Inspect the per-item status before retrying a batch.',
	},
	'geofenceConfigs.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all geofence configs, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'groups.create': {
		riskLevel: 'write',
		description:
			'Add one or more groups to your company. Inspect the per-item status before retrying a batch.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all groups associated with your company, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'groups.update': {
		riskLevel: 'write',
		description:
			'Edit one or more groups in your company. Inspect the per-item status before retrying a batch.',
	},
	'invitations.create': {
		riskLevel: 'destructive',
		description:
			'Invite one or more users to your company. Inspect the per-item status before retrying a batch.',
	},
	'jobcodeAssignments.create': {
		riskLevel: 'write',
		description:
			'Add one or more jobcode assignments to a user. Inspect the per-item status before retrying a batch.',
	},
	'jobcodeAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one or more jobcode assignments for a user. Inspect the per-item status before retrying a batch.',
	},
	'jobcodeAssignments.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all jobcode assignments associated with users, with optional filters to narrow down the results. Note that jobcodes with the property `assigned_to_all` set to _true_ will always be considered assigned to any given user. `assigned_to_all` jobcode assignments are indicated by a `user_id` value of _0_ in the results. Also note that only active jobcodes will be considered assigned, as once a jobcode is archived, it is no longer available for selection for time entry. Increment page while more is true.',
	},
	'jobcodes.create': {
		riskLevel: 'destructive',
		description:
			'Add one or more jobcodes to your company. Inspect the per-item status before retrying a batch.',
	},
	'jobcodes.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all jobcodes associated with your company, with optional filters to narrow down the results. For a more efficient way of retrieving jobcodes assigned to a _specific user_, please see the Jobcode Assignments endpoint. Increment page while more is true.',
	},
	'jobcodes.update': {
		riskLevel: 'destructive',
		description:
			'Edit one or more jobcodes in your company. Inspect the per-item status before retrying a batch.',
	},
	'lastModified.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of `last_modified` timestamps associated with each requested API endpoint. This is especially useful because you can see, with just one request, what endpoints may need to be queried to get changes since the last time you connected to the API.',
	},
	'locationMaps.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all locations maps associated with your company, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'locations.create': {
		riskLevel: 'write',
		description:
			'Add one or more locations to your company. Inspect the per-item status before retrying a batch.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all locations associated with your company, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'locations.update': {
		riskLevel: 'write',
		description:
			'Edit one or more locations in your company. Inspect the per-item status before retrying a batch.',
	},
	'managedClients.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of managed clients available from your account. Increment page while more is true.',
	},
	'notifications.create': {
		riskLevel: 'destructive',
		description:
			'Add one or more notifications. Inspect the per-item status before retrying a batch.',
	},
	'notifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one or more notifications in your company. Inspect the per-item status before retrying a batch.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of notifications associated with your company, with filters to narrow down the results. Increment page while more is true.',
	},
	'projectActivities.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all project activities associated with a project, with optional filters to narrow down the results. Supply at least one of project_id, ids. Increment page while more is true.',
	},
	'projectActivityReadTimes.create': {
		riskLevel: 'write',
		description:
			'Update the last read time for one or more projects. Inspect the per-item status before retrying a batch.',
	},
	'projectActivityReadTimes.list': {
		riskLevel: 'read',
		description:
			'Retrieves the project_activity_read_time associated with a project, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'projectActivityReadTimes.update': {
		riskLevel: 'write',
		description:
			'Update the last read time for one or more projects. Inspect the per-item status before retrying a batch.',
	},
	'projectActivityReplies.create': {
		riskLevel: 'write',
		description:
			'Create one or more replies to associate with a given project activity. Inspect the per-item status before retrying a batch.',
	},
	'projectActivityReplies.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all project activity replies associated with a project, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'projectActivityReplies.update': {
		riskLevel: 'write',
		description:
			'Update one or more replies to associate with a given project. Inspect the per-item status before retrying a batch.',
	},
	'projectNotes.create': {
		riskLevel: 'write',
		description:
			'Create one or more notes to associate with a given project. Inspect the per-item status before retrying a batch.',
	},
	'projectNotes.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all project notes associated with a project, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'projectNotes.update': {
		riskLevel: 'write',
		description:
			'Update one or more notes to associate with a given project. Inspect the per-item status before retrying a batch.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Create one or more TSheets Projects. Inspect the per-item status before retrying a batch.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of projects, with optional filters to narrow down the results.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Edit one or more TSheets Projects. Inspect the per-item status before retrying a batch.',
	},
	'reminders.create': {
		riskLevel: 'destructive',
		description:
			'Add one or more user-specific or company-wide reminders. Inspect the per-item status before retrying a batch.',
	},
	'reminders.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of reminders associated with your employees or company, with filters to narrow down the results.',
	},
	'reminders.update': {
		riskLevel: 'destructive',
		description:
			'Edit one or more reminders for employees within your company. Inspect the per-item status before retrying a batch.',
	},
	'reports.currentTotals': {
		riskLevel: 'read',
		description:
			'Retrieves a snapshot report for the current totals (shift and day) along with additional information provided for those who are currently on the clock.',
	},
	'reports.payroll': {
		riskLevel: 'read',
		description:
			'Retrieves a payroll report associated with a timeframe, with filters to narrow down the results.',
	},
	'reports.payrollByJobcode': {
		riskLevel: 'read',
		description:
			'Retrieves a payroll report, broken down by jobcode, with filters to narrow down the results.',
	},
	'reports.project': {
		riskLevel: 'read',
		description:
			'Retrieves a project report, with filters to narrow down the results.',
	},
	'reports.projectEstimate': {
		riskLevel: 'read',
		description:
			'Retrieves a project estimate report, with filters to narrow down the results.',
	},
	'reports.projectEstimateDetail': {
		riskLevel: 'read',
		description:
			'Retrieves a project estimate detail report, with filters to narrow down the results.',
	},
	'scheduleCalendars.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of schedule calendars associated with your employees, with filters to narrow down the results. Increment page while more is true.',
	},
	'scheduleEvents.create': {
		riskLevel: 'destructive',
		description:
			'Add one or more schedule events. Inspect the per-item status before retrying a batch.',
	},
	'scheduleEvents.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of schedule events associated with your employees, with filters to narrow down the results. Increment page while more is true.',
	},
	'scheduleEvents.update': {
		riskLevel: 'destructive',
		description:
			'Edit one or more schedule events. Inspect the per-item status before retrying a batch.',
	},
	'timeOffRequestEntries.create': {
		riskLevel: 'destructive',
		description:
			'Add one or more time off request entries. Inspect the per-item status before retrying a batch.',
	},
	'timeOffRequestEntries.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of time off request entries associated with your company, with filters to narrow down the results. Increment page while more is true.',
	},
	'timeOffRequestEntries.update': {
		riskLevel: 'destructive',
		description:
			'Edit one or more time off request entries. Inspect the per-item status before retrying a batch.',
	},
	'timeOffRequests.create': {
		riskLevel: 'destructive',
		description:
			'Add one or more time off requests. Inspect the per-item status before retrying a batch.',
	},
	'timeOffRequests.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of time off requests associated with your company, with filters to narrow down the results. Increment page while more is true.',
	},
	'timeOffRequests.update': {
		riskLevel: 'destructive',
		description:
			'Edit one or more time off requests. Inspect the per-item status before retrying a batch.',
	},
	'timesheets.create': {
		riskLevel: 'destructive',
		description:
			'Add one or more timesheets to your company. Inspect the per-item status before retrying a batch.',
	},
	'timesheets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one or more timesheets in your company. Inspect the per-item status before retrying a batch.',
	},
	'timesheets.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all timesheets associated with your company, with filters to narrow down the results. Supply at least one of ids, start_date, modified_before, modified_since. Increment page while more is true.',
	},
	'timesheets.update': {
		riskLevel: 'destructive',
		description:
			'Edit one or more timesheets in your company. Inspect the per-item status before retrying a batch.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Add one or more users to your company. Inspect the per-item status before retrying a batch.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all users associated with your company, with optional filters to narrow down the results. Increment page while more is true.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Edit one or more users in your company. The batch of user updates is passed as a JSON string in the body of the HTTP request. If the value passed in is the same as it was previously, or if a particular property is not passed in at all, it will be ignored. Inspect the per-item status before retrying a batch.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof tsheetsEndpointsNested>;
