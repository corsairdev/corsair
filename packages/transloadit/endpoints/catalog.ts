// Generated with endpoints/operation-types.ts from Transloadit's OpenAPI spec:
// one entry per operation in transloadit-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { transloaditSchemaEntry } from './openapi-schema';
import { createTransloaditOperation as op } from './operations';

export const transloaditEndpointsNested = {
	assemblies: {
		cancel: op('assemblies.cancel'),
		create: op('assemblies.create'),
		get: op('assemblies.get'),
		getStats: op('assemblies.getStats'),
		list: op('assemblies.list'),
		replace: op('assemblies.replace'),
		replay: op('assemblies.replay'),
	},
	assets: {
		delete: op('assets.delete'),
		deleteMany: op('assets.deleteMany'),
		get: op('assets.get'),
		list: op('assets.list'),
		move: op('assets.move'),
		moveMany: op('assets.moveMany'),
	},
	auditLog: {
		list: op('auditLog.list'),
	},
	authKeys: {
		create: op('authKeys.create'),
		delete: op('authKeys.delete'),
		getSecret: op('authKeys.getSecret'),
		list: op('authKeys.list'),
		listScopes: op('authKeys.listScopes'),
		update: op('authKeys.update'),
	},
	billing: {
		getBill: op('billing.getBill'),
	},
	folders: {
		list: op('folders.list'),
	},
	notifications: {
		list: op('notifications.list'),
		replay: op('notifications.replay'),
	},
	queues: {
		getPriorityStats: op('queues.getPriorityStats'),
		listPrioritySlots: op('queues.listPrioritySlots'),
	},
	storage: {
		move: op('storage.move'),
	},
	templateCredentials: {
		create: op('templateCredentials.create'),
		delete: op('templateCredentials.delete'),
		get: op('templateCredentials.get'),
		list: op('templateCredentials.list'),
		listTypes: op('templateCredentials.listTypes'),
		update: op('templateCredentials.update'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		listCronRuns: op('templates.listCronRuns'),
		update: op('templates.update'),
	},
} as const;

export const transloaditEndpointSchemas = {
	'assemblies.cancel': transloaditSchemaEntry('assemblies.cancel'),
	'assemblies.create': transloaditSchemaEntry('assemblies.create'),
	'assemblies.get': transloaditSchemaEntry('assemblies.get'),
	'assemblies.getStats': transloaditSchemaEntry('assemblies.getStats'),
	'assemblies.list': transloaditSchemaEntry('assemblies.list'),
	'assemblies.replace': transloaditSchemaEntry('assemblies.replace'),
	'assemblies.replay': transloaditSchemaEntry('assemblies.replay'),
	'assets.delete': transloaditSchemaEntry('assets.delete'),
	'assets.deleteMany': transloaditSchemaEntry('assets.deleteMany'),
	'assets.get': transloaditSchemaEntry('assets.get'),
	'assets.list': transloaditSchemaEntry('assets.list'),
	'assets.move': transloaditSchemaEntry('assets.move'),
	'assets.moveMany': transloaditSchemaEntry('assets.moveMany'),
	'auditLog.list': transloaditSchemaEntry('auditLog.list'),
	'authKeys.create': transloaditSchemaEntry('authKeys.create'),
	'authKeys.delete': transloaditSchemaEntry('authKeys.delete'),
	'authKeys.getSecret': transloaditSchemaEntry('authKeys.getSecret'),
	'authKeys.list': transloaditSchemaEntry('authKeys.list'),
	'authKeys.listScopes': transloaditSchemaEntry('authKeys.listScopes'),
	'authKeys.update': transloaditSchemaEntry('authKeys.update'),
	'billing.getBill': transloaditSchemaEntry('billing.getBill'),
	'folders.list': transloaditSchemaEntry('folders.list'),
	'notifications.list': transloaditSchemaEntry('notifications.list'),
	'notifications.replay': transloaditSchemaEntry('notifications.replay'),
	'queues.getPriorityStats': transloaditSchemaEntry('queues.getPriorityStats'),
	'queues.listPrioritySlots': transloaditSchemaEntry(
		'queues.listPrioritySlots',
	),
	'storage.move': transloaditSchemaEntry('storage.move'),
	'templateCredentials.create': transloaditSchemaEntry(
		'templateCredentials.create',
	),
	'templateCredentials.delete': transloaditSchemaEntry(
		'templateCredentials.delete',
	),
	'templateCredentials.get': transloaditSchemaEntry('templateCredentials.get'),
	'templateCredentials.list': transloaditSchemaEntry(
		'templateCredentials.list',
	),
	'templateCredentials.listTypes': transloaditSchemaEntry(
		'templateCredentials.listTypes',
	),
	'templateCredentials.update': transloaditSchemaEntry(
		'templateCredentials.update',
	),
	'templates.create': transloaditSchemaEntry('templates.create'),
	'templates.delete': transloaditSchemaEntry('templates.delete'),
	'templates.get': transloaditSchemaEntry('templates.get'),
	'templates.list': transloaditSchemaEntry('templates.list'),
	'templates.listCronRuns': transloaditSchemaEntry('templates.listCronRuns'),
	'templates.update': transloaditSchemaEntry('templates.update'),
} satisfies RequiredPluginEndpointSchemas<typeof transloaditEndpointsNested>;

export const transloaditEndpointMeta = {
	'assemblies.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a running Assembly.',
	},
	'assemblies.create': {
		riskLevel: 'destructive',
		description: 'Create a new Assembly.',
	},
	'assemblies.get': {
		riskLevel: 'read',
		description: 'Retrieve an Assembly Status.',
	},
	'assemblies.getStats': {
		riskLevel: 'read',
		description: 'Retrieve Assembly statistics.',
	},
	'assemblies.list': {
		riskLevel: 'read',
		description: 'Retrieve list of Assemblies.',
	},
	'assemblies.replace': {
		riskLevel: 'destructive',
		description: 'Create an Assembly with a supplied ID.',
	},
	'assemblies.replay': {
		riskLevel: 'destructive',
		description: 'Replay an Assembly using Transloadit.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a DAM asset using Transloadit.',
	},
	'assets.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete DAM assets in bulk.',
	},
	'assets.get': {
		riskLevel: 'read',
		description: 'Retrieve a Storage asset.',
	},
	'assets.list': {
		riskLevel: 'read',
		description: 'List Storage assets using Transloadit.',
	},
	'assets.move': {
		riskLevel: 'write',
		description: 'Move or rename a DAM asset.',
	},
	'assets.moveMany': {
		riskLevel: 'write',
		description: 'Move DAM assets in bulk.',
	},
	'auditLog.list': {
		riskLevel: 'read',
		description: 'Retrieve the audit log.',
	},
	'authKeys.create': {
		riskLevel: 'destructive',
		description: 'Create a new Auth Key.',
	},
	'authKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Auth Key using Transloadit.',
	},
	'authKeys.getSecret': {
		riskLevel: 'destructive',
		description: 'Retrieve an Auth Key secret.',
	},
	'authKeys.list': {
		riskLevel: 'read',
		description: 'Retrieve list of Auth Keys.',
	},
	'authKeys.listScopes': {
		riskLevel: 'read',
		description: 'Retrieve Auth Key scopes.',
	},
	'authKeys.update': {
		riskLevel: 'destructive',
		description: 'Edit an Auth Key using Transloadit.',
	},
	'billing.getBill': {
		riskLevel: 'read',
		description: 'Retrieve a month’s bill.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'Search Storage folders.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'Retrieve Assembly Notifications.',
	},
	'notifications.replay': {
		riskLevel: 'destructive',
		description: 'Replay Assembly Notification.',
	},
	'queues.getPriorityStats': {
		riskLevel: 'read',
		description: 'Retrieve priority job slot statistics.',
	},
	'queues.listPrioritySlots': {
		riskLevel: 'read',
		description: 'Retrieve currently used priority job slots.',
	},
	'storage.move': {
		riskLevel: 'write',
		description: 'Move a Storage file or folder.',
	},
	'templateCredentials.create': {
		riskLevel: 'destructive',
		description: 'Create a new Template Credential.',
	},
	'templateCredentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Template Credential.',
	},
	'templateCredentials.get': {
		riskLevel: 'destructive',
		description: 'Retrieve a Template Credential.',
	},
	'templateCredentials.list': {
		riskLevel: 'destructive',
		description: 'Retrieve list of Template Credentials.',
	},
	'templateCredentials.listTypes': {
		riskLevel: 'read',
		description: 'Retrieve Template Credential types.',
	},
	'templateCredentials.update': {
		riskLevel: 'destructive',
		description: 'Edit a Template Credential.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'Create a new Template.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Template using Transloadit.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Retrieve a Template using Transloadit.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'Retrieve list of Templates.',
	},
	'templates.listCronRuns': {
		riskLevel: 'read',
		description: 'Retrieve Cron Template run history.',
	},
	'templates.update': {
		riskLevel: 'destructive',
		description: 'Edit a Template using Transloadit.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof transloaditEndpointsNested
>;
