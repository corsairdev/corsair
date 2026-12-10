// Generated with endpoints/operation-types.ts from Neo4j's OpenAPI spec:
// one entry per operation in neo4j-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { neo4jSchemaEntry } from './openapi-schema';
import { createNeo4jOperation as op } from './operations';

export const neo4jEndpointsNested = {
	customerManagedKeys: {
		create: op('customerManagedKeys.create'),
		delete: op('customerManagedKeys.delete'),
		get: op('customerManagedKeys.get'),
		list: op('customerManagedKeys.list'),
	},
	graphAnalytics: {
		sessions: {
			create: op('graphAnalytics.sessions.create'),
			delete: op('graphAnalytics.sessions.delete'),
			estimateSize: op('graphAnalytics.sessions.estimateSize'),
			get: op('graphAnalytics.sessions.get'),
			list: op('graphAnalytics.sessions.list'),
		},
	},
	graphqlApis: {
		authProviders: {
			create: op('graphqlApis.authProviders.create'),
			delete: op('graphqlApis.authProviders.delete'),
			get: op('graphqlApis.authProviders.get'),
			list: op('graphqlApis.authProviders.list'),
			update: op('graphqlApis.authProviders.update'),
		},
		create: op('graphqlApis.create'),
		delete: op('graphqlApis.delete'),
		get: op('graphqlApis.get'),
		list: op('graphqlApis.list'),
		pause: op('graphqlApis.pause'),
		resume: op('graphqlApis.resume'),
		update: op('graphqlApis.update'),
	},
	instances: {
		create: op('instances.create'),
		delete: op('instances.delete'),
		estimateSize: op('instances.estimateSize'),
		get: op('instances.get'),
		list: op('instances.list'),
		overwrite: op('instances.overwrite'),
		snapshots: {
			create: op('instances.snapshots.create'),
			get: op('instances.snapshots.get'),
			list: op('instances.snapshots.list'),
			restore: op('instances.snapshots.restore'),
		},
		update: op('instances.update'),
		upgrade: op('instances.upgrade'),
	},
	organizations: {
		billing: {
			getLedger: op('organizations.billing.getLedger'),
			getUsage: op('organizations.billing.getUsage'),
		},
		get: op('organizations.get'),
		graphAnalyticsSessions: {
			list: op('organizations.graphAnalyticsSessions.list'),
		},
		invites: {
			create: op('organizations.invites.create'),
			delete: op('organizations.invites.delete'),
			list: op('organizations.invites.list'),
		},
		ipFilters: {
			create: op('organizations.ipFilters.create'),
			delete: op('organizations.ipFilters.delete'),
			get: op('organizations.ipFilters.get'),
			list: op('organizations.ipFilters.list'),
			update: op('organizations.ipFilters.update'),
		},
		list: op('organizations.list'),
		listActivity: op('organizations.listActivity'),
		listUserActivities: op('organizations.listUserActivities'),
		users: {
			get: op('organizations.users.get'),
			list: op('organizations.users.list'),
			remove: op('organizations.users.remove'),
			update: op('organizations.users.update'),
		},
	},
	projects: {
		agents: {
			create: op('projects.agents.create'),
			delete: op('projects.agents.delete'),
			evaluationDatasets: {
				create: op('projects.agents.evaluationDatasets.create'),
				delete: op('projects.agents.evaluationDatasets.delete'),
				get: op('projects.agents.evaluationDatasets.get'),
				getVersion: op('projects.agents.evaluationDatasets.getVersion'),
				list: op('projects.agents.evaluationDatasets.list'),
				listVersions: op('projects.agents.evaluationDatasets.listVersions'),
				update: op('projects.agents.evaluationDatasets.update'),
			},
			evaluationRuns: {
				cancel: op('projects.agents.evaluationRuns.cancel'),
				delete: op('projects.agents.evaluationRuns.delete'),
				get: op('projects.agents.evaluationRuns.get'),
				list: op('projects.agents.evaluationRuns.list'),
				start: op('projects.agents.evaluationRuns.start'),
			},
			get: op('projects.agents.get'),
			invoke: op('projects.agents.invoke'),
			list: op('projects.agents.list'),
			replace: op('projects.agents.replace'),
			update: op('projects.agents.update'),
		},
		create: op('projects.create'),
		delete: op('projects.delete'),
		fleetManager: {
			deployments: {
				create: op('projects.fleetManager.deployments.create'),
				createToken: op('projects.fleetManager.deployments.createToken'),
				delete: op('projects.fleetManager.deployments.delete'),
				deleteToken: op('projects.fleetManager.deployments.deleteToken'),
				get: op('projects.fleetManager.deployments.get'),
				list: op('projects.fleetManager.deployments.list'),
				listDatabases: op('projects.fleetManager.deployments.listDatabases'),
				listServerDatabases: op(
					'projects.fleetManager.deployments.listServerDatabases',
				),
				listServers: op('projects.fleetManager.deployments.listServers'),
				replaceToken: op('projects.fleetManager.deployments.replaceToken'),
			},
		},
		get: op('projects.get'),
		graphAnalytics: {
			sessions: {
				createOrGet: op('projects.graphAnalytics.sessions.createOrGet'),
				delete: op('projects.graphAnalytics.sessions.delete'),
				estimateSize: op('projects.graphAnalytics.sessions.estimateSize'),
				get: op('projects.graphAnalytics.sessions.get'),
				list: op('projects.graphAnalytics.sessions.list'),
			},
		},
		importJobs: {
			cancel: op('projects.importJobs.cancel'),
			create: op('projects.importJobs.create'),
			get: op('projects.importJobs.get'),
		},
		instances: {
			create: op('projects.instances.create'),
			createBackup: op('projects.instances.createBackup'),
			databases: {
				create: op('projects.instances.databases.create'),
				createBackup: op('projects.instances.databases.createBackup'),
				delete: op('projects.instances.databases.delete'),
				get: op('projects.instances.databases.get'),
				getBackup: op('projects.instances.databases.getBackup'),
				list: op('projects.instances.databases.list'),
				listBackups: op('projects.instances.databases.listBackups'),
				promote: op('projects.instances.databases.promote'),
				restore: op('projects.instances.databases.restore'),
			},
			delete: op('projects.instances.delete'),
			get: op('projects.instances.get'),
			getRestorePoint: op('projects.instances.getRestorePoint'),
			list: op('projects.instances.list'),
			listIpFilters: op('projects.instances.listIpFilters'),
			pause: op('projects.instances.pause'),
			restore: op('projects.instances.restore'),
			resume: op('projects.instances.resume'),
			update: op('projects.instances.update'),
		},
		list: op('projects.list'),
		listActivity: op('projects.listActivity'),
		listUserActivities: op('projects.listUserActivities'),
		restore: op('projects.restore'),
		selfManagedDeployments: {
			create: op('projects.selfManagedDeployments.create'),
			createToken: op('projects.selfManagedDeployments.createToken'),
			delete: op('projects.selfManagedDeployments.delete'),
			deleteToken: op('projects.selfManagedDeployments.deleteToken'),
			get: op('projects.selfManagedDeployments.get'),
			getToken: op('projects.selfManagedDeployments.getToken'),
			list: op('projects.selfManagedDeployments.list'),
			listDatabases: op('projects.selfManagedDeployments.listDatabases'),
			listServerDatabases: op(
				'projects.selfManagedDeployments.listServerDatabases',
			),
			listServers: op('projects.selfManagedDeployments.listServers'),
			regenerateToken: op('projects.selfManagedDeployments.regenerateToken'),
		},
		unstructuredImportJobs: {
			create: op('projects.unstructuredImportJobs.create'),
			get: op('projects.unstructuredImportJobs.get'),
			getOperation: op('projects.unstructuredImportJobs.getOperation'),
		},
		update: op('projects.update'),
		users: {
			add: op('projects.users.add'),
			list: op('projects.users.list'),
			remove: op('projects.users.remove'),
			update: op('projects.users.update'),
		},
		virtualGraphs: {
			create: op('projects.virtualGraphs.create'),
			delete: op('projects.virtualGraphs.delete'),
			get: op('projects.virtualGraphs.get'),
			getAllowedConfigs: op('projects.virtualGraphs.getAllowedConfigs'),
			list: op('projects.virtualGraphs.list'),
			update: op('projects.virtualGraphs.update'),
		},
	},
	query: {
		discover: op('query.discover'),
		read: op('query.read'),
		run: op('query.run'),
	},
	tenants: {
		get: op('tenants.get'),
		getMetricsIntegration: op('tenants.getMetricsIntegration'),
		list: op('tenants.list'),
	},
	transactions: {
		begin: op('transactions.begin'),
		commit: op('transactions.commit'),
		rollback: op('transactions.rollback'),
		run: op('transactions.run'),
	},
} as const;

