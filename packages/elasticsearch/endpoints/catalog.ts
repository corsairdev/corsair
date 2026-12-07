// Generated with endpoints/operation-types.ts from Elasticsearch's OpenAPI spec:
// one entry per operation in elasticsearch-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { elasticsearchSchemaEntry } from './openapi-schema';
import { createElasticsearchOperation as op } from './operations';

export const elasticsearchEndpointsNested = {
	aliases: {
		applyChanges: op('aliases.applyChanges'),
		delete: op('aliases.delete'),
		get: op('aliases.get'),
		list: op('aliases.list'),
		replace: op('aliases.replace'),
	},
	cluster: {
		getSettings: op('cluster.getSettings'),
		health: op('cluster.health'),
		indexHealth: op('cluster.indexHealth'),
		info: op('cluster.info'),
		stats: op('cluster.stats'),
		updateSettings: op('cluster.updateSettings'),
	},
	documents: {
		bulk: op('documents.bulk'),
		create: op('documents.create'),
		createWithId: op('documents.createWithId'),
		delete: op('documents.delete'),
		deleteByQuery: op('documents.deleteByQuery'),
		get: op('documents.get'),
		getMany: op('documents.getMany'),
		index: op('documents.index'),
		reindex: op('documents.reindex'),
		update: op('documents.update'),
		updateByQuery: op('documents.updateByQuery'),
	},
	indexTemplates: {
		delete: op('indexTemplates.delete'),
		get: op('indexTemplates.get'),
		list: op('indexTemplates.list'),
		replace: op('indexTemplates.replace'),
	},
	indices: {
		close: op('indices.close'),
		create: op('indices.create'),
		deleteMany: op('indices.deleteMany'),
		flush: op('indices.flush'),
		get: op('indices.get'),
		getMapping: op('indices.getMapping'),
		getSettings: op('indices.getSettings'),
		list: op('indices.list'),
		open: op('indices.open'),
		refresh: op('indices.refresh'),
		stats: op('indices.stats'),
		updateMapping: op('indices.updateMapping'),
		updateSettings: op('indices.updateSettings'),
	},
	nodes: {
		get: op('nodes.get'),
		list: op('nodes.list'),
		stats: op('nodes.stats'),
	},
	pipelines: {
		delete: op('pipelines.delete'),
		get: op('pipelines.get'),
		list: op('pipelines.list'),
		replace: op('pipelines.replace'),
		simulate: op('pipelines.simulate'),
	},
	search: {
		clearScroll: op('search.clearScroll'),
		closePointInTime: op('search.closePointInTime'),
		count: op('search.count'),
		getScrollPage: op('search.getScrollPage'),
		openPointInTime: op('search.openPointInTime'),
		query: op('search.query'),
		queryIndex: op('search.queryIndex'),
	},
	watches: {
		delete: op('watches.delete'),
		get: op('watches.get'),
		replace: op('watches.replace'),
	},
} as const;

