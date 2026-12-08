// Generated with endpoints/operation-types.ts from Copper's OpenAPI spec:
// one entry per operation in copper-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { copperSchemaEntry } from './openapi-schema';
import { createCopperOperation as op } from './operations';

export const copperEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	activities: {
		create: op('activities.create'),
		delete: op('activities.delete'),
		get: op('activities.get'),
		search: op('activities.search'),
	},
	activityTypes: {
		list: op('activityTypes.list'),
	},
	companies: {
		create: op('companies.create'),
		delete: op('companies.delete'),
		get: op('companies.get'),
		listActivities: op('companies.listActivities'),
		search: op('companies.search'),
		update: op('companies.update'),
	},
	contactTypes: {
		list: op('contactTypes.list'),
	},
	customActivityTypes: {
		create: op('customActivityTypes.create'),
		get: op('customActivityTypes.get'),
		list: op('customActivityTypes.list'),
		update: op('customActivityTypes.update'),
	},
	customFieldDefinitions: {
		create: op('customFieldDefinitions.create'),
		delete: op('customFieldDefinitions.delete'),
		get: op('customFieldDefinitions.get'),
		list: op('customFieldDefinitions.list'),
		update: op('customFieldDefinitions.update'),
	},
	customerSources: {
		list: op('customerSources.list'),
	},
	files: {
		create: op('files.create'),
		get: op('files.get'),
		list: op('files.list'),
	},
	leadStatuses: {
		list: op('leadStatuses.list'),
	},
	leads: {
		convert: op('leads.convert'),
		create: op('leads.create'),
		delete: op('leads.delete'),
		get: op('leads.get'),
		listActivities: op('leads.listActivities'),
		search: op('leads.search'),
		update: op('leads.update'),
		upsert: op('leads.upsert'),
	},
	lossReasons: {
		list: op('lossReasons.list'),
	},
	opportunities: {
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		get: op('opportunities.get'),
		search: op('opportunities.search'),
		update: op('opportunities.update'),
	},
	people: {
		create: op('people.create'),
		delete: op('people.delete'),
		get: op('people.get'),
		getByEmail: op('people.getByEmail'),
		listActivities: op('people.listActivities'),
		search: op('people.search'),
		update: op('people.update'),
	},
	pipelineStages: {
		list: op('pipelineStages.list'),
		listByPipeline: op('pipelineStages.listByPipeline'),
	},
	pipelines: {
		list: op('pipelines.list'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		search: op('projects.search'),
		update: op('projects.update'),
	},
	records: {
		searchByCustomField: op('records.searchByCustomField'),
	},
	relatedLinks: {
		create: op('relatedLinks.create'),
		delete: op('relatedLinks.delete'),
		list: op('relatedLinks.list'),
	},
	relationships: {
		create: op('relationships.create'),
		list: op('relationships.list'),
		listByType: op('relationships.listByType'),
		remove: op('relationships.remove'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		search: op('tasks.search'),
		update: op('tasks.update'),
	},
	users: {
		get: op('users.get'),
		search: op('users.search'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const copperEndpointSchemas = {
	'account.get': copperSchemaEntry('account.get'),
	'activities.create': copperSchemaEntry('activities.create'),
	'activities.delete': copperSchemaEntry('activities.delete'),
	'activities.get': copperSchemaEntry('activities.get'),
	'activities.search': copperSchemaEntry('activities.search'),
	'activityTypes.list': copperSchemaEntry('activityTypes.list'),
	'companies.create': copperSchemaEntry('companies.create'),
	'companies.delete': copperSchemaEntry('companies.delete'),
	'companies.get': copperSchemaEntry('companies.get'),
	'companies.listActivities': copperSchemaEntry('companies.listActivities'),
	'companies.search': copperSchemaEntry('companies.search'),
	'companies.update': copperSchemaEntry('companies.update'),
	'contactTypes.list': copperSchemaEntry('contactTypes.list'),
	'customActivityTypes.create': copperSchemaEntry('customActivityTypes.create'),
	'customActivityTypes.get': copperSchemaEntry('customActivityTypes.get'),
	'customActivityTypes.list': copperSchemaEntry('customActivityTypes.list'),
	'customActivityTypes.update': copperSchemaEntry('customActivityTypes.update'),
	'customFieldDefinitions.create': copperSchemaEntry(
		'customFieldDefinitions.create',
	),
	'customFieldDefinitions.delete': copperSchemaEntry(
		'customFieldDefinitions.delete',
	),
	'customFieldDefinitions.get': copperSchemaEntry('customFieldDefinitions.get'),
	'customFieldDefinitions.list': copperSchemaEntry(
		'customFieldDefinitions.list',
	),
	'customFieldDefinitions.update': copperSchemaEntry(
		'customFieldDefinitions.update',
	),
	'customerSources.list': copperSchemaEntry('customerSources.list'),
	'files.create': copperSchemaEntry('files.create'),
	'files.get': copperSchemaEntry('files.get'),
	'files.list': copperSchemaEntry('files.list'),
	'leadStatuses.list': copperSchemaEntry('leadStatuses.list'),
	'leads.convert': copperSchemaEntry('leads.convert'),
	'leads.create': copperSchemaEntry('leads.create'),
	'leads.delete': copperSchemaEntry('leads.delete'),
	'leads.get': copperSchemaEntry('leads.get'),
	'leads.listActivities': copperSchemaEntry('leads.listActivities'),
	'leads.search': copperSchemaEntry('leads.search'),
	'leads.update': copperSchemaEntry('leads.update'),
	'leads.upsert': copperSchemaEntry('leads.upsert'),
	'lossReasons.list': copperSchemaEntry('lossReasons.list'),
	'opportunities.create': copperSchemaEntry('opportunities.create'),
	'opportunities.delete': copperSchemaEntry('opportunities.delete'),
	'opportunities.get': copperSchemaEntry('opportunities.get'),
	'opportunities.search': copperSchemaEntry('opportunities.search'),
	'opportunities.update': copperSchemaEntry('opportunities.update'),
	'people.create': copperSchemaEntry('people.create'),
	'people.delete': copperSchemaEntry('people.delete'),
	'people.get': copperSchemaEntry('people.get'),
	'people.getByEmail': copperSchemaEntry('people.getByEmail'),
	'people.listActivities': copperSchemaEntry('people.listActivities'),
	'people.search': copperSchemaEntry('people.search'),
	'people.update': copperSchemaEntry('people.update'),
	'pipelineStages.list': copperSchemaEntry('pipelineStages.list'),
	'pipelineStages.listByPipeline': copperSchemaEntry(
		'pipelineStages.listByPipeline',
	),
	'pipelines.list': copperSchemaEntry('pipelines.list'),
	'projects.create': copperSchemaEntry('projects.create'),
	'projects.delete': copperSchemaEntry('projects.delete'),
	'projects.get': copperSchemaEntry('projects.get'),
	'projects.search': copperSchemaEntry('projects.search'),
	'projects.update': copperSchemaEntry('projects.update'),
	'records.searchByCustomField': copperSchemaEntry(
		'records.searchByCustomField',
	),
	'relatedLinks.create': copperSchemaEntry('relatedLinks.create'),
	'relatedLinks.delete': copperSchemaEntry('relatedLinks.delete'),
	'relatedLinks.list': copperSchemaEntry('relatedLinks.list'),
	'relationships.create': copperSchemaEntry('relationships.create'),
	'relationships.list': copperSchemaEntry('relationships.list'),
	'relationships.listByType': copperSchemaEntry('relationships.listByType'),
	'relationships.remove': copperSchemaEntry('relationships.remove'),
	'tasks.create': copperSchemaEntry('tasks.create'),
	'tasks.delete': copperSchemaEntry('tasks.delete'),
	'tasks.get': copperSchemaEntry('tasks.get'),
	'tasks.search': copperSchemaEntry('tasks.search'),
	'tasks.update': copperSchemaEntry('tasks.update'),
	'users.get': copperSchemaEntry('users.get'),
	'users.search': copperSchemaEntry('users.search'),
	'webhooks.create': copperSchemaEntry('webhooks.create'),
	'webhooks.delete': copperSchemaEntry('webhooks.delete'),
	'webhooks.get': copperSchemaEntry('webhooks.get'),
	'webhooks.list': copperSchemaEntry('webhooks.list'),
	'webhooks.update': copperSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof copperEndpointsNested>;

export const copperEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Fetch Account Details',
	},
	'activities.create': {
		riskLevel: 'write',
		description: 'Create a New Activity',
	},
	'activities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Activity in Copper.',
	},
	'activities.get': {
		riskLevel: 'read',
		description: 'Fetch an Activity by ID',
	},
	'activities.search': {
		riskLevel: 'read',
		description: 'List Activities (Search)',
	},
	'activityTypes.list': {
		riskLevel: 'read',
		description: 'List Activity Types in Copper.',
	},
	'companies.create': {
		riskLevel: 'write',
		description: 'Create a New Company',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Company in Copper.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Fetch a Company by ID',
	},
	'companies.listActivities': {
		riskLevel: 'read',
		description: "See a Company's Activities",
	},
	'companies.search': {
		riskLevel: 'read',
		description: 'List Companies (Search)',
	},
	'companies.update': {
		riskLevel: 'write',
		description: 'Update a Company in Copper.',
	},
	'contactTypes.list': {
		riskLevel: 'read',
		description: 'List Contact Types in Copper.',
	},
	'customActivityTypes.create': {
		riskLevel: 'write',
		description: 'Create a New Custom Activity Type',
	},
	'customActivityTypes.get': {
		riskLevel: 'read',
		description: 'Get Custom Activity Type',
	},
	'customActivityTypes.list': {
		riskLevel: 'read',
		description: 'List All Custom Activity Types',
	},
	'customActivityTypes.update': {
		riskLevel: 'write',
		description: 'Update an Existing Custom Activity Type',
	},
	'customFieldDefinitions.create': {
		riskLevel: 'write',
		description: 'Create a new custom field definition',
	},
	'customFieldDefinitions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Custom Field Definition',
	},
	'customFieldDefinitions.get': {
		riskLevel: 'read',
		description: 'Fetch a Custom Field Definition',
	},
	'customFieldDefinitions.list': {
		riskLevel: 'read',
		description: 'List Custom Field Definitions',
	},
	'customFieldDefinitions.update': {
		riskLevel: 'write',
		description: 'Update an existing custom field definition',
	},
	'customerSources.list': {
		riskLevel: 'read',
		description: 'List Customer Sources',
	},
	'files.create': {
		riskLevel: 'write',
		description: 'Upload 3: Relate the uploaded file to a specific entity',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get metadata of a specific attached file',
	},
	'files.list': {
		riskLevel: 'read',
		description: 'List attached files of an entity record',
	},
	'leadStatuses.list': {
		riskLevel: 'read',
		description: 'List Lead Statuses in Copper.',
	},
	'leads.convert': {
		riskLevel: 'destructive',
		description: 'CONVERT a Lead in Copper.',
	},
	'leads.create': {
		riskLevel: 'write',
		description: 'Create a New Lead in Copper.',
	},
	'leads.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Lead in Copper.',
	},
	'leads.get': {
		riskLevel: 'read',
		description: 'Fetch a Lead by ID in Copper.',
	},
	'leads.listActivities': {
		riskLevel: 'read',
		description: "See a Lead's Activities",
	},
	'leads.search': {
		riskLevel: 'read',
		description: 'List Leads (Search) in Copper.',
	},
	'leads.update': {
		riskLevel: 'write',
		description: 'Update a Lead in Copper.',
	},
	'leads.upsert': {
		riskLevel: 'write',
		description: 'UPSERT a Lead in Copper.',
	},
	'lossReasons.list': {
		riskLevel: 'read',
		description: 'List Loss Reasons in Copper.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description: 'Create a New Opportunity',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Opportunity',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description: 'Fetch an Opportunity by ID',
	},
	'opportunities.search': {
		riskLevel: 'read',
		description: 'List Opportunities (Search)',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description: 'Update an Opportunity',
	},
	'people.create': {
		riskLevel: 'write',
		description: 'Create a New Person in Copper.',
	},
	'people.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Person in Copper.',
	},
	'people.get': {
		riskLevel: 'read',
		description: 'Fetch a Person by ID',
	},
	'people.getByEmail': {
		riskLevel: 'read',
		description: 'Fetch a Person by Email',
	},
	'people.listActivities': {
		riskLevel: 'read',
		description: "See a Person's Activities",
	},
	'people.search': {
		riskLevel: 'read',
		description: 'List People (Search)',
	},
	'people.update': {
		riskLevel: 'write',
		description: 'Update a Person in Copper.',
	},
	'pipelineStages.list': {
		riskLevel: 'read',
		description: 'List Pipeline Stages',
	},
	'pipelineStages.listByPipeline': {
		riskLevel: 'read',
		description: 'List Stages in a Pipeline',
	},
	'pipelines.list': {
		riskLevel: 'read',
		description: 'List Pipelines in Copper.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a New Project',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Project in Copper.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Fetch a Project by ID',
	},
	'projects.search': {
		riskLevel: 'read',
		description: 'List Projects (Search)',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update a Project in Copper.',
	},
	'records.searchByCustomField': {
		riskLevel: 'read',
		description: 'Search Entity (Leads, People, etc) by Custom Field',
	},
	'relatedLinks.create': {
		riskLevel: 'write',
		description: 'Create a connection in Copper.',
	},
	'relatedLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connection in Copper.',
	},
	'relatedLinks.list': {
		riskLevel: 'read',
		description: 'List the connections on specified entity',
	},
	'relationships.create': {
		riskLevel: 'write',
		description: 'Relate an existing record to an Entity',
	},
	'relationships.list': {
		riskLevel: 'read',
		description: 'View all records related to an Entity',
	},
	'relationships.listByType': {
		riskLevel: 'read',
		description: 'View all records of a given Entity Type related to an Entity',
	},
	'relationships.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove relationship between record and Entity',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a New Task in Copper.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Task in Copper.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Fetch a Task by ID in Copper.',
	},
	'tasks.search': {
		riskLevel: 'read',
		description: 'List Tasks (Search) in Copper.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a Task in Copper.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Fetch User by ID in Copper.',
	},
	'users.search': {
		riskLevel: 'read',
		description: 'List Users in Copper.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Create new subscription',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete subscription (unsubscribe)',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description: 'View subscription by ID',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description: 'List all subscriptions',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'Update an existing webhook subscription',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof copperEndpointsNested>;
