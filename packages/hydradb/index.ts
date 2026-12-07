import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	Byog,
	Connectors,
	Context,
	Databases,
	Feedback,
	Query,
	Webhooks,
} from './endpoints';
import type {
	HydraDbEndpointInputs,
	HydraDbEndpointOutputs,
} from './endpoints/types';
import {
	HydraDbEndpointInputSchemas,
	HydraDbEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { HydraDbSchema } from './schema';

export type HydraDbPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalHydraDbPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hydraDbEndpointsNested>;
};

export type HydraDbContext = CorsairPluginContext<
	typeof HydraDbSchema,
	HydraDbPluginOptions
>;

export type HydraDbKeyBuilderContext = KeyBuilderContext<HydraDbPluginOptions>;

export type HydraDbBoundEndpoints = BindEndpoints<
	typeof hydraDbEndpointsNested
>;

type HydraDbEndpoint<K extends keyof HydraDbEndpointOutputs> = CorsairEndpoint<
	HydraDbContext,
	HydraDbEndpointInputs[K],
	HydraDbEndpointOutputs[K]
>;

export type HydraDbEndpoints = {
	databasesList: HydraDbEndpoint<'databasesList'>;
	databasesCreate: HydraDbEndpoint<'databasesCreate'>;
	databasesRemove: HydraDbEndpoint<'databasesRemove'>;
	databasesListCollections: HydraDbEndpoint<'databasesListCollections'>;
	databasesRemoveCollection: HydraDbEndpoint<'databasesRemoveCollection'>;
	databasesStats: HydraDbEndpoint<'databasesStats'>;
	databasesStatus: HydraDbEndpoint<'databasesStatus'>;
	databasesGetMetadataSchema: HydraDbEndpoint<'databasesGetMetadataSchema'>;
	databasesUpdateMetadataSchema: HydraDbEndpoint<'databasesUpdateMetadataSchema'>;
	contextIngest: HydraDbEndpoint<'contextIngest'>;
	contextList: HydraDbEndpoint<'contextList'>;
	contextGet: HydraDbEndpoint<'contextGet'>;
	contextRemove: HydraDbEndpoint<'contextRemove'>;
	contextRelations: HydraDbEndpoint<'contextRelations'>;
	contextStatus: HydraDbEndpoint<'contextStatus'>;
	contextSubgraph: HydraDbEndpoint<'contextSubgraph'>;
	contextGetSubgraph: HydraDbEndpoint<'contextGetSubgraph'>;
	contextUpdateMetadata: HydraDbEndpoint<'contextUpdateMetadata'>;
	querySearch: HydraDbEndpoint<'querySearch'>;
	byogQueryManaged: HydraDbEndpoint<'byogQueryManaged'>;
	byogListCollections: HydraDbEndpoint<'byogListCollections'>;
	byogRemoveCollection: HydraDbEndpoint<'byogRemoveCollection'>;
	byogCreateDatabase: HydraDbEndpoint<'byogCreateDatabase'>;
	byogRemoveDatabase: HydraDbEndpoint<'byogRemoveDatabase'>;
	byogQuery: HydraDbEndpoint<'byogQuery'>;
	connectorsList: HydraDbEndpoint<'connectorsList'>;
	connectorsCreate: HydraDbEndpoint<'connectorsCreate'>;
	connectorsProviders: HydraDbEndpoint<'connectorsProviders'>;
	connectorsGet: HydraDbEndpoint<'connectorsGet'>;
	connectorsUpdate: HydraDbEndpoint<'connectorsUpdate'>;
	connectorsRemove: HydraDbEndpoint<'connectorsRemove'>;
	connectorsConfigure: HydraDbEndpoint<'connectorsConfigure'>;
	connectorsDiscover: HydraDbEndpoint<'connectorsDiscover'>;
	connectorsPause: HydraDbEndpoint<'connectorsPause'>;
	connectorsResume: HydraDbEndpoint<'connectorsResume'>;
	connectorsStatus: HydraDbEndpoint<'connectorsStatus'>;
	connectorsSync: HydraDbEndpoint<'connectorsSync'>;
	connectorsListResources: HydraDbEndpoint<'connectorsListResources'>;
	connectorsCreateResource: HydraDbEndpoint<'connectorsCreateResource'>;
	connectorsRemoveResource: HydraDbEndpoint<'connectorsRemoveResource'>;
	connectorsUpdateResource: HydraDbEndpoint<'connectorsUpdateResource'>;
	feedbackCreate: HydraDbEndpoint<'feedbackCreate'>;
	webhooksRegister: HydraDbEndpoint<'webhooksRegister'>;
	webhooksGet: HydraDbEndpoint<'webhooksGet'>;
	webhooksRemove: HydraDbEndpoint<'webhooksRemove'>;
	webhooksListDeliveries: HydraDbEndpoint<'webhooksListDeliveries'>;
	webhooksGetDelivery: HydraDbEndpoint<'webhooksGetDelivery'>;
	webhooksRetryDelivery: HydraDbEndpoint<'webhooksRetryDelivery'>;
	webhooksSetSigningSecret: HydraDbEndpoint<'webhooksSetSigningSecret'>;
	webhooksDisableSigningSecret: HydraDbEndpoint<'webhooksDisableSigningSecret'>;
	webhooksTest: HydraDbEndpoint<'webhooksTest'>;
};

