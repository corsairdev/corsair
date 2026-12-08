// Generated with endpoints/operation-types.ts from Jobber's OpenAPI spec:
// one entry per operation in jobber-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { jobberSchemaEntry } from './openapi-schema';
import { createJobberOperation as op } from './operations';

export const jobberEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
	},
	clients: {
		archive: op('clients.archive'),
		create: op('clients.create'),
		get: op('clients.get'),
		list: op('clients.list'),
		update: op('clients.update'),
	},
	invoices: {
		create: op('invoices.create'),
		delete: op('invoices.delete'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		update: op('invoices.update'),
	},
	jobs: {
		create: op('jobs.create'),
		deleteMany: op('jobs.deleteMany'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		update: op('jobs.update'),
	},
	productsAndServices: {
		get: op('productsAndServices.get'),
	},
	properties: {
		create: op('properties.create'),
		delete: op('properties.delete'),
		get: op('properties.get'),
		list: op('properties.list'),
		update: op('properties.update'),
	},
	quotes: {
		archive: op('quotes.archive'),
		create: op('quotes.create'),
		delete: op('quotes.delete'),
		get: op('quotes.get'),
		list: op('quotes.list'),
		update: op('quotes.update'),
	},
	requests: {
		create: op('requests.create'),
		delete: op('requests.delete'),
		get: op('requests.get'),
		list: op('requests.list'),
		update: op('requests.update'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
	visits: {
		get: op('visits.get'),
		list: op('visits.list'),
	},
} as const;

export const jobberEndpointSchemas = {
	'accounts.get': jobberSchemaEntry('accounts.get'),
	'clients.archive': jobberSchemaEntry('clients.archive'),
	'clients.create': jobberSchemaEntry('clients.create'),
	'clients.get': jobberSchemaEntry('clients.get'),
	'clients.list': jobberSchemaEntry('clients.list'),
	'clients.update': jobberSchemaEntry('clients.update'),
	'invoices.create': jobberSchemaEntry('invoices.create'),
	'invoices.delete': jobberSchemaEntry('invoices.delete'),
	'invoices.get': jobberSchemaEntry('invoices.get'),
	'invoices.list': jobberSchemaEntry('invoices.list'),
	'invoices.update': jobberSchemaEntry('invoices.update'),
	'jobs.create': jobberSchemaEntry('jobs.create'),
	'jobs.deleteMany': jobberSchemaEntry('jobs.deleteMany'),
	'jobs.get': jobberSchemaEntry('jobs.get'),
	'jobs.list': jobberSchemaEntry('jobs.list'),
	'jobs.update': jobberSchemaEntry('jobs.update'),
	'productsAndServices.get': jobberSchemaEntry('productsAndServices.get'),
	'properties.create': jobberSchemaEntry('properties.create'),
	'properties.delete': jobberSchemaEntry('properties.delete'),
	'properties.get': jobberSchemaEntry('properties.get'),
	'properties.list': jobberSchemaEntry('properties.list'),
	'properties.update': jobberSchemaEntry('properties.update'),
	'quotes.archive': jobberSchemaEntry('quotes.archive'),
	'quotes.create': jobberSchemaEntry('quotes.create'),
	'quotes.delete': jobberSchemaEntry('quotes.delete'),
	'quotes.get': jobberSchemaEntry('quotes.get'),
	'quotes.list': jobberSchemaEntry('quotes.list'),
	'quotes.update': jobberSchemaEntry('quotes.update'),
	'requests.create': jobberSchemaEntry('requests.create'),
	'requests.delete': jobberSchemaEntry('requests.delete'),
	'requests.get': jobberSchemaEntry('requests.get'),
	'requests.list': jobberSchemaEntry('requests.list'),
	'requests.update': jobberSchemaEntry('requests.update'),
	'users.get': jobberSchemaEntry('users.get'),
	'users.list': jobberSchemaEntry('users.list'),
	'visits.get': jobberSchemaEntry('visits.get'),
	'visits.list': jobberSchemaEntry('visits.list'),
} satisfies RequiredPluginEndpointSchemas<typeof jobberEndpointsNested>;

export const jobberEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'The account the authenticated user belongs to.',
	},
	'clients.archive': {
		riskLevel: 'destructive',
		description: 'Archives a client in the Jobber GraphQL API.',
	},
	'clients.create': {
		riskLevel: 'write',
		description: 'Create a client in the Jobber GraphQL API.',
	},
	'clients.get': {
		riskLevel: 'read',
		description:
			'Single client by unique identifier belonging to the account of the authenticated in Service Provider.',
	},
	'clients.list': {
		riskLevel: 'read',
		description:
			'List of 100 recently updated clients satisfying a filter, belonging to the account of the authenticated in Service Provider.',
	},
	'clients.update': {
		riskLevel: 'write',
		description: 'Update a client based on the provided ID.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description: 'Create a new invoice.',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Invoice in the Jobber GraphQL API.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Single invoice by unique identifier belonging to the account of the authenticated in Service Provider.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'List of 100 recently updated invoices satisfying a filter, belonging to the account of the authenticated in Service Provider.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description: 'Edit an invoice in the Jobber GraphQL API.',
	},
	'jobs.create': {
		riskLevel: 'destructive',
		description: 'Create a job in the Jobber GraphQL API.',
	},
	'jobs.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Job in the Jobber GraphQL API.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Single job by unique identifier belonging to the account of the authenticated in Service Provider.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: '100 recently updated jobs of the logged in account.',
	},
	'jobs.update': {
		riskLevel: 'destructive',
		description: 'Update a job based on the provided ID.',
	},
	'productsAndServices.get': {
		riskLevel: 'read',
		description:
			'List of 100 products or services, belonging to the account of the authenticated Service Provider.',
	},
	'properties.create': {
		riskLevel: 'write',
		description: 'Creates a new Property for an existing client.',
	},
	'properties.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a property in the Jobber GraphQL API.',
	},
	'properties.get': {
		riskLevel: 'read',
		description:
			'Single property by unique identifier belonging to the account of the authenticated Service Provider.',
	},
	'properties.list': {
		riskLevel: 'read',
		description:
			'List of 100 recently updated properties, belonging to the account of the authenticated Service Provider.',
	},
	'properties.update': {
		riskLevel: 'write',
		description: 'Modify an existing property.',
	},
	'quotes.archive': {
		riskLevel: 'destructive',
		description: 'Archive a Quote in the Jobber GraphQL API.',
	},
	'quotes.create': {
		riskLevel: 'write',
		description: 'Create a new Quote in the Jobber GraphQL API.',
	},
	'quotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Quote in the Jobber GraphQL API.',
	},
	'quotes.get': {
		riskLevel: 'read',
		description:
			'Single quote by unique identifier belonging to the account of the authenticated in Service Provider.',
	},
	'quotes.list': {
		riskLevel: 'read',
		description:
			'List of 100 recently updated quotes satisfying a filter, belonging to the account of the authenticated in Service Provider.',
	},
	'quotes.update': {
		riskLevel: 'write',
		description: 'Edit a quote in the Jobber GraphQL API.',
	},
	'requests.create': {
		riskLevel: 'destructive',
		description: 'Create a request in the Jobber GraphQL API.',
	},
	'requests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Request in the Jobber GraphQL API.',
	},
	'requests.get': {
		riskLevel: 'read',
		description:
			'Single request by unique identifier belonging to the account of the authenticated in Service Provider.',
	},
	'requests.list': {
		riskLevel: 'read',
		description: '100 recently updated work requests of the logged in account.',
	},
	'requests.update': {
		riskLevel: 'destructive',
		description: 'Edit a request in the Jobber GraphQL API.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Single user by unique identifier belonging to the account of the authenticated Service Provider. When a unique identifier is not supplied, the current user is returned.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List of 10,000 users satisfying a filter, belonging to the account of the authenticated Service Provider, with admin users being sorted first.',
	},
	'visits.get': {
		riskLevel: 'read',
		description:
			'Single visit by unique identifier associated with a Job, belonging to the account of the authenticated Service Provider.',
	},
	'visits.list': {
		riskLevel: 'read',
		description:
			'A collection of sortable visits. Default sorting order is on `START_AT`, by `ASCENDING`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof jobberEndpointsNested>;
