// Generated with endpoints/operation-types.ts from Splunk's OpenAPI spec:
// one entry per operation in splunk-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { splunkSchemaEntry } from './openapi-schema';
import { createSplunkOperation as op } from './operations';

export const splunkEndpointsNested = {
	apps: {
		create: op('apps.create'),
		delete: op('apps.delete'),
		get: op('apps.get'),
		list: op('apps.list'),
		update: op('apps.update'),
	},
	dashboards: {
		create: op('dashboards.create'),
		delete: op('dashboards.delete'),
		get: op('dashboards.get'),
		list: op('dashboards.list'),
		update: op('dashboards.update'),
	},
	firedAlerts: {
		delete: op('firedAlerts.delete'),
		get: op('firedAlerts.get'),
		list: op('firedAlerts.list'),
	},
	indexVolumes: {
		get: op('indexVolumes.get'),
		list: op('indexVolumes.list'),
	},
	indexes: {
		create: op('indexes.create'),
		delete: op('indexes.delete'),
		get: op('indexes.get'),
		list: op('indexes.list'),
		update: op('indexes.update'),
	},
	jobs: {
		control: op('jobs.control'),
		create: op('jobs.create'),
		delete: op('jobs.delete'),
		get: op('jobs.get'),
		getSummary: op('jobs.getSummary'),
		getTimeline: op('jobs.getTimeline'),
		list: op('jobs.list'),
		listEvents: op('jobs.listEvents'),
		listResults: op('jobs.listResults'),
		previewResults: op('jobs.previewResults'),
	},
	savedSearches: {
		create: op('savedSearches.create'),
		delete: op('savedSearches.delete'),
		dispatch: op('savedSearches.dispatch'),
		get: op('savedSearches.get'),
		list: op('savedSearches.list'),
		listHistory: op('savedSearches.listHistory'),
		update: op('savedSearches.update'),
	},
	searchCommands: {
		get: op('searchCommands.get'),
		list: op('searchCommands.list'),
	},
	server: {
		getInfo: op('server.getInfo'),
	},
} as const;

export const splunkEndpointSchemas = {
	'apps.create': splunkSchemaEntry('apps.create'),
	'apps.delete': splunkSchemaEntry('apps.delete'),
	'apps.get': splunkSchemaEntry('apps.get'),
	'apps.list': splunkSchemaEntry('apps.list'),
	'apps.update': splunkSchemaEntry('apps.update'),
	'dashboards.create': splunkSchemaEntry('dashboards.create'),
	'dashboards.delete': splunkSchemaEntry('dashboards.delete'),
	'dashboards.get': splunkSchemaEntry('dashboards.get'),
	'dashboards.list': splunkSchemaEntry('dashboards.list'),
	'dashboards.update': splunkSchemaEntry('dashboards.update'),
	'firedAlerts.delete': splunkSchemaEntry('firedAlerts.delete'),
	'firedAlerts.get': splunkSchemaEntry('firedAlerts.get'),
	'firedAlerts.list': splunkSchemaEntry('firedAlerts.list'),
	'indexVolumes.get': splunkSchemaEntry('indexVolumes.get'),
	'indexVolumes.list': splunkSchemaEntry('indexVolumes.list'),
	'indexes.create': splunkSchemaEntry('indexes.create'),
	'indexes.delete': splunkSchemaEntry('indexes.delete'),
	'indexes.get': splunkSchemaEntry('indexes.get'),
	'indexes.list': splunkSchemaEntry('indexes.list'),
	'indexes.update': splunkSchemaEntry('indexes.update'),
	'jobs.control': splunkSchemaEntry('jobs.control'),
	'jobs.create': splunkSchemaEntry('jobs.create'),
	'jobs.delete': splunkSchemaEntry('jobs.delete'),
	'jobs.get': splunkSchemaEntry('jobs.get'),
	'jobs.getSummary': splunkSchemaEntry('jobs.getSummary'),
	'jobs.getTimeline': splunkSchemaEntry('jobs.getTimeline'),
	'jobs.list': splunkSchemaEntry('jobs.list'),
	'jobs.listEvents': splunkSchemaEntry('jobs.listEvents'),
	'jobs.listResults': splunkSchemaEntry('jobs.listResults'),
	'jobs.previewResults': splunkSchemaEntry('jobs.previewResults'),
	'savedSearches.create': splunkSchemaEntry('savedSearches.create'),
	'savedSearches.delete': splunkSchemaEntry('savedSearches.delete'),
	'savedSearches.dispatch': splunkSchemaEntry('savedSearches.dispatch'),
	'savedSearches.get': splunkSchemaEntry('savedSearches.get'),
	'savedSearches.list': splunkSchemaEntry('savedSearches.list'),
	'savedSearches.listHistory': splunkSchemaEntry('savedSearches.listHistory'),
	'savedSearches.update': splunkSchemaEntry('savedSearches.update'),
	'searchCommands.get': splunkSchemaEntry('searchCommands.get'),
	'searchCommands.list': splunkSchemaEntry('searchCommands.list'),
	'server.getInfo': splunkSchemaEntry('server.getInfo'),
} satisfies RequiredPluginEndpointSchemas<typeof splunkEndpointsNested>;