const hydraDbEndpointsNested = {
	databases: {
		list: Databases.list,
		create: Databases.create,
		delete: Databases.delete,
		listCollections: Databases.listCollections,
		deleteCollection: Databases.deleteCollection,
		stats: Databases.stats,
		status: Databases.status,
		getMetadataSchema: Databases.getMetadataSchema,
		updateMetadataSchema: Databases.updateMetadataSchema,
	},
	context: {
		ingest: Context.ingest,
		list: Context.list,
		get: Context.get,
		delete: Context.delete,
		relations: Context.relations,
		status: Context.status,
		subgraph: Context.subgraph,
		getSubgraph: Context.getSubgraph,
		updateMetadata: Context.updateMetadata,
	},
	query: {
		search: Query.search,
	},
	byog: {
		queryManaged: Byog.queryManaged,
		listCollections: Byog.listCollections,
		deleteCollection: Byog.deleteCollection,
		createDatabase: Byog.createDatabase,
		deleteDatabase: Byog.deleteDatabase,
		query: Byog.query,
	},
	connectors: {
		list: Connectors.list,
		create: Connectors.create,
		providers: Connectors.providers,
		get: Connectors.get,
		update: Connectors.update,
		delete: Connectors.delete,
		configure: Connectors.configure,
		discover: Connectors.discover,
		pause: Connectors.pause,
		resume: Connectors.resume,
		status: Connectors.status,
		sync: Connectors.sync,
		listResources: Connectors.listResources,
		createResource: Connectors.createResource,
		deleteResource: Connectors.deleteResource,
		updateResource: Connectors.updateResource,
	},
	feedback: {
		create: Feedback.create,
	},
	webhooks: {
		register: Webhooks.register,
		get: Webhooks.get,
		delete: Webhooks.delete,
		listDeliveries: Webhooks.listDeliveries,
		getDelivery: Webhooks.getDelivery,
		retryDelivery: Webhooks.retryDelivery,
		setSigningSecret: Webhooks.setSigningSecret,
		disableSigningSecret: Webhooks.disableSigningSecret,
		test: Webhooks.test,
	},
} as const;

