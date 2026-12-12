// Generated with endpoints/operation-types.ts from Stackby's OpenAPI spec:
// one entry per operation in stackby-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { stackbySchemaEntry } from './openapi-schema';
import { createStackbyOperation as op } from './operations';

export const stackbyEndpointsNested = {
	fields: {
		create: op('fields.create'),
		delete: op('fields.delete'),
		list: op('fields.list'),
	},
	files: {
		upload: op('files.upload'),
	},
	rows: {
		createMany: op('rows.createMany'),
		delete: op('rows.delete'),
		deleteMany: op('rows.deleteMany'),
		get: op('rows.get'),
		list: op('rows.list'),
		listRecent: op('rows.listRecent'),
		update: op('rows.update'),
		updateMany: op('rows.updateMany'),
	},
	stacks: {
		create: op('stacks.create'),
		delete: op('stacks.delete'),
		list: op('stacks.list'),
	},
	tables: {
		create: op('tables.create'),
		delete: op('tables.delete'),
		list: op('tables.list'),
	},
	views: {
		list: op('views.list'),
	},
	workspaces: {
		create: op('workspaces.create'),
		get: op('workspaces.get'),
		list: op('workspaces.list'),
	},
} as const;

export const stackbyEndpointSchemas = {
	'fields.create': stackbySchemaEntry('fields.create'),
	'fields.delete': stackbySchemaEntry('fields.delete'),
	'fields.list': stackbySchemaEntry('fields.list'),
	'files.upload': stackbySchemaEntry('files.upload'),
	'rows.createMany': stackbySchemaEntry('rows.createMany'),
	'rows.delete': stackbySchemaEntry('rows.delete'),
	'rows.deleteMany': stackbySchemaEntry('rows.deleteMany'),
	'rows.get': stackbySchemaEntry('rows.get'),
	'rows.list': stackbySchemaEntry('rows.list'),
	'rows.listRecent': stackbySchemaEntry('rows.listRecent'),
	'rows.update': stackbySchemaEntry('rows.update'),
	'rows.updateMany': stackbySchemaEntry('rows.updateMany'),
	'stacks.create': stackbySchemaEntry('stacks.create'),
	'stacks.delete': stackbySchemaEntry('stacks.delete'),
	'stacks.list': stackbySchemaEntry('stacks.list'),
	'tables.create': stackbySchemaEntry('tables.create'),
	'tables.delete': stackbySchemaEntry('tables.delete'),
	'tables.list': stackbySchemaEntry('tables.list'),
	'views.list': stackbySchemaEntry('views.list'),
	'workspaces.create': stackbySchemaEntry('workspaces.create'),
	'workspaces.get': stackbySchemaEntry('workspaces.get'),
	'workspaces.list': stackbySchemaEntry('workspaces.list'),
} satisfies RequiredPluginEndpointSchemas<typeof stackbyEndpointsNested>;

export const stackbyEndpointMeta = {
	'fields.create': {
		riskLevel: 'write',
		description:
			'Add a column to a table. The field type determines which time, option or linked-table settings are required.',
	},
	'fields.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the specified field and its cell data from a table view.',
	},
	'fields.list': {
		riskLevel: 'read',
		description:
			'List field IDs, names, types, and configured type options for one table.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Upload an attachment to a table. Use the returned URL and filename when setting an attachment cell.',
	},
	'rows.createMany': {
		riskLevel: 'write',
		description:
			'Append up to ten rows to a table. Each row specifies cell values by the exact column name.',
	},
	'rows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete the specified row from its table.',
	},
	'rows.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete up to ten rows identified by explicit row IDs from one table.',
	},
	'rows.get': {
		riskLevel: 'read',
		description:
			'Retrieve one row and its cell values by stack, table and row ID.',
	},
	'rows.list': {
		riskLevel: 'read',
		description:
			'List up to 100 rows from a table and optionally filter by view. Use the returned offset to get the next page.',
	},
	'rows.listRecent': {
		riskLevel: 'read',
		description:
			'Retrieve the newest rows in a saved view. Use maxRecord to limit the number returned.',
	},
	'rows.update': {
		riskLevel: 'write',
		description:
			'Update only the supplied cells in a row. Send null for a column to clear it.',
	},
	'rows.updateMany': {
		riskLevel: 'write',
		description:
			'Patch up to ten rows in one call. Each record uses its row ID and the cells to change.',
	},
	'stacks.create': {
		riskLevel: 'write',
		description:
			'Create a stack in a workspace. Set skipDefaultColumns to True to omit the usual starter columns.',
	},
	'stacks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a stack and its tables. Use the stack ID returned by stacks.list.',
	},
	'stacks.list': {
		riskLevel: 'write',
		description:
			'Retrieve the stacks in the specified workspace, including each stack’s initial table and view IDs.',
	},
	'tables.create': {
		riskLevel: 'destructive',
		description:
			'Create a named table in a stack, with options for initial data and copying table structure or cells.',
	},
	'tables.delete': {
		riskLevel: 'destructive',
		description: 'Delete a table from its stack, including the table’s rows.',
	},
	'tables.list': {
		riskLevel: 'read',
		description: 'Return the table IDs and names in the specified stack.',
	},
	'views.list': {
		riskLevel: 'read',
		description:
			'Return the saved grid, kanban, timeline and other views configured for a table.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			'Create a named workspace for the account that owns the credential.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description:
			'Read details about a workspace owned by the current user, including its plan and user allowance.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'List workspaces owned by the current user, with an optional case-insensitive name filter.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof stackbyEndpointsNested>;
