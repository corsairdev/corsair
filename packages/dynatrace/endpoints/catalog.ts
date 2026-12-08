// Generated with endpoints/operation-types.ts from Dynatrace's OpenAPI spec:
// one entry per operation in dynatrace-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dynatraceSchemaEntry } from './openapi-schema';
import { createDynatraceOperation as op } from './operations';

export const dynatraceEndpointsNested = {
	entities: {
		createCustom: op('entities.createCustom'),
		get: op('entities.get'),
		list: op('entities.list'),
	},
	entityTypes: {
		get: op('entityTypes.get'),
		list: op('entityTypes.list'),
	},
	eventProperties: {
		get: op('eventProperties.get'),
		list: op('eventProperties.list'),
	},
	eventTypes: {
		get: op('eventTypes.get'),
		list: op('eventTypes.list'),
	},
	events: {
		get: op('events.get'),
		ingest: op('events.ingest'),
		list: op('events.list'),
	},
	logs: {
		aggregate: op('logs.aggregate'),
		export: op('logs.export'),
		ingest: op('logs.ingest'),
		search: op('logs.search'),
	},
	metrics: {
		delete: op('metrics.delete'),
		deleteMany: op('metrics.deleteMany'),
		get: op('metrics.get'),
		ingest: op('metrics.ingest'),
		list: op('metrics.list'),
		query: op('metrics.query'),
	},
	networkZones: {
		delete: op('networkZones.delete'),
		get: op('networkZones.get'),
		getSettings: op('networkZones.getSettings'),
		list: op('networkZones.list'),
		replace: op('networkZones.replace'),
		updateSettings: op('networkZones.updateSettings'),
	},
	problems: {
		close: op('problems.close'),
		comments: {
			create: op('problems.comments.create'),
			delete: op('problems.comments.delete'),
			get: op('problems.comments.get'),
			list: op('problems.comments.list'),
			replace: op('problems.comments.replace'),
		},
		get: op('problems.get'),
		list: op('problems.list'),
	},
	settings: {
		listEffectiveValues: op('settings.listEffectiveValues'),
		objects: {
			create: op('settings.objects.create'),
			delete: op('settings.objects.delete'),
			get: op('settings.objects.get'),
			list: op('settings.objects.list'),
			replace: op('settings.objects.replace'),
		},
		schemas: {
			get: op('settings.schemas.get'),
			list: op('settings.schemas.list'),
		},
	},
	tags: {
		create: op('tags.create'),
		deleteMany: op('tags.deleteMany'),
		list: op('tags.list'),
	},
} as const;

