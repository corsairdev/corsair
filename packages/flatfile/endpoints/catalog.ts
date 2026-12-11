// Generated with endpoints/operation-types.ts from Flatfile's OpenAPI spec:
// one entry per operation in flatfile-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { flatfileSchemaEntry } from './openapi-schema';
import { createFlatfileOperation as op } from './operations';

export const flatfileEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
	},
	environments: {
		create: op('environments.create'),
		delete: op('environments.delete'),
		get: op('environments.get'),
		list: op('environments.list'),
		update: op('environments.update'),
	},
	files: {
		delete: op('files.delete'),
		download: op('files.download'),
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
	},
	jobs: {
		execute: op('jobs.execute'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		retry: op('jobs.retry'),
	},
	records: {
		deleteMany: op('records.deleteMany'),
		insert: op('records.insert'),
		list: op('records.list'),
		update: op('records.update'),
	},
	sheets: {
		counts: op('sheets.counts'),
		delete: op('sheets.delete'),
		get: op('sheets.get'),
		list: op('sheets.list'),
		update: op('sheets.update'),
	},
	spaces: {
		archive: op('spaces.archive'),
		create: op('spaces.create'),
		delete: op('spaces.delete'),
		get: op('spaces.get'),
		list: op('spaces.list'),
		unarchive: op('spaces.unarchive'),
		update: op('spaces.update'),
	},
	workbooks: {
		create: op('workbooks.create'),
		delete: op('workbooks.delete'),
		get: op('workbooks.get'),
		list: op('workbooks.list'),
		update: op('workbooks.update'),
	},
} as const;