export const elasticsearchEndpointSchemas = {
	'aliases.applyChanges': elasticsearchSchemaEntry('aliases.applyChanges'),
	'aliases.delete': elasticsearchSchemaEntry('aliases.delete'),
	'aliases.get': elasticsearchSchemaEntry('aliases.get'),
	'aliases.list': elasticsearchSchemaEntry('aliases.list'),
	'aliases.replace': elasticsearchSchemaEntry('aliases.replace'),
	'cluster.getSettings': elasticsearchSchemaEntry('cluster.getSettings'),
	'cluster.health': elasticsearchSchemaEntry('cluster.health'),
	'cluster.indexHealth': elasticsearchSchemaEntry('cluster.indexHealth'),
	'cluster.info': elasticsearchSchemaEntry('cluster.info'),
	'cluster.stats': elasticsearchSchemaEntry('cluster.stats'),
	'cluster.updateSettings': elasticsearchSchemaEntry('cluster.updateSettings'),
	'documents.bulk': elasticsearchSchemaEntry('documents.bulk'),
	'documents.create': elasticsearchSchemaEntry('documents.create'),
	'documents.createWithId': elasticsearchSchemaEntry('documents.createWithId'),
	'documents.delete': elasticsearchSchemaEntry('documents.delete'),
	'documents.deleteByQuery': elasticsearchSchemaEntry(
		'documents.deleteByQuery',
	),
	'documents.get': elasticsearchSchemaEntry('documents.get'),
	'documents.getMany': elasticsearchSchemaEntry('documents.getMany'),
	'documents.index': elasticsearchSchemaEntry('documents.index'),
	'documents.reindex': elasticsearchSchemaEntry('documents.reindex'),
	'documents.update': elasticsearchSchemaEntry('documents.update'),
	'documents.updateByQuery': elasticsearchSchemaEntry(
		'documents.updateByQuery',
	),
	'indexTemplates.delete': elasticsearchSchemaEntry('indexTemplates.delete'),
	'indexTemplates.get': elasticsearchSchemaEntry('indexTemplates.get'),
	'indexTemplates.list': elasticsearchSchemaEntry('indexTemplates.list'),
	'indexTemplates.replace': elasticsearchSchemaEntry('indexTemplates.replace'),
	'indices.close': elasticsearchSchemaEntry('indices.close'),
	'indices.create': elasticsearchSchemaEntry('indices.create'),
	'indices.deleteMany': elasticsearchSchemaEntry('indices.deleteMany'),
	'indices.flush': elasticsearchSchemaEntry('indices.flush'),
	'indices.get': elasticsearchSchemaEntry('indices.get'),
	'indices.getMapping': elasticsearchSchemaEntry('indices.getMapping'),
	'indices.getSettings': elasticsearchSchemaEntry('indices.getSettings'),
	'indices.list': elasticsearchSchemaEntry('indices.list'),
	'indices.open': elasticsearchSchemaEntry('indices.open'),
	'indices.refresh': elasticsearchSchemaEntry('indices.refresh'),
	'indices.stats': elasticsearchSchemaEntry('indices.stats'),
	'indices.updateMapping': elasticsearchSchemaEntry('indices.updateMapping'),
	'indices.updateSettings': elasticsearchSchemaEntry('indices.updateSettings'),
	'nodes.get': elasticsearchSchemaEntry('nodes.get'),
	'nodes.list': elasticsearchSchemaEntry('nodes.list'),
	'nodes.stats': elasticsearchSchemaEntry('nodes.stats'),
	'pipelines.delete': elasticsearchSchemaEntry('pipelines.delete'),
	'pipelines.get': elasticsearchSchemaEntry('pipelines.get'),
	'pipelines.list': elasticsearchSchemaEntry('pipelines.list'),
	'pipelines.replace': elasticsearchSchemaEntry('pipelines.replace'),
	'pipelines.simulate': elasticsearchSchemaEntry('pipelines.simulate'),
	'search.clearScroll': elasticsearchSchemaEntry('search.clearScroll'),
	'search.closePointInTime': elasticsearchSchemaEntry(
		'search.closePointInTime',
	),
	'search.count': elasticsearchSchemaEntry('search.count'),
	'search.getScrollPage': elasticsearchSchemaEntry('search.getScrollPage'),
	'search.openPointInTime': elasticsearchSchemaEntry('search.openPointInTime'),
	'search.query': elasticsearchSchemaEntry('search.query'),
	'search.queryIndex': elasticsearchSchemaEntry('search.queryIndex'),
	'watches.delete': elasticsearchSchemaEntry('watches.delete'),
	'watches.get': elasticsearchSchemaEntry('watches.get'),
	'watches.replace': elasticsearchSchemaEntry('watches.replace'),
} satisfies RequiredPluginEndpointSchemas<typeof elasticsearchEndpointsNested>;