export const neo4jEndpointSchemas = {
	'customerManagedKeys.create': neo4jSchemaEntry('customerManagedKeys.create'),
	'customerManagedKeys.delete': neo4jSchemaEntry('customerManagedKeys.delete'),
	'customerManagedKeys.get': neo4jSchemaEntry('customerManagedKeys.get'),
	'customerManagedKeys.list': neo4jSchemaEntry('customerManagedKeys.list'),
	'graphAnalytics.sessions.create': neo4jSchemaEntry(
		'graphAnalytics.sessions.create',
	),
	'graphAnalytics.sessions.delete': neo4jSchemaEntry(
		'graphAnalytics.sessions.delete',
	),
	'graphAnalytics.sessions.estimateSize': neo4jSchemaEntry(
		'graphAnalytics.sessions.estimateSize',
	),
	'graphAnalytics.sessions.get': neo4jSchemaEntry(
		'graphAnalytics.sessions.get',
	),
	'graphAnalytics.sessions.list': neo4jSchemaEntry(
		'graphAnalytics.sessions.list',
	),
	'graphqlApis.authProviders.create': neo4jSchemaEntry(
		'graphqlApis.authProviders.create',
	),
	'graphqlApis.authProviders.delete': neo4jSchemaEntry(
		'graphqlApis.authProviders.delete',
	),
	'graphqlApis.authProviders.get': neo4jSchemaEntry(
		'graphqlApis.authProviders.get',
	),
	'graphqlApis.authProviders.list': neo4jSchemaEntry(
		'graphqlApis.authProviders.list',
	),
	'graphqlApis.authProviders.update': neo4jSchemaEntry(
		'graphqlApis.authProviders.update',
	),
	'graphqlApis.create': neo4jSchemaEntry('graphqlApis.create'),
	'graphqlApis.delete': neo4jSchemaEntry('graphqlApis.delete'),
	'graphqlApis.get': neo4jSchemaEntry('graphqlApis.get'),
	'graphqlApis.list': neo4jSchemaEntry('graphqlApis.list'),
	'graphqlApis.pause': neo4jSchemaEntry('graphqlApis.pause'),
	'graphqlApis.resume': neo4jSchemaEntry('graphqlApis.resume'),
	'graphqlApis.update': neo4jSchemaEntry('graphqlApis.update'),
	'instances.create': neo4jSchemaEntry('instances.create'),
	'instances.delete': neo4jSchemaEntry('instances.delete'),
	'instances.estimateSize': neo4jSchemaEntry('instances.estimateSize'),
	'instances.get': neo4jSchemaEntry('instances.get'),
	'instances.list': neo4jSchemaEntry('instances.list'),
	'instances.overwrite': neo4jSchemaEntry('instances.overwrite'),
	'instances.snapshots.create': neo4jSchemaEntry('instances.snapshots.create'),
	'instances.snapshots.get': neo4jSchemaEntry('instances.snapshots.get'),
	'instances.snapshots.list': neo4jSchemaEntry('instances.snapshots.list'),
	'instances.snapshots.restore': neo4jSchemaEntry(
		'instances.snapshots.restore',
	),
	'instances.update': neo4jSchemaEntry('instances.update'),
	'instances.upgrade': neo4jSchemaEntry('instances.upgrade'),
	'organizations.billing.getLedger': neo4jSchemaEntry(
		'organizations.billing.getLedger',
	),
	'organizations.billing.getUsage': neo4jSchemaEntry(
		'organizations.billing.getUsage',
	),
	'organizations.get': neo4jSchemaEntry('organizations.get'),
	'organizations.graphAnalyticsSessions.list': neo4jSchemaEntry(
		'organizations.graphAnalyticsSessions.list',
	),
	'organizations.invites.create': neo4jSchemaEntry(
		'organizations.invites.create',
	),
	'organizations.invites.delete': neo4jSchemaEntry(
		'organizations.invites.delete',
	),
	'organizations.invites.list': neo4jSchemaEntry('organizations.invites.list'),
	'organizations.ipFilters.create': neo4jSchemaEntry(
		'organizations.ipFilters.create',
	),
	'organizations.ipFilters.delete': neo4jSchemaEntry(
		'organizations.ipFilters.delete',
	),
	'organizations.ipFilters.get': neo4jSchemaEntry(
		'organizations.ipFilters.get',
	),
	'organizations.ipFilters.list': neo4jSchemaEntry(
		'organizations.ipFilters.list',
	),
	'organizations.ipFilters.update': neo4jSchemaEntry(
		'organizations.ipFilters.update',
	),
	'organizations.list': neo4jSchemaEntry('organizations.list'),
	'organizations.listActivity': neo4jSchemaEntry('organizations.listActivity'),
	'organizations.listUserActivities': neo4jSchemaEntry(
		'organizations.listUserActivities',
	),
	'organizations.users.get': neo4jSchemaEntry('organizations.users.get'),
	'organizations.users.list': neo4jSchemaEntry('organizations.users.list'),
	'organizations.users.remove': neo4jSchemaEntry('organizations.users.remove'),
	'organizations.users.update': neo4jSchemaEntry('organizations.users.update'),
	'projects.agents.create': neo4jSchemaEntry('projects.agents.create'),
	'projects.agents.delete': neo4jSchemaEntry('projects.agents.delete'),
	'projects.agents.evaluationDatasets.create': neo4jSchemaEntry(
		'projects.agents.evaluationDatasets.create',
	),
	'projects.agents.evaluationDatasets.delete': neo4jSchemaEntry(
		'projects.agents.evaluationDatasets.delete',
	),
	'projects.agents.evaluationDatasets.get': neo4jSchemaEntry(
		'projects.agents.evaluationDatasets.get',
	),
	'projects.agents.evaluationDatasets.getVersion': neo4jSchemaEntry(
		'projects.agents.evaluationDatasets.getVersion',
	),
	'projects.agents.evaluationDatasets.list': neo4jSchemaEntry(
		'projects.agents.evaluationDatasets.list',
	),
	'projects.agents.evaluationDatasets.listVersions': neo4jSchemaEntry(
		'projects.agents.evaluationDatasets.listVersions',
	),
	'projects.agents.evaluationDatasets.update': neo4jSchemaEntry(
		'projects.agents.evaluationDatasets.update',
	),
	'projects.agents.evaluationRuns.cancel': neo4jSchemaEntry(
		'projects.agents.evaluationRuns.cancel',
	),
	'projects.agents.evaluationRuns.delete': neo4jSchemaEntry(
		'projects.agents.evaluationRuns.delete',
	),
	'projects.agents.evaluationRuns.get': neo4jSchemaEntry(
		'projects.agents.evaluationRuns.get',
	),
	'projects.agents.evaluationRuns.list': neo4jSchemaEntry(
		'projects.agents.evaluationRuns.list',
	),
	'projects.agents.evaluationRuns.start': neo4jSchemaEntry(
		'projects.agents.evaluationRuns.start',
	),
	'projects.agents.get': neo4jSchemaEntry('projects.agents.get'),
	'projects.agents.invoke': neo4jSchemaEntry('projects.agents.invoke'),
	'projects.agents.list': neo4jSchemaEntry('projects.agents.list'),
	'projects.agents.replace': neo4jSchemaEntry('projects.agents.replace'),
	'projects.agents.update': neo4jSchemaEntry('projects.agents.update'),
	'projects.create': neo4jSchemaEntry('projects.create'),
	'projects.delete': neo4jSchemaEntry('projects.delete'),
	'projects.fleetManager.deployments.create': neo4jSchemaEntry(
		'projects.fleetManager.deployments.create',
	),
	'projects.fleetManager.deployments.createToken': neo4jSchemaEntry(
		'projects.fleetManager.deployments.createToken',
	),
	'projects.fleetManager.deployments.delete': neo4jSchemaEntry(
		'projects.fleetManager.deployments.delete',
	),
	'projects.fleetManager.deployments.deleteToken': neo4jSchemaEntry(
		'projects.fleetManager.deployments.deleteToken',
	),
	'projects.fleetManager.deployments.get': neo4jSchemaEntry(
		'projects.fleetManager.deployments.get',
	),
	'projects.fleetManager.deployments.list': neo4jSchemaEntry(
		'projects.fleetManager.deployments.list',
	),
	'projects.fleetManager.deployments.listDatabases': neo4jSchemaEntry(
		'projects.fleetManager.deployments.listDatabases',
	),
	'projects.fleetManager.deployments.listServerDatabases': neo4jSchemaEntry(
		'projects.fleetManager.deployments.listServerDatabases',
	),
	'projects.fleetManager.deployments.listServers': neo4jSchemaEntry(
		'projects.fleetManager.deployments.listServers',
	),
	'projects.fleetManager.deployments.replaceToken': neo4jSchemaEntry(
		'projects.fleetManager.deployments.replaceToken',
	),
	'projects.get': neo4jSchemaEntry('projects.get'),
	'projects.graphAnalytics.sessions.createOrGet': neo4jSchemaEntry(
		'projects.graphAnalytics.sessions.createOrGet',
	),
	'projects.graphAnalytics.sessions.delete': neo4jSchemaEntry(
		'projects.graphAnalytics.sessions.delete',
	),
	'projects.graphAnalytics.sessions.estimateSize': neo4jSchemaEntry(
		'projects.graphAnalytics.sessions.estimateSize',
	),
	'projects.graphAnalytics.sessions.get': neo4jSchemaEntry(
		'projects.graphAnalytics.sessions.get',
	),
	'projects.graphAnalytics.sessions.list': neo4jSchemaEntry(
		'projects.graphAnalytics.sessions.list',
	),
	'projects.importJobs.cancel': neo4jSchemaEntry('projects.importJobs.cancel'),
	'projects.importJobs.create': neo4jSchemaEntry('projects.importJobs.create'),
	'projects.importJobs.get': neo4jSchemaEntry('projects.importJobs.get'),
	'projects.instances.create': neo4jSchemaEntry('projects.instances.create'),
	'projects.instances.createBackup': neo4jSchemaEntry(
		'projects.instances.createBackup',
	),
	'projects.instances.databases.create': neo4jSchemaEntry(
		'projects.instances.databases.create',
	),
	'projects.instances.databases.createBackup': neo4jSchemaEntry(
		'projects.instances.databases.createBackup',
	),
	'projects.instances.databases.delete': neo4jSchemaEntry(
		'projects.instances.databases.delete',
	),
	'projects.instances.databases.get': neo4jSchemaEntry(
		'projects.instances.databases.get',
	),
	'projects.instances.databases.getBackup': neo4jSchemaEntry(
		'projects.instances.databases.getBackup',
	),
	'projects.instances.databases.list': neo4jSchemaEntry(
		'projects.instances.databases.list',
	),
	'projects.instances.databases.listBackups': neo4jSchemaEntry(
		'projects.instances.databases.listBackups',
	),
	'projects.instances.databases.promote': neo4jSchemaEntry(
		'projects.instances.databases.promote',
	),
	'projects.instances.databases.restore': neo4jSchemaEntry(
		'projects.instances.databases.restore',
	),
	'projects.instances.delete': neo4jSchemaEntry('projects.instances.delete'),
	'projects.instances.get': neo4jSchemaEntry('projects.instances.get'),
	'projects.instances.getRestorePoint': neo4jSchemaEntry(
		'projects.instances.getRestorePoint',
	),
	'projects.instances.list': neo4jSchemaEntry('projects.instances.list'),
	'projects.instances.listIpFilters': neo4jSchemaEntry(
		'projects.instances.listIpFilters',
	),
	'projects.instances.pause': neo4jSchemaEntry('projects.instances.pause'),
	'projects.instances.restore': neo4jSchemaEntry('projects.instances.restore'),
	'projects.instances.resume': neo4jSchemaEntry('projects.instances.resume'),
	'projects.instances.update': neo4jSchemaEntry('projects.instances.update'),
	'projects.list': neo4jSchemaEntry('projects.list'),
	'projects.listActivity': neo4jSchemaEntry('projects.listActivity'),
	'projects.listUserActivities': neo4jSchemaEntry(
		'projects.listUserActivities',
	),
	'projects.restore': neo4jSchemaEntry('projects.restore'),
	'projects.selfManagedDeployments.create': neo4jSchemaEntry(
		'projects.selfManagedDeployments.create',
	),
	'projects.selfManagedDeployments.createToken': neo4jSchemaEntry(
		'projects.selfManagedDeployments.createToken',
	),
	'projects.selfManagedDeployments.delete': neo4jSchemaEntry(
		'projects.selfManagedDeployments.delete',
	),
	'projects.selfManagedDeployments.deleteToken': neo4jSchemaEntry(
		'projects.selfManagedDeployments.deleteToken',
	),
	'projects.selfManagedDeployments.get': neo4jSchemaEntry(
		'projects.selfManagedDeployments.get',
	),
	'projects.selfManagedDeployments.getToken': neo4jSchemaEntry(
		'projects.selfManagedDeployments.getToken',
	),
	'projects.selfManagedDeployments.list': neo4jSchemaEntry(
		'projects.selfManagedDeployments.list',
	),
	'projects.selfManagedDeployments.listDatabases': neo4jSchemaEntry(
		'projects.selfManagedDeployments.listDatabases',
	),
	'projects.selfManagedDeployments.listServerDatabases': neo4jSchemaEntry(
		'projects.selfManagedDeployments.listServerDatabases',
	),
	'projects.selfManagedDeployments.listServers': neo4jSchemaEntry(
		'projects.selfManagedDeployments.listServers',
	),
	'projects.selfManagedDeployments.regenerateToken': neo4jSchemaEntry(
		'projects.selfManagedDeployments.regenerateToken',
	),
	'projects.unstructuredImportJobs.create': neo4jSchemaEntry(
		'projects.unstructuredImportJobs.create',
	),
	'projects.unstructuredImportJobs.get': neo4jSchemaEntry(
		'projects.unstructuredImportJobs.get',
	),
	'projects.unstructuredImportJobs.getOperation': neo4jSchemaEntry(
		'projects.unstructuredImportJobs.getOperation',
	),
	'projects.update': neo4jSchemaEntry('projects.update'),
	'projects.users.add': neo4jSchemaEntry('projects.users.add'),
	'projects.users.list': neo4jSchemaEntry('projects.users.list'),
	'projects.users.remove': neo4jSchemaEntry('projects.users.remove'),
	'projects.users.update': neo4jSchemaEntry('projects.users.update'),
	'projects.virtualGraphs.create': neo4jSchemaEntry(
		'projects.virtualGraphs.create',
	),
	'projects.virtualGraphs.delete': neo4jSchemaEntry(
		'projects.virtualGraphs.delete',
	),
	'projects.virtualGraphs.get': neo4jSchemaEntry('projects.virtualGraphs.get'),
	'projects.virtualGraphs.getAllowedConfigs': neo4jSchemaEntry(
		'projects.virtualGraphs.getAllowedConfigs',
	),
	'projects.virtualGraphs.list': neo4jSchemaEntry(
		'projects.virtualGraphs.list',
	),
	'projects.virtualGraphs.update': neo4jSchemaEntry(
		'projects.virtualGraphs.update',
	),
	'query.discover': neo4jSchemaEntry('query.discover'),
	'query.read': neo4jSchemaEntry('query.read'),
	'query.run': neo4jSchemaEntry('query.run'),
	'tenants.get': neo4jSchemaEntry('tenants.get'),
	'tenants.getMetricsIntegration': neo4jSchemaEntry(
		'tenants.getMetricsIntegration',
	),
	'tenants.list': neo4jSchemaEntry('tenants.list'),
	'transactions.begin': neo4jSchemaEntry('transactions.begin'),
	'transactions.commit': neo4jSchemaEntry('transactions.commit'),
	'transactions.rollback': neo4jSchemaEntry('transactions.rollback'),
	'transactions.run': neo4jSchemaEntry('transactions.run'),
} satisfies RequiredPluginEndpointSchemas<typeof neo4jEndpointsNested>;