export const dynatraceEndpointSchemas = {
	'entities.createCustom': dynatraceSchemaEntry('entities.createCustom'),
	'entities.get': dynatraceSchemaEntry('entities.get'),
	'entities.list': dynatraceSchemaEntry('entities.list'),
	'entityTypes.get': dynatraceSchemaEntry('entityTypes.get'),
	'entityTypes.list': dynatraceSchemaEntry('entityTypes.list'),
	'eventProperties.get': dynatraceSchemaEntry('eventProperties.get'),
	'eventProperties.list': dynatraceSchemaEntry('eventProperties.list'),
	'eventTypes.get': dynatraceSchemaEntry('eventTypes.get'),
	'eventTypes.list': dynatraceSchemaEntry('eventTypes.list'),
	'events.get': dynatraceSchemaEntry('events.get'),
	'events.ingest': dynatraceSchemaEntry('events.ingest'),
	'events.list': dynatraceSchemaEntry('events.list'),
	'logs.aggregate': dynatraceSchemaEntry('logs.aggregate'),
	'logs.export': dynatraceSchemaEntry('logs.export'),
	'logs.ingest': dynatraceSchemaEntry('logs.ingest'),
	'logs.search': dynatraceSchemaEntry('logs.search'),
	'metrics.delete': dynatraceSchemaEntry('metrics.delete'),
	'metrics.deleteMany': dynatraceSchemaEntry('metrics.deleteMany'),
	'metrics.get': dynatraceSchemaEntry('metrics.get'),
	'metrics.ingest': dynatraceSchemaEntry('metrics.ingest'),
	'metrics.list': dynatraceSchemaEntry('metrics.list'),
	'metrics.query': dynatraceSchemaEntry('metrics.query'),
	'networkZones.delete': dynatraceSchemaEntry('networkZones.delete'),
	'networkZones.get': dynatraceSchemaEntry('networkZones.get'),
	'networkZones.getSettings': dynatraceSchemaEntry('networkZones.getSettings'),
	'networkZones.list': dynatraceSchemaEntry('networkZones.list'),
	'networkZones.replace': dynatraceSchemaEntry('networkZones.replace'),
	'networkZones.updateSettings': dynatraceSchemaEntry(
		'networkZones.updateSettings',
	),
	'problems.close': dynatraceSchemaEntry('problems.close'),
	'problems.comments.create': dynatraceSchemaEntry('problems.comments.create'),
	'problems.comments.delete': dynatraceSchemaEntry('problems.comments.delete'),
	'problems.comments.get': dynatraceSchemaEntry('problems.comments.get'),
	'problems.comments.list': dynatraceSchemaEntry('problems.comments.list'),
	'problems.comments.replace': dynatraceSchemaEntry(
		'problems.comments.replace',
	),
	'problems.get': dynatraceSchemaEntry('problems.get'),
	'problems.list': dynatraceSchemaEntry('problems.list'),
	'settings.listEffectiveValues': dynatraceSchemaEntry(
		'settings.listEffectiveValues',
	),
	'settings.objects.create': dynatraceSchemaEntry('settings.objects.create'),
	'settings.objects.delete': dynatraceSchemaEntry('settings.objects.delete'),
	'settings.objects.get': dynatraceSchemaEntry('settings.objects.get'),
	'settings.objects.list': dynatraceSchemaEntry('settings.objects.list'),
	'settings.objects.replace': dynatraceSchemaEntry('settings.objects.replace'),
	'settings.schemas.get': dynatraceSchemaEntry('settings.schemas.get'),
	'settings.schemas.list': dynatraceSchemaEntry('settings.schemas.list'),
	'tags.create': dynatraceSchemaEntry('tags.create'),
	'tags.deleteMany': dynatraceSchemaEntry('tags.deleteMany'),
	'tags.list': dynatraceSchemaEntry('tags.list'),
} satisfies RequiredPluginEndpointSchemas<typeof dynatraceEndpointsNested>;

