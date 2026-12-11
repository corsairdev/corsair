// Generated with endpoints/operation-types.ts from Honeycomb's OpenAPI spec:
// one entry per operation in honeycomb-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { honeycombSchemaEntry } from './openapi-schema';
import { createHoneycombOperation as op } from './operations';

export const honeycombEndpointsNested = {
	apiKeys: {
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		get: op('apiKeys.get'),
		list: op('apiKeys.list'),
		update: op('apiKeys.update'),
	},
	auth: {
		get: op('auth.get'),
		getManagement: op('auth.getManagement'),
	},
	boards: {
		create: op('boards.create'),
		delete: op('boards.delete'),
		get: op('boards.get'),
		list: op('boards.list'),
		replace: op('boards.replace'),
		views: {
			create: op('boards.views.create'),
			delete: op('boards.views.delete'),
			get: op('boards.views.get'),
			list: op('boards.views.list'),
			replace: op('boards.views.replace'),
		},
	},
	burnAlerts: {
		create: op('burnAlerts.create'),
		delete: op('burnAlerts.delete'),
		get: op('burnAlerts.get'),
		list: op('burnAlerts.list'),
		replace: op('burnAlerts.replace'),
	},
	columns: {
		create: op('columns.create'),
		delete: op('columns.delete'),
		get: op('columns.get'),
		list: op('columns.list'),
		replace: op('columns.replace'),
	},
	datasetDefinitions: {
		list: op('datasetDefinitions.list'),
		update: op('datasetDefinitions.update'),
	},
	datasets: {
		create: op('datasets.create'),
		delete: op('datasets.delete'),
		get: op('datasets.get'),
		list: op('datasets.list'),
		replace: op('datasets.replace'),
	},
	derivedColumns: {
		create: op('derivedColumns.create'),
		delete: op('derivedColumns.delete'),
		get: op('derivedColumns.get'),
		list: op('derivedColumns.list'),
		replace: op('derivedColumns.replace'),
	},
	environments: {
		create: op('environments.create'),
		datasets: {
			get: op('environments.datasets.get'),
			list: op('environments.datasets.list'),
			update: op('environments.datasets.update'),
		},
		delete: op('environments.delete'),
		get: op('environments.get'),
		list: op('environments.list'),
		update: op('environments.update'),
	},
	events: {
		create: op('events.create'),
		createMany: op('events.createMany'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		relationshipsDatasets: {
			create: op('groups.relationshipsDatasets.create'),
			deleteMany: op('groups.relationshipsDatasets.deleteMany'),
			list: op('groups.relationshipsDatasets.list'),
		},
		relationshipsEnvironments: {
			create: op('groups.relationshipsEnvironments.create'),
			deleteMany: op('groups.relationshipsEnvironments.deleteMany'),
			list: op('groups.relationshipsEnvironments.list'),
		},
		relationshipsMembers: {
			create: op('groups.relationshipsMembers.create'),
			deleteMany: op('groups.relationshipsMembers.deleteMany'),
			list: op('groups.relationshipsMembers.list'),
			update: op('groups.relationshipsMembers.update'),
		},
		update: op('groups.update'),
	},
	maps: {
		dependenciesRequests: {
			create: op('maps.dependenciesRequests.create'),
			get: op('maps.dependenciesRequests.get'),
		},
	},
	markerSettings: {
		create: op('markerSettings.create'),
		delete: op('markerSettings.delete'),
		get: op('markerSettings.get'),
		replace: op('markerSettings.replace'),
	},
	markers: {
		create: op('markers.create'),
		delete: op('markers.delete'),
		list: op('markers.list'),
		replace: op('markers.replace'),
	},
	queries: {
		create: op('queries.create'),
		get: op('queries.get'),
	},
	queryAnnotations: {
		create: op('queryAnnotations.create'),
		delete: op('queryAnnotations.delete'),
		get: op('queryAnnotations.get'),
		list: op('queryAnnotations.list'),
		replace: op('queryAnnotations.replace'),
	},
	queryResults: {
		create: op('queryResults.create'),
		get: op('queryResults.get'),
	},
	recipients: {
		create: op('recipients.create'),
		delete: op('recipients.delete'),
		get: op('recipients.get'),
		list: op('recipients.list'),
		replace: op('recipients.replace'),
		triggers: {
			get: op('recipients.triggers.get'),
		},
	},
	reporting: {
		slosHistorical: {
			create: op('reporting.slosHistorical.create'),
		},
	},
	signals: {
		get: op('signals.get'),
		historicalAnomalies: {
			list: op('signals.historicalAnomalies.list'),
		},
		list: op('signals.list'),
		recipientAssignments: {
			create: op('signals.recipientAssignments.create'),
		},
		replace: op('signals.replace'),
	},
	slos: {
		counts: {
			get: op('slos.counts.get'),
		},
		countsHistory: {
			get: op('slos.countsHistory.get'),
		},
		create: op('slos.create'),
		delete: op('slos.delete'),
		get: op('slos.get'),
		list: op('slos.list'),
		replace: op('slos.replace'),
		resets: {
			create: op('slos.resets.create'),
			list: op('slos.resets.list'),
		},
	},
	triggers: {
		create: op('triggers.create'),
		delete: op('triggers.delete'),
		get: op('triggers.get'),
		list: op('triggers.list'),
		replace: op('triggers.replace'),
	},
	users: {
		list: op('users.list'),
	},
} as const;

export const honeycombEndpointSchemas = {
	'apiKeys.create': honeycombSchemaEntry('apiKeys.create'),
	'apiKeys.delete': honeycombSchemaEntry('apiKeys.delete'),
	'apiKeys.get': honeycombSchemaEntry('apiKeys.get'),
	'apiKeys.list': honeycombSchemaEntry('apiKeys.list'),
	'apiKeys.update': honeycombSchemaEntry('apiKeys.update'),
	'auth.get': honeycombSchemaEntry('auth.get'),
	'auth.getManagement': honeycombSchemaEntry('auth.getManagement'),
	'boards.create': honeycombSchemaEntry('boards.create'),
	'boards.delete': honeycombSchemaEntry('boards.delete'),
	'boards.get': honeycombSchemaEntry('boards.get'),
	'boards.list': honeycombSchemaEntry('boards.list'),
	'boards.replace': honeycombSchemaEntry('boards.replace'),
	'boards.views.create': honeycombSchemaEntry('boards.views.create'),
	'boards.views.delete': honeycombSchemaEntry('boards.views.delete'),
	'boards.views.get': honeycombSchemaEntry('boards.views.get'),
	'boards.views.list': honeycombSchemaEntry('boards.views.list'),
	'boards.views.replace': honeycombSchemaEntry('boards.views.replace'),
	'burnAlerts.create': honeycombSchemaEntry('burnAlerts.create'),
	'burnAlerts.delete': honeycombSchemaEntry('burnAlerts.delete'),
	'burnAlerts.get': honeycombSchemaEntry('burnAlerts.get'),
	'burnAlerts.list': honeycombSchemaEntry('burnAlerts.list'),
	'burnAlerts.replace': honeycombSchemaEntry('burnAlerts.replace'),
	'columns.create': honeycombSchemaEntry('columns.create'),
	'columns.delete': honeycombSchemaEntry('columns.delete'),
	'columns.get': honeycombSchemaEntry('columns.get'),
	'columns.list': honeycombSchemaEntry('columns.list'),
	'columns.replace': honeycombSchemaEntry('columns.replace'),
	'datasetDefinitions.list': honeycombSchemaEntry('datasetDefinitions.list'),
	'datasetDefinitions.update': honeycombSchemaEntry(
		'datasetDefinitions.update',
	),
	'datasets.create': honeycombSchemaEntry('datasets.create'),
	'datasets.delete': honeycombSchemaEntry('datasets.delete'),
	'datasets.get': honeycombSchemaEntry('datasets.get'),
	'datasets.list': honeycombSchemaEntry('datasets.list'),
	'datasets.replace': honeycombSchemaEntry('datasets.replace'),
	'derivedColumns.create': honeycombSchemaEntry('derivedColumns.create'),
	'derivedColumns.delete': honeycombSchemaEntry('derivedColumns.delete'),
	'derivedColumns.get': honeycombSchemaEntry('derivedColumns.get'),
	'derivedColumns.list': honeycombSchemaEntry('derivedColumns.list'),
	'derivedColumns.replace': honeycombSchemaEntry('derivedColumns.replace'),
	'environments.create': honeycombSchemaEntry('environments.create'),
	'environments.datasets.get': honeycombSchemaEntry(
		'environments.datasets.get',
	),
	'environments.datasets.list': honeycombSchemaEntry(
		'environments.datasets.list',
	),
	'environments.datasets.update': honeycombSchemaEntry(
		'environments.datasets.update',
	),
	'environments.delete': honeycombSchemaEntry('environments.delete'),
	'environments.get': honeycombSchemaEntry('environments.get'),
	'environments.list': honeycombSchemaEntry('environments.list'),
	'environments.update': honeycombSchemaEntry('environments.update'),
	'events.create': honeycombSchemaEntry('events.create'),
	'events.createMany': honeycombSchemaEntry('events.createMany'),
	'groups.create': honeycombSchemaEntry('groups.create'),
	'groups.delete': honeycombSchemaEntry('groups.delete'),
	'groups.get': honeycombSchemaEntry('groups.get'),
	'groups.list': honeycombSchemaEntry('groups.list'),
	'groups.relationshipsDatasets.create': honeycombSchemaEntry(
		'groups.relationshipsDatasets.create',
	),
	'groups.relationshipsDatasets.deleteMany': honeycombSchemaEntry(
		'groups.relationshipsDatasets.deleteMany',
	),
	'groups.relationshipsDatasets.list': honeycombSchemaEntry(
		'groups.relationshipsDatasets.list',
	),
	'groups.relationshipsEnvironments.create': honeycombSchemaEntry(
		'groups.relationshipsEnvironments.create',
	),
	'groups.relationshipsEnvironments.deleteMany': honeycombSchemaEntry(
		'groups.relationshipsEnvironments.deleteMany',
	),
	'groups.relationshipsEnvironments.list': honeycombSchemaEntry(
		'groups.relationshipsEnvironments.list',
	),
	'groups.relationshipsMembers.create': honeycombSchemaEntry(
		'groups.relationshipsMembers.create',
	),
	'groups.relationshipsMembers.deleteMany': honeycombSchemaEntry(
		'groups.relationshipsMembers.deleteMany',
	),
	'groups.relationshipsMembers.list': honeycombSchemaEntry(
		'groups.relationshipsMembers.list',
	),
	'groups.relationshipsMembers.update': honeycombSchemaEntry(
		'groups.relationshipsMembers.update',
	),
	'groups.update': honeycombSchemaEntry('groups.update'),
	'maps.dependenciesRequests.create': honeycombSchemaEntry(
		'maps.dependenciesRequests.create',
	),
	'maps.dependenciesRequests.get': honeycombSchemaEntry(
		'maps.dependenciesRequests.get',
	),
	'markerSettings.create': honeycombSchemaEntry('markerSettings.create'),
	'markerSettings.delete': honeycombSchemaEntry('markerSettings.delete'),
	'markerSettings.get': honeycombSchemaEntry('markerSettings.get'),
	'markerSettings.replace': honeycombSchemaEntry('markerSettings.replace'),
	'markers.create': honeycombSchemaEntry('markers.create'),
	'markers.delete': honeycombSchemaEntry('markers.delete'),
	'markers.list': honeycombSchemaEntry('markers.list'),
	'markers.replace': honeycombSchemaEntry('markers.replace'),
	'queries.create': honeycombSchemaEntry('queries.create'),
	'queries.get': honeycombSchemaEntry('queries.get'),
	'queryAnnotations.create': honeycombSchemaEntry('queryAnnotations.create'),
	'queryAnnotations.delete': honeycombSchemaEntry('queryAnnotations.delete'),
	'queryAnnotations.get': honeycombSchemaEntry('queryAnnotations.get'),
	'queryAnnotations.list': honeycombSchemaEntry('queryAnnotations.list'),
	'queryAnnotations.replace': honeycombSchemaEntry('queryAnnotations.replace'),
	'queryResults.create': honeycombSchemaEntry('queryResults.create'),
	'queryResults.get': honeycombSchemaEntry('queryResults.get'),
	'recipients.create': honeycombSchemaEntry('recipients.create'),
	'recipients.delete': honeycombSchemaEntry('recipients.delete'),
	'recipients.get': honeycombSchemaEntry('recipients.get'),
	'recipients.list': honeycombSchemaEntry('recipients.list'),
	'recipients.replace': honeycombSchemaEntry('recipients.replace'),
	'recipients.triggers.get': honeycombSchemaEntry('recipients.triggers.get'),
	'reporting.slosHistorical.create': honeycombSchemaEntry(
		'reporting.slosHistorical.create',
	),
	'signals.get': honeycombSchemaEntry('signals.get'),
	'signals.historicalAnomalies.list': honeycombSchemaEntry(
		'signals.historicalAnomalies.list',
	),
	'signals.list': honeycombSchemaEntry('signals.list'),
	'signals.recipientAssignments.create': honeycombSchemaEntry(
		'signals.recipientAssignments.create',
	),
	'signals.replace': honeycombSchemaEntry('signals.replace'),
	'slos.counts.get': honeycombSchemaEntry('slos.counts.get'),
	'slos.countsHistory.get': honeycombSchemaEntry('slos.countsHistory.get'),
	'slos.create': honeycombSchemaEntry('slos.create'),
	'slos.delete': honeycombSchemaEntry('slos.delete'),
	'slos.get': honeycombSchemaEntry('slos.get'),
	'slos.list': honeycombSchemaEntry('slos.list'),
	'slos.replace': honeycombSchemaEntry('slos.replace'),
	'slos.resets.create': honeycombSchemaEntry('slos.resets.create'),
	'slos.resets.list': honeycombSchemaEntry('slos.resets.list'),
	'triggers.create': honeycombSchemaEntry('triggers.create'),
	'triggers.delete': honeycombSchemaEntry('triggers.delete'),
	'triggers.get': honeycombSchemaEntry('triggers.get'),
	'triggers.list': honeycombSchemaEntry('triggers.list'),
	'triggers.replace': honeycombSchemaEntry('triggers.replace'),
	'users.list': honeycombSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof honeycombEndpointsNested>;

export const honeycombEndpointMeta = {
	'apiKeys.create': {
		riskLevel: 'destructive',
		description: 'Create an API Key (POST /2/teams/{teamSlug}/api-keys).',
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an API Key (DELETE /2/teams/{teamSlug}/api-keys/{ID}).',
	},
	'apiKeys.get': {
		riskLevel: 'read',
		description: 'Get an API Key (GET /2/teams/{teamSlug}/api-keys/{ID}).',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description: 'List all API Keys (GET /2/teams/{teamSlug}/api-keys).',
	},
	'apiKeys.update': {
		riskLevel: 'destructive',
		description: 'Update an API Key (PATCH /2/teams/{teamSlug}/api-keys/{ID}).',
	},
	'auth.get': {
		riskLevel: 'read',
		description: 'List Authorizations (GET /1/auth).',
	},
	'auth.getManagement': {
		riskLevel: 'read',
		description: 'List Authorizations V2.',
	},
	'boards.create': {
		riskLevel: 'write',
		description: 'Create a Board (POST /1/boards).',
	},
	'boards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Board (DELETE /1/boards/{boardId}).',
	},
	'boards.get': {
		riskLevel: 'read',
		description: 'Get a Board (GET /1/boards/{boardId}).',
	},
	'boards.list': {
		riskLevel: 'read',
		description: 'List All Boards (GET /1/boards).',
	},
	'boards.replace': {
		riskLevel: 'write',
		description: 'Update a Board (PUT /1/boards/{boardId}).',
	},
	'boards.views.create': {
		riskLevel: 'write',
		description: 'Create a Board View (POST /1/boards/{boardId}/views).',
	},
	'boards.views.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Board View (DELETE /1/boards/{boardId}/views/{viewId}).',
	},
	'boards.views.get': {
		riskLevel: 'read',
		description: 'Get a Board View (GET /1/boards/{boardId}/views/{viewId}).',
	},
	'boards.views.list': {
		riskLevel: 'read',
		description: 'List Board Views (GET /1/boards/{boardId}/views).',
	},
	'boards.views.replace': {
		riskLevel: 'write',
		description:
			'Update a Board View (PUT /1/boards/{boardId}/views/{viewId}).',
	},
	'burnAlerts.create': {
		riskLevel: 'write',
		description: 'Create a Burn Alert (POST /1/burn_alerts/{datasetSlug}).',
	},
	'burnAlerts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Burn Alert (DELETE /1/burn_alerts/{datasetSlug}/{burnAlertId}).',
	},
	'burnAlerts.get': {
		riskLevel: 'read',
		description:
			'Get a Burn Alert (GET /1/burn_alerts/{datasetSlug}/{burnAlertId}).',
	},
	'burnAlerts.list': {
		riskLevel: 'read',
		description: 'List All Burn Alerts for an SLO.',
	},
	'burnAlerts.replace': {
		riskLevel: 'write',
		description:
			'Update a Burn Alert (PUT /1/burn_alerts/{datasetSlug}/{burnAlertId}).',
	},
	'columns.create': {
		riskLevel: 'write',
		description: 'Create a Column (POST /1/columns/{datasetSlug}).',
	},
	'columns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Column (DELETE /1/columns/{datasetSlug}/{columnId}).',
	},
	'columns.get': {
		riskLevel: 'read',
		description: 'Get a Column (GET /1/columns/{datasetSlug}/{columnId}).',
	},
	'columns.list': {
		riskLevel: 'read',
		description: 'List all Columns (GET /1/columns/{datasetSlug}).',
	},
	'columns.replace': {
		riskLevel: 'write',
		description: 'Update a Column (PUT /1/columns/{datasetSlug}/{columnId}).',
	},
	'datasetDefinitions.list': {
		riskLevel: 'read',
		description: 'Get all Dataset Definitions.',
	},
	'datasetDefinitions.update': {
		riskLevel: 'write',
		description: 'Set or Update Dataset Definitions.',
	},
	'datasets.create': {
		riskLevel: 'write',
		description: 'Create a Dataset (POST /1/datasets).',
	},
	'datasets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Dataset (DELETE /1/datasets/{datasetSlug}).',
	},
	'datasets.get': {
		riskLevel: 'read',
		description: 'Get a Dataset (GET /1/datasets/{datasetSlug}).',
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'List All Datasets (GET /1/datasets).',
	},
	'datasets.replace': {
		riskLevel: 'write',
		description: 'Update a Dataset (PUT /1/datasets/{datasetSlug}).',
	},
	'derivedColumns.create': {
		riskLevel: 'write',
		description: 'Create a Calculated Field.',
	},
	'derivedColumns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Calculated Field.',
	},
	'derivedColumns.get': {
		riskLevel: 'read',
		description: 'Get a Calculated Field.',
	},
	'derivedColumns.list': {
		riskLevel: 'read',
		description: 'List all Calculated Fields.',
	},
	'derivedColumns.replace': {
		riskLevel: 'write',
		description: 'Update a Calculated Field.',
	},
	'environments.create': {
		riskLevel: 'write',
		description: 'Create an Environment.',
	},
	'environments.datasets.get': {
		riskLevel: 'read',
		description:
			'Get a Dataset (GET /2/teams/{teamSlug}/environments/{environmentID}/datasets/{ID}).',
	},
	'environments.datasets.list': {
		riskLevel: 'read',
		description: 'List all Datasets in an Environment.',
	},
	'environments.datasets.update': {
		riskLevel: 'write',
		description:
			'Update a Dataset (PATCH /2/teams/{teamSlug}/environments/{environmentID}/datasets/{ID}).',
	},
	'environments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Environment.',
	},
	'environments.get': {
		riskLevel: 'read',
		description:
			'Get an Environment (GET /2/teams/{teamSlug}/environments/{ID}).',
	},
	'environments.list': {
		riskLevel: 'read',
		description: 'List all Environments.',
	},
	'environments.update': {
		riskLevel: 'write',
		description: 'Update an Environment.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description: 'Create an Event (POST /1/events/{datasetSlug}).',
	},
	'events.createMany': {
		riskLevel: 'destructive',
		description: 'Create Events (POST /1/batch/{datasetSlug}).',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create a Group (POST /2/teams/{teamSlug}/groups).',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Group (DELETE /2/teams/{teamSlug}/groups/{ID}).',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get a Group (GET /2/teams/{teamSlug}/groups/{ID}).',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List all Groups (GET /2/teams/{teamSlug}/groups).',
	},
	'groups.relationshipsDatasets.create': {
		riskLevel: 'write',
		description: 'Grant a Group access to datasets.',
	},
	'groups.relationshipsDatasets.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Revoke a Group's access to datasets.",
	},
	'groups.relationshipsDatasets.list': {
		riskLevel: 'read',
		description: "List a Group's dataset access.",
	},
	'groups.relationshipsEnvironments.create': {
		riskLevel: 'write',
		description: 'Grant a Group access to Environments.',
	},
	'groups.relationshipsEnvironments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Revoke a Group's access to Environments.",
	},
	'groups.relationshipsEnvironments.list': {
		riskLevel: 'read',
		description: "List a Group's Environment access.",
	},
	'groups.relationshipsMembers.create': {
		riskLevel: 'write',
		description: 'Add members to a Group.',
	},
	'groups.relationshipsMembers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove members from a Group.',
	},
	'groups.relationshipsMembers.list': {
		riskLevel: 'read',
		description: "List a Group's members.",
	},
	'groups.relationshipsMembers.update': {
		riskLevel: 'write',
		description: "Replace a Group's members.",
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Update a Group (PATCH /2/teams/{teamSlug}/groups/{ID}).',
	},
	'maps.dependenciesRequests.create': {
		riskLevel: 'write',
		description: 'Create a Map Dependency Request.',
	},
	'maps.dependenciesRequests.get': {
		riskLevel: 'read',
		description: 'Get Map Dependencies.',
	},
	'markerSettings.create': {
		riskLevel: 'write',
		description: 'Create a Marker Setting.',
	},
	'markerSettings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Marker Setting.',
	},
	'markerSettings.get': {
		riskLevel: 'read',
		description: 'Get a Marker Setting.',
	},
	'markerSettings.replace': {
		riskLevel: 'write',
		description: 'Update a Marker Setting.',
	},
	'markers.create': {
		riskLevel: 'write',
		description: 'Create a Marker (POST /1/markers/{datasetSlug}).',
	},
	'markers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Marker (DELETE /1/markers/{datasetSlug}/{markerId}).',
	},
	'markers.list': {
		riskLevel: 'read',
		description: 'List All Markers (GET /1/markers/{datasetSlug}).',
	},
	'markers.replace': {
		riskLevel: 'write',
		description: 'Update a Marker (PUT /1/markers/{datasetSlug}/{markerId}).',
	},
	'queries.create': {
		riskLevel: 'write',
		description: 'Create a Query (POST /1/queries/{datasetSlug}).',
	},
	'queries.get': {
		riskLevel: 'read',
		description: 'Get a Query (GET /1/queries/{datasetSlug}/{queryId}).',
	},
	'queryAnnotations.create': {
		riskLevel: 'write',
		description: 'Create a Query Annotation.',
	},
	'queryAnnotations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Query Annotation.',
	},
	'queryAnnotations.get': {
		riskLevel: 'read',
		description: 'Get a Query Annotation.',
	},
	'queryAnnotations.list': {
		riskLevel: 'read',
		description: 'List Query Annotations.',
	},
	'queryAnnotations.replace': {
		riskLevel: 'write',
		description: 'Update a Query Annotation.',
	},
	'queryResults.create': {
		riskLevel: 'read',
		description: 'Create a Query Result.',
	},
	'queryResults.get': {
		riskLevel: 'read',
		description:
			'Get Query Result (GET /1/query_results/{datasetSlug}/{queryResultId}).',
	},
	'recipients.create': {
		riskLevel: 'destructive',
		description: 'Create a Recipient (POST /1/recipients).',
	},
	'recipients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Recipient (DELETE /1/recipients/{recipientId}).',
	},
	'recipients.get': {
		riskLevel: 'read',
		description: 'Get a single Recipient.',
	},
	'recipients.list': {
		riskLevel: 'read',
		description: 'List all Recipients (GET /1/recipients).',
	},
	'recipients.replace': {
		riskLevel: 'destructive',
		description: 'Update a Recipient (PUT /1/recipients/{recipientId}).',
	},
	'recipients.triggers.get': {
		riskLevel: 'read',
		description: 'Get Triggers Associated with a Recipient.',
	},
	'reporting.slosHistorical.create': {
		riskLevel: 'read',
		description: 'Get SLO History (POST /1/reporting/slos/historical).',
	},
	'signals.get': {
		riskLevel: 'read',
		description: 'Get a Signal (GET /1/signals/{signalId}).',
	},
	'signals.historicalAnomalies.list': {
		riskLevel: 'read',
		description: 'List Historical Anomalies.',
	},
	'signals.list': {
		riskLevel: 'read',
		description: 'List All Signals (GET /1/signals).',
	},
	'signals.recipientAssignments.create': {
		riskLevel: 'write',
		description: 'Assign Recipients in Bulk.',
	},
	'signals.replace': {
		riskLevel: 'write',
		description: 'Update a Signal (PUT /1/signals/{signalId}).',
	},
	'slos.counts.get': {
		riskLevel: 'read',
		description: 'Get SLO Realtime Counts.',
	},
	'slos.countsHistory.get': {
		riskLevel: 'read',
		description: 'Get SLO Hourly Counts History.',
	},
	'slos.create': {
		riskLevel: 'write',
		description: 'Create an SLO (POST /1/slos/{datasetSlug}).',
	},
	'slos.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SLO (DELETE /1/slos/{datasetSlug}/{sloId}).',
	},
	'slos.get': {
		riskLevel: 'read',
		description: 'Get an SLO (GET /1/slos/{datasetSlug}/{sloId}).',
	},
	'slos.list': {
		riskLevel: 'read',
		description: 'Get all SLOs (GET /1/slos/{datasetSlug}).',
	},
	'slos.replace': {
		riskLevel: 'write',
		description: 'Update an SLO (PUT /1/slos/{datasetSlug}/{sloId}).',
	},
	'slos.resets.create': {
		riskLevel: 'destructive',
		description: "Reset an SLO's Budget.",
	},
	'slos.resets.list': {
		riskLevel: 'read',
		description: 'List SLO Budget Resets.',
	},
	'triggers.create': {
		riskLevel: 'write',
		description: 'Create a Trigger (POST /1/triggers/{datasetSlug}).',
	},
	'triggers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Trigger (DELETE /1/triggers/{datasetSlug}/{triggerId}).',
	},
	'triggers.get': {
		riskLevel: 'read',
		description: 'Get a Trigger (GET /1/triggers/{datasetSlug}/{triggerId}).',
	},
	'triggers.list': {
		riskLevel: 'read',
		description: 'List All Triggers (GET /1/triggers/{datasetSlug}).',
	},
	'triggers.replace': {
		riskLevel: 'write',
		description:
			'Update a Trigger (PUT /1/triggers/{datasetSlug}/{triggerId}).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List all Users (GET /2/teams/{teamSlug}/users).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof honeycombEndpointsNested
>;