export const elasticsearchEndpointMeta = {
	'aliases.applyChanges': {
		riskLevel: 'write',
		description: 'Update aliases and delete indices atomically.',
	},
	'aliases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an alias (DELETE /{index}/_alias/{name}).',
	},
	'aliases.get': {
		riskLevel: 'read',
		description: 'Get aliases (GET /_alias/{name}).',
	},
	'aliases.list': {
		riskLevel: 'read',
		description: 'Get aliases (GET /_alias).',
	},
	'aliases.replace': {
		riskLevel: 'write',
		description: 'Create or update an alias.',
	},
	'cluster.getSettings': {
		riskLevel: 'read',
		description: 'Get cluster-wide settings.',
	},
	'cluster.health': {
		riskLevel: 'read',
		description: 'Get the cluster health status.',
	},
	'cluster.indexHealth': {
		riskLevel: 'read',
		description: 'Get the cluster health status.',
	},
	'cluster.info': {
		riskLevel: 'read',
		description: 'Get cluster info (GET /).',
	},
	'cluster.stats': {
		riskLevel: 'read',
		description: 'Get cluster statistics.',
	},
	'cluster.updateSettings': {
		riskLevel: 'write',
		description: 'Update the cluster settings.',
	},
	'documents.bulk': {
		riskLevel: 'destructive',
		description: 'Bulk index or delete documents.',
	},
	'documents.create': {
		riskLevel: 'write',
		description: 'Create or update a document in an index.',
	},
	'documents.createWithId': {
		riskLevel: 'write',
		description: 'Create a new document in the index.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a document (DELETE /{index}/_doc/{id}).',
	},
	'documents.deleteByQuery': {
		riskLevel: 'destructive',
		description: 'Delete documents (POST /{index}/_delete_by_query).',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Get a document by its ID.',
	},
	'documents.getMany': {
		riskLevel: 'read',
		description: 'Get multiple documents.',
	},
	'documents.index': {
		riskLevel: 'write',
		description: 'Create or update a document in an index.',
	},
	'documents.reindex': {
		riskLevel: 'destructive',
		description: 'Reindex documents (POST /_reindex).',
	},
	'documents.update': {
		riskLevel: 'write',
		description: 'Update a document (POST /{index}/_update/{id}).',
	},
	'documents.updateByQuery': {
		riskLevel: 'destructive',
		description: 'Update documents (POST /{index}/_update_by_query).',
	},
	'indexTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an index template.',
	},
	'indexTemplates.get': {
		riskLevel: 'read',
		description: 'Get index templates (GET /_index_template/{name}).',
	},
	'indexTemplates.list': {
		riskLevel: 'read',
		description: 'Get index templates (GET /_index_template).',
	},
	'indexTemplates.replace': {
		riskLevel: 'write',
		description: 'Create or update an index template.',
	},
	'indices.close': {
		riskLevel: 'destructive',
		description: 'Close an index (POST /{index}/_close).',
	},
	'indices.create': {
		riskLevel: 'write',
		description: 'Create an index (PUT /{index}).',
	},
	'indices.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete indices (DELETE /{index}).',
	},
	'indices.flush': {
		riskLevel: 'write',
		description: 'Flush data streams or indices.',
	},
	'indices.get': {
		riskLevel: 'read',
		description: 'Get index information.',
	},
	'indices.getMapping': {
		riskLevel: 'read',
		description: 'Get mapping definitions.',
	},
	'indices.getSettings': {
		riskLevel: 'read',
		description: 'Get index settings (GET /{index}/_settings).',
	},
	'indices.list': {
		riskLevel: 'read',
		description: 'Get a compact list of indices.',
	},
	'indices.open': {
		riskLevel: 'write',
		description: 'Open a closed index (POST /{index}/_open).',
	},
	'indices.refresh': {
		riskLevel: 'write',
		description: 'Refresh an index (POST /{index}/_refresh).',
	},
	'indices.stats': {
		riskLevel: 'read',
		description: 'Get index statistics.',
	},
	'indices.updateMapping': {
		riskLevel: 'write',
		description: 'Update field mappings.',
	},
	'indices.updateSettings': {
		riskLevel: 'write',
		description: 'Update index settings.',
	},
	'nodes.get': {
		riskLevel: 'read',
		description: 'Get node information.',
	},
	'nodes.list': {
		riskLevel: 'read',
		description: 'Get node information.',
	},
	'nodes.stats': {
		riskLevel: 'read',
		description: 'Get node statistics (GET /_nodes/stats).',
	},
	'pipelines.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete pipelines (DELETE /_ingest/pipeline/{id}).',
	},
	'pipelines.get': {
		riskLevel: 'read',
		description: 'Get pipelines (GET /_ingest/pipeline/{id}).',
	},
	'pipelines.list': {
		riskLevel: 'read',
		description: 'Get pipelines (GET /_ingest/pipeline).',
	},
	'pipelines.replace': {
		riskLevel: 'write',
		description: 'Create or update a pipeline.',
	},
	'pipelines.simulate': {
		riskLevel: 'read',
		description: 'Simulate a pipeline (POST /_ingest/pipeline/{id}/_simulate).',
	},
	'search.clearScroll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear a scrolling search.',
	},
	'search.closePointInTime': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Close a point in time.',
	},
	'search.count': {
		riskLevel: 'read',
		description: 'Count search results.',
	},
	'search.getScrollPage': {
		riskLevel: 'read',
		description: 'Run a scrolling search.',
	},
	'search.openPointInTime': {
		riskLevel: 'read',
		description: 'Open a point in time.',
	},
	'search.query': {
		riskLevel: 'read',
		description: 'Run a search (POST /_search).',
	},
	'search.queryIndex': {
		riskLevel: 'read',
		description: 'Run a search (POST /{index}/_search).',
	},
	'watches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a watch (DELETE /_watcher/watch/{id}).',
	},
	'watches.get': {
		riskLevel: 'read',
		description: 'Get a watch (GET /_watcher/watch/{id}).',
	},
	'watches.replace': {
		riskLevel: 'write',
		description: 'Create or update a watch.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof elasticsearchEndpointsNested
>;
