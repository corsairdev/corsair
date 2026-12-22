// Generated with endpoints/operation-types.ts from Agiloft's OpenAPI spec:
// one entry per operation in agiloft-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { agiloftSchemaEntry } from './openapi-schema';
import { createAgiloftOperation as op } from './operations';

export const agiloftEndpointsNested = {
	actions: {
		run: op('actions.run'),
	},
	attachments: {
		list: op('attachments.list'),
	},
	jobs: {
		get: op('jobs.get'),
	},
	locks: {
		acquire: op('locks.acquire'),
		get: op('locks.get'),
		release: op('locks.release'),
	},
	records: {
		create: op('records.create'),
		delete: op('records.delete'),
		get: op('records.get'),
		search: op('records.search'),
		update: op('records.update'),
		upsert: op('records.upsert'),
	},
	tables: {
		getChoiceId: op('tables.getChoiceId'),
		list: op('tables.list'),
		listSavedSearches: op('tables.listSavedSearches'),
	},
	webhookSubscriptions: {
		list: op('webhookSubscriptions.list'),
	},
} as const;

export const agiloftEndpointSchemas = {
	'actions.run': agiloftSchemaEntry('actions.run'),
	'attachments.list': agiloftSchemaEntry('attachments.list'),
	'jobs.get': agiloftSchemaEntry('jobs.get'),
	'locks.acquire': agiloftSchemaEntry('locks.acquire'),
	'locks.get': agiloftSchemaEntry('locks.get'),
	'locks.release': agiloftSchemaEntry('locks.release'),
	'records.create': agiloftSchemaEntry('records.create'),
	'records.delete': agiloftSchemaEntry('records.delete'),
	'records.get': agiloftSchemaEntry('records.get'),
	'records.search': agiloftSchemaEntry('records.search'),
	'records.update': agiloftSchemaEntry('records.update'),
	'records.upsert': agiloftSchemaEntry('records.upsert'),
	'tables.getChoiceId': agiloftSchemaEntry('tables.getChoiceId'),
	'tables.list': agiloftSchemaEntry('tables.list'),
	'tables.listSavedSearches': agiloftSchemaEntry('tables.listSavedSearches'),
	'webhookSubscriptions.list': agiloftSchemaEntry('webhookSubscriptions.list'),
} satisfies RequiredPluginEndpointSchemas<typeof agiloftEndpointsNested>;

export const agiloftEndpointMeta = {
	'actions.run': {
		riskLevel: 'destructive',
		description:
			'Run an action button asynchronously. It can trigger configured workflows and returns a callback ID for jobs.get.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description:
			'List attachment filenames, byte sizes and field positions for a record.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Read the status of an asynchronous action by its callback ID.',
	},
	'locks.acquire': {
		riskLevel: 'destructive',
		description: 'Lock a record to prevent other users from editing it.',
	},
	'locks.get': {
		riskLevel: 'read',
		description: 'Read the lock status of a record.',
	},
	'locks.release': {
		riskLevel: 'destructive',
		description: 'Release the current user’s lock on a record.',
	},
	'records.create': {
		riskLevel: 'destructive',
		description:
			'Create one record using the logical field names defined on the table. Record rules can run.',
	},
	'records.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete the supplied records. The deletion rule determines how dependent records are handled.',
	},
	'records.get': {
		riskLevel: 'read',
		description: 'Read the fields of a record by its ID.',
	},
	'records.search': {
		riskLevel: 'read',
		description:
			'Search records by query, saved search label, or both. Pagination is zero-based. Keep the same filters while paging and finish one search per session before starting another.',
	},
	'records.update': {
		riskLevel: 'destructive',
		description:
			'Update the supplied fields of one record. Record rules can run.',
	},
	'records.upsert': {
		riskLevel: 'destructive',
		description:
			'Create a record or update the single record that matches the query. Use a unique external field. Multiple matches fail.',
	},
	'tables.getChoiceId': {
		riskLevel: 'read',
		description: 'Get the internal ID of a choice field value.',
	},
	'tables.list': {
		riskLevel: 'read',
		description:
			'List accessible tables and their field metadata, optionally for a single logical table.',
	},
	'tables.listSavedSearches': {
		riskLevel: 'read',
		description: 'List a table’s saved search labels, names and IDs.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List webhook configurations and filter by status, event type, table or field.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof agiloftEndpointsNested>;