export const hydraDbEndpointSchemas = {
	'databases.list': {
		input: HydraDbEndpointInputSchemas.databasesList,
		output: HydraDbEndpointOutputSchemas.databasesList,
	},
	'databases.create': {
		input: HydraDbEndpointInputSchemas.databasesCreate,
		output: HydraDbEndpointOutputSchemas.databasesCreate,
	},
	'databases.delete': {
		input: HydraDbEndpointInputSchemas.databasesRemove,
		output: HydraDbEndpointOutputSchemas.databasesRemove,
	},
	'databases.listCollections': {
		input: HydraDbEndpointInputSchemas.databasesListCollections,
		output: HydraDbEndpointOutputSchemas.databasesListCollections,
	},
	'databases.deleteCollection': {
		input: HydraDbEndpointInputSchemas.databasesRemoveCollection,
		output: HydraDbEndpointOutputSchemas.databasesRemoveCollection,
	},
	'databases.stats': {
		input: HydraDbEndpointInputSchemas.databasesStats,
		output: HydraDbEndpointOutputSchemas.databasesStats,
	},
	'databases.status': {
		input: HydraDbEndpointInputSchemas.databasesStatus,
		output: HydraDbEndpointOutputSchemas.databasesStatus,
	},
	'databases.getMetadataSchema': {
		input: HydraDbEndpointInputSchemas.databasesGetMetadataSchema,
		output: HydraDbEndpointOutputSchemas.databasesGetMetadataSchema,
	},
	'databases.updateMetadataSchema': {
		input: HydraDbEndpointInputSchemas.databasesUpdateMetadataSchema,
		output: HydraDbEndpointOutputSchemas.databasesUpdateMetadataSchema,
	},
	'context.ingest': {
		input: HydraDbEndpointInputSchemas.contextIngest,
		output: HydraDbEndpointOutputSchemas.contextIngest,
	},
	'context.list': {
		input: HydraDbEndpointInputSchemas.contextList,
		output: HydraDbEndpointOutputSchemas.contextList,
	},
	'context.get': {
		input: HydraDbEndpointInputSchemas.contextGet,
		output: HydraDbEndpointOutputSchemas.contextGet,
	},
	'context.delete': {
		input: HydraDbEndpointInputSchemas.contextRemove,
		output: HydraDbEndpointOutputSchemas.contextRemove,
	},
	'context.relations': {
		input: HydraDbEndpointInputSchemas.contextRelations,
		output: HydraDbEndpointOutputSchemas.contextRelations,
	},
	'context.status': {
		input: HydraDbEndpointInputSchemas.contextStatus,
		output: HydraDbEndpointOutputSchemas.contextStatus,
	},
	'context.subgraph': {
		input: HydraDbEndpointInputSchemas.contextSubgraph,
		output: HydraDbEndpointOutputSchemas.contextSubgraph,
	},
	'context.getSubgraph': {
		input: HydraDbEndpointInputSchemas.contextGetSubgraph,
		output: HydraDbEndpointOutputSchemas.contextGetSubgraph,
	},
	'context.updateMetadata': {
		input: HydraDbEndpointInputSchemas.contextUpdateMetadata,
		output: HydraDbEndpointOutputSchemas.contextUpdateMetadata,
	},
	'query.search': {
		input: HydraDbEndpointInputSchemas.querySearch,
		output: HydraDbEndpointOutputSchemas.querySearch,
	},
	'byog.queryManaged': {
		input: HydraDbEndpointInputSchemas.byogQueryManaged,
		output: HydraDbEndpointOutputSchemas.byogQueryManaged,
	},
	'byog.listCollections': {
		input: HydraDbEndpointInputSchemas.byogListCollections,
		output: HydraDbEndpointOutputSchemas.byogListCollections,
	},
	'byog.deleteCollection': {
		input: HydraDbEndpointInputSchemas.byogRemoveCollection,
		output: HydraDbEndpointOutputSchemas.byogRemoveCollection,
	},
	'byog.createDatabase': {
		input: HydraDbEndpointInputSchemas.byogCreateDatabase,
		output: HydraDbEndpointOutputSchemas.byogCreateDatabase,
	},
	'byog.deleteDatabase': {
		input: HydraDbEndpointInputSchemas.byogRemoveDatabase,
		output: HydraDbEndpointOutputSchemas.byogRemoveDatabase,
	},
	'byog.query': {
		input: HydraDbEndpointInputSchemas.byogQuery,
		output: HydraDbEndpointOutputSchemas.byogQuery,
	},
	'connectors.list': {
		input: HydraDbEndpointInputSchemas.connectorsList,
		output: HydraDbEndpointOutputSchemas.connectorsList,
	},
	'connectors.create': {
		input: HydraDbEndpointInputSchemas.connectorsCreate,
		output: HydraDbEndpointOutputSchemas.connectorsCreate,
	},
	'connectors.providers': {
		input: HydraDbEndpointInputSchemas.connectorsProviders,
		output: HydraDbEndpointOutputSchemas.connectorsProviders,
	},
	'connectors.get': {
		input: HydraDbEndpointInputSchemas.connectorsGet,
		output: HydraDbEndpointOutputSchemas.connectorsGet,
	},
	'connectors.update': {
		input: HydraDbEndpointInputSchemas.connectorsUpdate,
		output: HydraDbEndpointOutputSchemas.connectorsUpdate,
	},
	'connectors.delete': {
		input: HydraDbEndpointInputSchemas.connectorsRemove,
		output: HydraDbEndpointOutputSchemas.connectorsRemove,
	},
	'connectors.configure': {
		input: HydraDbEndpointInputSchemas.connectorsConfigure,
		output: HydraDbEndpointOutputSchemas.connectorsConfigure,
	},
	'connectors.discover': {
		input: HydraDbEndpointInputSchemas.connectorsDiscover,
		output: HydraDbEndpointOutputSchemas.connectorsDiscover,
	},
	'connectors.pause': {
		input: HydraDbEndpointInputSchemas.connectorsPause,
		output: HydraDbEndpointOutputSchemas.connectorsPause,
	},
	'connectors.resume': {
		input: HydraDbEndpointInputSchemas.connectorsResume,
		output: HydraDbEndpointOutputSchemas.connectorsResume,
	},
	'connectors.status': {
		input: HydraDbEndpointInputSchemas.connectorsStatus,
		output: HydraDbEndpointOutputSchemas.connectorsStatus,
	},
	'connectors.sync': {
		input: HydraDbEndpointInputSchemas.connectorsSync,
		output: HydraDbEndpointOutputSchemas.connectorsSync,
	},
	'connectors.listResources': {
		input: HydraDbEndpointInputSchemas.connectorsListResources,
		output: HydraDbEndpointOutputSchemas.connectorsListResources,
	},
	'connectors.createResource': {
		input: HydraDbEndpointInputSchemas.connectorsCreateResource,
		output: HydraDbEndpointOutputSchemas.connectorsCreateResource,
	},
	'connectors.deleteResource': {
		input: HydraDbEndpointInputSchemas.connectorsRemoveResource,
		output: HydraDbEndpointOutputSchemas.connectorsRemoveResource,
	},
	'connectors.updateResource': {
		input: HydraDbEndpointInputSchemas.connectorsUpdateResource,
		output: HydraDbEndpointOutputSchemas.connectorsUpdateResource,
	},
	'feedback.create': {
		input: HydraDbEndpointInputSchemas.feedbackCreate,
		output: HydraDbEndpointOutputSchemas.feedbackCreate,
	},
	'webhooks.register': {
		input: HydraDbEndpointInputSchemas.webhooksRegister,
		output: HydraDbEndpointOutputSchemas.webhooksRegister,
	},
	'webhooks.get': {
		input: HydraDbEndpointInputSchemas.webhooksGet,
		output: HydraDbEndpointOutputSchemas.webhooksGet,
	},
	'webhooks.delete': {
		input: HydraDbEndpointInputSchemas.webhooksRemove,
		output: HydraDbEndpointOutputSchemas.webhooksRemove,
	},
	'webhooks.listDeliveries': {
		input: HydraDbEndpointInputSchemas.webhooksListDeliveries,
		output: HydraDbEndpointOutputSchemas.webhooksListDeliveries,
	},
	'webhooks.getDelivery': {
		input: HydraDbEndpointInputSchemas.webhooksGetDelivery,
		output: HydraDbEndpointOutputSchemas.webhooksGetDelivery,
	},
	'webhooks.retryDelivery': {
		input: HydraDbEndpointInputSchemas.webhooksRetryDelivery,
		output: HydraDbEndpointOutputSchemas.webhooksRetryDelivery,
	},
	'webhooks.setSigningSecret': {
		input: HydraDbEndpointInputSchemas.webhooksSetSigningSecret,
		output: HydraDbEndpointOutputSchemas.webhooksSetSigningSecret,
	},
	'webhooks.disableSigningSecret': {
		input: HydraDbEndpointInputSchemas.webhooksDisableSigningSecret,
		output: HydraDbEndpointOutputSchemas.webhooksDisableSigningSecret,
	},
	'webhooks.test': {
		input: HydraDbEndpointInputSchemas.webhooksTest,
		output: HydraDbEndpointOutputSchemas.webhooksTest,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof hydraDbEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

const hydraDbEndpointMeta = {
	'databases.list': {
		riskLevel: 'read',
		description:
			'List your HydraDB databases, with storage layout and failed provisioning entries',
	},
	'databases.create': {
		riskLevel: 'write',
		description:
			'Create a database with an optional metadata schema and layout; provisioning is asynchronous, so poll databases.status until it is ready',
	},
	'databases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a database and all of its data',
	},
	'databases.listCollections': {
		riskLevel: 'read',
		description: 'List the collections in a database',
	},
	'databases.deleteCollection': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete one collection and all of its data; the database itself is left intact',
	},
	'databases.stats': {
		riskLevel: 'read',
		description: 'Chunk counts for a database knowledge and memory stores',
	},
	'databases.status': {
		riskLevel: 'read',
		description:
			'Infrastructure provisioning status for a database; `infra.ready_for_ingestion` is true once it can accept ingestion and queries',
	},
	'databases.getMetadataSchema': {
		riskLevel: 'read',
		description: 'Read the metadata schema declared on a database',
	},
	'databases.updateMetadataSchema': {
		riskLevel: 'write',
		description:
			'Add fields to a database metadata schema; additive only, existing fields cannot be deleted, renamed or retyped',
	},
	'context.ingest': {
		riskLevel: 'write',
		description:
			'Ingest up to 100 text or conversation contexts, or document files, into a database; processing is asynchronous, so follow the returned IDs with context.status',
	},
	'context.list': {
		riskLevel: 'read',
		description:
			'List the contexts in a database or collection with their metadata, one page at a time; fetch content with context.get',
	},
	'context.get': {
		riskLevel: 'read',
		description:
			'Return the stored content of one context, its enrichment, and a time-limited download URL',
	},
	'context.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete contexts by ID. The default legacy mode answers 200 even when nothing was deleted, so check deleted_count; deleteStatus strict returns an error instead',
	},
	'context.relations': {
		riskLevel: 'read',
		description:
			'Entity relations extracted from one context or a whole collection, with the structural graph around them, paged by cursor',
	},
	'context.status': {
		riskLevel: 'read',
		description:
			'Processing status of one or more contexts by ID: queued, processing, graph_creation, completed or errored',
	},
	'context.subgraph': {
		riskLevel: 'read',
		description:
			'Contexts reachable from one context through context-level relations, up to depth hops; takes any context ID, including ones with a slash',
	},
	'context.getSubgraph': {
		riskLevel: 'read',
		description:
			'Connected subgraph of one context, addressed by path segment; use context.subgraph for IDs containing a slash',
	},
	'context.updateMetadata': {
		riskLevel: 'write',
		description:
			'Update one context without re-ingesting it: merge its metadata and additional metadata, or replace its access-control list',
	},
	'query.search': {
		riskLevel: 'read',
		description:
			'Search a database for ranked chunks, graph paths and table answers; the read-only retrieval call',
	},
	'byog.queryManaged': {
		riskLevel: 'read',
		description:
			'Run a read-only Cypher query over a managed graph collection, with named parameters',
	},
	'byog.listCollections': {
		riskLevel: 'read',
		description:
			'List the graph collections created by writes in a database, empty when none exist',
	},
	'byog.deleteCollection': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a graph collection and its graph data',
	},
	'byog.createDatabase': {
		riskLevel: 'write',
		description:
			'Provision a dedicated BYOG graph database, ready or still provisioning in the response',
	},
	'byog.deleteDatabase': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a BYOG graph database, its collections and their graph data',
	},
	'byog.query': {
		riskLevel: 'read',
		description:
			'Run a read-only Cypher query over a graph database you bring and manage, with named parameters',
	},
	'connectors.list': {
		riskLevel: 'read',
		description:
			'List your connectors with their sync state, optionally with per-connector health rollups',
	},
	'connectors.create': {
		riskLevel: 'write',
		description:
			'Create a connector for a provider such as Slack, Gmail or GitHub, with credentials and a sync target',
	},
	'connectors.providers': {
		riskLevel: 'read',
		description:
			'List the supported connector providers, or describe one in detail with its credential schema and fields',
	},
	'connectors.get': {
		riskLevel: 'read',
		description: 'Return one connector with its sync state and settings',
	},
	'connectors.update': {
		riskLevel: 'write',
		description:
			'Update a connector credentials, indexing instructions, ACL enforcement or sync interval',
	},
	'connectors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connector and stop its syncs',
	},
	'connectors.configure': {
		riskLevel: 'write',
		description:
			'Set the resources a connector syncs, with per-resource ACLs, targets and sync modes',
	},
	'connectors.discover': {
		riskLevel: 'write',
		description:
			'List the resources a connector credentials can see, grouped by provider type and paged by cursor',
	},
	'connectors.pause': {
		riskLevel: 'write',
		description: 'Pause a connector automatic syncs',
	},
	'connectors.resume': {
		riskLevel: 'write',
		description: 'Resume the automatic syncs of a paused connector',
	},
	'connectors.status': {
		riskLevel: 'read',
		description:
			'Health of one connector: lifecycle, last syncs, failing or retrying resources, and the current error',
	},
	'connectors.sync': {
		riskLevel: 'write',
		description:
			'Trigger a sync now; the response carries the run and workflow IDs',
	},
	'connectors.listResources': {
		riskLevel: 'read',
		description:
			'List the resources configured on a connector with their ACLs, overrides and sync blockers',
	},
	'connectors.createResource': {
		riskLevel: 'write',
		description:
			'Add a resource to a connector, with its ACL, filters, metadata and target overrides',
	},
	'connectors.deleteResource': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connector resource and its indexed data',
	},
	'connectors.updateResource': {
		riskLevel: 'write',
		description:
			"Update a resource's ACL rule or its custom indexing instructions",
	},
	'feedback.create': {
		riskLevel: 'write',
		description:
			'Record a rating, comment or ground-truth answer for a query, linked by its request_id',
	},
	'webhooks.register': {
		riskLevel: 'write',
		description:
			'Register the organization webhook URL, its event types and an optional signing secret; one webhook per organization, and a generated secret is returned once',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Return the registered webhook, its event types and whether a signing secret is configured',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the registered webhook and stop its event deliveries',
	},
	'webhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			'List recent webhook delivery attempts with their status and error details, paged by cursor and filterable by delivery status',
	},
	'webhooks.getDelivery': {
		riskLevel: 'read',
		description:
			'Return one webhook delivery attempt with its status, attempt count and error details',
	},
	'webhooks.retryDelivery': {
		riskLevel: 'destructive',
		description: 'Re-queue a failed or permanently failed webhook delivery',
	},
	'webhooks.setSigningSecret': {
		riskLevel: 'write',
		description:
			'Set the webhook signing secret; the secret comes back once and is never logged. Generation happens at registration time via generate_signing_secret',
	},
	'webhooks.disableSigningSecret': {
		riskLevel: 'write',
		description:
			'Remove the signing secret and disable webhook payload signing',
	},
	'webhooks.test': {
		riskLevel: 'destructive',
		description:
			'Send a test webhook delivery to the registered URL and report whether it was accepted',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hydraDbEndpointsNested>;

export type BaseHydraDbPlugin<T extends HydraDbPluginOptions> = CorsairPlugin<
	'hydradb',
	typeof HydraDbSchema,
	typeof hydraDbEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;

export type InternalHydraDbPlugin = BaseHydraDbPlugin<HydraDbPluginOptions>;

export type ExternalHydraDbPlugin<T extends HydraDbPluginOptions> =
	BaseHydraDbPlugin<T>;

export function hydradb<const T extends HydraDbPluginOptions>(
	incomingOptions: HydraDbPluginOptions & T = {} as HydraDbPluginOptions & T,
): ExternalHydraDbPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hydradb',
		schema: HydraDbSchema,
		options: options,
		hooks: options.hooks,
		endpoints: hydraDbEndpointsNested,
		webhooks: {},
		endpointMeta: hydraDbEndpointMeta,
		endpointSchemas: hydraDbEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: HydraDbKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('hydradb', ctx.authType ?? 'api_key');
		},
	} satisfies InternalHydraDbPlugin;
}

