// Generated with endpoints/operation-types.ts from InfluxDB's OpenAPI spec:
// one entry per operation in influxdb-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { influxdbSchemaEntry } from './openapi-schema';
import { createInfluxdbOperation as op } from './operations';

export const influxdbEndpointsNested = {
	authorizations: {
		create: op('authorizations.create'),
		delete: op('authorizations.delete'),
		get: op('authorizations.get'),
		list: op('authorizations.list'),
		update: op('authorizations.update'),
	},
	backups: {
		downloadMetadata: op('backups.downloadMetadata'),
		downloadShard: op('backups.downloadShard'),
	},
	buckets: {
		create: op('buckets.create'),
		delete: op('buckets.delete'),
		get: op('buckets.get'),
		labels: {
			add: op('buckets.labels.add'),
			delete: op('buckets.labels.delete'),
			list: op('buckets.labels.list'),
		},
		list: op('buckets.list'),
		measurements: {
			create: op('buckets.measurements.create'),
			get: op('buckets.measurements.get'),
			list: op('buckets.measurements.list'),
			update: op('buckets.measurements.update'),
		},
		members: {
			add: op('buckets.members.add'),
			delete: op('buckets.members.delete'),
			list: op('buckets.members.list'),
		},
		owners: {
			add: op('buckets.owners.add'),
			delete: op('buckets.owners.delete'),
			list: op('buckets.owners.list'),
		},
		update: op('buckets.update'),
	},
	checks: {
		create: op('checks.create'),
		delete: op('checks.delete'),
		get: op('checks.get'),
		getQuery: op('checks.getQuery'),
		labels: {
			add: op('checks.labels.add'),
			delete: op('checks.labels.delete'),
			list: op('checks.labels.list'),
		},
		list: op('checks.list'),
		replace: op('checks.replace'),
		update: op('checks.update'),
	},
	dashboards: {
		cells: {
			create: op('dashboards.cells.create'),
			delete: op('dashboards.cells.delete'),
			getView: op('dashboards.cells.getView'),
			replace: op('dashboards.cells.replace'),
			update: op('dashboards.cells.update'),
			updateView: op('dashboards.cells.updateView'),
		},
		create: op('dashboards.create'),
		delete: op('dashboards.delete'),
		get: op('dashboards.get'),
		labels: {
			add: op('dashboards.labels.add'),
			delete: op('dashboards.labels.delete'),
			list: op('dashboards.labels.list'),
		},
		list: op('dashboards.list'),
		members: {
			add: op('dashboards.members.add'),
			delete: op('dashboards.members.delete'),
			list: op('dashboards.members.list'),
		},
		owners: {
			add: op('dashboards.owners.add'),
			delete: op('dashboards.owners.delete'),
			list: op('dashboards.owners.list'),
		},
		update: op('dashboards.update'),
	},
	labels: {
		create: op('labels.create'),
		delete: op('labels.delete'),
		get: op('labels.get'),
		list: op('labels.list'),
		update: op('labels.update'),
	},
	notificationEndpoints: {
		create: op('notificationEndpoints.create'),
		delete: op('notificationEndpoints.delete'),
		get: op('notificationEndpoints.get'),
		labels: {
			add: op('notificationEndpoints.labels.add'),
			delete: op('notificationEndpoints.labels.delete'),
			list: op('notificationEndpoints.labels.list'),
		},
		list: op('notificationEndpoints.list'),
		replace: op('notificationEndpoints.replace'),
		update: op('notificationEndpoints.update'),
	},
	notificationRules: {
		create: op('notificationRules.create'),
		delete: op('notificationRules.delete'),
		get: op('notificationRules.get'),
		getQuery: op('notificationRules.getQuery'),
		labels: {
			add: op('notificationRules.labels.add'),
			delete: op('notificationRules.labels.delete'),
			list: op('notificationRules.labels.list'),
		},
		list: op('notificationRules.list'),
		replace: op('notificationRules.replace'),
		update: op('notificationRules.update'),
	},
	organizations: {
		create: op('organizations.create'),
		delete: op('organizations.delete'),
		get: op('organizations.get'),
		getLimits: op('organizations.getLimits'),
		getUsage: op('organizations.getUsage'),
		list: op('organizations.list'),
		members: {
			add: op('organizations.members.add'),
			delete: op('organizations.members.delete'),
			list: op('organizations.members.list'),
		},
		owners: {
			add: op('organizations.owners.add'),
			delete: op('organizations.owners.delete'),
			list: op('organizations.owners.list'),
		},
		secrets: {
			delete: op('organizations.secrets.delete'),
			list: op('organizations.secrets.list'),
			update: op('organizations.secrets.update'),
		},
		update: op('organizations.update'),
	},
	points: {
		deleteMany: op('points.deleteMany'),
		write: op('points.write'),
	},
	profile: {
		get: op('profile.get'),
	},
	query: {
		analyze: op('query.analyze'),
		getAst: op('query.getAst'),
		run: op('query.run'),
		suggestions: {
			get: op('query.suggestions.get'),
			list: op('query.suggestions.list'),
		},
	},
	remotes: {
		create: op('remotes.create'),
		delete: op('remotes.delete'),
		get: op('remotes.get'),
		list: op('remotes.list'),
		update: op('remotes.update'),
	},
	replications: {
		create: op('replications.create'),
		delete: op('replications.delete'),
		get: op('replications.get'),
		list: op('replications.list'),
		update: op('replications.update'),
		validate: op('replications.validate'),
	},
	resources: {
		list: op('resources.list'),
	},
	restores: {
		restoreBucketMetadata: op('restores.restoreBucketMetadata'),
		restoreKv: op('restores.restoreKv'),
		restoreShard: op('restores.restoreShard'),
		restoreSql: op('restores.restoreSql'),
	},
	retentionMappings: {
		create: op('retentionMappings.create'),
		delete: op('retentionMappings.delete'),
		get: op('retentionMappings.get'),
		list: op('retentionMappings.list'),
		update: op('retentionMappings.update'),
	},
	scrapers: {
		create: op('scrapers.create'),
		delete: op('scrapers.delete'),
		get: op('scrapers.get'),
		labels: {
			add: op('scrapers.labels.add'),
			delete: op('scrapers.labels.delete'),
			list: op('scrapers.labels.list'),
		},
		list: op('scrapers.list'),
		members: {
			add: op('scrapers.members.add'),
			delete: op('scrapers.members.delete'),
			list: op('scrapers.members.list'),
		},
		owners: {
			add: op('scrapers.owners.add'),
			delete: op('scrapers.owners.delete'),
			list: op('scrapers.owners.list'),
		},
		update: op('scrapers.update'),
	},
	server: {
		getConfig: op('server.getConfig'),
		getHealth: op('server.getHealth'),
		getMetrics: op('server.getMetrics'),
		getReadiness: op('server.getReadiness'),
		getSetupStatus: op('server.getSetupStatus'),
		listRoutes: op('server.listRoutes'),
		ping: op('server.ping'),
	},
	sources: {
		buckets: {
			list: op('sources.buckets.list'),
		},
		create: op('sources.create'),
		delete: op('sources.delete'),
		get: op('sources.get'),
		getHealth: op('sources.getHealth'),
		list: op('sources.list'),
		update: op('sources.update'),
	},
	stacks: {
		create: op('stacks.create'),
		delete: op('stacks.delete'),
		get: op('stacks.get'),
		list: op('stacks.list'),
		uninstall: op('stacks.uninstall'),
		update: op('stacks.update'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		labels: {
			add: op('tasks.labels.add'),
			delete: op('tasks.labels.delete'),
			list: op('tasks.labels.list'),
		},
		list: op('tasks.list'),
		logs: {
			list: op('tasks.logs.list'),
		},
		runs: {
			cancel: op('tasks.runs.cancel'),
			get: op('tasks.runs.get'),
			list: op('tasks.runs.list'),
			listLogs: op('tasks.runs.listLogs'),
			retry: op('tasks.runs.retry'),
			start: op('tasks.runs.start'),
		},
		update: op('tasks.update'),
	},
	telegraf: {
		create: op('telegraf.create'),
		delete: op('telegraf.delete'),
		get: op('telegraf.get'),
		labels: {
			add: op('telegraf.labels.add'),
			delete: op('telegraf.labels.delete'),
			list: op('telegraf.labels.list'),
		},
		list: op('telegraf.list'),
		listPlugins: op('telegraf.listPlugins'),
		members: {
			add: op('telegraf.members.add'),
			delete: op('telegraf.members.delete'),
			list: op('telegraf.members.list'),
		},
		owners: {
			add: op('telegraf.owners.add'),
			delete: op('telegraf.owners.delete'),
			list: op('telegraf.owners.list'),
		},
		replace: op('telegraf.replace'),
	},
	templates: {
		apply: op('templates.apply'),
		export: op('templates.export'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
		resetPassword: op('users.resetPassword'),
		update: op('users.update'),
	},
	variables: {
		create: op('variables.create'),
		delete: op('variables.delete'),
		get: op('variables.get'),
		labels: {
			add: op('variables.labels.add'),
			delete: op('variables.labels.delete'),
			list: op('variables.labels.list'),
		},
		list: op('variables.list'),
		replace: op('variables.replace'),
		update: op('variables.update'),
	},
} as const;

export const influxdbEndpointSchemas = {
	'authorizations.create': influxdbSchemaEntry('authorizations.create'),
	'authorizations.delete': influxdbSchemaEntry('authorizations.delete'),
	'authorizations.get': influxdbSchemaEntry('authorizations.get'),
	'authorizations.list': influxdbSchemaEntry('authorizations.list'),
	'authorizations.update': influxdbSchemaEntry('authorizations.update'),
	'backups.downloadMetadata': influxdbSchemaEntry('backups.downloadMetadata'),
	'backups.downloadShard': influxdbSchemaEntry('backups.downloadShard'),
	'buckets.create': influxdbSchemaEntry('buckets.create'),
	'buckets.delete': influxdbSchemaEntry('buckets.delete'),
	'buckets.get': influxdbSchemaEntry('buckets.get'),
	'buckets.labels.add': influxdbSchemaEntry('buckets.labels.add'),
	'buckets.labels.delete': influxdbSchemaEntry('buckets.labels.delete'),
	'buckets.labels.list': influxdbSchemaEntry('buckets.labels.list'),
	'buckets.list': influxdbSchemaEntry('buckets.list'),
	'buckets.measurements.create': influxdbSchemaEntry(
		'buckets.measurements.create',
	),
	'buckets.measurements.get': influxdbSchemaEntry('buckets.measurements.get'),
	'buckets.measurements.list': influxdbSchemaEntry('buckets.measurements.list'),
	'buckets.measurements.update': influxdbSchemaEntry(
		'buckets.measurements.update',
	),
	'buckets.members.add': influxdbSchemaEntry('buckets.members.add'),
	'buckets.members.delete': influxdbSchemaEntry('buckets.members.delete'),
	'buckets.members.list': influxdbSchemaEntry('buckets.members.list'),
	'buckets.owners.add': influxdbSchemaEntry('buckets.owners.add'),
	'buckets.owners.delete': influxdbSchemaEntry('buckets.owners.delete'),
	'buckets.owners.list': influxdbSchemaEntry('buckets.owners.list'),
	'buckets.update': influxdbSchemaEntry('buckets.update'),
	'checks.create': influxdbSchemaEntry('checks.create'),
	'checks.delete': influxdbSchemaEntry('checks.delete'),
	'checks.get': influxdbSchemaEntry('checks.get'),
	'checks.getQuery': influxdbSchemaEntry('checks.getQuery'),
	'checks.labels.add': influxdbSchemaEntry('checks.labels.add'),
	'checks.labels.delete': influxdbSchemaEntry('checks.labels.delete'),
	'checks.labels.list': influxdbSchemaEntry('checks.labels.list'),
	'checks.list': influxdbSchemaEntry('checks.list'),
	'checks.replace': influxdbSchemaEntry('checks.replace'),
	'checks.update': influxdbSchemaEntry('checks.update'),
	'dashboards.cells.create': influxdbSchemaEntry('dashboards.cells.create'),
	'dashboards.cells.delete': influxdbSchemaEntry('dashboards.cells.delete'),
	'dashboards.cells.getView': influxdbSchemaEntry('dashboards.cells.getView'),
	'dashboards.cells.replace': influxdbSchemaEntry('dashboards.cells.replace'),
	'dashboards.cells.update': influxdbSchemaEntry('dashboards.cells.update'),
	'dashboards.cells.updateView': influxdbSchemaEntry(
		'dashboards.cells.updateView',
	),
	'dashboards.create': influxdbSchemaEntry('dashboards.create'),
	'dashboards.delete': influxdbSchemaEntry('dashboards.delete'),
	'dashboards.get': influxdbSchemaEntry('dashboards.get'),
	'dashboards.labels.add': influxdbSchemaEntry('dashboards.labels.add'),
	'dashboards.labels.delete': influxdbSchemaEntry('dashboards.labels.delete'),
	'dashboards.labels.list': influxdbSchemaEntry('dashboards.labels.list'),
	'dashboards.list': influxdbSchemaEntry('dashboards.list'),
	'dashboards.members.add': influxdbSchemaEntry('dashboards.members.add'),
	'dashboards.members.delete': influxdbSchemaEntry('dashboards.members.delete'),
	'dashboards.members.list': influxdbSchemaEntry('dashboards.members.list'),
	'dashboards.owners.add': influxdbSchemaEntry('dashboards.owners.add'),
	'dashboards.owners.delete': influxdbSchemaEntry('dashboards.owners.delete'),
	'dashboards.owners.list': influxdbSchemaEntry('dashboards.owners.list'),
	'dashboards.update': influxdbSchemaEntry('dashboards.update'),
	'labels.create': influxdbSchemaEntry('labels.create'),
	'labels.delete': influxdbSchemaEntry('labels.delete'),
	'labels.get': influxdbSchemaEntry('labels.get'),
	'labels.list': influxdbSchemaEntry('labels.list'),
	'labels.update': influxdbSchemaEntry('labels.update'),
	'notificationEndpoints.create': influxdbSchemaEntry(
		'notificationEndpoints.create',
	),
	'notificationEndpoints.delete': influxdbSchemaEntry(
		'notificationEndpoints.delete',
	),
	'notificationEndpoints.get': influxdbSchemaEntry('notificationEndpoints.get'),
	'notificationEndpoints.labels.add': influxdbSchemaEntry(
		'notificationEndpoints.labels.add',
	),
	'notificationEndpoints.labels.delete': influxdbSchemaEntry(
		'notificationEndpoints.labels.delete',
	),
	'notificationEndpoints.labels.list': influxdbSchemaEntry(
		'notificationEndpoints.labels.list',
	),
	'notificationEndpoints.list': influxdbSchemaEntry(
		'notificationEndpoints.list',
	),
	'notificationEndpoints.replace': influxdbSchemaEntry(
		'notificationEndpoints.replace',
	),
	'notificationEndpoints.update': influxdbSchemaEntry(
		'notificationEndpoints.update',
	),
	'notificationRules.create': influxdbSchemaEntry('notificationRules.create'),
	'notificationRules.delete': influxdbSchemaEntry('notificationRules.delete'),
	'notificationRules.get': influxdbSchemaEntry('notificationRules.get'),
	'notificationRules.getQuery': influxdbSchemaEntry(
		'notificationRules.getQuery',
	),
	'notificationRules.labels.add': influxdbSchemaEntry(
		'notificationRules.labels.add',
	),
	'notificationRules.labels.delete': influxdbSchemaEntry(
		'notificationRules.labels.delete',
	),
	'notificationRules.labels.list': influxdbSchemaEntry(
		'notificationRules.labels.list',
	),
	'notificationRules.list': influxdbSchemaEntry('notificationRules.list'),
	'notificationRules.replace': influxdbSchemaEntry('notificationRules.replace'),
	'notificationRules.update': influxdbSchemaEntry('notificationRules.update'),
	'organizations.create': influxdbSchemaEntry('organizations.create'),
	'organizations.delete': influxdbSchemaEntry('organizations.delete'),
	'organizations.get': influxdbSchemaEntry('organizations.get'),
	'organizations.getLimits': influxdbSchemaEntry('organizations.getLimits'),
	'organizations.getUsage': influxdbSchemaEntry('organizations.getUsage'),
	'organizations.list': influxdbSchemaEntry('organizations.list'),
	'organizations.members.add': influxdbSchemaEntry('organizations.members.add'),
	'organizations.members.delete': influxdbSchemaEntry(
		'organizations.members.delete',
	),
	'organizations.members.list': influxdbSchemaEntry(
		'organizations.members.list',
	),
	'organizations.owners.add': influxdbSchemaEntry('organizations.owners.add'),
	'organizations.owners.delete': influxdbSchemaEntry(
		'organizations.owners.delete',
	),
	'organizations.owners.list': influxdbSchemaEntry('organizations.owners.list'),
	'organizations.secrets.delete': influxdbSchemaEntry(
		'organizations.secrets.delete',
	),
	'organizations.secrets.list': influxdbSchemaEntry(
		'organizations.secrets.list',
	),
	'organizations.secrets.update': influxdbSchemaEntry(
		'organizations.secrets.update',
	),
	'organizations.update': influxdbSchemaEntry('organizations.update'),
	'points.deleteMany': influxdbSchemaEntry('points.deleteMany'),
	'points.write': influxdbSchemaEntry('points.write'),
	'profile.get': influxdbSchemaEntry('profile.get'),
	'query.analyze': influxdbSchemaEntry('query.analyze'),
	'query.getAst': influxdbSchemaEntry('query.getAst'),
	'query.run': influxdbSchemaEntry('query.run'),
	'query.suggestions.get': influxdbSchemaEntry('query.suggestions.get'),
	'query.suggestions.list': influxdbSchemaEntry('query.suggestions.list'),
	'remotes.create': influxdbSchemaEntry('remotes.create'),
	'remotes.delete': influxdbSchemaEntry('remotes.delete'),
	'remotes.get': influxdbSchemaEntry('remotes.get'),
	'remotes.list': influxdbSchemaEntry('remotes.list'),
	'remotes.update': influxdbSchemaEntry('remotes.update'),
	'replications.create': influxdbSchemaEntry('replications.create'),
	'replications.delete': influxdbSchemaEntry('replications.delete'),
	'replications.get': influxdbSchemaEntry('replications.get'),
	'replications.list': influxdbSchemaEntry('replications.list'),
	'replications.update': influxdbSchemaEntry('replications.update'),
	'replications.validate': influxdbSchemaEntry('replications.validate'),
	'resources.list': influxdbSchemaEntry('resources.list'),
	'restores.restoreBucketMetadata': influxdbSchemaEntry(
		'restores.restoreBucketMetadata',
	),
	'restores.restoreKv': influxdbSchemaEntry('restores.restoreKv'),
	'restores.restoreShard': influxdbSchemaEntry('restores.restoreShard'),
	'restores.restoreSql': influxdbSchemaEntry('restores.restoreSql'),
	'retentionMappings.create': influxdbSchemaEntry('retentionMappings.create'),
	'retentionMappings.delete': influxdbSchemaEntry('retentionMappings.delete'),
	'retentionMappings.get': influxdbSchemaEntry('retentionMappings.get'),
	'retentionMappings.list': influxdbSchemaEntry('retentionMappings.list'),
	'retentionMappings.update': influxdbSchemaEntry('retentionMappings.update'),
	'scrapers.create': influxdbSchemaEntry('scrapers.create'),
	'scrapers.delete': influxdbSchemaEntry('scrapers.delete'),
	'scrapers.get': influxdbSchemaEntry('scrapers.get'),
	'scrapers.labels.add': influxdbSchemaEntry('scrapers.labels.add'),
	'scrapers.labels.delete': influxdbSchemaEntry('scrapers.labels.delete'),
	'scrapers.labels.list': influxdbSchemaEntry('scrapers.labels.list'),
	'scrapers.list': influxdbSchemaEntry('scrapers.list'),
	'scrapers.members.add': influxdbSchemaEntry('scrapers.members.add'),
	'scrapers.members.delete': influxdbSchemaEntry('scrapers.members.delete'),
	'scrapers.members.list': influxdbSchemaEntry('scrapers.members.list'),
	'scrapers.owners.add': influxdbSchemaEntry('scrapers.owners.add'),
	'scrapers.owners.delete': influxdbSchemaEntry('scrapers.owners.delete'),
	'scrapers.owners.list': influxdbSchemaEntry('scrapers.owners.list'),
	'scrapers.update': influxdbSchemaEntry('scrapers.update'),
	'server.getConfig': influxdbSchemaEntry('server.getConfig'),
	'server.getHealth': influxdbSchemaEntry('server.getHealth'),
	'server.getMetrics': influxdbSchemaEntry('server.getMetrics'),
	'server.getReadiness': influxdbSchemaEntry('server.getReadiness'),
	'server.getSetupStatus': influxdbSchemaEntry('server.getSetupStatus'),
	'server.listRoutes': influxdbSchemaEntry('server.listRoutes'),
	'server.ping': influxdbSchemaEntry('server.ping'),
	'sources.buckets.list': influxdbSchemaEntry('sources.buckets.list'),
	'sources.create': influxdbSchemaEntry('sources.create'),
	'sources.delete': influxdbSchemaEntry('sources.delete'),
	'sources.get': influxdbSchemaEntry('sources.get'),
	'sources.getHealth': influxdbSchemaEntry('sources.getHealth'),
	'sources.list': influxdbSchemaEntry('sources.list'),
	'sources.update': influxdbSchemaEntry('sources.update'),
	'stacks.create': influxdbSchemaEntry('stacks.create'),
	'stacks.delete': influxdbSchemaEntry('stacks.delete'),
	'stacks.get': influxdbSchemaEntry('stacks.get'),
	'stacks.list': influxdbSchemaEntry('stacks.list'),
	'stacks.uninstall': influxdbSchemaEntry('stacks.uninstall'),
	'stacks.update': influxdbSchemaEntry('stacks.update'),
	'tasks.create': influxdbSchemaEntry('tasks.create'),
	'tasks.delete': influxdbSchemaEntry('tasks.delete'),
	'tasks.get': influxdbSchemaEntry('tasks.get'),
	'tasks.labels.add': influxdbSchemaEntry('tasks.labels.add'),
	'tasks.labels.delete': influxdbSchemaEntry('tasks.labels.delete'),
	'tasks.labels.list': influxdbSchemaEntry('tasks.labels.list'),
	'tasks.list': influxdbSchemaEntry('tasks.list'),
	'tasks.logs.list': influxdbSchemaEntry('tasks.logs.list'),
	'tasks.runs.cancel': influxdbSchemaEntry('tasks.runs.cancel'),
	'tasks.runs.get': influxdbSchemaEntry('tasks.runs.get'),
	'tasks.runs.list': influxdbSchemaEntry('tasks.runs.list'),
	'tasks.runs.listLogs': influxdbSchemaEntry('tasks.runs.listLogs'),
	'tasks.runs.retry': influxdbSchemaEntry('tasks.runs.retry'),
	'tasks.runs.start': influxdbSchemaEntry('tasks.runs.start'),
	'tasks.update': influxdbSchemaEntry('tasks.update'),
	'telegraf.create': influxdbSchemaEntry('telegraf.create'),
	'telegraf.delete': influxdbSchemaEntry('telegraf.delete'),
	'telegraf.get': influxdbSchemaEntry('telegraf.get'),
	'telegraf.labels.add': influxdbSchemaEntry('telegraf.labels.add'),
	'telegraf.labels.delete': influxdbSchemaEntry('telegraf.labels.delete'),
	'telegraf.labels.list': influxdbSchemaEntry('telegraf.labels.list'),
	'telegraf.list': influxdbSchemaEntry('telegraf.list'),
	'telegraf.listPlugins': influxdbSchemaEntry('telegraf.listPlugins'),
	'telegraf.members.add': influxdbSchemaEntry('telegraf.members.add'),
	'telegraf.members.delete': influxdbSchemaEntry('telegraf.members.delete'),
	'telegraf.members.list': influxdbSchemaEntry('telegraf.members.list'),
	'telegraf.owners.add': influxdbSchemaEntry('telegraf.owners.add'),
	'telegraf.owners.delete': influxdbSchemaEntry('telegraf.owners.delete'),
	'telegraf.owners.list': influxdbSchemaEntry('telegraf.owners.list'),
	'telegraf.replace': influxdbSchemaEntry('telegraf.replace'),
	'templates.apply': influxdbSchemaEntry('templates.apply'),
	'templates.export': influxdbSchemaEntry('templates.export'),
	'users.create': influxdbSchemaEntry('users.create'),
	'users.delete': influxdbSchemaEntry('users.delete'),
	'users.get': influxdbSchemaEntry('users.get'),
	'users.list': influxdbSchemaEntry('users.list'),
	'users.resetPassword': influxdbSchemaEntry('users.resetPassword'),
	'users.update': influxdbSchemaEntry('users.update'),
	'variables.create': influxdbSchemaEntry('variables.create'),
	'variables.delete': influxdbSchemaEntry('variables.delete'),
	'variables.get': influxdbSchemaEntry('variables.get'),
	'variables.labels.add': influxdbSchemaEntry('variables.labels.add'),
	'variables.labels.delete': influxdbSchemaEntry('variables.labels.delete'),
	'variables.labels.list': influxdbSchemaEntry('variables.labels.list'),
	'variables.list': influxdbSchemaEntry('variables.list'),
	'variables.replace': influxdbSchemaEntry('variables.replace'),
	'variables.update': influxdbSchemaEntry('variables.update'),
} satisfies RequiredPluginEndpointSchemas<typeof influxdbEndpointsNested>;

export const influxdbEndpointMeta = {
	'authorizations.create': {
		riskLevel: 'destructive',
		description: 'Create an authorization.',
	},
	'authorizations.delete': {
		riskLevel: 'destructive',
		description: 'Delete an authorization.',
	},
	'authorizations.get': {
		riskLevel: 'destructive',
		description: 'Retrieve an authorization.',
	},
	'authorizations.list': {
		riskLevel: 'destructive',
		description: 'List authorizations in the connected InfluxDB instance.',
	},
	'authorizations.update': {
		riskLevel: 'destructive',
		description: 'Update an API token to be active or inactive.',
	},
	'backups.downloadMetadata': {
		riskLevel: 'read',
		description:
			'Download snapshot of all metadata in the server. Available on InfluxDB OSS v2.',
	},
	'backups.downloadShard': {
		riskLevel: 'read',
		description:
			'Download snapshot of all TSM data in a shard. Available on InfluxDB OSS v2.',
	},
	'buckets.create': {
		riskLevel: 'write',
		description: 'Create a bucket in the connected InfluxDB instance.',
	},
	'buckets.delete': {
		riskLevel: 'destructive',
		description: 'Delete a bucket in the connected InfluxDB instance.',
	},
	'buckets.get': {
		riskLevel: 'read',
		description: 'Retrieve a bucket in the connected InfluxDB instance.',
	},
	'buckets.labels.add': {
		riskLevel: 'write',
		description: 'Add a label to a bucket.',
	},
	'buckets.labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label from a bucket.',
	},
	'buckets.labels.list': {
		riskLevel: 'read',
		description: 'List all labels for a bucket.',
	},
	'buckets.list': {
		riskLevel: 'read',
		description: 'List buckets in the connected InfluxDB instance.',
	},
	'buckets.measurements.create': {
		riskLevel: 'write',
		description:
			'Create a measurement schema for a bucket. Available on legacy InfluxDB Cloud (TSM).',
	},
	'buckets.measurements.get': {
		riskLevel: 'read',
		description:
			'Retrieve a measurement schema. Available on legacy InfluxDB Cloud (TSM).',
	},
	'buckets.measurements.list': {
		riskLevel: 'read',
		description:
			'List measurement schemas of a bucket. Available on legacy InfluxDB Cloud (TSM).',
	},
	'buckets.measurements.update': {
		riskLevel: 'write',
		description:
			'Update a measurement schema. Available on legacy InfluxDB Cloud (TSM).',
	},
	'buckets.members.add': {
		riskLevel: 'write',
		description: 'Add a member to a bucket.',
	},
	'buckets.members.delete': {
		riskLevel: 'destructive',
		description: 'Remove a member from a bucket.',
	},
	'buckets.members.list': {
		riskLevel: 'read',
		description: 'List all users with member privileges for a bucket.',
	},
	'buckets.owners.add': {
		riskLevel: 'write',
		description: 'Add an owner to a bucket.',
	},
	'buckets.owners.delete': {
		riskLevel: 'destructive',
		description: 'Remove an owner from a bucket.',
	},
	'buckets.owners.list': {
		riskLevel: 'read',
		description: 'List all owners of a bucket.',
	},
	'buckets.update': {
		riskLevel: 'write',
		description: 'Update a bucket in the connected InfluxDB instance.',
	},
	'checks.create': {
		riskLevel: 'destructive',
		description: 'Add new check in the connected InfluxDB instance.',
	},
	'checks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a check in the connected InfluxDB instance.',
	},
	'checks.get': {
		riskLevel: 'read',
		description: 'Retrieve a check in the connected InfluxDB instance.',
	},
	'checks.getQuery': {
		riskLevel: 'read',
		description: 'Retrieve a check query.',
	},
	'checks.labels.add': {
		riskLevel: 'destructive',
		description: 'Add a label to a check.',
	},
	'checks.labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete label from a check.',
	},
	'checks.labels.list': {
		riskLevel: 'read',
		description: 'List all labels for a check.',
	},
	'checks.list': {
		riskLevel: 'read',
		description: 'List all checks in the connected InfluxDB instance.',
	},
	'checks.replace': {
		riskLevel: 'destructive',
		description: 'Update a check in the connected InfluxDB instance.',
	},
	'checks.update': {
		riskLevel: 'destructive',
		description: 'Update a check in the connected InfluxDB instance.',
	},
	'dashboards.cells.create': {
		riskLevel: 'write',
		description: 'Create a dashboard cell.',
	},
	'dashboards.cells.delete': {
		riskLevel: 'destructive',
		description: 'Delete a dashboard cell.',
	},
	'dashboards.cells.getView': {
		riskLevel: 'read',
		description: 'Retrieve the view for a cell.',
	},
	'dashboards.cells.replace': {
		riskLevel: 'destructive',
		description: 'Replace cells in a dashboard.',
	},
	'dashboards.cells.update': {
		riskLevel: 'write',
		description: 'Update the non-positional information related to a cell.',
	},
	'dashboards.cells.updateView': {
		riskLevel: 'write',
		description: 'Update the view for a cell.',
	},
	'dashboards.create': {
		riskLevel: 'write',
		description: 'Create a dashboard in the connected InfluxDB instance.',
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		description: 'Delete a dashboard in the connected InfluxDB instance.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Retrieve a dashboard.',
	},
	'dashboards.labels.add': {
		riskLevel: 'write',
		description: 'Add a label to a dashboard.',
	},
	'dashboards.labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label from a dashboard.',
	},
	'dashboards.labels.list': {
		riskLevel: 'read',
		description: 'List all labels for a dashboard.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description: 'List dashboards in the connected InfluxDB instance.',
	},
	'dashboards.members.add': {
		riskLevel: 'write',
		description: 'Add a member to a dashboard.',
	},
	'dashboards.members.delete': {
		riskLevel: 'destructive',
		description: 'Remove a member from a dashboard.',
	},
	'dashboards.members.list': {
		riskLevel: 'read',
		description: 'List all dashboard members.',
	},
	'dashboards.owners.add': {
		riskLevel: 'write',
		description: 'Add an owner to a dashboard.',
	},
	'dashboards.owners.delete': {
		riskLevel: 'destructive',
		description: 'Remove an owner from a dashboard.',
	},
	'dashboards.owners.list': {
		riskLevel: 'read',
		description: 'List all dashboard owners.',
	},
	'dashboards.update': {
		riskLevel: 'write',
		description: 'Update a dashboard in the connected InfluxDB instance.',
	},
	'labels.create': {
		riskLevel: 'write',
		description: 'Create a label in the connected InfluxDB instance.',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label in the connected InfluxDB instance.',
	},
	'labels.get': {
		riskLevel: 'read',
		description: 'Retrieve a label in the connected InfluxDB instance.',
	},
	'labels.list': {
		riskLevel: 'read',
		description: 'List all labels in the connected InfluxDB instance.',
	},
	'labels.update': {
		riskLevel: 'write',
		description: 'Update a label in the connected InfluxDB instance.',
	},
	'notificationEndpoints.create': {
		riskLevel: 'destructive',
		description: 'Add a notification endpoint.',
	},
	'notificationEndpoints.delete': {
		riskLevel: 'destructive',
		description: 'Delete a notification endpoint.',
	},
	'notificationEndpoints.get': {
		riskLevel: 'read',
		description: 'Retrieve a notification endpoint.',
	},
	'notificationEndpoints.labels.add': {
		riskLevel: 'destructive',
		description: 'Add a label to a notification endpoint.',
	},
	'notificationEndpoints.labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label from a notification endpoint.',
	},
	'notificationEndpoints.labels.list': {
		riskLevel: 'read',
		description: 'List all labels for a notification endpoint.',
	},
	'notificationEndpoints.list': {
		riskLevel: 'read',
		description: 'List all notification endpoints.',
	},
	'notificationEndpoints.replace': {
		riskLevel: 'destructive',
		description: 'Update a notification endpoint.',
	},
	'notificationEndpoints.update': {
		riskLevel: 'destructive',
		description: 'Update a notification endpoint.',
	},
	'notificationRules.create': {
		riskLevel: 'destructive',
		description: 'Add a notification rule.',
	},
	'notificationRules.delete': {
		riskLevel: 'destructive',
		description: 'Delete a notification rule.',
	},
	'notificationRules.get': {
		riskLevel: 'read',
		description: 'Retrieve a notification rule.',
	},
	'notificationRules.getQuery': {
		riskLevel: 'read',
		description: 'Retrieve a notification rule query.',
	},
	'notificationRules.labels.add': {
		riskLevel: 'destructive',
		description: 'Add a label to a notification rule.',
	},
	'notificationRules.labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete label from a notification rule.',
	},
	'notificationRules.labels.list': {
		riskLevel: 'read',
		description: 'List all labels for a notification rule.',
	},
	'notificationRules.list': {
		riskLevel: 'read',
		description: 'List all notification rules.',
	},
	'notificationRules.replace': {
		riskLevel: 'destructive',
		description: 'Update a notification rule.',
	},
	'notificationRules.update': {
		riskLevel: 'destructive',
		description: 'Update a notification rule.',
	},
	'organizations.create': {
		riskLevel: 'write',
		description: 'Create an organization.',
	},
	'organizations.delete': {
		riskLevel: 'destructive',
		description: 'Delete an organization.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Retrieve an organization.',
	},
	'organizations.getLimits': {
		riskLevel: 'read',
		description:
			'Retrieve limits for an organization. Available on legacy InfluxDB Cloud (TSM).',
	},
	'organizations.getUsage': {
		riskLevel: 'read',
		description:
			'Retrieve usage for an organization. Available on legacy InfluxDB Cloud (TSM).',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'List organizations in the connected InfluxDB instance.',
	},
	'organizations.members.add': {
		riskLevel: 'write',
		description: 'Add a member to an organization.',
	},
	'organizations.members.delete': {
		riskLevel: 'destructive',
		description: 'Remove a member from an organization.',
	},
	'organizations.members.list': {
		riskLevel: 'read',
		description: 'List all members of an organization.',
	},
	'organizations.owners.add': {
		riskLevel: 'write',
		description: 'Add an owner to an organization.',
	},
	'organizations.owners.delete': {
		riskLevel: 'destructive',
		description: 'Remove an owner from an organization.',
	},
	'organizations.owners.list': {
		riskLevel: 'read',
		description: 'List all owners of an organization.',
	},
	'organizations.secrets.delete': {
		riskLevel: 'destructive',
		description: 'Delete a secret from an organization.',
	},
	'organizations.secrets.list': {
		riskLevel: 'read',
		description: 'List all secret keys for an organization.',
	},
	'organizations.secrets.update': {
		riskLevel: 'destructive',
		description: 'Update secrets in an organization.',
	},
	'organizations.update': {
		riskLevel: 'write',
		description: 'Update an organization.',
	},
	'points.deleteMany': {
		riskLevel: 'destructive',
		description: 'Delete data in the connected InfluxDB instance.',
	},
	'points.write': {
		riskLevel: 'write',
		description: 'Write data in the connected InfluxDB instance.',
	},
	'profile.get': {
		riskLevel: 'read',
		description: 'Retrieve the currently authenticated user.',
	},
	'query.analyze': {
		riskLevel: 'read',
		description: 'Analyze a Flux query.',
	},
	'query.getAst': {
		riskLevel: 'read',
		description: 'Generate a query Abstract Syntax Tree (AST).',
	},
	'query.run': {
		riskLevel: 'destructive',
		description: 'Query data in the connected InfluxDB instance.',
	},
	'query.suggestions.get': {
		riskLevel: 'read',
		description: 'Retrieve a query suggestion for a branching suggestion.',
	},
	'query.suggestions.list': {
		riskLevel: 'read',
		description: 'List Flux query suggestions.',
	},
	'remotes.create': {
		riskLevel: 'destructive',
		description:
			'Register a new remote connection. Available on InfluxDB OSS v2.',
	},
	'remotes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a remote connection. Available on InfluxDB OSS v2.',
	},
	'remotes.get': {
		riskLevel: 'read',
		description: 'Retrieve a remote connection. Available on InfluxDB OSS v2.',
	},
	'remotes.list': {
		riskLevel: 'read',
		description: 'List all remote connections. Available on InfluxDB OSS v2.',
	},
	'remotes.update': {
		riskLevel: 'destructive',
		description: 'Update a remote connection. Available on InfluxDB OSS v2.',
	},
	'replications.create': {
		riskLevel: 'destructive',
		description: 'Register a new replication. Available on InfluxDB OSS v2.',
	},
	'replications.delete': {
		riskLevel: 'destructive',
		description: 'Delete a replication. Available on InfluxDB OSS v2.',
	},
	'replications.get': {
		riskLevel: 'read',
		description: 'Retrieve a replication. Available on InfluxDB OSS v2.',
	},
	'replications.list': {
		riskLevel: 'read',
		description: 'List all replications. Available on InfluxDB OSS v2.',
	},
	'replications.update': {
		riskLevel: 'destructive',
		description: 'Update a replication. Available on InfluxDB OSS v2.',
	},
	'replications.validate': {
		riskLevel: 'destructive',
		description: 'Validate a replication. Available on InfluxDB OSS v2.',
	},
	'resources.list': {
		riskLevel: 'read',
		description: 'List all known resources.',
	},
	'restores.restoreBucketMetadata': {
		riskLevel: 'destructive',
		description:
			'Create a new bucket pre-seeded with shard info from a backup. Available on InfluxDB OSS v2.',
	},
	'restores.restoreKv': {
		riskLevel: 'destructive',
		description:
			'Overwrite the embedded KV store on the server with a backed-up snapshot. Available on InfluxDB OSS v2.',
	},
	'restores.restoreShard': {
		riskLevel: 'destructive',
		description:
			'Restore a TSM snapshot into a shard. Available on InfluxDB OSS v2.',
	},
	'restores.restoreSql': {
		riskLevel: 'destructive',
		description:
			'Overwrite the embedded SQL store on the server with a backed-up snapshot. Available on InfluxDB OSS v2.',
	},
	'retentionMappings.create': {
		riskLevel: 'write',
		description: 'Add a database retention policy mapping.',
	},
	'retentionMappings.delete': {
		riskLevel: 'destructive',
		description: 'Delete a database retention policy.',
	},
	'retentionMappings.get': {
		riskLevel: 'read',
		description: 'Retrieve a database retention policy mapping.',
	},
	'retentionMappings.list': {
		riskLevel: 'read',
		description: 'List database retention policy mappings.',
	},
	'retentionMappings.update': {
		riskLevel: 'write',
		description: 'Update a database retention policy mapping.',
	},
	'scrapers.create': {
		riskLevel: 'destructive',
		description: 'Create a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.delete': {
		riskLevel: 'destructive',
		description: 'Delete a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.get': {
		riskLevel: 'read',
		description: 'Retrieve a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.labels.add': {
		riskLevel: 'destructive',
		description:
			'Add a label to a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.labels.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a label from a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.labels.list': {
		riskLevel: 'read',
		description:
			'List all labels for a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.list': {
		riskLevel: 'read',
		description: 'List all scraper targets. Available on InfluxDB OSS v2.',
	},
	'scrapers.members.add': {
		riskLevel: 'destructive',
		description:
			'Add a member to a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.members.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a member from a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.members.list': {
		riskLevel: 'read',
		description:
			'List all users with member privileges for a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.owners.add': {
		riskLevel: 'destructive',
		description:
			'Add an owner to a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.owners.delete': {
		riskLevel: 'destructive',
		description:
			'Remove an owner from a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.owners.list': {
		riskLevel: 'read',
		description:
			'List all owners of a scraper target. Available on InfluxDB OSS v2.',
	},
	'scrapers.update': {
		riskLevel: 'destructive',
		description: 'Update a scraper target. Available on InfluxDB OSS v2.',
	},
	'server.getConfig': {
		riskLevel: 'read',
		description:
			'Retrieve runtime configuration. Available on InfluxDB OSS v2.',
	},
	'server.getHealth': {
		riskLevel: 'read',
		description:
			'Retrieve the health of the instance. Available on InfluxDB OSS v2.',
	},
	'server.getMetrics': {
		riskLevel: 'read',
		description:
			'Retrieve workload performance metrics. Available on InfluxDB OSS v2.',
	},
	'server.getReadiness': {
		riskLevel: 'read',
		description:
			'Get the readiness of an instance at startup. Available on InfluxDB OSS v2.',
	},
	'server.getSetupStatus': {
		riskLevel: 'read',
		description: 'Check if database has default user, org, bucket.',
	},
	'server.listRoutes': {
		riskLevel: 'read',
		description: 'List all top level routes.',
	},
	'server.ping': {
		riskLevel: 'read',
		description: 'Get the status of the instance.',
	},
	'sources.buckets.list': {
		riskLevel: 'read',
		description: 'Get buckets in a source. Available on InfluxDB OSS v2.',
	},
	'sources.create': {
		riskLevel: 'write',
		description:
			'Create a source in the connected InfluxDB instance. Available on InfluxDB OSS v2.',
	},
	'sources.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a source in the connected InfluxDB instance. Available on InfluxDB OSS v2.',
	},
	'sources.get': {
		riskLevel: 'read',
		description:
			'Retrieve a source in the connected InfluxDB instance. Available on InfluxDB OSS v2.',
	},
	'sources.getHealth': {
		riskLevel: 'read',
		description: 'Get the health of a source. Available on InfluxDB OSS v2.',
	},
	'sources.list': {
		riskLevel: 'read',
		description:
			'List all sources in the connected InfluxDB instance. Available on InfluxDB OSS v2.',
	},
	'sources.update': {
		riskLevel: 'write',
		description:
			'Update a Source in the connected InfluxDB instance. Available on InfluxDB OSS v2.',
	},
	'stacks.create': {
		riskLevel: 'write',
		description: 'Create a stack in the connected InfluxDB instance.',
	},
	'stacks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a stack and associated resources.',
	},
	'stacks.get': {
		riskLevel: 'read',
		description: 'Retrieve a stack in the connected InfluxDB instance.',
	},
	'stacks.list': {
		riskLevel: 'read',
		description: 'List installed stacks.',
	},
	'stacks.uninstall': {
		riskLevel: 'destructive',
		description: 'Uninstall a stack in the connected InfluxDB instance.',
	},
	'stacks.update': {
		riskLevel: 'write',
		description: 'Update a stack in the connected InfluxDB instance.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description: 'Create a task in the connected InfluxDB instance.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a task in the connected InfluxDB instance.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Retrieve a task in the connected InfluxDB instance.',
	},
	'tasks.labels.add': {
		riskLevel: 'destructive',
		description: 'Add a label to a task.',
	},
	'tasks.labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label from a task.',
	},
	'tasks.labels.list': {
		riskLevel: 'read',
		description: 'List labels for a task.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List tasks in the connected InfluxDB instance.',
	},
	'tasks.logs.list': {
		riskLevel: 'read',
		description: 'Retrieve all logs for a task.',
	},
	'tasks.runs.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a running task.',
	},
	'tasks.runs.get': {
		riskLevel: 'read',
		description: 'Retrieve a run for a task.',
	},
	'tasks.runs.list': {
		riskLevel: 'read',
		description: 'List runs for a task.',
	},
	'tasks.runs.listLogs': {
		riskLevel: 'read',
		description: 'Retrieve all logs for a run.',
	},
	'tasks.runs.retry': {
		riskLevel: 'destructive',
		description: 'Retry a task run in the connected InfluxDB instance.',
	},
	'tasks.runs.start': {
		riskLevel: 'destructive',
		description: 'Start a task run, overriding the schedule.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description: 'Update a task in the connected InfluxDB instance.',
	},
	'telegraf.create': {
		riskLevel: 'write',
		description: 'Create a Telegraf configuration.',
	},
	'telegraf.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Telegraf configuration.',
	},
	'telegraf.get': {
		riskLevel: 'read',
		description: 'Retrieve a Telegraf configuration.',
	},
	'telegraf.labels.add': {
		riskLevel: 'write',
		description: 'Add a label to a Telegraf config.',
	},
	'telegraf.labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label from a Telegraf config.',
	},
	'telegraf.labels.list': {
		riskLevel: 'read',
		description: 'List all labels for a Telegraf config.',
	},
	'telegraf.list': {
		riskLevel: 'read',
		description: 'List all Telegraf configurations.',
	},
	'telegraf.listPlugins': {
		riskLevel: 'read',
		description: 'List all Telegraf plugins.',
	},
	'telegraf.members.add': {
		riskLevel: 'write',
		description: 'Add a member to a Telegraf config.',
	},
	'telegraf.members.delete': {
		riskLevel: 'destructive',
		description: 'Remove a member from a Telegraf config.',
	},
	'telegraf.members.list': {
		riskLevel: 'read',
		description: 'List all users with member privileges for a Telegraf config.',
	},
	'telegraf.owners.add': {
		riskLevel: 'write',
		description: 'Add an owner to a Telegraf configuration.',
	},
	'telegraf.owners.delete': {
		riskLevel: 'destructive',
		description: 'Remove an owner from a Telegraf config.',
	},
	'telegraf.owners.list': {
		riskLevel: 'read',
		description: 'List all owners of a Telegraf configuration.',
	},
	'telegraf.replace': {
		riskLevel: 'write',
		description: 'Update a Telegraf configuration.',
	},
	'templates.apply': {
		riskLevel: 'destructive',
		description: 'Apply or dry-run a template.',
	},
	'templates.export': {
		riskLevel: 'read',
		description: 'Export a new template.',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Create a user in the connected InfluxDB instance.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description: 'Delete a user in the connected InfluxDB instance.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a user in the connected InfluxDB instance.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users in the connected InfluxDB instance.',
	},
	'users.resetPassword': {
		riskLevel: 'destructive',
		description: 'Update a password in the connected InfluxDB instance.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update a user in the connected InfluxDB instance.',
	},
	'variables.create': {
		riskLevel: 'write',
		description: 'Create a variable in the connected InfluxDB instance.',
	},
	'variables.delete': {
		riskLevel: 'destructive',
		description: 'Delete a variable in the connected InfluxDB instance.',
	},
	'variables.get': {
		riskLevel: 'read',
		description: 'Retrieve a variable in the connected InfluxDB instance.',
	},
	'variables.labels.add': {
		riskLevel: 'write',
		description: 'Add a label to a variable.',
	},
	'variables.labels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a label from a variable.',
	},
	'variables.labels.list': {
		riskLevel: 'read',
		description: 'List all labels for a variable.',
	},
	'variables.list': {
		riskLevel: 'read',
		description: 'List all variables in the connected InfluxDB instance.',
	},
	'variables.replace': {
		riskLevel: 'write',
		description: 'Replace a variable in the connected InfluxDB instance.',
	},
	'variables.update': {
		riskLevel: 'write',
		description: 'Update a variable in the connected InfluxDB instance.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof influxdbEndpointsNested>;