export const splunkEndpointMeta = {
	'apps.create': {
		riskLevel: 'destructive',
		description: 'Create a resource in installed apps.',
	},
	'apps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one of the installed apps.',
	},
	'apps.get': {
		riskLevel: 'read',
		description: 'Retrieve one of the installed apps.',
	},
	'apps.list': {
		riskLevel: 'read',
		description: 'List installed apps (GET /services/apps/local).',
	},
	'apps.update': {
		riskLevel: 'destructive',
		description: 'Update one of the installed apps.',
	},
	'dashboards.create': {
		riskLevel: 'write',
		description: 'Create a resource in dashboard definitions.',
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one of the dashboard definitions.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Retrieve one of the dashboard definitions.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description: 'List dashboard definitions.',
	},
	'dashboards.update': {
		riskLevel: 'write',
		description: 'Update one of the dashboard definitions.',
	},
	'firedAlerts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a fired alert.',
	},
	'firedAlerts.get': {
		riskLevel: 'read',
		description: 'Retrieve a named fired alert.',
	},
	'firedAlerts.list': {
		riskLevel: 'read',
		description: 'List fired alerts (GET /services/alerts/fired_alerts).',
	},
	'indexVolumes.get': {
		riskLevel: 'read',
		description: 'Retrieve a storage volume.',
	},
	'indexVolumes.list': {
		riskLevel: 'read',
		description: 'List storage volumes for indexes.',
	},
	'indexes.create': {
		riskLevel: 'destructive',
		description: 'Create a resource in data indexes.',
	},
	'indexes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one of the data indexes.',
	},
	'indexes.get': {
		riskLevel: 'read',
		description: 'Retrieve one of the data indexes.',
	},
	'indexes.list': {
		riskLevel: 'read',
		description: 'List data indexes (GET /services/data/indexes).',
	},
	'indexes.update': {
		riskLevel: 'destructive',
		description: 'Update one of the data indexes.',
	},
	'jobs.control': {
		riskLevel: 'destructive',
		description: 'Control a search job.',
	},
	'jobs.create': {
		riskLevel: 'destructive',
		description: 'Run a search job using SPL.',
	},
	'jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the search job.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Read the status of a search job.',
	},
	'jobs.getSummary': {
		riskLevel: 'read',
		description: 'Read search field summary.',
	},
	'jobs.getTimeline': {
		riskLevel: 'read',
		description: 'Read search timeline buckets.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'List search jobs (GET /services/search/jobs).',
	},
	'jobs.listEvents': {
		riskLevel: 'read',
		description: 'Read events matched by the search.',
	},
	'jobs.listResults': {
		riskLevel: 'read',
		description:
			'Read search results (GET /services/search/v2/jobs/{search_id}/results).',
	},
	'jobs.previewResults': {
		riskLevel: 'read',
		description: 'Read preview results while the job runs.',
	},
	'savedSearches.create': {
		riskLevel: 'destructive',
		description: 'Create a resource in saved searches.',
	},
	'savedSearches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one of the saved searches.',
	},
	'savedSearches.dispatch': {
		riskLevel: 'destructive',
		description: 'Dispatch a saved search.',
	},
	'savedSearches.get': {
		riskLevel: 'read',
		description: 'Retrieve one of the saved searches.',
	},
	'savedSearches.list': {
		riskLevel: 'read',
		description:
			'List saved searches (GET /servicesNS/{owner}/{app}/saved/searches).',
	},
	'savedSearches.listHistory': {
		riskLevel: 'read',
		description: 'List runs of a saved search.',
	},
	'savedSearches.update': {
		riskLevel: 'destructive',
		description: 'Update one of the saved searches.',
	},
	'searchCommands.get': {
		riskLevel: 'read',
		description: 'Retrieve a search command.',
	},
	'searchCommands.list': {
		riskLevel: 'read',
		description: 'List search commands.',
	},
	'server.getInfo': {
		riskLevel: 'read',
		description: 'Read Splunk server information.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof splunkEndpointsNested>;