export const dynatraceEndpointMeta = {
	'entities.createCustom': {
		riskLevel: 'write',
		description: 'A custom device (POST /api/v2/entities/custom).',
	},
	'entities.get': {
		riskLevel: 'read',
		description: 'An entity (GET /api/v2/entities/{entityId}).',
	},
	'entities.list': {
		riskLevel: 'read',
		description: 'Entities list (GET /api/v2/entities).',
	},
	'entityTypes.get': {
		riskLevel: 'read',
		description: 'Entity type (GET /api/v2/entityTypes/{type}).',
	},
	'entityTypes.list': {
		riskLevel: 'read',
		description: 'All entity types (GET /api/v2/entityTypes).',
	},
	'eventProperties.get': {
		riskLevel: 'read',
		description:
			'A event property (GET /api/v2/eventProperties/{propertyKey}).',
	},
	'eventProperties.list': {
		riskLevel: 'read',
		description: 'All event properties.',
	},
	'eventTypes.get': {
		riskLevel: 'read',
		description: 'An event type (GET /api/v2/eventTypes/{eventType}).',
	},
	'eventTypes.list': {
		riskLevel: 'read',
		description: 'All event types (GET /api/v2/eventTypes).',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'An event (GET /api/v2/events/{eventId}).',
	},
	'events.ingest': {
		riskLevel: 'destructive',
		description: 'An event (POST /api/v2/events/ingest).',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List events (GET /api/v2/events).',
	},
	'logs.aggregate': {
		riskLevel: 'read',
		description: 'Aggregate logs (GET /api/v2/logs/aggregate).',
	},
	'logs.export': {
		riskLevel: 'read',
		description: 'Export logs (GET /api/v2/logs/export).',
	},
	'logs.ingest': {
		riskLevel: 'destructive',
		description: 'Ingest logs (POST /api/v2/logs/ingest).',
	},
	'logs.search': {
		riskLevel: 'read',
		description: 'Search logs (GET /api/v2/logs/search).',
	},
	'metrics.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'An ingested metric (DELETE /api/v2/metrics/{metricKey}).',
	},
	'metrics.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Ingested metrics (DELETE /api/v2/metrics).',
	},
	'metrics.get': {
		riskLevel: 'read',
		description: 'Metric descriptor (GET /api/v2/metrics/{metricKey}).',
	},
	'metrics.ingest': {
		riskLevel: 'destructive',
		description: 'Ingest data points (POST /api/v2/metrics/ingest).',
	},
	'metrics.list': {
		riskLevel: 'read',
		description: 'Metrics (GET /api/v2/metrics).',
	},
	'metrics.query': {
		riskLevel: 'read',
		description: 'Metric data points (GET /api/v2/metrics/query).',
	},
	'networkZones.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'A network zone (DELETE /api/v2/networkZones/{id}).',
	},
	'networkZones.get': {
		riskLevel: 'read',
		description: 'A network zone (GET /api/v2/networkZones/{id}).',
	},
	'networkZones.getSettings': {
		riskLevel: 'read',
		description: 'Global configuration.',
	},
	'networkZones.list': {
		riskLevel: 'read',
		description: 'All network zones (GET /api/v2/networkZones).',
	},
	'networkZones.replace': {
		riskLevel: 'write',
		description: 'A network zone (PUT /api/v2/networkZones/{id}).',
	},
	'networkZones.updateSettings': {
		riskLevel: 'write',
		description: 'Global configuration.',
	},
	'problems.close': {
		riskLevel: 'destructive',
		description: 'Close a problem (POST /api/v2/problems/{problemId}/close).',
	},
	'problems.comments.create': {
		riskLevel: 'destructive',
		description: 'A comment (POST /api/v2/problems/{problemId}/comments).',
	},
	'problems.comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'A comment (DELETE /api/v2/problems/{problemId}/comments/{commentId}).',
	},
	'problems.comments.get': {
		riskLevel: 'read',
		description:
			'A comment (GET /api/v2/problems/{problemId}/comments/{commentId}).',
	},
	'problems.comments.list': {
		riskLevel: 'read',
		description: 'All comments (GET /api/v2/problems/{problemId}/comments).',
	},
	'problems.comments.replace': {
		riskLevel: 'write',
		description:
			'A comment (PUT /api/v2/problems/{problemId}/comments/{commentId}).',
	},
	'problems.get': {
		riskLevel: 'read',
		description: 'Problems details (GET /api/v2/problems/{problemId}).',
	},
	'problems.list': {
		riskLevel: 'read',
		description: 'Problems list (GET /api/v2/problems).',
	},
	'settings.listEffectiveValues': {
		riskLevel: 'read',
		description: 'Effective values (GET /api/v2/settings/effectiveValues).',
	},
	'settings.objects.create': {
		riskLevel: 'write',
		description: 'An object (POST /api/v2/settings/objects).',
	},
	'settings.objects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'An object (DELETE /api/v2/settings/objects/{objectId}).',
	},
	'settings.objects.get': {
		riskLevel: 'read',
		description: 'An object (GET /api/v2/settings/objects/{objectId}).',
	},
	'settings.objects.list': {
		riskLevel: 'read',
		description: 'Objects (GET /api/v2/settings/objects).',
	},
	'settings.objects.replace': {
		riskLevel: 'write',
		description: 'An object (PUT /api/v2/settings/objects/{objectId}).',
	},
	'settings.schemas.get': {
		riskLevel: 'read',
		description: 'A schema (GET /api/v2/settings/schemas/{schemaId}).',
	},
	'settings.schemas.list': {
		riskLevel: 'read',
		description: 'All schemas (GET /api/v2/settings/schemas).',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Tags (POST /api/v2/tags).',
	},
	'tags.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Tags (DELETE /api/v2/tags).',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Tags (GET /api/v2/tags).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof dynatraceEndpointsNested
>;
