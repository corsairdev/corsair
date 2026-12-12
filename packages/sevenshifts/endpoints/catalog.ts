// Generated with endpoints/operation-types.ts from Sevenshifts's OpenAPI spec:
// one entry per operation in sevenshifts-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sevenshiftsSchemaEntry } from './openapi-schema';
import { createSevenshiftsOperation as op } from './operations';

export const sevenshiftsEndpointsNested = {
	assignments: {
		list: op('assignments.list'),
	},
	availabilities: {
		create: op('availabilities.create'),
		delete: op('availabilities.delete'),
		get: op('availabilities.get'),
		list: op('availabilities.list'),
		update: op('availabilities.update'),
	},
	availabilityReasons: {
		create: op('availabilityReasons.create'),
		delete: op('availabilityReasons.delete'),
		list: op('availabilityReasons.list'),
		update: op('availabilityReasons.update'),
	},
	companies: {
		get: op('companies.get'),
		getLaborSettings: op('companies.getLaborSettings'),
		list: op('companies.list'),
		listInactiveReasons: op('companies.listInactiveReasons'),
		update: op('companies.update'),
	},
	dayParts: {
		getSettings: op('dayParts.getSettings'),
	},
	departmentAssignments: {
		create: op('departmentAssignments.create'),
		delete: op('departmentAssignments.delete'),
		list: op('departmentAssignments.list'),
	},
	departments: {
		create: op('departments.create'),
		delete: op('departments.delete'),
		get: op('departments.get'),
		list: op('departments.list'),
		update: op('departments.update'),
	},
	diningOptions: {
		get: op('diningOptions.get'),
		list: op('diningOptions.list'),
		upsert: op('diningOptions.upsert'),
	},
	employmentRecords: {
		create: op('employmentRecords.create'),
		delete: op('employmentRecords.delete'),
		list: op('employmentRecords.list'),
		update: op('employmentRecords.update'),
		upsertMany: op('employmentRecords.upsertMany'),
	},
	engagement: {
		getOverview: op('engagement.getOverview'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		update: op('events.update'),
	},
	externalUserMappings: {
		create: op('externalUserMappings.create'),
		createMany: op('externalUserMappings.createMany'),
		delete: op('externalUserMappings.delete'),
		get: op('externalUserMappings.get'),
		list: op('externalUserMappings.list'),
		update: op('externalUserMappings.update'),
	},
	forecastIntervals: {
		createMany: op('forecastIntervals.createMany'),
		delete: op('forecastIntervals.delete'),
		upsert: op('forecastIntervals.upsert'),
	},
	forecastOverrides: {
		create: op('forecastOverrides.create'),
		createMany: op('forecastOverrides.createMany'),
		delete: op('forecastOverrides.delete'),
	},
	identity: {
		get: op('identity.get'),
	},
	locationAssignments: {
		create: op('locationAssignments.create'),
		delete: op('locationAssignments.delete'),
		list: op('locationAssignments.list'),
	},
	locations: {
		create: op('locations.create'),
		delete: op('locations.delete'),
		get: op('locations.get'),
		list: op('locations.list'),
		update: op('locations.update'),
	},
	logBookCategories: {
		create: op('logBookCategories.create'),
		delete: op('logBookCategories.delete'),
		list: op('logBookCategories.list'),
		update: op('logBookCategories.update'),
	},
	logBookComments: {
		create: op('logBookComments.create'),
		delete: op('logBookComments.delete'),
		get: op('logBookComments.get'),
		list: op('logBookComments.list'),
	},
	logBookPosts: {
		create: op('logBookPosts.create'),
		delete: op('logBookPosts.delete'),
		get: op('logBookPosts.get'),
		list: op('logBookPosts.list'),
	},
	orders: {
		delete: op('orders.delete'),
		get: op('orders.get'),
		list: op('orders.list'),
		upsert: op('orders.upsert'),
	},
	payrollPeriods: {
		get: op('payrollPeriods.get'),
		list: op('payrollPeriods.list'),
	},
	reports: {
		getDailySalesAndLabor: op('reports.getDailySalesAndLabor'),
		getDailyStats: op('reports.getDailyStats'),
		getHoursAndWages: op('reports.getHoursAndWages'),
	},
	revenueCenters: {
		get: op('revenueCenters.get'),
		list: op('revenueCenters.list'),
		upsert: op('revenueCenters.upsert'),
	},
	roleAssignments: {
		create: op('roleAssignments.create'),
		createMany: op('roleAssignments.createMany'),
		delete: op('roleAssignments.delete'),
		list: op('roleAssignments.list'),
		update: op('roleAssignments.update'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	salesCategories: {
		get: op('salesCategories.get'),
		list: op('salesCategories.list'),
		upsert: op('salesCategories.upsert'),
	},
	scheduledShifts: {
		list: op('scheduledShifts.list'),
	},
	shiftFeedback: {
		list: op('shiftFeedback.list'),
	},
	shifts: {
		create: op('shifts.create'),
		delete: op('shifts.delete'),
		get: op('shifts.get'),
		list: op('shifts.list'),
		update: op('shifts.update'),
	},
	status: {
		update: op('status.update'),
	},
	taskListTemplates: {
		create: op('taskListTemplates.create'),
		delete: op('taskListTemplates.delete'),
		get: op('taskListTemplates.get'),
		list: op('taskListTemplates.list'),
		update: op('taskListTemplates.update'),
	},
	taskLists: {
		get: op('taskLists.get'),
		getDailySummary: op('taskLists.getDailySummary'),
		list: op('taskLists.list'),
	},
	taskManagementSettings: {
		get: op('taskManagementSettings.get'),
	},
	taskTags: {
		create: op('taskTags.create'),
		deleteMany: op('taskTags.deleteMany'),
	},
	tasks: {
		clear: op('tasks.clear'),
		complete: op('tasks.complete'),
	},
	timeOff: {
		approve: op('timeOff.approve'),
		create: op('timeOff.create'),
		decline: op('timeOff.decline'),
		delete: op('timeOff.delete'),
		get: op('timeOff.get'),
		getTotalHours: op('timeOff.getTotalHours'),
		list: op('timeOff.list'),
		update: op('timeOff.update'),
	},
	timeOffSettings: {
		get: op('timeOffSettings.get'),
		update: op('timeOffSettings.update'),
	},
	timePunches: {
		create: op('timePunches.create'),
		delete: op('timePunches.delete'),
		get: op('timePunches.get'),
		list: op('timePunches.list'),
		update: op('timePunches.update'),
	},
	tipPoolEntries: {
		get: op('tipPoolEntries.get'),
		update: op('tipPoolEntries.update'),
	},
	tipPools: {
		getDetails: op('tipPools.getDetails'),
		getSummary: op('tipPools.getSummary'),
		listSettings: op('tipPools.listSettings'),
	},
	userContacts: {
		get: op('userContacts.get'),
		list: op('userContacts.list'),
	},
	users: {
		create: op('users.create'),
		createMany: op('users.createMany'),
		deactivate: op('users.deactivate'),
		get: op('users.get'),
		list: op('users.list'),
		listAuthorizedLocations: op('users.listAuthorizedLocations'),
		update: op('users.update'),
	},
	wages: {
		create: op('wages.create'),
		list: op('wages.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		list: op('webhooks.list'),
		sendTest: op('webhooks.sendTest'),
		update: op('webhooks.update'),
	},
} as const;

export const sevenshiftsEndpointSchemas = {
	'assignments.list': sevenshiftsSchemaEntry('assignments.list'),
	'availabilities.create': sevenshiftsSchemaEntry('availabilities.create'),
	'availabilities.delete': sevenshiftsSchemaEntry('availabilities.delete'),
	'availabilities.get': sevenshiftsSchemaEntry('availabilities.get'),
	'availabilities.list': sevenshiftsSchemaEntry('availabilities.list'),
	'availabilities.update': sevenshiftsSchemaEntry('availabilities.update'),
	'availabilityReasons.create': sevenshiftsSchemaEntry(
		'availabilityReasons.create',
	),
	'availabilityReasons.delete': sevenshiftsSchemaEntry(
		'availabilityReasons.delete',
	),
	'availabilityReasons.list': sevenshiftsSchemaEntry(
		'availabilityReasons.list',
	),
	'availabilityReasons.update': sevenshiftsSchemaEntry(
		'availabilityReasons.update',
	),
	'companies.get': sevenshiftsSchemaEntry('companies.get'),
	'companies.getLaborSettings': sevenshiftsSchemaEntry(
		'companies.getLaborSettings',
	),
	'companies.list': sevenshiftsSchemaEntry('companies.list'),
	'companies.listInactiveReasons': sevenshiftsSchemaEntry(
		'companies.listInactiveReasons',
	),
	'companies.update': sevenshiftsSchemaEntry('companies.update'),
	'dayParts.getSettings': sevenshiftsSchemaEntry('dayParts.getSettings'),
	'departmentAssignments.create': sevenshiftsSchemaEntry(
		'departmentAssignments.create',
	),
	'departmentAssignments.delete': sevenshiftsSchemaEntry(
		'departmentAssignments.delete',
	),
	'departmentAssignments.list': sevenshiftsSchemaEntry(
		'departmentAssignments.list',
	),
	'departments.create': sevenshiftsSchemaEntry('departments.create'),
	'departments.delete': sevenshiftsSchemaEntry('departments.delete'),
	'departments.get': sevenshiftsSchemaEntry('departments.get'),
	'departments.list': sevenshiftsSchemaEntry('departments.list'),
	'departments.update': sevenshiftsSchemaEntry('departments.update'),
	'diningOptions.get': sevenshiftsSchemaEntry('diningOptions.get'),
	'diningOptions.list': sevenshiftsSchemaEntry('diningOptions.list'),
	'diningOptions.upsert': sevenshiftsSchemaEntry('diningOptions.upsert'),
	'employmentRecords.create': sevenshiftsSchemaEntry(
		'employmentRecords.create',
	),
	'employmentRecords.delete': sevenshiftsSchemaEntry(
		'employmentRecords.delete',
	),
	'employmentRecords.list': sevenshiftsSchemaEntry('employmentRecords.list'),
	'employmentRecords.update': sevenshiftsSchemaEntry(
		'employmentRecords.update',
	),
	'employmentRecords.upsertMany': sevenshiftsSchemaEntry(
		'employmentRecords.upsertMany',
	),
	'engagement.getOverview': sevenshiftsSchemaEntry('engagement.getOverview'),
	'events.create': sevenshiftsSchemaEntry('events.create'),
	'events.delete': sevenshiftsSchemaEntry('events.delete'),
	'events.get': sevenshiftsSchemaEntry('events.get'),
	'events.list': sevenshiftsSchemaEntry('events.list'),
	'events.update': sevenshiftsSchemaEntry('events.update'),
	'externalUserMappings.create': sevenshiftsSchemaEntry(
		'externalUserMappings.create',
	),
	'externalUserMappings.createMany': sevenshiftsSchemaEntry(
		'externalUserMappings.createMany',
	),
	'externalUserMappings.delete': sevenshiftsSchemaEntry(
		'externalUserMappings.delete',
	),
	'externalUserMappings.get': sevenshiftsSchemaEntry(
		'externalUserMappings.get',
	),
	'externalUserMappings.list': sevenshiftsSchemaEntry(
		'externalUserMappings.list',
	),
	'externalUserMappings.update': sevenshiftsSchemaEntry(
		'externalUserMappings.update',
	),
	'forecastIntervals.createMany': sevenshiftsSchemaEntry(
		'forecastIntervals.createMany',
	),
	'forecastIntervals.delete': sevenshiftsSchemaEntry(
		'forecastIntervals.delete',
	),
	'forecastIntervals.upsert': sevenshiftsSchemaEntry(
		'forecastIntervals.upsert',
	),
	'forecastOverrides.create': sevenshiftsSchemaEntry(
		'forecastOverrides.create',
	),
	'forecastOverrides.createMany': sevenshiftsSchemaEntry(
		'forecastOverrides.createMany',
	),
	'forecastOverrides.delete': sevenshiftsSchemaEntry(
		'forecastOverrides.delete',
	),
	'identity.get': sevenshiftsSchemaEntry('identity.get'),
	'locationAssignments.create': sevenshiftsSchemaEntry(
		'locationAssignments.create',
	),
	'locationAssignments.delete': sevenshiftsSchemaEntry(
		'locationAssignments.delete',
	),
	'locationAssignments.list': sevenshiftsSchemaEntry(
		'locationAssignments.list',
	),
	'locations.create': sevenshiftsSchemaEntry('locations.create'),
	'locations.delete': sevenshiftsSchemaEntry('locations.delete'),
	'locations.get': sevenshiftsSchemaEntry('locations.get'),
	'locations.list': sevenshiftsSchemaEntry('locations.list'),
	'locations.update': sevenshiftsSchemaEntry('locations.update'),
	'logBookCategories.create': sevenshiftsSchemaEntry(
		'logBookCategories.create',
	),
	'logBookCategories.delete': sevenshiftsSchemaEntry(
		'logBookCategories.delete',
	),
	'logBookCategories.list': sevenshiftsSchemaEntry('logBookCategories.list'),
	'logBookCategories.update': sevenshiftsSchemaEntry(
		'logBookCategories.update',
	),
	'logBookComments.create': sevenshiftsSchemaEntry('logBookComments.create'),
	'logBookComments.delete': sevenshiftsSchemaEntry('logBookComments.delete'),
	'logBookComments.get': sevenshiftsSchemaEntry('logBookComments.get'),
	'logBookComments.list': sevenshiftsSchemaEntry('logBookComments.list'),
	'logBookPosts.create': sevenshiftsSchemaEntry('logBookPosts.create'),
	'logBookPosts.delete': sevenshiftsSchemaEntry('logBookPosts.delete'),
	'logBookPosts.get': sevenshiftsSchemaEntry('logBookPosts.get'),
	'logBookPosts.list': sevenshiftsSchemaEntry('logBookPosts.list'),
	'orders.delete': sevenshiftsSchemaEntry('orders.delete'),
	'orders.get': sevenshiftsSchemaEntry('orders.get'),
	'orders.list': sevenshiftsSchemaEntry('orders.list'),
	'orders.upsert': sevenshiftsSchemaEntry('orders.upsert'),
	'payrollPeriods.get': sevenshiftsSchemaEntry('payrollPeriods.get'),
	'payrollPeriods.list': sevenshiftsSchemaEntry('payrollPeriods.list'),
	'reports.getDailySalesAndLabor': sevenshiftsSchemaEntry(
		'reports.getDailySalesAndLabor',
	),
	'reports.getDailyStats': sevenshiftsSchemaEntry('reports.getDailyStats'),
	'reports.getHoursAndWages': sevenshiftsSchemaEntry(
		'reports.getHoursAndWages',
	),
	'revenueCenters.get': sevenshiftsSchemaEntry('revenueCenters.get'),
	'revenueCenters.list': sevenshiftsSchemaEntry('revenueCenters.list'),
	'revenueCenters.upsert': sevenshiftsSchemaEntry('revenueCenters.upsert'),
	'roleAssignments.create': sevenshiftsSchemaEntry('roleAssignments.create'),
	'roleAssignments.createMany': sevenshiftsSchemaEntry(
		'roleAssignments.createMany',
	),
	'roleAssignments.delete': sevenshiftsSchemaEntry('roleAssignments.delete'),
	'roleAssignments.list': sevenshiftsSchemaEntry('roleAssignments.list'),
	'roleAssignments.update': sevenshiftsSchemaEntry('roleAssignments.update'),
	'roles.create': sevenshiftsSchemaEntry('roles.create'),
	'roles.delete': sevenshiftsSchemaEntry('roles.delete'),
	'roles.get': sevenshiftsSchemaEntry('roles.get'),
	'roles.list': sevenshiftsSchemaEntry('roles.list'),
	'roles.update': sevenshiftsSchemaEntry('roles.update'),
	'salesCategories.get': sevenshiftsSchemaEntry('salesCategories.get'),
	'salesCategories.list': sevenshiftsSchemaEntry('salesCategories.list'),
	'salesCategories.upsert': sevenshiftsSchemaEntry('salesCategories.upsert'),
	'scheduledShifts.list': sevenshiftsSchemaEntry('scheduledShifts.list'),
	'shiftFeedback.list': sevenshiftsSchemaEntry('shiftFeedback.list'),
	'shifts.create': sevenshiftsSchemaEntry('shifts.create'),
	'shifts.delete': sevenshiftsSchemaEntry('shifts.delete'),
	'shifts.get': sevenshiftsSchemaEntry('shifts.get'),
	'shifts.list': sevenshiftsSchemaEntry('shifts.list'),
	'shifts.update': sevenshiftsSchemaEntry('shifts.update'),
	'status.update': sevenshiftsSchemaEntry('status.update'),
	'taskListTemplates.create': sevenshiftsSchemaEntry(
		'taskListTemplates.create',
	),
	'taskListTemplates.delete': sevenshiftsSchemaEntry(
		'taskListTemplates.delete',
	),
	'taskListTemplates.get': sevenshiftsSchemaEntry('taskListTemplates.get'),
	'taskListTemplates.list': sevenshiftsSchemaEntry('taskListTemplates.list'),
	'taskListTemplates.update': sevenshiftsSchemaEntry(
		'taskListTemplates.update',
	),
	'taskLists.get': sevenshiftsSchemaEntry('taskLists.get'),
	'taskLists.getDailySummary': sevenshiftsSchemaEntry(
		'taskLists.getDailySummary',
	),
	'taskLists.list': sevenshiftsSchemaEntry('taskLists.list'),
	'taskManagementSettings.get': sevenshiftsSchemaEntry(
		'taskManagementSettings.get',
	),
	'taskTags.create': sevenshiftsSchemaEntry('taskTags.create'),
	'taskTags.deleteMany': sevenshiftsSchemaEntry('taskTags.deleteMany'),
	'tasks.clear': sevenshiftsSchemaEntry('tasks.clear'),
	'tasks.complete': sevenshiftsSchemaEntry('tasks.complete'),
	'timeOff.approve': sevenshiftsSchemaEntry('timeOff.approve'),
	'timeOff.create': sevenshiftsSchemaEntry('timeOff.create'),
	'timeOff.decline': sevenshiftsSchemaEntry('timeOff.decline'),
	'timeOff.delete': sevenshiftsSchemaEntry('timeOff.delete'),
	'timeOff.get': sevenshiftsSchemaEntry('timeOff.get'),
	'timeOff.getTotalHours': sevenshiftsSchemaEntry('timeOff.getTotalHours'),
	'timeOff.list': sevenshiftsSchemaEntry('timeOff.list'),
	'timeOff.update': sevenshiftsSchemaEntry('timeOff.update'),
	'timeOffSettings.get': sevenshiftsSchemaEntry('timeOffSettings.get'),
	'timeOffSettings.update': sevenshiftsSchemaEntry('timeOffSettings.update'),
	'timePunches.create': sevenshiftsSchemaEntry('timePunches.create'),
	'timePunches.delete': sevenshiftsSchemaEntry('timePunches.delete'),
	'timePunches.get': sevenshiftsSchemaEntry('timePunches.get'),
	'timePunches.list': sevenshiftsSchemaEntry('timePunches.list'),
	'timePunches.update': sevenshiftsSchemaEntry('timePunches.update'),
	'tipPoolEntries.get': sevenshiftsSchemaEntry('tipPoolEntries.get'),
	'tipPoolEntries.update': sevenshiftsSchemaEntry('tipPoolEntries.update'),
	'tipPools.getDetails': sevenshiftsSchemaEntry('tipPools.getDetails'),
	'tipPools.getSummary': sevenshiftsSchemaEntry('tipPools.getSummary'),
	'tipPools.listSettings': sevenshiftsSchemaEntry('tipPools.listSettings'),
	'userContacts.get': sevenshiftsSchemaEntry('userContacts.get'),
	'userContacts.list': sevenshiftsSchemaEntry('userContacts.list'),
	'users.create': sevenshiftsSchemaEntry('users.create'),
	'users.createMany': sevenshiftsSchemaEntry('users.createMany'),
	'users.deactivate': sevenshiftsSchemaEntry('users.deactivate'),
	'users.get': sevenshiftsSchemaEntry('users.get'),
	'users.list': sevenshiftsSchemaEntry('users.list'),
	'users.listAuthorizedLocations': sevenshiftsSchemaEntry(
		'users.listAuthorizedLocations',
	),
	'users.update': sevenshiftsSchemaEntry('users.update'),
	'wages.create': sevenshiftsSchemaEntry('wages.create'),
	'wages.list': sevenshiftsSchemaEntry('wages.list'),
	'webhooks.create': sevenshiftsSchemaEntry('webhooks.create'),
	'webhooks.delete': sevenshiftsSchemaEntry('webhooks.delete'),
	'webhooks.list': sevenshiftsSchemaEntry('webhooks.list'),
	'webhooks.sendTest': sevenshiftsSchemaEntry('webhooks.sendTest'),
	'webhooks.update': sevenshiftsSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof sevenshiftsEndpointsNested>;

export const sevenshiftsEndpointMeta = {
	'assignments.list': {
		riskLevel: 'read',
		description:
			'List Assignments for the specified company. Minimum plan: Entrée.',
	},
	'availabilities.create': {
		riskLevel: 'write',
		description:
			'Create Availability for the specified company. Minimum plan: The Works.',
	},
	'availabilities.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Availability for the specified company. Minimum plan: The Works.',
	},
	'availabilities.get': {
		riskLevel: 'read',
		description:
			'Retrieve Availability for the specified company. Minimum plan: The Works.',
	},
	'availabilities.list': {
		riskLevel: 'read',
		description:
			'List Availabilities for the specified company. Minimum plan: The Works.',
	},
	'availabilities.update': {
		riskLevel: 'destructive',
		description:
			'Update Availability for the specified company. Minimum plan: The Works.',
	},
	'availabilityReasons.create': {
		riskLevel: 'write',
		description:
			'Create Availability Reason for the specified company. Minimum plan: The Works.',
	},
	'availabilityReasons.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Availability Reason for the specified company. Minimum plan: The Works.',
	},
	'availabilityReasons.list': {
		riskLevel: 'read',
		description:
			'List Availability Reasons for the specified company. Minimum plan: The Works.',
	},
	'availabilityReasons.update': {
		riskLevel: 'write',
		description:
			'Update Availability Reason for the specified company. Minimum plan: The Works.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Retrieve Company using the connected account. Minimum plan: Comp.',
	},
	'companies.getLaborSettings': {
		riskLevel: 'read',
		description:
			'Retrieve Labor Settings for the specified company. Minimum plan: Comp.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'List Companies using the connected account. Minimum plan: Comp.',
	},
	'companies.listInactiveReasons': {
		riskLevel: 'read',
		description:
			'List Inactive Reasons for the specified company. Minimum plan: Comp.',
	},
	'companies.update': {
		riskLevel: 'destructive',
		description:
			'Update Company using the connected account. Minimum plan: Comp.',
	},
	'dayParts.getSettings': {
		riskLevel: 'read',
		description:
			'Retrieve Day Part Settings for the specified company. Minimum plan: Entrée.',
	},
	'departmentAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Create Department Assignment for the specified company. Minimum plan: Entrée.',
	},
	'departmentAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Department Assignment for the specified company. Minimum plan: Entrée.',
	},
	'departmentAssignments.list': {
		riskLevel: 'read',
		description:
			'List Department Assignments for the specified company. Minimum plan: Entrée.',
	},
	'departments.create': {
		riskLevel: 'write',
		description:
			'Create Department for the specified company. Minimum plan: Comp.',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Department for the specified company. Minimum plan: Comp.',
	},
	'departments.get': {
		riskLevel: 'read',
		description:
			'Retrieve Department for the specified company. Minimum plan: Comp.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'List Departments for the specified company. Minimum plan: Comp.',
	},
	'departments.update': {
		riskLevel: 'write',
		description:
			'Update Department for the specified company. Minimum plan: Comp.',
	},
	'diningOptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single dining option previously sent by your integration, by its external_id. Returns 404 if no match exists.',
	},
	'diningOptions.list': {
		riskLevel: 'read',
		description:
			'List the dining options for this location, from any integration, in cursor-paginated pages.',
	},
	'diningOptions.upsert': {
		riskLevel: 'write',
		description:
			'Create or update a dining option by its external_id. The request body contains a display name and an optional type. Sending the same request again has no further effect, and the endpoint returns 200 for both create and update. External IDs are scoped to a location, so send the dining option to each location that uses it.',
	},
	'employmentRecords.create': {
		riskLevel: 'destructive',
		description: 'Create a new employment record.',
	},
	'employmentRecords.delete': {
		riskLevel: 'destructive',
		description: 'Delete an employment record.',
	},
	'employmentRecords.list': {
		riskLevel: 'read',
		description: 'Returns list of employment records for user.',
	},
	'employmentRecords.update': {
		riskLevel: 'destructive',
		description: 'Updates user employment record.',
	},
	'employmentRecords.upsertMany': {
		riskLevel: 'destructive',
		description: 'bulk create and update employment records.',
	},
	'engagement.getOverview': {
		riskLevel: 'read',
		description:
			'Retrieve Engagement Overview for the specified company. Minimum plan: The Works.',
	},
	'events.create': {
		riskLevel: 'write',
		description:
			'Create Event for the specified company. Minimum plan: The Works.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Event for the specified company. Minimum plan: The Works.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Retrieve Event for the specified company. Minimum plan: The Works.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'List Events for the specified company. Minimum plan: The Works.',
	},
	'events.update': {
		riskLevel: 'write',
		description:
			'Update Event for the specified company. Minimum plan: The Works.',
	},
	'externalUserMappings.create': {
		riskLevel: 'write',
		description:
			'Create External User Mapping for the specified company. Minimum plan: The Works / Pro.',
	},
	'externalUserMappings.createMany': {
		riskLevel: 'write',
		description:
			'Create User External Mappings for the specified company. Minimum plan: The Works / Pro.',
	},
	'externalUserMappings.delete': {
		riskLevel: 'destructive',
		description:
			'Delete External User Mapping for the specified company. Minimum plan: The Works / Pro.',
	},
	'externalUserMappings.get': {
		riskLevel: 'read',
		description:
			'Retrieve User External Mapping for the specified company. Minimum plan: The Works / Pro.',
	},
	'externalUserMappings.list': {
		riskLevel: 'read',
		description:
			'List External User Mapping for the specified company. Minimum plan: The Works / Pro.',
	},
	'externalUserMappings.update': {
		riskLevel: 'write',
		description:
			'Update External User Mappings for the specified company. Minimum plan: The Works / Pro.',
	},
	'forecastIntervals.createMany': {
		riskLevel: 'destructive',
		description:
			'Overrides many project sales intervals of 15 minutes or 1 hour. (In Development).',
	},
	'forecastIntervals.delete': {
		riskLevel: 'destructive',
		description:
			'Syncs the overridden project sales interval of 15 minutes or 1 hour.',
	},
	'forecastIntervals.upsert': {
		riskLevel: 'write',
		description:
			'Overrides the project sales interval of 15 minutes or 1 hour.',
	},
	'forecastOverrides.create': {
		riskLevel: 'write',
		description:
			'Create Daily Projected Forecast Override for the specified company. Minimum plan: The Works.',
	},
	'forecastOverrides.createMany': {
		riskLevel: 'destructive',
		description:
			'Create Daily Projected Forecast Overrides for the specified company. Minimum plan: The Works.',
	},
	'forecastOverrides.delete': {
		riskLevel: 'destructive',
		description:
			'Sync Daily Projected Forecast Override for the specified company. Minimum plan: The Works.',
	},
	'identity.get': {
		riskLevel: 'read',
		description:
			'Retrieve Identity using the connected account. Minimum plan: Comp.',
	},
	'locationAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Create Location Assignments for the specified company. Minimum plan: Entrée.',
	},
	'locationAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Location Assignment for the specified company. Minimum plan: Entrée.',
	},
	'locationAssignments.list': {
		riskLevel: 'read',
		description:
			'List Location Assignments for the specified company. Minimum plan: Entrée.',
	},
	'locations.create': {
		riskLevel: 'destructive',
		description:
			'Create a location for the company. 7shifts can use the account’s default payment method unless a Stripe token is supplied. Minimum plan: Comp.',
	},
	'locations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Location for the specified company. Minimum plan: Comp.',
	},
	'locations.get': {
		riskLevel: 'read',
		description:
			'Retrieve Location for the specified company. Minimum plan: Comp.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'List Locations for the specified company. Minimum plan: Comp.',
	},
	'locations.update': {
		riskLevel: 'write',
		description:
			'Update Location for the specified company. Minimum plan: Comp.',
	},
	'logBookCategories.create': {
		riskLevel: 'destructive',
		description:
			'Create Log Book Category for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Log Book Category for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookCategories.list': {
		riskLevel: 'read',
		description:
			'List Log Book Categories for the specified company. Minimum plan: The Works.',
	},
	'logBookCategories.update': {
		riskLevel: 'destructive',
		description:
			'Update Log Book Category for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookComments.create': {
		riskLevel: 'write',
		description:
			'Create Log Book Comment for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookComments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Log Book Comment for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookComments.get': {
		riskLevel: 'read',
		description:
			'Retrieve Log Book Comment for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookComments.list': {
		riskLevel: 'read',
		description:
			'List Log Book Comments for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookPosts.create': {
		riskLevel: 'write',
		description:
			'Create Log Book Post for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookPosts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Log Book Post for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookPosts.get': {
		riskLevel: 'read',
		description:
			'Retrieve Log Book Post for the specified company. Minimum plan: The Works / Pro.',
	},
	'logBookPosts.list': {
		riskLevel: 'read',
		description:
			'List Log Book Posts for the specified company. Minimum plan: The Works / Pro.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an order and its payments and line items. The records are kept with a status of deleted and are excluded from sales totals.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single order previously sent by your integration, including its payments and line items. Returns 404 if no match exists.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'List the orders for this location, from any integration, including their payments and line items. The order_date range is always bounded to the last 90 days, regardless of any other filters supplied.',
	},
	'orders.upsert': {
		riskLevel: 'destructive',
		description:
			"Create or fully replace an order and its payments and line items. The request body is the complete order: any payments or line items left out are removed. Returns 200 for both create and update, with the saved order and a warnings array for any references that could not be resolved. The first order sent for a location sets that location's cutover date from its order_date, and the cutover date cannot be changed afterwards. Orders dated before the cutover date are not readable, so send historical orders oldest first.",
	},
	'payrollPeriods.get': {
		riskLevel: 'read',
		description: 'Retrieve Payroll Period for the specified company.',
	},
	'payrollPeriods.list': {
		riskLevel: 'read',
		description: 'List Payroll Periods using the connected account.',
	},
	'reports.getDailySalesAndLabor': {
		riskLevel: 'read',
		description:
			'Retrieve Daily Sales and Labor using the connected account. Minimum plan: The Works.',
	},
	'reports.getDailyStats': {
		riskLevel: 'read',
		description:
			'Retrieve Daily Stats for the specified company. Minimum plan: The Works.',
	},
	'reports.getHoursAndWages': {
		riskLevel: 'read',
		description:
			'Retrieve Worked Hours and Wages using the connected account. Minimum plan: The Works.',
	},
	'revenueCenters.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single revenue center previously sent by your integration, by its external_id. Returns 404 if no match exists.',
	},
	'revenueCenters.list': {
		riskLevel: 'read',
		description:
			'List the revenue centers for this location, from any integration, in cursor-paginated pages.',
	},
	'revenueCenters.upsert': {
		riskLevel: 'write',
		description:
			'Create or update a revenue center by its external_id. The request body contains a display name. Sending the same request again has no further effect, and the endpoint returns 200 for both create and update. External IDs are scoped to a location, so send the revenue center to each location that uses it.',
	},
	'roleAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Create Role Assignment for the specified company. Minimum plan: Entrée.',
	},
	'roleAssignments.createMany': {
		riskLevel: 'destructive',
		description:
			'Create Many Role Assignments for the specified company. Minimum plan: Entrée.',
	},
	'roleAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Role Assignment for the specified company. Minimum plan: Entrée.',
	},
	'roleAssignments.list': {
		riskLevel: 'read',
		description:
			'List Role Assignments for the specified company. Minimum plan: Entrée.',
	},
	'roleAssignments.update': {
		riskLevel: 'destructive',
		description:
			'Update Role Assignment for the specified company. Minimum plan: Entrée.',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Create Role for the specified company. Minimum plan: Entrée.',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		description: 'Delete Role for the specified company. Minimum plan: Entrée.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Retrieve Role for the specified company. Minimum plan: Entrée.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'List Roles for the specified company. Minimum plan: Entrée.',
	},
	'roles.update': {
		riskLevel: 'write',
		description: 'Update Role for the specified company. Minimum plan: Entrée.',
	},
	'salesCategories.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single sales category previously sent by your integration, by its external_id. Returns 404 if no match exists.',
	},
	'salesCategories.list': {
		riskLevel: 'read',
		description:
			'List the sales categories for this location, from any integration, in cursor-paginated pages.',
	},
	'salesCategories.upsert': {
		riskLevel: 'write',
		description:
			'Create or update a sales category by its external_id. The request body contains a display name. Sending the same request again has no further effect, and the endpoint returns 200 for both create and update. External IDs are scoped to a location, so send the sales category to each location that uses it.',
	},
	'scheduledShifts.list': {
		riskLevel: 'read',
		description:
			'List Scheduled Shifts for the specified company. Minimum plan: The Works.',
	},
	'shiftFeedback.list': {
		riskLevel: 'read',
		description:
			'List Shift Feedback for the specified company. Minimum plan: The Works.',
	},
	'shifts.create': {
		riskLevel: 'destructive',
		description:
			'Create Shift for the specified company. Minimum plan: The Works.',
	},
	'shifts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Shift for the specified company. Minimum plan: The Works.',
	},
	'shifts.get': {
		riskLevel: 'read',
		description:
			'Retrieve Shift for the specified company. Minimum plan: The Works.',
	},
	'shifts.list': {
		riskLevel: 'read',
		description:
			'List Shifts for the specified company. Minimum plan: The Works.',
	},
	'shifts.update': {
		riskLevel: 'destructive',
		description:
			'Update Shift for the specified company. Minimum plan: The Works.',
	},
	'status.update': {
		riskLevel: 'write',
		description:
			'Update Availability Status for the specified company. Minimum plan: The Works.',
	},
	'taskListTemplates.create': {
		riskLevel: 'write',
		description:
			'Create Task List Template for the specified company. Minimum plan: The Works.',
	},
	'taskListTemplates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Task List Template for the specified company. Minimum plan: The Works.',
	},
	'taskListTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieve Task List Template for the specified company. Minimum plan: The Works.',
	},
	'taskListTemplates.list': {
		riskLevel: 'read',
		description:
			'List Task List Templates for the specified company. Minimum plan: The Works.',
	},
	'taskListTemplates.update': {
		riskLevel: 'write',
		description:
			'Update Task List Template for the specified company. Minimum plan: The Works.',
	},
	'taskLists.get': {
		riskLevel: 'read',
		description:
			'Retrieve Task List for the specified company. Minimum plan: The Works.',
	},
	'taskLists.getDailySummary': {
		riskLevel: 'read',
		description:
			'List Task List Daily Summary for the specified company. Minimum plan: The Works.',
	},
	'taskLists.list': {
		riskLevel: 'read',
		description:
			'List Task Lists for the specified company. Minimum plan: The Works.',
	},
	'taskManagementSettings.get': {
		riskLevel: 'read',
		description:
			'Retrieve Task Management Settings for the specified company. Minimum plan: The Works.',
	},
	'taskTags.create': {
		riskLevel: 'write',
		description:
			'Create Task Tags for the specified company. Minimum plan: The Works.',
	},
	'taskTags.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete Task Tags for the specified company. Minimum plan: The Works.',
	},
	'tasks.clear': {
		riskLevel: 'destructive',
		description:
			'Clear Task for the specified company. Minimum plan: The Works.',
	},
	'tasks.complete': {
		riskLevel: 'write',
		description:
			'Complete Task for the specified company. Minimum plan: The Works.',
	},
	'timeOff.approve': {
		riskLevel: 'destructive',
		description:
			'Approve Time Off Request using the connected account. Minimum plan: The Works.',
	},
	'timeOff.create': {
		riskLevel: 'destructive',
		description:
			'Create Time Off using the connected account. Minimum plan: The Works.',
	},
	'timeOff.decline': {
		riskLevel: 'destructive',
		description:
			'Decline Time Off Request using the connected account. Minimum plan: The Works.',
	},
	'timeOff.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Time Off using the connected account. Minimum plan: The Works.',
	},
	'timeOff.get': {
		riskLevel: 'read',
		description:
			'Retrieve Time Off using the connected account. Minimum plan: The Works.',
	},
	'timeOff.getTotalHours': {
		riskLevel: 'read',
		description:
			'Retrieve Time Off Hours using the connected account. Minimum plan: The Works.',
	},
	'timeOff.list': {
		riskLevel: 'read',
		description:
			'List Time Off using the connected account. Minimum plan: The Works.',
	},
	'timeOff.update': {
		riskLevel: 'destructive',
		description:
			'Update Time Off using the connected account. Minimum plan: The Works.',
	},
	'timeOffSettings.get': {
		riskLevel: 'read',
		description:
			'Retrieve Time Off Settings for the specified company. Minimum plan: The Works.',
	},
	'timeOffSettings.update': {
		riskLevel: 'destructive',
		description:
			'Create Time Off Settings for the specified company. Minimum plan: The Works.',
	},
	'timePunches.create': {
		riskLevel: 'destructive',
		description:
			'Create Time Punch for the specified company. Minimum plan: Entrée.',
	},
	'timePunches.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Time Punch for the specified company. Minimum plan: Entrée.',
	},
	'timePunches.get': {
		riskLevel: 'read',
		description:
			'Retrieve Time Punch for the specified company. Minimum plan: Entrée.',
	},
	'timePunches.list': {
		riskLevel: 'read',
		description:
			'List Time Punches for the specified company. Minimum plan: Entrée.',
	},
	'timePunches.update': {
		riskLevel: 'destructive',
		description:
			'Update Time Punch for the specified company. Minimum plan: Entrée.',
	},
	'tipPoolEntries.get': {
		riskLevel: 'read',
		description:
			'Retrieve Tip Pool Manual Entries for the specified company. Minimum plan: Entrée.',
	},
	'tipPoolEntries.update': {
		riskLevel: 'destructive',
		description:
			'Update Tip Pool Manual Entries for the specified company. Minimum plan: Entrée.',
	},
	'tipPools.getDetails': {
		riskLevel: 'read',
		description:
			'Retrieve Tip Pool Detailed Report for the specified company. Minimum plan: Entrée.',
	},
	'tipPools.getSummary': {
		riskLevel: 'read',
		description:
			'Retrieve Tip Pool Summary Report for the specified company. Minimum plan: Entrée.',
	},
	'tipPools.listSettings': {
		riskLevel: 'read',
		description:
			'Retrieve Tip Pool Settings for the specified company. Minimum plan: Entrée.',
	},
	'userContacts.get': {
		riskLevel: 'read',
		description: 'Retrieve User Contact for the specified company.',
	},
	'userContacts.list': {
		riskLevel: 'read',
		description: 'List User Contacts for the specified company.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create User for the specified company. Minimum plan: Entrée.',
	},
	'users.createMany': {
		riskLevel: 'destructive',
		description:
			'Create Many Users for the specified company. Minimum plan: Entrée.',
	},
	'users.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate User for the specified company. Minimum plan: Entrée.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Retrieve User for the specified company. Minimum plan: Entrée.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users for the specified company. Minimum plan: Entrée.',
	},
	'users.listAuthorizedLocations': {
		riskLevel: 'read',
		description:
			'List User Authorized Locations for the specified company. Minimum plan: Entrée.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update User for the specified company. Minimum plan: Entrée.',
	},
	'wages.create': {
		riskLevel: 'destructive',
		description:
			'Create User Wage for the specified company. Minimum plan: Entrée.',
	},
	'wages.list': {
		riskLevel: 'read',
		description:
			'List User Wages for the specified company. Minimum plan: Entrée.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create Webhook for the specified company. Minimum plan: Gourmet.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Webhook for the specified company. Minimum plan: Gourmet.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'List Webhooks for the specified company. Minimum plan: Gourmet.',
	},
	'webhooks.sendTest': {
		riskLevel: 'destructive',
		description:
			'Test Webhook Notification for the specified company. Minimum plan: Gourmet.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update Webhook for the specified company. Minimum plan: Gourmet.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sevenshiftsEndpointsNested
>;
