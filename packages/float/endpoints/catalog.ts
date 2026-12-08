// Generated with endpoints/operation-types.ts from Float's OpenAPI spec:
// one entry per operation in float-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { floatSchemaEntry } from './openapi-schema';
import { createFloatOperation as op } from './operations';

export const floatEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		list: op('accounts.list'),
	},
	allocations: {
		create: op('allocations.create'),
		delete: op('allocations.delete'),
		get: op('allocations.get'),
		list: op('allocations.list'),
		update: op('allocations.update'),
	},
	clients: {
		create: op('clients.create'),
		delete: op('clients.delete'),
		get: op('clients.get'),
		list: op('clients.list'),
		update: op('clients.update'),
	},
	currencies: {
		create: op('currencies.create'),
		delete: op('currencies.delete'),
		get: op('currencies.get'),
		list: op('currencies.list'),
		update: op('currencies.update'),
	},
	deleted: {
		loggedTime: {
			list: op('deleted.loggedTime.list'),
		},
		tasks: {
			list: op('deleted.tasks.list'),
		},
		timeoffs: {
			list: op('deleted.timeoffs.list'),
		},
	},
	departments: {
		create: op('departments.create'),
		delete: op('departments.delete'),
		get: op('departments.get'),
		list: op('departments.list'),
		update: op('departments.update'),
	},
	holidays: {
		create: op('holidays.create'),
		delete: op('holidays.delete'),
		get: op('holidays.get'),
		list: op('holidays.list'),
		update: op('holidays.update'),
	},
	loggedTime: {
		create: op('loggedTime.create'),
		delete: op('loggedTime.delete'),
		get: op('loggedTime.get'),
		list: op('loggedTime.list'),
		update: op('loggedTime.update'),
	},
	milestones: {
		create: op('milestones.create'),
		delete: op('milestones.delete'),
		get: op('milestones.get'),
		list: op('milestones.list'),
		update: op('milestones.update'),
	},
	people: {
		create: op('people.create'),
		delete: op('people.delete'),
		get: op('people.get'),
		list: op('people.list'),
		update: op('people.update'),
	},
	phases: {
		create: op('phases.create'),
		delete: op('phases.delete'),
		get: op('phases.get'),
		list: op('phases.list'),
		update: op('phases.update'),
	},
	projectExpenses: {
		create: op('projectExpenses.create'),
		delete: op('projectExpenses.delete'),
		get: op('projectExpenses.get'),
		list: op('projectExpenses.list'),
		update: op('projectExpenses.update'),
	},
	projectStages: {
		create: op('projectStages.create'),
		delete: op('projectStages.delete'),
		get: op('projectStages.get'),
		list: op('projectStages.list'),
		update: op('projectStages.update'),
	},
	projectTasks: {
		create: op('projectTasks.create'),
		delete: op('projectTasks.delete'),
		get: op('projectTasks.get'),
		list: op('projectTasks.list'),
		merge: op('projectTasks.merge'),
		update: op('projectTasks.update'),
	},
	projectTemplates: {
		get: op('projectTemplates.get'),
		list: op('projectTemplates.list'),
	},
	projects: {
		create: op('projects.create'),
		createFromTemplate: op('projects.createFromTemplate'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	publicHolidays: {
		get: op('publicHolidays.get'),
		list: op('publicHolidays.list'),
	},
	rateCards: {
		create: op('rateCards.create'),
		delete: op('rateCards.delete'),
		get: op('rateCards.get'),
		list: op('rateCards.list'),
		update: op('rateCards.update'),
	},
	reports: {
		people: {
			get: op('reports.people.get'),
		},
		projects: {
			get: op('reports.projects.get'),
		},
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	statuses: {
		create: op('statuses.create'),
		delete: op('statuses.delete'),
		get: op('statuses.get'),
		list: op('statuses.list'),
		update: op('statuses.update'),
	},
	timeOffs: {
		create: op('timeOffs.create'),
		delete: op('timeOffs.delete'),
		get: op('timeOffs.get'),
		list: op('timeOffs.list'),
		update: op('timeOffs.update'),
	},
	timeoffTypes: {
		create: op('timeoffTypes.create'),
		get: op('timeoffTypes.get'),
		list: op('timeoffTypes.list'),
		update: op('timeoffTypes.update'),
	},
} as const;

export const floatEndpointSchemas = {
	'accounts.get': floatSchemaEntry('accounts.get'),
	'accounts.list': floatSchemaEntry('accounts.list'),
	'allocations.create': floatSchemaEntry('allocations.create'),
	'allocations.delete': floatSchemaEntry('allocations.delete'),
	'allocations.get': floatSchemaEntry('allocations.get'),
	'allocations.list': floatSchemaEntry('allocations.list'),
	'allocations.update': floatSchemaEntry('allocations.update'),
	'clients.create': floatSchemaEntry('clients.create'),
	'clients.delete': floatSchemaEntry('clients.delete'),
	'clients.get': floatSchemaEntry('clients.get'),
	'clients.list': floatSchemaEntry('clients.list'),
	'clients.update': floatSchemaEntry('clients.update'),
	'currencies.create': floatSchemaEntry('currencies.create'),
	'currencies.delete': floatSchemaEntry('currencies.delete'),
	'currencies.get': floatSchemaEntry('currencies.get'),
	'currencies.list': floatSchemaEntry('currencies.list'),
	'currencies.update': floatSchemaEntry('currencies.update'),
	'deleted.loggedTime.list': floatSchemaEntry('deleted.loggedTime.list'),
	'deleted.tasks.list': floatSchemaEntry('deleted.tasks.list'),
	'deleted.timeoffs.list': floatSchemaEntry('deleted.timeoffs.list'),
	'departments.create': floatSchemaEntry('departments.create'),
	'departments.delete': floatSchemaEntry('departments.delete'),
	'departments.get': floatSchemaEntry('departments.get'),
	'departments.list': floatSchemaEntry('departments.list'),
	'departments.update': floatSchemaEntry('departments.update'),
	'holidays.create': floatSchemaEntry('holidays.create'),
	'holidays.delete': floatSchemaEntry('holidays.delete'),
	'holidays.get': floatSchemaEntry('holidays.get'),
	'holidays.list': floatSchemaEntry('holidays.list'),
	'holidays.update': floatSchemaEntry('holidays.update'),
	'loggedTime.create': floatSchemaEntry('loggedTime.create'),
	'loggedTime.delete': floatSchemaEntry('loggedTime.delete'),
	'loggedTime.get': floatSchemaEntry('loggedTime.get'),
	'loggedTime.list': floatSchemaEntry('loggedTime.list'),
	'loggedTime.update': floatSchemaEntry('loggedTime.update'),
	'milestones.create': floatSchemaEntry('milestones.create'),
	'milestones.delete': floatSchemaEntry('milestones.delete'),
	'milestones.get': floatSchemaEntry('milestones.get'),
	'milestones.list': floatSchemaEntry('milestones.list'),
	'milestones.update': floatSchemaEntry('milestones.update'),
	'people.create': floatSchemaEntry('people.create'),
	'people.delete': floatSchemaEntry('people.delete'),
	'people.get': floatSchemaEntry('people.get'),
	'people.list': floatSchemaEntry('people.list'),
	'people.update': floatSchemaEntry('people.update'),
	'phases.create': floatSchemaEntry('phases.create'),
	'phases.delete': floatSchemaEntry('phases.delete'),
	'phases.get': floatSchemaEntry('phases.get'),
	'phases.list': floatSchemaEntry('phases.list'),
	'phases.update': floatSchemaEntry('phases.update'),
	'projectExpenses.create': floatSchemaEntry('projectExpenses.create'),
	'projectExpenses.delete': floatSchemaEntry('projectExpenses.delete'),
	'projectExpenses.get': floatSchemaEntry('projectExpenses.get'),
	'projectExpenses.list': floatSchemaEntry('projectExpenses.list'),
	'projectExpenses.update': floatSchemaEntry('projectExpenses.update'),
	'projectStages.create': floatSchemaEntry('projectStages.create'),
	'projectStages.delete': floatSchemaEntry('projectStages.delete'),
	'projectStages.get': floatSchemaEntry('projectStages.get'),
	'projectStages.list': floatSchemaEntry('projectStages.list'),
	'projectStages.update': floatSchemaEntry('projectStages.update'),
	'projectTasks.create': floatSchemaEntry('projectTasks.create'),
	'projectTasks.delete': floatSchemaEntry('projectTasks.delete'),
	'projectTasks.get': floatSchemaEntry('projectTasks.get'),
	'projectTasks.list': floatSchemaEntry('projectTasks.list'),
	'projectTasks.merge': floatSchemaEntry('projectTasks.merge'),
	'projectTasks.update': floatSchemaEntry('projectTasks.update'),
	'projectTemplates.get': floatSchemaEntry('projectTemplates.get'),
	'projectTemplates.list': floatSchemaEntry('projectTemplates.list'),
	'projects.create': floatSchemaEntry('projects.create'),
	'projects.createFromTemplate': floatSchemaEntry(
		'projects.createFromTemplate',
	),
	'projects.delete': floatSchemaEntry('projects.delete'),
	'projects.get': floatSchemaEntry('projects.get'),
	'projects.list': floatSchemaEntry('projects.list'),
	'projects.update': floatSchemaEntry('projects.update'),
	'publicHolidays.get': floatSchemaEntry('publicHolidays.get'),
	'publicHolidays.list': floatSchemaEntry('publicHolidays.list'),
	'rateCards.create': floatSchemaEntry('rateCards.create'),
	'rateCards.delete': floatSchemaEntry('rateCards.delete'),
	'rateCards.get': floatSchemaEntry('rateCards.get'),
	'rateCards.list': floatSchemaEntry('rateCards.list'),
	'rateCards.update': floatSchemaEntry('rateCards.update'),
	'reports.people.get': floatSchemaEntry('reports.people.get'),
	'reports.projects.get': floatSchemaEntry('reports.projects.get'),
	'roles.create': floatSchemaEntry('roles.create'),
	'roles.delete': floatSchemaEntry('roles.delete'),
	'roles.get': floatSchemaEntry('roles.get'),
	'roles.list': floatSchemaEntry('roles.list'),
	'roles.update': floatSchemaEntry('roles.update'),
	'statuses.create': floatSchemaEntry('statuses.create'),
	'statuses.delete': floatSchemaEntry('statuses.delete'),
	'statuses.get': floatSchemaEntry('statuses.get'),
	'statuses.list': floatSchemaEntry('statuses.list'),
	'statuses.update': floatSchemaEntry('statuses.update'),
	'timeOffs.create': floatSchemaEntry('timeOffs.create'),
	'timeOffs.delete': floatSchemaEntry('timeOffs.delete'),
	'timeOffs.get': floatSchemaEntry('timeOffs.get'),
	'timeOffs.list': floatSchemaEntry('timeOffs.list'),
	'timeOffs.update': floatSchemaEntry('timeOffs.update'),
	'timeoffTypes.create': floatSchemaEntry('timeoffTypes.create'),
	'timeoffTypes.get': floatSchemaEntry('timeoffTypes.get'),
	'timeoffTypes.list': floatSchemaEntry('timeoffTypes.list'),
	'timeoffTypes.update': floatSchemaEntry('timeoffTypes.update'),
} satisfies RequiredPluginEndpointSchemas<typeof floatEndpointsNested>;

export const floatEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieve a single account.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'List accounts (GET /accounts).',
	},
	'allocations.create': {
		riskLevel: 'write',
		description:
			'Add a new allocation as a task, read-only fields are ignored.',
	},
	'allocations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an allocation as a task.',
	},
	'allocations.get': {
		riskLevel: 'read',
		description: 'Retrieve a single allocation as a task.',
	},
	'allocations.list': {
		riskLevel: 'read',
		description: 'List allocations as tasks.',
	},
	'allocations.update': {
		riskLevel: 'write',
		description:
			'Update an allocations details as a task, read-only fields are ignored.',
	},
	'clients.create': {
		riskLevel: 'write',
		description: 'Add a new client (POST /clients).',
	},
	'clients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a client (DELETE /clients/{client_id}).',
	},
	'clients.get': {
		riskLevel: 'read',
		description: 'Retrieve a single client.',
	},
	'clients.list': {
		riskLevel: 'read',
		description: 'List clients (GET /clients).',
	},
	'clients.update': {
		riskLevel: 'write',
		description: "Update a client's name, read-only fields are ignored.",
	},
	'currencies.create': {
		riskLevel: 'write',
		description: 'Add a new currency (POST /currencies).',
	},
	'currencies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a currency (DELETE /currencies/{currency_id}).',
	},
	'currencies.get': {
		riskLevel: 'read',
		description: 'Retrieve a single currency.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'List currencies (GET /currencies).',
	},
	'currencies.update': {
		riskLevel: 'write',
		description: 'Update a currency, read-only fields are ignored.',
	},
	'deleted.loggedTime.list': {
		riskLevel: 'read',
		description: 'List deleted logged time entries.',
	},
	'deleted.tasks.list': {
		riskLevel: 'read',
		description: 'List deleted allocations as tasks.',
	},
	'deleted.timeoffs.list': {
		riskLevel: 'read',
		description: 'List deleted time off entries.',
	},
	'departments.create': {
		riskLevel: 'write',
		description: 'Add a new department.',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a department.',
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'Retrieve a single department.',
	},
	'departments.list': {
		riskLevel: 'read',
		description: 'List departments (GET /departments).',
	},
	'departments.update': {
		riskLevel: 'write',
		description: "Update a department's details, read-only fields are ignored.",
	},
	'holidays.create': {
		riskLevel: 'write',
		description: 'Create a team holiday that.',
	},
	'holidays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a team holiday.',
	},
	'holidays.get': {
		riskLevel: 'read',
		description: 'Retrieve a single team holiday.',
	},
	'holidays.list': {
		riskLevel: 'read',
		description: 'List team holidays (GET /holidays).',
	},
	'holidays.update': {
		riskLevel: 'write',
		description: "Update a holiday's details, read-only fields are ignored.",
	},
	'loggedTime.create': {
		riskLevel: 'write',
		description: 'Log time for a person.',
	},
	'loggedTime.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing logged time entry.',
	},
	'loggedTime.get': {
		riskLevel: 'read',
		description: 'Retrieve a single logged time entry.',
	},
	'loggedTime.list': {
		riskLevel: 'read',
		description: 'List logged time for a project or person.',
	},
	'loggedTime.update': {
		riskLevel: 'write',
		description: 'Modify an existing logged time entry.',
	},
	'milestones.create': {
		riskLevel: 'write',
		description: 'Add a new project milestone.',
	},
	'milestones.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a milestone (DELETE /milestones/{milestone_id}).',
	},
	'milestones.get': {
		riskLevel: 'read',
		description: 'Retrieve a single milestone.',
	},
	'milestones.list': {
		riskLevel: 'read',
		description: 'List project milestones.',
	},
	'milestones.update': {
		riskLevel: 'write',
		description: "Update a milestone's details, read-only fields are ignored.",
	},
	'people.create': {
		riskLevel: 'destructive',
		description: 'Add a new person (POST /people).',
	},
	'people.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a person (DELETE /people/{people_id}).',
	},
	'people.get': {
		riskLevel: 'read',
		description: 'Retrieve a single person.',
	},
	'people.list': {
		riskLevel: 'read',
		description: 'List people (GET /people).',
	},
	'people.update': {
		riskLevel: 'destructive',
		description: "Update a person's details, read-only fields are ignored.",
	},
	'phases.create': {
		riskLevel: 'write',
		description: 'Add a new phase (POST /phases).',
	},
	'phases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a phase (DELETE /phases/{phase_id}).',
	},
	'phases.get': {
		riskLevel: 'read',
		description: 'Retrieve a single phase.',
	},
	'phases.list': {
		riskLevel: 'read',
		description: 'List phases (GET /phases).',
	},
	'phases.update': {
		riskLevel: 'destructive',
		description: "Update a phase's details.",
	},
	'projectExpenses.create': {
		riskLevel: 'write',
		description: 'Create a project expense.',
	},
	'projectExpenses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a project expense.',
	},
	'projectExpenses.get': {
		riskLevel: 'read',
		description: 'Retrieve a single project expense.',
	},
	'projectExpenses.list': {
		riskLevel: 'read',
		description: 'List project expenses.',
	},
	'projectExpenses.update': {
		riskLevel: 'write',
		description: 'Update a project expense.',
	},
	'projectStages.create': {
		riskLevel: 'write',
		description: 'Add a new project stage.',
	},
	'projectStages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a project stage.',
	},
	'projectStages.get': {
		riskLevel: 'read',
		description: 'Retrieve a single project stage.',
	},
	'projectStages.list': {
		riskLevel: 'read',
		description: 'List project stages.',
	},
	'projectStages.update': {
		riskLevel: 'write',
		description:
			"Update a project stage's details, read-only fields are ignored.",
	},
	'projectTasks.create': {
		riskLevel: 'write',
		description: 'Add a new project task.',
	},
	'projectTasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a project task.',
	},
	'projectTasks.get': {
		riskLevel: 'read',
		description: 'Retrieve a single project task.',
	},
	'projectTasks.list': {
		riskLevel: 'read',
		description: 'List project tasks (GET /project-tasks).',
	},
	'projectTasks.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merges project tasks and all associations into a single, new or existing, project task.',
	},
	'projectTasks.update': {
		riskLevel: 'write',
		description: 'Update a project tasks details.',
	},
	'projectTemplates.get': {
		riskLevel: 'read',
		description: 'Retrieve a single project template.',
	},
	'projectTemplates.list': {
		riskLevel: 'read',
		description: 'List project templates.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Add a new project (POST /projects).',
	},
	'projects.createFromTemplate': {
		riskLevel: 'write',
		description: 'Create a project from a template.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a project (DELETE /projects/{project_id}).',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Retrieve a single project.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List projects (GET /projects).',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description: "Update a project's details, read-only fields are ignored.",
	},
	'publicHolidays.get': {
		riskLevel: 'read',
		description: 'Retrieve a single public holiday.',
	},
	'publicHolidays.list': {
		riskLevel: 'read',
		description: 'List public holidays.',
	},
	'rateCards.create': {
		riskLevel: 'write',
		description: 'Add a new rate card.',
	},
	'rateCards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a rate card (DELETE /rate-cards/{rate_card_id}).',
	},
	'rateCards.get': {
		riskLevel: 'read',
		description: 'Retrieve a single rate card.',
	},
	'rateCards.list': {
		riskLevel: 'read',
		description: 'List rate cards (GET /rate-cards).',
	},
	'rateCards.update': {
		riskLevel: 'write',
		description: 'Update a rate card, read-only fields are ignored.',
	},
	'reports.people.get': {
		riskLevel: 'read',
		description: 'Retrieve report data for a list of people.',
	},
	'reports.projects.get': {
		riskLevel: 'read',
		description: 'Retrieve report data for a list of projects.',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Add a new role (POST /roles).',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a role (DELETE /roles/{role_id}).',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Retrieve a single role.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'List roles (GET /roles).',
	},
	'roles.update': {
		riskLevel: 'write',
		description: 'Update a role, read-only fields are ignored.',
	},
	'statuses.create': {
		riskLevel: 'destructive',
		description: 'Add a new status (POST /status).',
	},
	'statuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a status (DELETE /status/{status_id}).',
	},
	'statuses.get': {
		riskLevel: 'read',
		description: 'Retrieve a single status.',
	},
	'statuses.list': {
		riskLevel: 'read',
		description: 'List statuses (GET /status).',
	},
	'statuses.update': {
		riskLevel: 'write',
		description: "Update a status's details, read-only fields are ignored.",
	},
	'timeOffs.create': {
		riskLevel: 'write',
		description: 'Add a new time off, read-only fields are ignored.',
	},
	'timeOffs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a time off record.',
	},
	'timeOffs.get': {
		riskLevel: 'read',
		description: 'Retrieve a single time off.',
	},
	'timeOffs.list': {
		riskLevel: 'read',
		description: 'List of time off scheduled.',
	},
	'timeOffs.update': {
		riskLevel: 'write',
		description: "Update a time off's details, read-only fields are ignored.",
	},
	'timeoffTypes.create': {
		riskLevel: 'write',
		description: 'Add a new time off type, read-only fields are ignored.',
	},
	'timeoffTypes.get': {
		riskLevel: 'read',
		description: 'Retrieve a single time off type.',
	},
	'timeoffTypes.list': {
		riskLevel: 'read',
		description: 'List of time off types.',
	},
	'timeoffTypes.update': {
		riskLevel: 'write',
		description:
			"Update a time off type's details, read-only fields are ignored.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof floatEndpointsNested>;
