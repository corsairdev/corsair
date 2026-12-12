// Generated with endpoints/operation-types.ts from AnyDB's OpenAPI spec:
// one entry per operation in anydb-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { anydbSchemaEntry } from './openapi-schema';
import { createAnyDBOperation as op } from './operations';

export const anydbEndpointsNested = {
	account: {
		validate: op('account.validate'),
	},
	files: {
		download: op('files.download'),
		upload: op('files.upload'),
	},
	records: {
		copy: op('records.copy'),
		create: op('records.create'),
		get: op('records.get'),
		list: op('records.list'),
		removeFromParents: op('records.removeFromParents'),
		search: op('records.search'),
		update: op('records.update'),
	},
	shares: {
		create: op('shares.create'),
		remove: op('shares.remove'),
	},
	teams: {
		list: op('teams.list'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		subscribe: op('webhooks.subscribe'),
		unsubscribe: op('webhooks.unsubscribe'),
		update: op('webhooks.update'),
	},
	workspaces: {
		list: op('workspaces.list'),
	},
} as const;

export const anydbEndpointSchemas = {
	'account.validate': anydbSchemaEntry('account.validate'),
	'files.download': anydbSchemaEntry('files.download'),
	'files.upload': anydbSchemaEntry('files.upload'),
	'records.copy': anydbSchemaEntry('records.copy'),
	'records.create': anydbSchemaEntry('records.create'),
	'records.get': anydbSchemaEntry('records.get'),
	'records.list': anydbSchemaEntry('records.list'),
	'records.removeFromParents': anydbSchemaEntry('records.removeFromParents'),
	'records.search': anydbSchemaEntry('records.search'),
	'records.update': anydbSchemaEntry('records.update'),
	'shares.create': anydbSchemaEntry('shares.create'),
	'shares.remove': anydbSchemaEntry('shares.remove'),
	'teams.list': anydbSchemaEntry('teams.list'),
	'webhooks.delete': anydbSchemaEntry('webhooks.delete'),
	'webhooks.subscribe': anydbSchemaEntry('webhooks.subscribe'),
	'webhooks.unsubscribe': anydbSchemaEntry('webhooks.unsubscribe'),
	'webhooks.update': anydbSchemaEntry('webhooks.update'),
	'workspaces.list': anydbSchemaEntry('workspaces.list'),
} satisfies RequiredPluginEndpointSchemas<typeof anydbEndpointsNested>;

export const anydbEndpointMeta = {
	'account.validate': {
		riskLevel: 'write',
		description:
			'Check whether the currently configured API key and account email are accepted.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Download a file from a record cell. Corsair retrieves and uses the private storage URL internally.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a file to an existing record cell. Corsair gets the private upload grant, streams the file to storage, then completes the upload.',
	},
	'records.copy': {
		riskLevel: 'write',
		description:
			'Duplicate a record into a selected parent or workspace, using the documented copy options.',
	},
	'records.create': {
		riskLevel: 'write',
		description:
			'Create a record in the selected workspace. Provide any parent references or template values the record needs.',
	},
	'records.get': {
		riskLevel: 'read',
		description:
			'Retrieve one record and its cells using its team, workspace, and record IDs.',
	},
	'records.list': {
		riskLevel: 'read',
		description:
			'Browse records with optional parent, template, grouping, cell preview and cursor settings.',
	},
	'records.removeFromParents': {
		riskLevel: 'destructive',
		description:
			'Remove a record from the specified parents. Depending on the workspace and links, this can permanently remove a record that has no parents.',
	},
	'records.search': {
		riskLevel: 'read',
		description:
			'Find records matching a text search in the selected workspace.',
	},
	'records.update': {
		riskLevel: 'write',
		description:
			'Update the supplied record metadata or cell values in its workspace.',
	},
	'shares.create': {
		riskLevel: 'destructive',
		description:
			'Share a record with the recipient or group and access role selected by the caller.',
	},
	'shares.remove': {
		riskLevel: 'destructive',
		description:
			'Remove a share and revoke the share-based access to the record.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List the teams accessible to the authenticated account.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently remove the webhook and stop sending its subscriptions.',
	},
	'webhooks.subscribe': {
		riskLevel: 'destructive',
		description:
			'Subscribe the registered webhook to a record creation, update, or deletion event.',
	},
	'webhooks.unsubscribe': {
		riskLevel: 'destructive',
		description: 'Unsubscribe a registered webhook from a single record event.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Change the callback metadata, endpoint, or delivery settings for a registered webhook.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'List the databases and workspaces available in the selected team.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof anydbEndpointsNested>;