export type {
	ByogCreateDatabaseInput,
	ByogCreateDatabaseResponse,
	ByogListCollectionsInput,
	ByogListCollectionsResponse,
	ByogQueryInput,
	ByogQueryManagedInput,
	ByogQueryResponse,
	ByogRemoveCollectionInput,
	ByogRemoveCollectionResponse,
	ByogRemoveDatabaseInput,
	ByogRemoveDatabaseResponse,
	ConnectorsConfigureInput,
	ConnectorsConfigureResponse,
	ConnectorsCreateInput,
	ConnectorsCreateResourceInput,
	ConnectorsCreateResourceResponse,
	ConnectorsCreateResponse,
	ConnectorsDiscoverInput,
	ConnectorsDiscoverResponse,
	ConnectorsGetInput,
	ConnectorsGetResponse,
	ConnectorsListInput,
	ConnectorsListResourcesInput,
	ConnectorsListResourcesResponse,
	ConnectorsListResponse,
	ConnectorsPauseInput,
	ConnectorsProvidersInput,
	ConnectorsProvidersResponse,
	ConnectorsRemoveInput,
	ConnectorsRemoveResourceInput,
	ConnectorsRemoveResourceResponse,
	ConnectorsRemoveResponse,
	ConnectorsResumeInput,
	ConnectorsStatusInput,
	ConnectorsStatusResponse,
	ConnectorsSyncInput,
	ConnectorsSyncResponse,
	ConnectorsUpdateInput,
	ConnectorsUpdateResourceInput,
	ConnectorsUpdateResourceResponse,
	ConnectorsUpdateResponse,
	ContextGetInput,
	ContextGetResponse,
	ContextIngestInput,
	ContextIngestResponse,
	ContextListInput,
	ContextListResponse,
	ContextRelationsInput,
	ContextRelationsResponse,
	ContextRemoveInput,
	ContextRemoveResponse,
	ContextStatusInput,
	ContextStatusResponse,
	ContextSubgraphInput,
	ContextSubgraphResponse,
	ContextUpdateMetadataInput,
	ContextUpdateMetadataResponse,
	DatabasesCreateInput,
	DatabasesCreateResponse,
	DatabasesGetMetadataSchemaInput,
	DatabasesGetMetadataSchemaResponse,
	DatabasesListCollectionsInput,
	DatabasesListCollectionsResponse,
	DatabasesListInput,
	DatabasesListResponse,
	DatabasesRemoveCollectionInput,
	DatabasesRemoveCollectionResponse,
	DatabasesRemoveInput,
	DatabasesRemoveResponse,
	DatabasesStatsInput,
	DatabasesStatsResponse,
	DatabasesStatusInput,
	DatabasesStatusResponse,
	DatabasesUpdateMetadataSchemaInput,
	DatabasesUpdateMetadataSchemaResponse,
	FeedbackCreateInput,
	FeedbackCreateResponse,
	HydraDbEndpointInputs,
	HydraDbEndpointOutputs,
	HydraDbIngestItemInput,
	HydraDbMetadataFieldInput,
	PauseResumeResponse,
	QuerySearchInput,
	QuerySearchResponse,
	WebhooksDisableSigningSecretInput,
	WebhooksDisableSigningSecretResponse,
	WebhooksGetDeliveryInput,
	WebhooksGetDeliveryResponse,
	WebhooksGetInput,
	WebhooksGetResponse,
	WebhooksListDeliveriesInput,
	WebhooksListDeliveriesResponse,
	WebhooksRegisterInput,
	WebhooksRegisterResponse,
	WebhooksRemoveInput,
	WebhooksRemoveResponse,
	WebhooksRetryDeliveryInput,
	WebhooksRetryDeliveryResponse,
	WebhooksSetSigningSecretInput,
	WebhooksSetSigningSecretResponse,
	WebhooksTestInput,
	WebhooksTestResponse,
} from './endpoints/types';
export { HydraDbApiError, HydraDbTransportError } from './errors';