export const flatfileEndpointSchemas = {
	'accounts.get': flatfileSchemaEntry('accounts.get'),
	'environments.create': flatfileSchemaEntry('environments.create'),
	'environments.delete': flatfileSchemaEntry('environments.delete'),
	'environments.get': flatfileSchemaEntry('environments.get'),
	'environments.list': flatfileSchemaEntry('environments.list'),
	'environments.update': flatfileSchemaEntry('environments.update'),
	'files.delete': flatfileSchemaEntry('files.delete'),
	'files.download': flatfileSchemaEntry('files.download'),
	'files.get': flatfileSchemaEntry('files.get'),
	'files.list': flatfileSchemaEntry('files.list'),
	'files.upload': flatfileSchemaEntry('files.upload'),
	'jobs.execute': flatfileSchemaEntry('jobs.execute'),
	'jobs.get': flatfileSchemaEntry('jobs.get'),
	'jobs.list': flatfileSchemaEntry('jobs.list'),
	'jobs.retry': flatfileSchemaEntry('jobs.retry'),
	'records.deleteMany': flatfileSchemaEntry('records.deleteMany'),
	'records.insert': flatfileSchemaEntry('records.insert'),
	'records.list': flatfileSchemaEntry('records.list'),
	'records.update': flatfileSchemaEntry('records.update'),
	'sheets.counts': flatfileSchemaEntry('sheets.counts'),
	'sheets.delete': flatfileSchemaEntry('sheets.delete'),
	'sheets.get': flatfileSchemaEntry('sheets.get'),
	'sheets.list': flatfileSchemaEntry('sheets.list'),
	'sheets.update': flatfileSchemaEntry('sheets.update'),
	'spaces.archive': flatfileSchemaEntry('spaces.archive'),
	'spaces.create': flatfileSchemaEntry('spaces.create'),
	'spaces.delete': flatfileSchemaEntry('spaces.delete'),
	'spaces.get': flatfileSchemaEntry('spaces.get'),
	'spaces.list': flatfileSchemaEntry('spaces.list'),
	'spaces.unarchive': flatfileSchemaEntry('spaces.unarchive'),
	'spaces.update': flatfileSchemaEntry('spaces.update'),
	'workbooks.create': flatfileSchemaEntry('workbooks.create'),
	'workbooks.delete': flatfileSchemaEntry('workbooks.delete'),
	'workbooks.get': flatfileSchemaEntry('workbooks.get'),
	'workbooks.list': flatfileSchemaEntry('workbooks.list'),
	'workbooks.update': flatfileSchemaEntry('workbooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof flatfileEndpointsNested>;

export const flatfileEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Get the current account in the connected Flatfile environment.',
	},
	'environments.create': {
		riskLevel: 'destructive',
		description: 'Create a new environment.',
	},
	'environments.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a single environment.',
	},
	'environments.get': {
		riskLevel: 'read',
		description: 'Returns a single environment.',
	},
	'environments.list': {
		riskLevel: 'read',
		description: 'Get all environments.',
	},
	'environments.update': {
		riskLevel: 'destructive',
		description:
			'Updates a single environment, to change the name for example.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description: 'Delete a file in the connected Flatfile environment.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Download the original file bytes through Flatfile’s authenticated file endpoint.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get a file in the connected Flatfile environment.',
	},
	'files.list': {
		riskLevel: 'read',
		description: 'List files in the connected Flatfile environment.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a file to an environment and space. An import can transfer customer data and trigger processing.',
	},
	'jobs.execute': {
		riskLevel: 'destructive',
		description:
			'Execute a job and return the job The job can run processing or data transfer configured in the environment.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get a job in the connected Flatfile environment.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'List jobs in the connected Flatfile environment.',
	},
	'jobs.retry': {
		riskLevel: 'destructive',
		description:
			'Retry a failt job and return the job The job can run processing or data transfer configured in the environment.',
	},
	'records.deleteMany': {
		riskLevel: 'destructive',
		description: 'Deletes records from a workbook sheet.',
	},
	'records.insert': {
		riskLevel: 'destructive',
		description: 'Adds records to a workbook sheet.',
	},
	'records.list': {
		riskLevel: 'read',
		description: 'Returns records from a sheet in a workbook.',
	},
	'records.update': {
		riskLevel: 'destructive',
		description: 'Updates existing records in a workbook sheet.',
	},
	'sheets.counts': {
		riskLevel: 'read',
		description: 'Returns counts of records from a sheet.',
	},
	'sheets.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a specific sheet from a workbook.',
	},
	'sheets.get': {
		riskLevel: 'read',
		description: 'Returns a sheet in a workbook.',
	},
	'sheets.list': {
		riskLevel: 'read',
		description: 'Returns sheets in a workbook.',
	},
	'sheets.update': {
		riskLevel: 'destructive',
		description: 'Update a sheet in the connected Flatfile environment.',
	},
	'spaces.archive': {
		riskLevel: 'destructive',
		description: 'Sets archivedAt timestamp on a space.',
	},
	'spaces.create': {
		riskLevel: 'destructive',
		description: 'Creates a new space based on an existing Space Config.',
	},
	'spaces.delete': {
		riskLevel: 'destructive',
		description: 'Delete a space in the connected Flatfile environment.',
	},
	'spaces.get': {
		riskLevel: 'read',
		description: 'Returns a single space.',
	},
	'spaces.list': {
		riskLevel: 'read',
		description: 'Returns all spaces for an account or environment.',
	},
	'spaces.unarchive': {
		riskLevel: 'destructive',
		description: 'Sets archivedAt timestamp on a space to null.',
	},
	'spaces.update': {
		riskLevel: 'destructive',
		description: 'Update a space, to change the name for example.',
	},
	'workbooks.create': {
		riskLevel: 'destructive',
		description: 'Creates a workbook and adds it to a space.',
	},
	'workbooks.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a workbook and all of its record data permanently.',
	},
	'workbooks.get': {
		riskLevel: 'read',
		description: 'Returns a single workbook.',
	},
	'workbooks.list': {
		riskLevel: 'read',
		description:
			'Returns all workbooks matching a filter for an account or space.',
	},
	'workbooks.update': {
		riskLevel: 'destructive',
		description: 'Update a workbook in the connected Flatfile environment.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof flatfileEndpointsNested>;