export const neo4jEndpointMeta = {
	'customerManagedKeys.create': {
		riskLevel: 'write',
		description:
			"This endpoint creates a new Customer Managed Key in Aura. Creating a new key is an asynchronous operation. Before you can use the key you will need to setup permissions for it. Log in to the Console, navigate to 'Customer Managed Keys' and click on the Edit icon next to the Key in order to see the instructions. You can poll the current status of this operation by periodically getting the key details using the GET `/customer-managed-keys/{customerManagedKeyId}` endpoint. Once the key has a status of `ready` you can use it for creating new instances by setting the `customer_managed_key_id` field.",
	},
	'customerManagedKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Customer Managed Key from Aura. Note that you can only delete a Key if it is not being used by any instances, otherwise you will get a 400 response with the reason field set to `encryption-key-is-active`. Needs approval: Removes the customer managed key from Aura.',
	},
	'customerManagedKeys.get': {
		riskLevel: 'read',
		description:
			'Returns customer managed key details. This endpoint returns details about a specific Customer Managed Key.',
	},
	'customerManagedKeys.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list containing a summary of each of your customer managed keys. To find out more about a specific key, retrieve the details using the GET /customer-managed-keys/{customerManagedKeyId} endpoint. You can filter keys in a particular project using GET /customer-managed-keys?tenantId={tenantId}. If the project query parameter is not specified, this endpoint lists all keys a user has access to across all projects.',
	},
	'graphAnalytics.sessions.create': {
		riskLevel: 'write',
		description:
			'Get or create a GDS Session. If no session with a matching name and project is found, one will be created. A session is either attached to an instance, or standalone.',
	},
	'graphAnalytics.sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a GDS Session by ID.',
	},
	'graphAnalytics.sessions.estimateSize': {
		riskLevel: 'read',
		description:
			'This endpoint estimates the size of a new GDS Session based on the provided configuration. The recommended size can can be used to create a session using POST `/sessions`. The response includes the recommended session size, the estimated memory for the session.',
	},
	'graphAnalytics.sessions.get': {
		riskLevel: 'read',
		description: 'Returns a single GDS Session by ID.',
	},
	'graphAnalytics.sessions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of GDS Sessions. This endpoint returns a list containing a summary of each of your GDS Sessions.',
	},
	'graphqlApis.authProviders.create': {
		riskLevel: 'destructive',
		description:
			'Creates an Authentication Provider for a GraphQL Data API. (Aura API v1beta5, a beta: Neo4j may change it.) Needs approval: Adds a way to call the GraphQL API and returns its API key.',
	},
	'graphqlApis.authProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an authentication provider. (Aura API v1beta5, a beta: Neo4j may change it.) Needs approval: Deletes the auth provider; its API key or JWKS sign-ins stop working.',
	},
	'graphqlApis.authProviders.get': {
		riskLevel: 'read',
		description:
			'Returns details of an authentication provider of a GraphQL Data API. (Aura API v1beta5, a beta: Neo4j may change it.)',
	},
	'graphqlApis.authProviders.list': {
		riskLevel: 'read',
		description:
			'Returns Authentication Providers of a GraphQL Data API. (Aura API v1beta5, a beta: Neo4j may change it.)',
	},
	'graphqlApis.authProviders.update': {
		riskLevel: 'destructive',
		description:
			'Edits an authentication provider configuration. (Aura API v1beta5, a beta: Neo4j may change it.) Needs approval: Can turn an auth provider on or off or change its JWKS URL, which decides who can call the GraphQL API.',
	},
	'graphqlApis.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint starts the creation process of an Aura GraphQL Data API. Creating a GraphQL Data API is an asynchronous operation. You can poll the current status of this operation by periodically getting the GraphQL Data API details for the GraphQL Data API ID using the GET /data-apis/graphql/{data-apiId} endpoint. Once the status transitions from "creating" to "ready" you may begin to use your GraphQL Data API. This endpoint returns your GraphQL Data API ID, any API keys, and connection URL in the response body for you to use once the GraphQL Data API is running. It is important to store any API keys as you cannot get the value of these API keys again. (Aura API v1beta5, a beta: Neo4j may change it.) Needs approval: Creates a GraphQL API callable from the internet and returns the key of each API-key auth provider it creates.',
	},
	'graphqlApis.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a GraphQL Data API. (Aura API v1beta5, a beta: Neo4j may change it.) Needs approval: Deletes the GraphQL API; its URL and keys stop working.',
	},
	'graphqlApis.get': {
		riskLevel: 'read',
		description:
			'Returns GraphQL Data API details. (Aura API v1beta5, a beta: Neo4j may change it.)',
	},
	'graphqlApis.list': {
		riskLevel: 'read',
		description:
			'Returns a list of GraphQL Data APIs. (Aura API v1beta5, a beta: Neo4j may change it.)',
	},
	'graphqlApis.pause': {
		riskLevel: 'write',
		description:
			'This endpoint starts the pausing process of an existing Aura GraphQL Data API. Pausing a GraphQL Data API is an asynchronous operation. You can poll the current status of this operation by periodically getting the GraphQL Data API details for the GraphQL Data API ID using the GET /data-apis/graphql/{data-apiId} endpoint. The GraphQL Data API will only be paused once the status transitions from "pausing" to "paused". (Aura API v1beta5, a beta: Neo4j may change it.)',
	},
	'graphqlApis.resume': {
		riskLevel: 'write',
		description:
			'This endpoint starts the resuming process of an existing Aura GraphQL Data API. Resuming a GraphQL Data API is an asynchronous operation. You can poll the current status of this operation by periodically getting the GraphQL Data API details for the GraphQL Data API ID using the GET /data-apis/graphql/{data-apiId} endpoint. Once the status transitions from "resuming" to "ready" you may begin to use your GraphQL Data API. (Aura API v1beta5, a beta: Neo4j may change it.)',
	},
	'graphqlApis.update': {
		riskLevel: 'destructive',
		description:
			'Edits a GraphQL Data API. (Aura API v1beta5, a beta: Neo4j may change it.) Needs approval: Can change the CORS origins allowed to call the GraphQL API and the type definitions it exposes.',
	},
	'instances.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint starts the creation process of an Aura instance. Creating an instance is an asynchronous operation. Supported instance configurations for your project can be obtained by calling the GET `/tenants/{tenantId}` endpoint. Instance creation typically takes a few minutes, but can occasionally take up to 10 minutes. Wait until the instance is active in the Aura Console before connecting. You can poll the current status of this operation by periodically getting the instance details for the instance ID using the GET `/instances/{instanceId}` endpoint. Once the status transitions from "creating" to "running" you may begin to use your instance. Needs approval: Creates a billed instance and returns its initial database password.',
	},
	'instances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Starts the deletion process of an Aura instance. Deleting an instance is an asynchronous operation. You can poll the current status of this operation by periodically getting the instance details for the instance ID using the GET /instances/{instanceId} endpoint. If another operation is being performed on the instance you are trying to delete, a 409 Conflict HTTP response code will be returned that indicates that deletion cannot be performed. As deletion is an asynchronous operation, the endpoint returns a 202 Accepted HTTP response code. As DELETE is an idempotent HTTP method it is safe to retry or send duplicate requests. Needs approval: Deletes the instance and all its data.',
	},
	'instances.estimateSize': {
		riskLevel: 'read',
		description:
			'This endpoint estimates the size of a new instance based on the provided configuration. Supported instance types are `enterprise-ds`, and `professional-ds`, depending on your project configuration. The recommended size can can be used to create an instance using POST `/instances`. The response includes the recommended instance size, the minimum required memory for the instance, and a boolean value indicating if the instance size exceeds the maximum allowed by your Aura project instance configuration.',
	},
	'instances.get': {
		riskLevel: 'read',
		description:
			'Returns instance details. This endpoint returns details about a specific Aura Instance.',
	},
	'instances.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list containing a summary of each of your Aura instances. To find out more about a specific instance, retrieve the details using the GET /instances/{instanceId} endpoint. You can filter instances in a particular tenant using GET /instances?tenantId={tenantId}. If the tenant query parameter is not specified, this endpoints lists all instances a user has access to across all tenants.',
	},
	'instances.overwrite': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Starts the process of overwriting the specified instance with data from the source instance provided. The overwrite process mimics the 'Clone to existing' functionality of the Aura Console. If only a `source_instance_id` is provided, a new snapshot of that instance is created and used for overwriting. Alternatively, you can specify an additional `source_snapshot_id` to use a specific snapshot of the source instance for overwriting. Overwriting an instance is an asynchronous operation. You can poll the current status of this operation by periodically getting the instance details for the instance ID using the GET /instances/{instanceId} endpoint. Needs approval: Replaces all of the instance's data with another instance's or a snapshot's data.",
	},
	'instances.snapshots.create': {
		riskLevel: 'write',
		description:
			'This endpoint starts the on-demand snapshot creation process for an Aura instance. Creating a snapshot is an asynchronous operation. You can poll the current status of this operation by periodically getting the snapshots details for the instance ID using the GET /instances/{instanceId}/snapshots endpoint. The time taken to complete a snapshot depends on the amount of data stored in the instance; larger quantities of data will take longer. The exact time this will take is dependent on the size of your data store. As this endpoint performs an asynchronous operation, the request returns a 202 Accepted HTTP response code.',
	},
	'instances.snapshots.get': {
		riskLevel: 'read',
		description:
			'Get details of a snapshot. This endpoint returns details about a specific snapshot.',
	},
	'instances.snapshots.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of available snapshots for a given date. If a date is not specified, snapshots from the current day will be returned. To list snapshots for a specific date, pass the date query parameter with an ISO formatted date string (YYYY-MM-DD).',
	},
	'instances.snapshots.restore': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This endpoint starts the restore process of an Aura instance with the specified snapshot ID. Restoring a snapshot is an asynchronous operation. You can poll the current status of this operation by periodically getting the instance details for the instance ID using the GET /instances/{instanceId} endpoint. If another operation is being performed on the instance you are trying to restore, a 409 Conflict HTTP response code will be returned that indicates that restore cannot be performed. As restore is an asynchronous operation, the endpoint returns a 202 Accepted HTTP response code. Needs approval: Replaces the instance's data with the snapshot's.",
	},
	'instances.update': {
		riskLevel: 'write',
		description:
			'This endpoint allows you to rename, resize and update the secondary count or the CDC enrichment mode, configure vector optimization and enable Graph Analytics on an Aura instance. These are asynchronous operations. The instance remains available throughout.',
	},
	'instances.upgrade': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Upgrades an AuraDB Professional instance to an AuraDB Business Critical instance. Upgrades are not available for Marketplace projects or trial instances. Optionally, provide values for `memory` and `storage` in the request body to resize the instance along with the upgrade. If you don’t provide values, the instance keeps its configuration. If you provide `memory` you must also provide `storage` and vice versa. Needs approval: Upgrades the instance to a newer Neo4j version; Aura has no downgrade.',
	},
	'organizations.billing.getLedger': {
		riskLevel: 'read',
		description:
			'Returns credit ledger rows for a given organization and time range. The `start` and `end` parameters are required and must be RFC3339 timestamps (e.g., `2024-01-02T00:00:00Z`). Rate limit: 10 requests per organization per 24 hours. Data freshness: Ledger data is refreshed once daily and may lag up to 48 hours behind real-time changes. Neo4j allows 10 calls a day per organization to the billing routes, so a 429 here is not retried. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.billing.getUsage': {
		riskLevel: 'read',
		description:
			'Returns usage rows for a given organization and time range. The `start` and `end` parameters are required and must be RFC3339 timestamps (e.g., `2024-01-02T00:00:00Z`). Rate limit: 10 requests per organization per 24 hours. Data freshness: Usage data is refreshed once daily and may lag up to 48 hours behind real-time changes. Neo4j allows 10 calls a day per organization to the billing routes, so a 429 here is not retried. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Get an organization by its ID. Returns information about an Aura Organization. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.graphAnalyticsSessions.list': {
		riskLevel: 'read',
		description:
			'Lists sessions visible to either an organization owner or admin, optionally filtered by instance, database, owner, and creation date, with pagination. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.invites.create': {
		riskLevel: 'destructive',
		description:
			'Creates an Aura Organization invite. Requires the caller to be an organization admin. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Emails an invitation that gives a person a role in the organization.',
	},
	'organizations.invites.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an Aura Organization invite. Requires the caller to be an organization admin. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Withdraws the invitation.',
	},
	'organizations.invites.list': {
		riskLevel: 'read',
		description:
			'Returns a list of pending and historical invites for an Aura Organization. Requires the caller to be an organization admin. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.ipFilters.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new IP filter for the organization. Create a new IP filter. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Changes which IP addresses can reach the organization's instances.",
	},
	'organizations.ipFilters.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing IP filter. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Removes the IP filter: instances it covered accept connections from more addresses.',
	},
	'organizations.ipFilters.get': {
		riskLevel: 'read',
		description:
			"Returns a specific IP filter by its ID. For an IP filter's status on individual instances see the `/organizations/{organizationId}/projects/{projectId}/instances/{instanceId}ip-filters` endpoint. (Aura API v2beta1, a beta: Neo4j may change it.)",
	},
	'organizations.ipFilters.list': {
		riskLevel: 'read',
		description:
			"Returns a list of IP filters of the organization. For an IP filter's status on individual databases please see the `/organizations/{organizationId}/projects/{projectId}/instances/{instanceId}ip-filters` endpoint. (Aura API v2beta1, a beta: Neo4j may change it.)",
	},
	'organizations.ipFilters.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing IP filter. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Changes which IP addresses can reach the organization's instances.",
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'Get a list of organizations. Returns a list of Aura Organizations. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.listActivity': {
		riskLevel: 'read',
		description:
			'Get activity feed for the given organization. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.listUserActivities': {
		riskLevel: 'read',
		description:
			'List user activities for the given organization. The list is always sorted by stored_at, newest first, and sort_by and sort_order are not supported. It returns 100 entries per page by default. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'organizations.users.get': {
		riskLevel: 'read',
		description:
			'Returns detailed information about a user in an Aura Organization, including their organization roles, project memberships, and MFA status. Requires the caller to be an organization admin. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.users.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all users in an Aura Organization. Requires the caller to be an organization admin. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'organizations.users.remove': {
		riskLevel: 'destructive',
		description:
			'Remove a user from an organization. Remove an Aura User from an Aura Organization. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Removes the user from the organization and its projects.',
	},
	'organizations.users.update': {
		riskLevel: 'destructive',
		description:
			"Updates a user's role in an organization. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Changes a user's role in the organization.",
	},
	'projects.agents.create': {
		riskLevel: 'destructive',
		description:
			'Create an agent. Creates a new agent for the specified project. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Can make the agent public (`is_private: false`), with a REST endpoint and MCP server that query the database.',
	},
	'projects.agents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an agent. Deletes an agent by its ID. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationDatasets.create': {
		riskLevel: 'write',
		description:
			'Creates a ground-truth evaluation dataset containing between 1 and 50 questions. The service assigns each question a stable question identifier. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationDatasets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an evaluation dataset, its questions, and its terminal runs. A dataset with a queued or running evaluation cannot be deleted. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationDatasets.get': {
		riskLevel: 'read',
		description:
			'Get an evaluation dataset. Returns an evaluation dataset and all of its questions. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationDatasets.getVersion': {
		riskLevel: 'read',
		description:
			'Returns the selected version’s complete question set with the dataset’s current shared metadata. The id field identifies the selected version; dataset_id identifies its parent dataset. created_at is the selected version’s creation time; dataset_created_at and dataset_updated_at describe the parent dataset. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationDatasets.list': {
		riskLevel: 'read',
		description:
			'Returns a cursor-paginated page of evaluation datasets in the specified project, newest first by default. Question counts include only the current dataset version. Follow links.next until it is absent, retaining the same sort order. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationDatasets.listVersions': {
		riskLevel: 'read',
		description:
			'Returns immutable question-set versions, newest first. This list is not paginated: versions are scoped to a single dataset, the history stays short in practice, and the console version switcher renders the complete list. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationDatasets.update': {
		riskLevel: 'write',
		description:
			"Updates an evaluation dataset's name, description, or complete question set. Existing runs remain pinned to the dataset version they started with. (Aura API v2beta1, a beta: Neo4j may change it.)",
	},
	'projects.agents.evaluationRuns.cancel': {
		riskLevel: 'write',
		description:
			'Cancels a queued or running evaluation. The run becomes cancelled before the response, while any in-flight question work settles cooperatively. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationRuns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a terminal evaluation run and its question and metric results. A queued or running evaluation cannot be deleted. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationRuns.get': {
		riskLevel: 'read',
		description:
			"Returns an evaluation run's status, progress, aggregate scores, and one result entry per dataset question. Poll this job resource while the run executes. Unavailable scores, latency, and timestamps are omitted; recorded zero values are included. Arrays are never null. A failed run carries error_detail inside data; question and metric failures carry their own error fields. (Aura API v2beta1, a beta: Neo4j may change it.)",
	},
	'projects.agents.evaluationRuns.list': {
		riskLevel: 'read',
		description:
			'Returns a cursor-paginated page of evaluation runs in the specified project, newest first by default. Each run includes progress and aggregate scores but not per-question results. Unavailable scores and timestamps are omitted; recorded zero values are included. Follow links.next until it is absent, retaining the same agent filter and sort order. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.evaluationRuns.start': {
		riskLevel: 'write',
		description:
			'Starts an asynchronous evaluation of an agent against a stored dataset. The run is a job resource representing one execution and its results: poll links.resource for progress and results rather than a separate operation endpoint. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.get': {
		riskLevel: 'read',
		description:
			'Get an agent. Returns the details of a specific agent. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.invoke': {
		riskLevel: 'write',
		description:
			'Invokes an agent with the given input. Set `stream: true` to receive output as Server-Sent Events. Subject to a 3-minute timeout and per-organization token quota. Assistant messages in the input may carry a `thought_signature` returned by a previous invocation; echo it back unchanged so the model can resume its prior reasoning. The response carries the invocation ID in the `X-Agent-Invocation-Id` header, for both streaming and non-streaming responses; quote it when reporting a problem with an invocation. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.list': {
		riskLevel: 'read',
		description:
			'List agents. Returns a list of agents for the specified project. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.agents.replace': {
		riskLevel: 'destructive',
		description:
			'Update an agent. Updates an existing agent. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Can make the agent public (`is_private: false`), with a REST endpoint and MCP server that query the database.',
	},
	'projects.agents.update': {
		riskLevel: 'destructive',
		description:
			'Partially updates an agent. When `tools` is provided it fully replaces the existing tool list. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Can make the agent public (`is_private: false`), with a REST endpoint and MCP server that query the database.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Creates a new project in the referenced organization. The caller is added as an admin of the new project. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Request deletion of a project by its ID. This will also suspend all resources within the project. Billing will stop immediately. Make sure to backup all your data before starting the deletion process. The project can be restored within 30 days after the deletion request. Requires the caller to be a project admin. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Requests deletion of the project and every instance in it; projects.restore undoes it while the deletion is pending.',
	},
	'projects.fleetManager.deployments.create': {
		riskLevel: 'write',
		description:
			'Create a new deployment. Create a new Fleet Manager deployment. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.fleetManager.deployments.createToken': {
		riskLevel: 'destructive',
		description:
			'Create a deployment token. Create a Fleet Manager deployment token. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Returns a new Fleet Manager deployment token.',
	},
	'projects.fleetManager.deployments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unregister a deployment. Unregister a Fleet Manager deployment. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.fleetManager.deployments.deleteToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a deployment token. Delete a Fleet Manager deployment token. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Deletes the deployment's token; its agent stops reporting.",
	},
	'projects.fleetManager.deployments.get': {
		riskLevel: 'read',
		description:
			'This endpoint returns detailed information about the given Fleet Manager deployment. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.fleetManager.deployments.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list containing a summary of each of your Fleet Manager deployments. To find out more about a specific deployment, retrieve the details using the GET /deployments/{deploymentId} endpoint. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.fleetManager.deployments.listDatabases': {
		riskLevel: 'read',
		description:
			'This endpoint returns details for the logical databases on the given Fleet Manager deployment. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.fleetManager.deployments.listServerDatabases': {
		riskLevel: 'read',
		description:
			'This endpoint returns details for the physical databases on the server on the given Fleet Manager deployment. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.fleetManager.deployments.listServers': {
		riskLevel: 'read',
		description:
			'This endpoint returns details for the servers on the given Fleet Manager deployment. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.fleetManager.deployments.replaceToken': {
		riskLevel: 'destructive',
		description:
			'Create a new Fleet Manager deployment token for a deployment that is already registered. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Replaces the deployment token and returns the new one; the old one stops working.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Fetch details of a specific project by its ID within the referenced organization. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.graphAnalytics.sessions.createOrGet': {
		riskLevel: 'write',
		description:
			"Returns an existing GDS session, or creates one when no session matches the request's name, memory, and console user. A session is either attached to an instance (an AuraDB instance/database, a virtual graph, or a composite) or standalone. (Aura API v2beta1, a beta: Neo4j may change it.)",
	},
	'projects.graphAnalytics.sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a single GDS session by its id. The caller must own the session or hold delete permission on the project. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.graphAnalytics.sessions.estimateSize': {
		riskLevel: 'read',
		description:
			'Estimates the memory size of a session from node count, relationship count, property counts, and algorithm categories. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.graphAnalytics.sessions.get': {
		riskLevel: 'read',
		description:
			'Get session. Returns a single GDS session by its id. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.graphAnalytics.sessions.list': {
		riskLevel: 'read',
		description:
			'Lists sessions visible to the caller, optionally filtered by instance, database, owner, start and end date, with pagination. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.importJobs.cancel': {
		riskLevel: 'write',
		description:
			'Cancel an import job. Cancel an existing import job. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.importJobs.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a new import job by the specified import model ID, Aura instance ID and optional Aura credentials. The model ID can be found in the URL as such `console-preview.neo4j.io/tools/import/model/ `. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: A bulk import (`importConfig.importType`) overwrites all existing data in the database.',
	},
	'projects.importJobs.get': {
		riskLevel: 'read',
		description:
			'Get job by ID. Retrieves a single job details by its ID. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.create': {
		riskLevel: 'destructive',
		description:
			'Create an Instance. Instance creation typically takes a few minutes, but can occasionally take up to 10 minutes. Wait until the instance is active in the Aura Console before connecting. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Creates a billed instance and returns its initial database password.',
	},
	'projects.instances.createBackup': {
		riskLevel: 'write',
		description:
			'Requests a whole-instance Backup to create a Restore Point, backing up the system database and all user databases of the given Instance. This is only supported for Multi Database Instances with multi-database backup and restore enabled. No request body is required. The Backup is taken asynchronously; a 202 Accepted response with no body confirms that it has been scheduled. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.databases.create': {
		riskLevel: 'write',
		description:
			'Create a Database in a given Instance. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.databases.createBackup': {
		riskLevel: 'write',
		description:
			'Requests a new Backup of the given Database. The Backup is taken asynchronously. The response returns a `backup_id` which can be used to poll the status of the Backup. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.databases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Database by ID. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Deletes the database and its data.',
	},
	'projects.instances.databases.get': {
		riskLevel: 'read',
		description:
			'Get Database by ID. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.databases.getBackup': {
		riskLevel: 'read',
		description:
			'Get a Database Backup by ID. Returns details of a specific Backup of the given Database. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.databases.list': {
		riskLevel: 'read',
		description:
			'List Databases for a given Instance. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.databases.listBackups': {
		riskLevel: 'read',
		description:
			'List Backups for a given Database. Returns a list of Backups for the given Database. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.databases.promote': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Promotes the given replica Database to a standalone Database. The Database stops replicating from its upstream Database and starts accepting writes. Promotion cannot be undone. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Promotes a replica database to the primary, changing which copy takes writes.',
	},
	'projects.instances.databases.restore': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Restores the given Database from a Backup. The restore is performed asynchronously; you can poll the Database details using the GET endpoint to track its progress. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Replaces the database's data with the backup's.",
	},
	'projects.instances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Instance by ID. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Deletes the instance and all its data.',
	},
	'projects.instances.get': {
		riskLevel: 'read',
		description:
			'Get Instance by ID. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.getRestorePoint': {
		riskLevel: 'read',
		description:
			'Returns the Restore Point of the given Instance: the latest Backup of the system database and of each user database at or before the `latest_before` timestamp. This is only supported for Multi Database Instances. A database with no Backup at or before the given time reports `backup` as `null`; restoring the Instance resets such a database to an empty one. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.list': {
		riskLevel: 'read',
		description:
			'Get instances for a given project. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.listIpFilters': {
		riskLevel: 'read',
		description:
			'Returns a list of IP filters for the organization. Returns the IP filter with its status applied to an instance, if present. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.pause': {
		riskLevel: 'write',
		description:
			'Sets the desired state of the given Instance to paused. The Instance is paused asynchronously; you can poll the Instance details using the GET endpoint to track its progress. Notice: To maintain compatibility, your instance will automatically resume after 30 days and you will be billed at the normal running rate. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.restore': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Restores the given Instance to the Restore Point for the `latest_before` timestamp. Each Database is restored to its latest Backup at or before that time; a Database with no such Backup is restored to an empty Database. This is only supported for Multi Database Instances. The restore is performed asynchronously; you can poll the Instance details using the GET endpoint to track its progress. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Restores every database of the instance to a restore point; a database with no backup by then becomes empty.',
	},
	'projects.instances.resume': {
		riskLevel: 'write',
		description:
			'Sets the desired state of the given paused Instance to running. The Instance is resumed asynchronously; you can poll the Instance details using the GET endpoint to track its progress. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.instances.update': {
		riskLevel: 'destructive',
		description:
			"Update Instance by ID. Update an Instance's configuration & details. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Can change which networks reach the instance (ingress type, private endpoints) and its size, which changes its cost.",
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List projects. Returns a list of projects with status active for a given Aura organization. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.listActivity': {
		riskLevel: 'read',
		description:
			'Get activity feed for the given project. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.listUserActivities': {
		riskLevel: 'read',
		description:
			'List user activities for the given project. The list is always sorted by stored_at, newest first, and sort_by and sort_order are not supported. It returns 100 entries per page by default. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.restore': {
		riskLevel: 'write',
		description:
			'Restores a project that has been requested for deletion, making it active again. This endpoint is only available for projects that are in a pending deletion state. The request completes immediately and the project is set to an active state again. This in turn triggers the reactivation of all resources within the project, which continues asynchronously after the response is returned. Any previously billed items will also resume, and charges will continue based on their prior configuration. Requires the `organization-admin` role. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.create': {
		riskLevel: 'write',
		description:
			'Registers a new self-managed deployment in the given project. The address of the new deployment is returned in `links.resource`. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.createToken': {
		riskLevel: 'destructive',
		description:
			'Creates a token for the given self-managed deployment. The DBMS exchanges the token for its first connection when it registers with Fleet Manager. The token value is only returned by this request, and rotates automatically before it expires. (Aura API v2beta2, a beta: Neo4j may change it.) Needs approval: Returns a new deployment token.',
	},
	'projects.selfManagedDeployments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unregisters the given self-managed deployment from Fleet Manager. The deployment itself is not affected. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.deleteToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes the token of the given self-managed deployment. The deployment stays registered, but any DBMS data the token reported is discarded, and the deployment can report again once a new token is created. (Aura API v2beta2, a beta: Neo4j may change it.) Needs approval: Deletes the deployment's token; its agent stops reporting.",
	},
	'projects.selfManagedDeployments.get': {
		riskLevel: 'read',
		description:
			'Returns the given self-managed deployment, including its DBMS once it is registered. The token is returned by the deployment token endpoint. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.getToken': {
		riskLevel: 'read',
		description:
			'Returns the token registered to the given self-managed deployment. The token value itself is only returned when the token is created or regenerated. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.list': {
		riskLevel: 'read',
		description:
			'Returns every self-managed deployment registered in the given project. The list is not paginated, and the order is not guaranteed. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.listDatabases': {
		riskLevel: 'read',
		description:
			'Returns the databases of the given self-managed deployment. The list is not paginated, and the order is not guaranteed. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.listServerDatabases': {
		riskLevel: 'read',
		description:
			'Returns the databases on the given server of the given self-managed deployment. The list is not paginated, and the order is not guaranteed. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.listServers': {
		riskLevel: 'read',
		description:
			'Returns the servers that make up the given self-managed deployment. The list is not paginated, and the order is not guaranteed. (Aura API v2beta2, a beta: Neo4j may change it.)',
	},
	'projects.selfManagedDeployments.regenerateToken': {
		riskLevel: 'destructive',
		description:
			'Replaces the token of the given self-managed deployment with a new one. The previous token stops working, and the new token value is only returned by this request. (Aura API v2beta2, a beta: Neo4j may change it.) Needs approval: Replaces the deployment token and returns the new one; the old one stops working.',
	},
	'projects.unstructuredImportJobs.create': {
		riskLevel: 'write',
		description:
			'Starts a Document Intelligence import. Extraction and load run as one job. The response is accepted before the work finishes; poll the operation link until it reaches a terminal status. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.unstructuredImportJobs.get': {
		riskLevel: 'read',
		description:
			'Returns one Document Intelligence import job: the schema that was submitted, and graph statistics once the load has produced them. Status and progress of the run are on the operation. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.unstructuredImportJobs.getOperation': {
		riskLevel: 'read',
		description:
			'Returns the status of the work started by creating an import job. This is the endpoint a client polls. A failed import is still HTTP 200; failure is status failed. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Update details of a specific project by its ID within the referenced organization. Requires the caller to be a project admin. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.users.add': {
		riskLevel: 'destructive',
		description:
			'Add a user to a project. Adds a new user to an Aura Project. Requires the caller to be a project admin. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Gives a user a role in the project.',
	},
	'projects.users.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all users in an Aura Project. Requires the caller to be a project admin. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.users.remove': {
		riskLevel: 'destructive',
		description:
			'Remove a user from a project. Removes a user from an Aura Project. Requires the caller to be a project admin. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Removes the user from the project.',
	},
	'projects.users.update': {
		riskLevel: 'destructive',
		description:
			"Updates the role of a user in an Aura Project. Requires the caller to be a project admin. A user can only be assigned a single project role at a time. (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Changes a user's role in the project.",
	},
	'projects.virtualGraphs.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Virtual Graph instance from an existing data source and data model. Provisioning completes asynchronously; the response returns immediately with status creating and a Location header pointing at the new instance (its GET endpoint). Requires the `enable-graph-engine` feature flag for the organization and write access to the project (`namespace-member` or `namespace-admin`). (Aura API v2beta1, a beta: Neo4j may change it.) Needs approval: Creates a virtual graph and returns its password (plain_password).',
	},
	'projects.virtualGraphs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Virtual Graph instance from the project. Deletion completes asynchronously. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.virtualGraphs.get': {
		riskLevel: 'read',
		description:
			"Get a virtual graph. Returns a single Virtual Graph instance by ID in the caller's project. (Aura API v2beta1, a beta: Neo4j may change it.)",
	},
	'projects.virtualGraphs.getAllowedConfigs': {
		riskLevel: 'read',
		description:
			"Returns the selectable memory configurations and the default for Virtual Graph instances in the caller's project. (Aura API v2beta1, a beta: Neo4j may change it.)",
	},
	'projects.virtualGraphs.list': {
		riskLevel: 'read',
		description:
			'Lists Virtual Graph instances in the specified project, newest first. Soft-deleted instances are omitted. Results are cursor-paginated: pass page_limit to size the page and the returned links.next as page_token to fetch the next page. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'projects.virtualGraphs.update': {
		riskLevel: 'write',
		description:
			'Renames a Virtual Graph instance, resizes its memory allocation, and/or updates its graph model schema. (Aura API v2beta1, a beta: Neo4j may change it.)',
	},
	'query.discover': {
		riskLevel: 'read',
		description:
			"Get the database server's Query API address and versions, Neo4j version and edition, and Bolt addresses (Query API discovery; no sign-in needed).",
	},
	'query.read': {
		riskLevel: 'read',
		description:
			"Run one read-only Cypher statement in an implicit transaction (Query API, on the account's database host). Neo4j runs it in read access mode and refuses any write (Neo.ClientError.Statement.AccessMode). The plugin also refuses LOAD CSV and APOC, dbms, GenAI and GDS procedures, which can reach other hosts or change the server: use query.run for those. Pass values as `$name` placeholders in `parameters`. Rows come back as `data.values`, in the order of `data.fields`; integers above 2^53 lose precision in JSON, so return big ones with toString().",
	},
	'query.run': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Run one Cypher statement with write access in an implicit transaction (Query API, on the account's database host): it commits when the statement succeeds and changes nothing when it fails. Pass values as `$name` placeholders in `parameters`. `accessMode: Read` sends it to a cluster reader. Needs approval: Runs any Cypher statement with write access: it can create, change or delete data, indexes, users and roles, and call procedures that reach other hosts.",
	},
	'tenants.get': {
		riskLevel: 'read',
		description:
			'Returns project details. This endpoint returns details about a specific Aura project.',
	},
	'tenants.getMetricsIntegration': {
		riskLevel: 'read',
		description:
			'Returns project metrics integration details. This endpoint returns details of a specific Aura project metrics integration.',
	},
	'tenants.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list containing a summary of each of your Aura projects. To find out more about a specific project, retrieve the details using the GET /tenants/{tenantId} endpoint.',
	},
	'transactions.begin': {
		riskLevel: 'destructive',
		description:
			"Open an explicit transaction on the account's database host, optionally running a first statement. Pass the returned `transaction.id` to transactions.run, commit or rollback, with `clusterAffinity` as `neo4j-cluster-affinity` on Aura. It is rolled back after 60 seconds without a request (the server default). Aura and single-instance self-managed servers only. Needs approval: Can run a Cypher statement with write access in the new transaction; procedures that reach other hosts run at once.",
	},
	'transactions.commit': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Commit an open transaction, optionally running a final statement first: its changes become permanent. Needs approval: Makes every change the transaction's statements made permanent.",
	},
	'transactions.rollback': {
		riskLevel: 'write',
		description:
			'Roll back an open transaction: every change its statements made is discarded.',
	},
	'transactions.run': {
		riskLevel: 'destructive',
		description:
			'Run a Cypher statement in an open transaction. An empty `statement` keeps the transaction alive. Nothing is permanent until transactions.commit. Needs approval: Runs a Cypher statement with write access in the transaction; procedures that reach other hosts run at once.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof neo4jEndpointsNested>;
