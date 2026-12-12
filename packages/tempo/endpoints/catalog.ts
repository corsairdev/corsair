// Generated with endpoints/operation-types.ts from Tempo's OpenAPI spec:
// one entry per operation in tempo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tempoSchemaEntry } from './openapi-schema';
import { createTempoOperation as op } from './operations';

export const tempoEndpointsNested = {
	accountCategories: {
		create: op('accountCategories.create'),
		delete: op('accountCategories.delete'),
		get: op('accountCategories.get'),
		list: op('accountCategories.list'),
		update: op('accountCategories.update'),
	},
	accountCategoryTypes: {
		list: op('accountCategoryTypes.list'),
	},
	accountLinks: {
		create: op('accountLinks.create'),
		delete: op('accountLinks.delete'),
		get: op('accountLinks.get'),
		listByProject: op('accountLinks.listByProject'),
		setDefault: op('accountLinks.setDefault'),
	},
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		listLinks: op('accounts.listLinks'),
		search: op('accounts.search'),
		update: op('accounts.update'),
	},
	auditEvents: {
		search: op('auditEvents.search'),
	},
	customers: {
		create: op('customers.create'),
		customerAccounts: op('customers.customerAccounts'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		search: op('customers.search'),
		update: op('customers.update'),
	},
	globalConfigurations: {
		list: op('globalConfigurations.list'),
	},
	holidaySchemes: {
		assignMembers: op('holidaySchemes.assignMembers'),
		create: op('holidaySchemes.create'),
		delete: op('holidaySchemes.delete'),
		get: op('holidaySchemes.get'),
		holidayScheme: op('holidaySchemes.holidayScheme'),
		list: op('holidaySchemes.list'),
		listMembers: op('holidaySchemes.listMembers'),
		searchMembers: op('holidaySchemes.searchMembers'),
		setDefault: op('holidaySchemes.setDefault'),
		update: op('holidaySchemes.update'),
	},
	holidays: {
		create: op('holidays.create'),
		delete: op('holidays.delete'),
		get: op('holidays.get'),
		list: op('holidays.list'),
		listByScheme: op('holidays.listByScheme'),
		update: op('holidays.update'),
	},
	periods: {
		list: op('periods.list'),
	},
	permissionRoles: {
		create: op('permissionRoles.create'),
		delete: op('permissionRoles.delete'),
		get: op('permissionRoles.get'),
		globalPermissionRoles: op('permissionRoles.globalPermissionRoles'),
		list: op('permissionRoles.list'),
		update: op('permissionRoles.update'),
	},
	programs: {
		create: op('programs.create'),
		delete: op('programs.delete'),
		get: op('programs.get'),
		list: op('programs.list'),
		listTeams: op('programs.listTeams'),
		update: op('programs.update'),
	},
	roles: {
		create: op('roles.create'),
		defaultRole: op('roles.defaultRole'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	skillAssignments: {
		createMany: op('skillAssignments.createMany'),
		delete: op('skillAssignments.delete'),
		get: op('skillAssignments.get'),
		replace: op('skillAssignments.replace'),
		search: op('skillAssignments.search'),
	},
	skills: {
		create: op('skills.create'),
		delete: op('skills.delete'),
		get: op('skills.get'),
		list: op('skills.list'),
		update: op('skills.update'),
	},
	subscriptions: {
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		refresh: op('subscriptions.refresh'),
	},
	teamLinks: {
		create: op('teamLinks.create'),
		delete: op('teamLinks.delete'),
		get: op('teamLinks.get'),
		listByProject: op('teamLinks.listByProject'),
	},
	teamMemberships: {
		create: op('teamMemberships.create'),
		delete: op('teamMemberships.delete'),
		get: op('teamMemberships.get'),
		listByTeam: op('teamMemberships.listByTeam'),
		search: op('teamMemberships.search'),
		update: op('teamMemberships.update'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		listLinks: op('teams.listLinks'),
		listMembers: op('teams.listMembers'),
		update: op('teams.update'),
	},
	timesheetApprovals: {
		approve: op('timesheetApprovals.approve'),
		list: op('timesheetApprovals.list'),
		listByTeam: op('timesheetApprovals.listByTeam'),
		listByUser: op('timesheetApprovals.listByUser'),
		recall: op('timesheetApprovals.recall'),
		reject: op('timesheetApprovals.reject'),
		reopen: op('timesheetApprovals.reopen'),
		search: op('timesheetApprovals.search'),
		submit: op('timesheetApprovals.submit'),
		timesheetReviewersForUser: op(
			'timesheetApprovals.timesheetReviewersForUser',
		),
	},
	userSchedules: {
		get: op('userSchedules.get'),
		list: op('userSchedules.list'),
	},
	workAttributes: {
		create: op('workAttributes.create'),
		delete: op('workAttributes.delete'),
		get: op('workAttributes.get'),
		list: op('workAttributes.list'),
		update: op('workAttributes.update'),
	},
	workloadSchemes: {
		assignMembers: op('workloadSchemes.assignMembers'),
		create: op('workloadSchemes.create'),
		delete: op('workloadSchemes.delete'),
		get: op('workloadSchemes.get'),
		list: op('workloadSchemes.list'),
		listMembers: op('workloadSchemes.listMembers'),
		searchMembers: op('workloadSchemes.searchMembers'),
		setDefault: op('workloadSchemes.setDefault'),
		update: op('workloadSchemes.update'),
		workloadSchemeById: op('workloadSchemes.workloadSchemeById'),
	},
	worklogAttributeValues: {
		createMany: op('worklogAttributeValues.createMany'),
		search: op('worklogAttributeValues.search'),
	},
	worklogs: {
		create: op('worklogs.create'),
		createMany: op('worklogs.createMany'),
		delete: op('worklogs.delete'),
		get: op('worklogs.get'),
		list: op('worklogs.list'),
		listByAccount: op('worklogs.listByAccount'),
		listByIssue: op('worklogs.listByIssue'),
		listByProject: op('worklogs.listByProject'),
		listByTeam: op('worklogs.listByTeam'),
		listByUser: op('worklogs.listByUser'),
		mapJiraIds: op('worklogs.mapJiraIds'),
		mapTempoIds: op('worklogs.mapTempoIds'),
		search: op('worklogs.search'),
		update: op('worklogs.update'),
		workAttributeValueForWorklog: op('worklogs.workAttributeValueForWorklog'),
		workAttributeValuesForWorklog: op('worklogs.workAttributeValuesForWorklog'),
	},
} as const;

export const tempoEndpointSchemas = {
	'accountCategories.create': tempoSchemaEntry('accountCategories.create'),
	'accountCategories.delete': tempoSchemaEntry('accountCategories.delete'),
	'accountCategories.get': tempoSchemaEntry('accountCategories.get'),
	'accountCategories.list': tempoSchemaEntry('accountCategories.list'),
	'accountCategories.update': tempoSchemaEntry('accountCategories.update'),
	'accountCategoryTypes.list': tempoSchemaEntry('accountCategoryTypes.list'),
	'accountLinks.create': tempoSchemaEntry('accountLinks.create'),
	'accountLinks.delete': tempoSchemaEntry('accountLinks.delete'),
	'accountLinks.get': tempoSchemaEntry('accountLinks.get'),
	'accountLinks.listByProject': tempoSchemaEntry('accountLinks.listByProject'),
	'accountLinks.setDefault': tempoSchemaEntry('accountLinks.setDefault'),
	'accounts.create': tempoSchemaEntry('accounts.create'),
	'accounts.delete': tempoSchemaEntry('accounts.delete'),
	'accounts.get': tempoSchemaEntry('accounts.get'),
	'accounts.list': tempoSchemaEntry('accounts.list'),
	'accounts.listLinks': tempoSchemaEntry('accounts.listLinks'),
	'accounts.search': tempoSchemaEntry('accounts.search'),
	'accounts.update': tempoSchemaEntry('accounts.update'),
	'auditEvents.search': tempoSchemaEntry('auditEvents.search'),
	'customers.create': tempoSchemaEntry('customers.create'),
	'customers.customerAccounts': tempoSchemaEntry('customers.customerAccounts'),
	'customers.delete': tempoSchemaEntry('customers.delete'),
	'customers.get': tempoSchemaEntry('customers.get'),
	'customers.list': tempoSchemaEntry('customers.list'),
	'customers.search': tempoSchemaEntry('customers.search'),
	'customers.update': tempoSchemaEntry('customers.update'),
	'globalConfigurations.list': tempoSchemaEntry('globalConfigurations.list'),
	'holidaySchemes.assignMembers': tempoSchemaEntry(
		'holidaySchemes.assignMembers',
	),
	'holidaySchemes.create': tempoSchemaEntry('holidaySchemes.create'),
	'holidaySchemes.delete': tempoSchemaEntry('holidaySchemes.delete'),
	'holidaySchemes.get': tempoSchemaEntry('holidaySchemes.get'),
	'holidaySchemes.holidayScheme': tempoSchemaEntry(
		'holidaySchemes.holidayScheme',
	),
	'holidaySchemes.list': tempoSchemaEntry('holidaySchemes.list'),
	'holidaySchemes.listMembers': tempoSchemaEntry('holidaySchemes.listMembers'),
	'holidaySchemes.searchMembers': tempoSchemaEntry(
		'holidaySchemes.searchMembers',
	),
	'holidaySchemes.setDefault': tempoSchemaEntry('holidaySchemes.setDefault'),
	'holidaySchemes.update': tempoSchemaEntry('holidaySchemes.update'),
	'holidays.create': tempoSchemaEntry('holidays.create'),
	'holidays.delete': tempoSchemaEntry('holidays.delete'),
	'holidays.get': tempoSchemaEntry('holidays.get'),
	'holidays.list': tempoSchemaEntry('holidays.list'),
	'holidays.listByScheme': tempoSchemaEntry('holidays.listByScheme'),
	'holidays.update': tempoSchemaEntry('holidays.update'),
	'periods.list': tempoSchemaEntry('periods.list'),
	'permissionRoles.create': tempoSchemaEntry('permissionRoles.create'),
	'permissionRoles.delete': tempoSchemaEntry('permissionRoles.delete'),
	'permissionRoles.get': tempoSchemaEntry('permissionRoles.get'),
	'permissionRoles.globalPermissionRoles': tempoSchemaEntry(
		'permissionRoles.globalPermissionRoles',
	),
	'permissionRoles.list': tempoSchemaEntry('permissionRoles.list'),
	'permissionRoles.update': tempoSchemaEntry('permissionRoles.update'),
	'programs.create': tempoSchemaEntry('programs.create'),
	'programs.delete': tempoSchemaEntry('programs.delete'),
	'programs.get': tempoSchemaEntry('programs.get'),
	'programs.list': tempoSchemaEntry('programs.list'),
	'programs.listTeams': tempoSchemaEntry('programs.listTeams'),
	'programs.update': tempoSchemaEntry('programs.update'),
	'roles.create': tempoSchemaEntry('roles.create'),
	'roles.defaultRole': tempoSchemaEntry('roles.defaultRole'),
	'roles.delete': tempoSchemaEntry('roles.delete'),
	'roles.get': tempoSchemaEntry('roles.get'),
	'roles.list': tempoSchemaEntry('roles.list'),
	'roles.update': tempoSchemaEntry('roles.update'),
	'skillAssignments.createMany': tempoSchemaEntry(
		'skillAssignments.createMany',
	),
	'skillAssignments.delete': tempoSchemaEntry('skillAssignments.delete'),
	'skillAssignments.get': tempoSchemaEntry('skillAssignments.get'),
	'skillAssignments.replace': tempoSchemaEntry('skillAssignments.replace'),
	'skillAssignments.search': tempoSchemaEntry('skillAssignments.search'),
	'skills.create': tempoSchemaEntry('skills.create'),
	'skills.delete': tempoSchemaEntry('skills.delete'),
	'skills.get': tempoSchemaEntry('skills.get'),
	'skills.list': tempoSchemaEntry('skills.list'),
	'skills.update': tempoSchemaEntry('skills.update'),
	'subscriptions.delete': tempoSchemaEntry('subscriptions.delete'),
	'subscriptions.get': tempoSchemaEntry('subscriptions.get'),
	'subscriptions.list': tempoSchemaEntry('subscriptions.list'),
	'subscriptions.refresh': tempoSchemaEntry('subscriptions.refresh'),
	'teamLinks.create': tempoSchemaEntry('teamLinks.create'),
	'teamLinks.delete': tempoSchemaEntry('teamLinks.delete'),
	'teamLinks.get': tempoSchemaEntry('teamLinks.get'),
	'teamLinks.listByProject': tempoSchemaEntry('teamLinks.listByProject'),
	'teamMemberships.create': tempoSchemaEntry('teamMemberships.create'),
	'teamMemberships.delete': tempoSchemaEntry('teamMemberships.delete'),
	'teamMemberships.get': tempoSchemaEntry('teamMemberships.get'),
	'teamMemberships.listByTeam': tempoSchemaEntry('teamMemberships.listByTeam'),
	'teamMemberships.search': tempoSchemaEntry('teamMemberships.search'),
	'teamMemberships.update': tempoSchemaEntry('teamMemberships.update'),
	'teams.create': tempoSchemaEntry('teams.create'),
	'teams.delete': tempoSchemaEntry('teams.delete'),
	'teams.get': tempoSchemaEntry('teams.get'),
	'teams.list': tempoSchemaEntry('teams.list'),
	'teams.listLinks': tempoSchemaEntry('teams.listLinks'),
	'teams.listMembers': tempoSchemaEntry('teams.listMembers'),
	'teams.update': tempoSchemaEntry('teams.update'),
	'timesheetApprovals.approve': tempoSchemaEntry('timesheetApprovals.approve'),
	'timesheetApprovals.list': tempoSchemaEntry('timesheetApprovals.list'),
	'timesheetApprovals.listByTeam': tempoSchemaEntry(
		'timesheetApprovals.listByTeam',
	),
	'timesheetApprovals.listByUser': tempoSchemaEntry(
		'timesheetApprovals.listByUser',
	),
	'timesheetApprovals.recall': tempoSchemaEntry('timesheetApprovals.recall'),
	'timesheetApprovals.reject': tempoSchemaEntry('timesheetApprovals.reject'),
	'timesheetApprovals.reopen': tempoSchemaEntry('timesheetApprovals.reopen'),
	'timesheetApprovals.search': tempoSchemaEntry('timesheetApprovals.search'),
	'timesheetApprovals.submit': tempoSchemaEntry('timesheetApprovals.submit'),
	'timesheetApprovals.timesheetReviewersForUser': tempoSchemaEntry(
		'timesheetApprovals.timesheetReviewersForUser',
	),
	'userSchedules.get': tempoSchemaEntry('userSchedules.get'),
	'userSchedules.list': tempoSchemaEntry('userSchedules.list'),
	'workAttributes.create': tempoSchemaEntry('workAttributes.create'),
	'workAttributes.delete': tempoSchemaEntry('workAttributes.delete'),
	'workAttributes.get': tempoSchemaEntry('workAttributes.get'),
	'workAttributes.list': tempoSchemaEntry('workAttributes.list'),
	'workAttributes.update': tempoSchemaEntry('workAttributes.update'),
	'workloadSchemes.assignMembers': tempoSchemaEntry(
		'workloadSchemes.assignMembers',
	),
	'workloadSchemes.create': tempoSchemaEntry('workloadSchemes.create'),
	'workloadSchemes.delete': tempoSchemaEntry('workloadSchemes.delete'),
	'workloadSchemes.get': tempoSchemaEntry('workloadSchemes.get'),
	'workloadSchemes.list': tempoSchemaEntry('workloadSchemes.list'),
	'workloadSchemes.listMembers': tempoSchemaEntry(
		'workloadSchemes.listMembers',
	),
	'workloadSchemes.searchMembers': tempoSchemaEntry(
		'workloadSchemes.searchMembers',
	),
	'workloadSchemes.setDefault': tempoSchemaEntry('workloadSchemes.setDefault'),
	'workloadSchemes.update': tempoSchemaEntry('workloadSchemes.update'),
	'workloadSchemes.workloadSchemeById': tempoSchemaEntry(
		'workloadSchemes.workloadSchemeById',
	),
	'worklogAttributeValues.createMany': tempoSchemaEntry(
		'worklogAttributeValues.createMany',
	),
	'worklogAttributeValues.search': tempoSchemaEntry(
		'worklogAttributeValues.search',
	),
	'worklogs.create': tempoSchemaEntry('worklogs.create'),
	'worklogs.createMany': tempoSchemaEntry('worklogs.createMany'),
	'worklogs.delete': tempoSchemaEntry('worklogs.delete'),
	'worklogs.get': tempoSchemaEntry('worklogs.get'),
	'worklogs.list': tempoSchemaEntry('worklogs.list'),
	'worklogs.listByAccount': tempoSchemaEntry('worklogs.listByAccount'),
	'worklogs.listByIssue': tempoSchemaEntry('worklogs.listByIssue'),
	'worklogs.listByProject': tempoSchemaEntry('worklogs.listByProject'),
	'worklogs.listByTeam': tempoSchemaEntry('worklogs.listByTeam'),
	'worklogs.listByUser': tempoSchemaEntry('worklogs.listByUser'),
	'worklogs.mapJiraIds': tempoSchemaEntry('worklogs.mapJiraIds'),
	'worklogs.mapTempoIds': tempoSchemaEntry('worklogs.mapTempoIds'),
	'worklogs.search': tempoSchemaEntry('worklogs.search'),
	'worklogs.update': tempoSchemaEntry('worklogs.update'),
	'worklogs.workAttributeValueForWorklog': tempoSchemaEntry(
		'worklogs.workAttributeValueForWorklog',
	),
	'worklogs.workAttributeValuesForWorklog': tempoSchemaEntry(
		'worklogs.workAttributeValuesForWorklog',
	),
} satisfies RequiredPluginEndpointSchemas<typeof tempoEndpointsNested>;

export const tempoEndpointMeta = {
	'accountCategories.create': {
		riskLevel: 'write',
		description:
			'Creates a new Category using the provided input and returns the newly created Category.',
	},
	'accountCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the Category for the given key.',
	},
	'accountCategories.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Category for the given key.',
	},
	'accountCategories.list': {
		riskLevel: 'read',
		description:
			'Retrieves a Category for the given id, or retrieves a list of all Categories if id is not provided. If the Category with the given id is not found, an empty list is returned.',
	},
	'accountCategories.update': {
		riskLevel: 'write',
		description:
			'Updates the Category for the given key using the provided input and returns the updated Category.',
	},
	'accountCategoryTypes.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Category Types.',
	},
	'accountLinks.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Account Link using the provided input and returns the newly created Account Link.',
	},
	'accountLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Account Link for the given id.',
	},
	'accountLinks.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Account Link for the given id.',
	},
	'accountLinks.listByProject': {
		riskLevel: 'read',
		description: 'Retrieves an existing Account Link for the given Project id.',
	},
	'accountLinks.setDefault': {
		riskLevel: 'destructive',
		description:
			'Sets an existing Account Link as the default for the project.',
	},
	'accounts.create': {
		riskLevel: 'write',
		description:
			'Creates a new Account using the provided input and returns the newly created Account.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Account for the given key.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Account for the given id.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of OPEN and CLOSED Accounts.',
	},
	'accounts.listLinks': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all existing links associated to the provided Account.',
	},
	'accounts.search': {
		riskLevel: 'write',
		description:
			'Retrieves a list of existing Accounts that matches the given search parameters.',
	},
	'accounts.update': {
		riskLevel: 'write',
		description:
			'Updates an existing Account for the given key using the provided input and returns the updated Account.',
	},
	'auditEvents.search': {
		riskLevel: 'write',
		description:
			'Retrieves a list of audit logs matching the specified search parameters.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Creates a new Customer using the provided input and returns the newly created Customer.',
	},
	'customers.customerAccounts': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Accounts associated with the given Customer.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the Customer with the given key.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Customer for the given id.',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Customers.',
	},
	'customers.search': {
		riskLevel: 'write',
		description:
			'Retrieves a list of existing Customers that matches the given search parameters.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Updates the Customer with the given key using the provided input and returns the updated Customer.',
	},
	'globalConfigurations.list': {
		riskLevel: 'read',
		description: 'Retrieves the Global Configurations.',
	},
	'holidaySchemes.assignMembers': {
		riskLevel: 'destructive',
		description:
			'Assign a holiday scheme with the given id to members using the provided input.',
	},
	'holidaySchemes.create': {
		riskLevel: 'destructive',
		description: 'Add holiday scheme of a given input.',
	},
	'holidaySchemes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a holiday scheme with the given id.',
	},
	'holidaySchemes.get': {
		riskLevel: 'read',
		description: 'Get an user scheme with the given id.',
	},
	'holidaySchemes.holidayScheme': {
		riskLevel: 'read',
		description: 'Get Holiday scheme of a given scheme id.',
	},
	'holidaySchemes.list': {
		riskLevel: 'read',
		description: 'List all holiday schemes.',
	},
	'holidaySchemes.listMembers': {
		riskLevel: 'read',
		description: 'Get holiday scheme members with the given id.',
	},
	'holidaySchemes.searchMembers': {
		riskLevel: 'write',
		description:
			'Retrieves members for multiple Holiday Schemes in a single request as a flat list. This is more efficient than making individual calls for each scheme.',
	},
	'holidaySchemes.setDefault': {
		riskLevel: 'destructive',
		description: 'Set the default holiday scheme.',
	},
	'holidaySchemes.update': {
		riskLevel: 'destructive',
		description:
			'Update a holiday scheme with the given id using the provided input.',
	},
	'holidays.create': {
		riskLevel: 'write',
		description: 'Add a holiday using the provided input.',
	},
	'holidays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a holiday with the given id.',
	},
	'holidays.get': {
		riskLevel: 'read',
		description: 'Get holiday information.',
	},
	'holidays.list': {
		riskLevel: 'read',
		description: 'List all floating holidays of a given scheme.',
	},
	'holidays.listByScheme': {
		riskLevel: 'read',
		description: 'List all holidays of a given scheme and year.',
	},
	'holidays.update': {
		riskLevel: 'write',
		description: 'Update a holiday with the given id using the provided input.',
	},
	'periods.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Periods for the given date range.',
	},
	'permissionRoles.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new editable Permission Role using the provided input and returns the newly created Permission Role.',
	},
	'permissionRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an editable Permission Role.',
	},
	'permissionRoles.get': {
		riskLevel: 'read',
		description: 'Retrieves a Permission Role for the given id.',
	},
	'permissionRoles.globalPermissionRoles': {
		riskLevel: 'read',
		description: 'Retrieves the Global Permission Roles.',
	},
	'permissionRoles.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of the Permission Roles for a given Team if ID is informed, or retrieves a list of all Permission Roles.',
	},
	'permissionRoles.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Permission Role for the given id using the provided input and returns the updated Permission Role. Only editable roles can be updated.',
	},
	'programs.create': {
		riskLevel: 'write',
		description:
			'Creates a new Program using the provided input and returns the newly created Program.',
	},
	'programs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Program for the given id.',
	},
	'programs.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Program for the given id.',
	},
	'programs.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Programs.',
	},
	'programs.listTeams': {
		riskLevel: 'read',
		description: 'Retrieves a list of Teams associated with the given Program.',
	},
	'programs.update': {
		riskLevel: 'write',
		description:
			'Updates an existing Program for the given id using the provided input and returns the updated Program.',
	},
	'roles.create': {
		riskLevel: 'destructive',
		description: 'Creates a new Role and returns the newly created Role.',
	},
	'roles.defaultRole': {
		riskLevel: 'read',
		description: 'Retrieves the default Role.',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Role for the given id.',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Role for the given id.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Roles.',
	},
	'roles.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Role for the given id with the given parameters.',
	},
	'skillAssignments.createMany': {
		riskLevel: 'write',
		description:
			"Assigns a list of Skills for the given Resource using the provided input and returns a list of the Resource's assigned Skills.",
	},
	'skillAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Skill for the given Resource.',
	},
	'skillAssignments.get': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Skill Assignments for the given Resource.',
	},
	'skillAssignments.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces Skills for the given Resource using the provided input and returns a list of the Resource's assigned Skills.",
	},
	'skillAssignments.search': {
		riskLevel: 'write',
		description:
			'Retrieves a list of Skill Assignments for the given Resources.',
	},
	'skills.create': {
		riskLevel: 'write',
		description:
			'Creates a new Skill using the provided input and returns the newly created Skill.',
	},
	'skills.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Skill for the given id.',
	},
	'skills.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Skill for the given id.',
	},
	'skills.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of existing Skills that matches the given search parameters.',
	},
	'skills.update': {
		riskLevel: 'write',
		description:
			'Updates an existing Skill for the given id using the provided input and returns the updated Skill.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Subscription for the given id.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Subscription for the given id.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Subscriptions.',
	},
	'subscriptions.refresh': {
		riskLevel: 'destructive',
		description: "Reactivates the webhook if it's inactive.",
	},
	'teamLinks.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Team Link using the provided input and returns the newly created Team Link.',
	},
	'teamLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Team Link for the given id.',
	},
	'teamLinks.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Team Link for the given id.',
	},
	'teamLinks.listByProject': {
		riskLevel: 'read',
		description: 'Retrieves an existing Team Link for the given Project id.',
	},
	'teamMemberships.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Membership using the provided input and returns the newly created Membership.',
	},
	'teamMemberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Membership for the given id.',
	},
	'teamMemberships.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Membership for the given id.',
	},
	'teamMemberships.listByTeam': {
		riskLevel: 'read',
		description: 'Retrieves a list of all the Memberships for the given Team.',
	},
	'teamMemberships.search': {
		riskLevel: 'write',
		description:
			'Retrieves a list of existing Team Memberships that matches the search parameters.Inactive memberships will also be included in the list.Only teams that the user can view will be accounted.',
	},
	'teamMemberships.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Membership using the provided input and returns the updated Membership.',
	},
	'teams.create': {
		riskLevel: 'write',
		description:
			'Creates a new Team using the provided input and returns the newly created Team.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the Team for the given id.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Team for the given id.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all existing Teams.',
	},
	'teams.listLinks': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Links for the given Team.',
	},
	'teams.listMembers': {
		riskLevel: 'read',
		description:
			'Retrieves a list of users with their active membership. Meaning that they are currently (today) members of this team via said membership.',
	},
	'teams.update': {
		riskLevel: 'destructive',
		description:
			'Updates a team. Archiving it ends active memberships and deletes future memberships.',
	},
	'timesheetApprovals.approve': {
		riskLevel: 'destructive',
		description:
			'Approves a Timesheet for the given User in the given period and returns the approved Timesheet.',
	},
	'timesheetApprovals.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all Timesheets within past 12 months waiting for approval where the user is a reviewer.',
	},
	'timesheetApprovals.listByTeam': {
		riskLevel: 'read',
		description:
			'Retrieves the current Timesheet Approval for a Team in the given period.',
	},
	'timesheetApprovals.listByUser': {
		riskLevel: 'read',
		description:
			'Retrieves the current Timesheet approval for a User in the given period.',
	},
	'timesheetApprovals.recall': {
		riskLevel: 'destructive',
		description:
			'Recalls a Timesheet for the given User in the given period and returns the recalled Timesheet.',
	},
	'timesheetApprovals.reject': {
		riskLevel: 'destructive',
		description:
			'Rejects a Timesheet for the given User in the given period and returns the rejected Timesheet.',
	},
	'timesheetApprovals.reopen': {
		riskLevel: 'destructive',
		description:
			'Reopens a Timesheet for the given User in the given period and returns the reopened Timesheet.',
	},
	'timesheetApprovals.search': {
		riskLevel: 'write',
		description: 'Retrieves Timesheet Approval Logs for users.',
	},
	'timesheetApprovals.submit': {
		riskLevel: 'destructive',
		description:
			'Submits a Timesheet for the given User in the given period and returns the submitted Timesheet.',
	},
	'timesheetApprovals.timesheetReviewersForUser': {
		riskLevel: 'read',
		description:
			'Retrieves a list of the Timesheet reviewers for the given User.',
	},
	'userSchedules.get': {
		riskLevel: 'read',
		description: 'Retrieves Schedule for the given User.',
	},
	'userSchedules.list': {
		riskLevel: 'read',
		description: 'Retrieves the Schedule of the logged-in User.',
	},
	'workAttributes.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Work Attribute using the provided input and returns the newly created Work Attribute.',
	},
	'workAttributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Work Attribute for the given key.',
	},
	'workAttributes.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Work Attribute for the given key.',
	},
	'workAttributes.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Work Attributes.',
	},
	'workAttributes.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Work Attribute for the given key using the provided input and returns the updated Work Attribute.',
	},
	'workloadSchemes.assignMembers': {
		riskLevel: 'destructive',
		description:
			'Adds a list of Users to the given Workload Scheme using the provided input.',
	},
	'workloadSchemes.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Workload Scheme using the provided input and returns the newly created Workload Scheme.',
	},
	'workloadSchemes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Workload Scheme for the given id.',
	},
	'workloadSchemes.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Workload Scheme for the given User.',
	},
	'workloadSchemes.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Workload Schemes.',
	},
	'workloadSchemes.listMembers': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all the Members for the given Workload Scheme. To retrieve members for multiple schemes in a single request, use POST /workload-schemes/members/search instead.',
	},
	'workloadSchemes.searchMembers': {
		riskLevel: 'write',
		description:
			'Retrieves members for multiple Workload Schemes in a single request. This is more efficient than making individual calls for each scheme.',
	},
	'workloadSchemes.setDefault': {
		riskLevel: 'destructive',
		description: 'Sets the given Workload Scheme as default.',
	},
	'workloadSchemes.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Workload Scheme for the given id using the provided input and returns the updated Workload Scheme.',
	},
	'workloadSchemes.workloadSchemeById': {
		riskLevel: 'read',
		description: 'Retrieves an existing Workload Scheme for the given id.',
	},
	'worklogAttributeValues.createMany': {
		riskLevel: 'destructive',
		description:
			'Note: This API only supports creating new Work Attribute values. Work Attribute values can only be updated as part of the Worklog.',
	},
	'worklogAttributeValues.search': {
		riskLevel: 'write',
		description:
			'Retrieves a list of existing Work Attribute values that matches the given worklog ids.',
	},
	'worklogs.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Worklog using the provided input and returns the newly created Worklog.',
	},
	'worklogs.createMany': {
		riskLevel: 'destructive',
		description: 'Bulk creates a list of new Worklogs.',
	},
	'worklogs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Worklog for the given id.',
	},
	'worklogs.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Worklog for the given id.',
	},
	'worklogs.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Worklogs that matches the given search parameters.',
	},
	'worklogs.listByAccount': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all Worklogs associated to the given Account key that matches the search parameters.',
	},
	'worklogs.listByIssue': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all Worklogs associated to the given Issue id that matches the search parameters.',
	},
	'worklogs.listByProject': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all Worklogs associated to the given projectId that matches the search parameters.',
	},
	'worklogs.listByTeam': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all Worklogs associated to the given Team id that matches the search parameters.',
	},
	'worklogs.listByUser': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all Worklogs associated to the given User that matches the search parameters.',
	},
	'worklogs.mapJiraIds': {
		riskLevel: 'write',
		description:
			'Retrieves a list of existing Tempo Worklog ids that match the informed Jira Worklog ids. If a Tempo Worklog Id cannot be found, it will not be returned on the results.',
	},
	'worklogs.mapTempoIds': {
		riskLevel: 'write',
		description:
			'Retrieves a list of existing Jira Worklog ids that match the informed Tempo Worklog ids. If a Jira Worklog Id cannot be found, it will not be returned on the results.',
	},
	'worklogs.search': {
		riskLevel: 'write',
		description:
			'Retrieves a list of existing Worklogs that matches the given search parameters.',
	},
	'worklogs.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Worklog for the given id using the provided input and returns the updated Worklog.',
	},
	'worklogs.workAttributeValueForWorklog': {
		riskLevel: 'read',
		description:
			'Retrieves a specific Work Attribute value using the provided key, for the given Worklog.',
	},
	'worklogs.workAttributeValuesForWorklog': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all Work Attribute values for the given Worklog.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof tempoEndpointsNested>;
