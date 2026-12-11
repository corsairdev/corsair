// Generated with endpoints/operation-types.ts from dbt Cloud's OpenAPI spec:
// one entry per operation in dbtcloud-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dbtcloudSchemaEntry } from './openapi-schema';
import { createDbtcloudOperation as op } from './operations';

export const dbtcloudEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		list: op('accounts.list'),
		patch: op('accounts.patch'),
		update: op('accounts.update'),
	},
	adapters: {
		create: op('adapters.create'),
		delete: op('adapters.delete'),
		get: op('adapters.get'),
		getSchema: op('adapters.getSchema'),
		update: op('adapters.update'),
	},
	analyticsCredentials: {
		create: op('analyticsCredentials.create'),
		delete: op('analyticsCredentials.delete'),
		get: op('analyticsCredentials.get'),
		list: op('analyticsCredentials.list'),
		update: op('analyticsCredentials.update'),
	},
	auditLogs: {
		createExport: op('auditLogs.createExport'),
		downloadCsv: op('auditLogs.downloadCsv'),
		getExportDownload: op('auditLogs.getExportDownload'),
		getExportStatus: op('auditLogs.getExportStatus'),
		list: op('auditLogs.list'),
	},
	connections: {
		create: op('connections.create'),
		delete: op('connections.delete'),
		get: op('connections.get'),
		list: op('connections.list'),
		update: op('connections.update'),
	},
	credentials: {
		create: op('credentials.create'),
		delete: op('credentials.delete'),
		get: op('credentials.get'),
		list: op('credentials.list'),
		replace: op('credentials.replace'),
		update: op('credentials.update'),
	},
	discovery: {
		query: op('discovery.query'),
	},
	environmentVariables: {
		create: op('environmentVariables.create'),
		createBulk: op('environmentVariables.createBulk'),
		delete: op('environmentVariables.delete'),
		deleteBulk: op('environmentVariables.deleteBulk'),
		listForEnvironments: op('environmentVariables.listForEnvironments'),
		listForJob: op('environmentVariables.listForJob'),
		listForUser: op('environmentVariables.listForUser'),
		update: op('environmentVariables.update'),
		updateBulk: op('environmentVariables.updateBulk'),
	},
	environments: {
		clearSaoCache: op('environments.clearSaoCache'),
		create: op('environments.create'),
		delete: op('environments.delete'),
		get: op('environments.get'),
		list: op('environments.list'),
		update: op('environments.update'),
	},
	extendedAttributes: {
		create: op('extendedAttributes.create'),
		delete: op('extendedAttributes.delete'),
		get: op('extendedAttributes.get'),
		update: op('extendedAttributes.update'),
	},
	favoriteAssets: {
		list: op('favoriteAssets.list'),
	},
	githubApplications: {
		create: op('githubApplications.create'),
		delete: op('githubApplications.delete'),
		get: op('githubApplications.get'),
		list: op('githubApplications.list'),
		update: op('githubApplications.update'),
	},
	groups: {
		assignPermissions: op('groups.assignPermissions'),
		assignUser: op('groups.assignUser'),
		create: op('groups.create'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	invites: {
		create: op('invites.create'),
		get: op('invites.get'),
		list: op('invites.list'),
	},
	ipRestrictions: {
		create: op('ipRestrictions.create'),
		delete: op('ipRestrictions.delete'),
		enable: op('ipRestrictions.enable'),
		get: op('ipRestrictions.get'),
		list: op('ipRestrictions.list'),
		update: op('ipRestrictions.update'),
		validateClientIp: op('ipRestrictions.validateClientIp'),
		validateClientIpWithout: op('ipRestrictions.validateClientIpWithout'),
	},
	jobs: {
		create: op('jobs.create'),
		delete: op('jobs.delete'),
		get: op('jobs.get'),
		getLatestArtifact: op('jobs.getLatestArtifact'),
		list: op('jobs.list'),
		listTimezones: op('jobs.listTimezones'),
		rerun: op('jobs.rerun'),
		run: op('jobs.run'),
		update: op('jobs.update'),
	},
	licenseMaps: {
		create: op('licenseMaps.create'),
		delete: op('licenseMaps.delete'),
		get: op('licenseMaps.get'),
		list: op('licenseMaps.list'),
		update: op('licenseMaps.update'),
	},
	licenses: {
		list: op('licenses.list'),
		updatePermissions: op('licenses.updatePermissions'),
	},
	lineageIntegrations: {
		create: op('lineageIntegrations.create'),
		delete: op('lineageIntegrations.delete'),
		get: op('lineageIntegrations.get'),
		list: op('lineageIntegrations.list'),
		listChildCollections: op('lineageIntegrations.listChildCollections'),
		listCollections: op('lineageIntegrations.listCollections'),
		update: op('lineageIntegrations.update'),
		updateSelections: op('lineageIntegrations.updateSelections'),
	},
	managedRepositories: {
		create: op('managedRepositories.create'),
		download: op('managedRepositories.download'),
	},
	migration: {
		getEligibility: op('migration.getEligibility'),
	},
	migrationInventory: {
		commitEnvironmentOverrides: op(
			'migrationInventory.commitEnvironmentOverrides',
		),
		disableEnvironmentOverrides: op(
			'migrationInventory.disableEnvironmentOverrides',
		),
		enableEnvironmentOverrides: op(
			'migrationInventory.enableEnvironmentOverrides',
		),
		getSummary: op('migrationInventory.getSummary'),
		listEnvironments: op('migrationInventory.listEnvironments'),
		listJobGroups: op('migrationInventory.listJobGroups'),
	},
	notifications: {
		create: op('notifications.create'),
		delete: op('notifications.delete'),
		get: op('notifications.get'),
		list: op('notifications.list'),
		unsubscribe: op('notifications.unsubscribe'),
		update: op('notifications.update'),
	},
	oauthConfigurations: {
		create: op('oauthConfigurations.create'),
		delete: op('oauthConfigurations.delete'),
		get: op('oauthConfigurations.get'),
		list: op('oauthConfigurations.list'),
		update: op('oauthConfigurations.update'),
	},
	personalAccessTokens: {
		create: op('personalAccessTokens.create'),
		delete: op('personalAccessTokens.delete'),
		get: op('personalAccessTokens.get'),
		list: op('personalAccessTokens.list'),
		rotate: op('personalAccessTokens.rotate'),
	},
	privateEndpoints: {
		create: op('privateEndpoints.create'),
		delete: op('privateEndpoints.delete'),
		get: op('privateEndpoints.get'),
		list: op('privateEndpoints.list'),
		update: op('privateEndpoints.update'),
	},
	profiles: {
		create: op('profiles.create'),
		delete: op('profiles.delete'),
		get: op('profiles.get'),
		list: op('profiles.list'),
		update: op('profiles.update'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	repositories: {
		create: op('repositories.create'),
		delete: op('repositories.delete'),
		get: op('repositories.get'),
		list: op('repositories.list'),
		update: op('repositories.update'),
	},
	runs: {
		cancel: op('runs.cancel'),
		get: op('runs.get'),
		getArtifact: op('runs.getArtifact'),
		getFailureDetails: op('runs.getFailureDetails'),
		getStep: op('runs.getStep'),
		list: op('runs.list'),
		listArtifacts: op('runs.listArtifacts'),
		retry: op('runs.retry'),
	},
	scim: {
		getResourceType: op('scim.getResourceType'),
		getSchema: op('scim.getSchema'),
		getServiceProviderConfig: op('scim.getServiceProviderConfig'),
		groups: {
			create: op('scim.groups.create'),
			delete: op('scim.groups.delete'),
			get: op('scim.groups.get'),
			list: op('scim.groups.list'),
			replace: op('scim.groups.replace'),
			update: op('scim.groups.update'),
		},
		listResourceTypes: op('scim.listResourceTypes'),
		listSchemas: op('scim.listSchemas'),
		users: {
			create: op('scim.users.create'),
			delete: op('scim.users.delete'),
			get: op('scim.users.get'),
			list: op('scim.users.list'),
			replace: op('scim.users.replace'),
			update: op('scim.users.update'),
		},
	},
	scimConfig: {
		create: op('scimConfig.create'),
		createToken: op('scimConfig.createToken'),
		deleteToken: op('scimConfig.deleteToken'),
		get: op('scimConfig.get'),
		getToken: op('scimConfig.getToken'),
		listTokens: op('scimConfig.listTokens'),
	},
	semanticLayerCredentials: {
		list: op('semanticLayerCredentials.list'),
	},
	serviceTokens: {
		create: op('serviceTokens.create'),
		delete: op('serviceTokens.delete'),
		get: op('serviceTokens.get'),
		list: op('serviceTokens.list'),
		listPermissions: op('serviceTokens.listPermissions'),
		update: op('serviceTokens.update'),
	},
	sshTunnels: {
		create: op('sshTunnels.create'),
		delete: op('sshTunnels.delete'),
		get: op('sshTunnels.get'),
		list: op('sshTunnels.list'),
		update: op('sshTunnels.update'),
	},
	userCredentials: {
		create: op('userCredentials.create'),
		delete: op('userCredentials.delete'),
		get: op('userCredentials.get'),
		list: op('userCredentials.list'),
		update: op('userCredentials.update'),
	},
	users: {
		get: op('users.get'),
		getProfile: op('users.getProfile'),
		list: op('users.list'),
		updateProfile: op('users.updateProfile'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		listEventReceipts: op('webhooks.listEventReceipts'),
		listEvents: op('webhooks.listEvents'),
		test: op('webhooks.test'),
		update: op('webhooks.update'),
	},
} as const;

export const dbtcloudEndpointSchemas = {
	'accounts.get': dbtcloudSchemaEntry('accounts.get'),
	'accounts.list': dbtcloudSchemaEntry('accounts.list'),
	'accounts.patch': dbtcloudSchemaEntry('accounts.patch'),
	'accounts.update': dbtcloudSchemaEntry('accounts.update'),
	'adapters.create': dbtcloudSchemaEntry('adapters.create'),
	'adapters.delete': dbtcloudSchemaEntry('adapters.delete'),
	'adapters.get': dbtcloudSchemaEntry('adapters.get'),
	'adapters.getSchema': dbtcloudSchemaEntry('adapters.getSchema'),
	'adapters.update': dbtcloudSchemaEntry('adapters.update'),
	'analyticsCredentials.create': dbtcloudSchemaEntry(
		'analyticsCredentials.create',
	),
	'analyticsCredentials.delete': dbtcloudSchemaEntry(
		'analyticsCredentials.delete',
	),
	'analyticsCredentials.get': dbtcloudSchemaEntry('analyticsCredentials.get'),
	'analyticsCredentials.list': dbtcloudSchemaEntry('analyticsCredentials.list'),
	'analyticsCredentials.update': dbtcloudSchemaEntry(
		'analyticsCredentials.update',
	),
	'auditLogs.createExport': dbtcloudSchemaEntry('auditLogs.createExport'),
	'auditLogs.downloadCsv': dbtcloudSchemaEntry('auditLogs.downloadCsv'),
	'auditLogs.getExportDownload': dbtcloudSchemaEntry(
		'auditLogs.getExportDownload',
	),
	'auditLogs.getExportStatus': dbtcloudSchemaEntry('auditLogs.getExportStatus'),
	'auditLogs.list': dbtcloudSchemaEntry('auditLogs.list'),
	'connections.create': dbtcloudSchemaEntry('connections.create'),
	'connections.delete': dbtcloudSchemaEntry('connections.delete'),
	'connections.get': dbtcloudSchemaEntry('connections.get'),
	'connections.list': dbtcloudSchemaEntry('connections.list'),
	'connections.update': dbtcloudSchemaEntry('connections.update'),
	'credentials.create': dbtcloudSchemaEntry('credentials.create'),
	'credentials.delete': dbtcloudSchemaEntry('credentials.delete'),
	'credentials.get': dbtcloudSchemaEntry('credentials.get'),
	'credentials.list': dbtcloudSchemaEntry('credentials.list'),
	'credentials.replace': dbtcloudSchemaEntry('credentials.replace'),
	'credentials.update': dbtcloudSchemaEntry('credentials.update'),
	'discovery.query': dbtcloudSchemaEntry('discovery.query'),
	'environmentVariables.create': dbtcloudSchemaEntry(
		'environmentVariables.create',
	),
	'environmentVariables.createBulk': dbtcloudSchemaEntry(
		'environmentVariables.createBulk',
	),
	'environmentVariables.delete': dbtcloudSchemaEntry(
		'environmentVariables.delete',
	),
	'environmentVariables.deleteBulk': dbtcloudSchemaEntry(
		'environmentVariables.deleteBulk',
	),
	'environmentVariables.listForEnvironments': dbtcloudSchemaEntry(
		'environmentVariables.listForEnvironments',
	),
	'environmentVariables.listForJob': dbtcloudSchemaEntry(
		'environmentVariables.listForJob',
	),
	'environmentVariables.listForUser': dbtcloudSchemaEntry(
		'environmentVariables.listForUser',
	),
	'environmentVariables.update': dbtcloudSchemaEntry(
		'environmentVariables.update',
	),
	'environmentVariables.updateBulk': dbtcloudSchemaEntry(
		'environmentVariables.updateBulk',
	),
	'environments.clearSaoCache': dbtcloudSchemaEntry(
		'environments.clearSaoCache',
	),
	'environments.create': dbtcloudSchemaEntry('environments.create'),
	'environments.delete': dbtcloudSchemaEntry('environments.delete'),
	'environments.get': dbtcloudSchemaEntry('environments.get'),
	'environments.list': dbtcloudSchemaEntry('environments.list'),
	'environments.update': dbtcloudSchemaEntry('environments.update'),
	'extendedAttributes.create': dbtcloudSchemaEntry('extendedAttributes.create'),
	'extendedAttributes.delete': dbtcloudSchemaEntry('extendedAttributes.delete'),
	'extendedAttributes.get': dbtcloudSchemaEntry('extendedAttributes.get'),
	'extendedAttributes.update': dbtcloudSchemaEntry('extendedAttributes.update'),
	'favoriteAssets.list': dbtcloudSchemaEntry('favoriteAssets.list'),
	'githubApplications.create': dbtcloudSchemaEntry('githubApplications.create'),
	'githubApplications.delete': dbtcloudSchemaEntry('githubApplications.delete'),
	'githubApplications.get': dbtcloudSchemaEntry('githubApplications.get'),
	'githubApplications.list': dbtcloudSchemaEntry('githubApplications.list'),
	'githubApplications.update': dbtcloudSchemaEntry('githubApplications.update'),
	'groups.assignPermissions': dbtcloudSchemaEntry('groups.assignPermissions'),
	'groups.assignUser': dbtcloudSchemaEntry('groups.assignUser'),
	'groups.create': dbtcloudSchemaEntry('groups.create'),
	'groups.get': dbtcloudSchemaEntry('groups.get'),
	'groups.list': dbtcloudSchemaEntry('groups.list'),
	'groups.update': dbtcloudSchemaEntry('groups.update'),
	'invites.create': dbtcloudSchemaEntry('invites.create'),
	'invites.get': dbtcloudSchemaEntry('invites.get'),
	'invites.list': dbtcloudSchemaEntry('invites.list'),
	'ipRestrictions.create': dbtcloudSchemaEntry('ipRestrictions.create'),
	'ipRestrictions.delete': dbtcloudSchemaEntry('ipRestrictions.delete'),
	'ipRestrictions.enable': dbtcloudSchemaEntry('ipRestrictions.enable'),
	'ipRestrictions.get': dbtcloudSchemaEntry('ipRestrictions.get'),
	'ipRestrictions.list': dbtcloudSchemaEntry('ipRestrictions.list'),
	'ipRestrictions.update': dbtcloudSchemaEntry('ipRestrictions.update'),
	'ipRestrictions.validateClientIp': dbtcloudSchemaEntry(
		'ipRestrictions.validateClientIp',
	),
	'ipRestrictions.validateClientIpWithout': dbtcloudSchemaEntry(
		'ipRestrictions.validateClientIpWithout',
	),
	'jobs.create': dbtcloudSchemaEntry('jobs.create'),
	'jobs.delete': dbtcloudSchemaEntry('jobs.delete'),
	'jobs.get': dbtcloudSchemaEntry('jobs.get'),
	'jobs.getLatestArtifact': dbtcloudSchemaEntry('jobs.getLatestArtifact'),
	'jobs.list': dbtcloudSchemaEntry('jobs.list'),
	'jobs.listTimezones': dbtcloudSchemaEntry('jobs.listTimezones'),
	'jobs.rerun': dbtcloudSchemaEntry('jobs.rerun'),
	'jobs.run': dbtcloudSchemaEntry('jobs.run'),
	'jobs.update': dbtcloudSchemaEntry('jobs.update'),
	'licenseMaps.create': dbtcloudSchemaEntry('licenseMaps.create'),
	'licenseMaps.delete': dbtcloudSchemaEntry('licenseMaps.delete'),
	'licenseMaps.get': dbtcloudSchemaEntry('licenseMaps.get'),
	'licenseMaps.list': dbtcloudSchemaEntry('licenseMaps.list'),
	'licenseMaps.update': dbtcloudSchemaEntry('licenseMaps.update'),
	'licenses.list': dbtcloudSchemaEntry('licenses.list'),
	'licenses.updatePermissions': dbtcloudSchemaEntry(
		'licenses.updatePermissions',
	),
	'lineageIntegrations.create': dbtcloudSchemaEntry(
		'lineageIntegrations.create',
	),
	'lineageIntegrations.delete': dbtcloudSchemaEntry(
		'lineageIntegrations.delete',
	),
	'lineageIntegrations.get': dbtcloudSchemaEntry('lineageIntegrations.get'),
	'lineageIntegrations.list': dbtcloudSchemaEntry('lineageIntegrations.list'),
	'lineageIntegrations.listChildCollections': dbtcloudSchemaEntry(
		'lineageIntegrations.listChildCollections',
	),
	'lineageIntegrations.listCollections': dbtcloudSchemaEntry(
		'lineageIntegrations.listCollections',
	),
	'lineageIntegrations.update': dbtcloudSchemaEntry(
		'lineageIntegrations.update',
	),
	'lineageIntegrations.updateSelections': dbtcloudSchemaEntry(
		'lineageIntegrations.updateSelections',
	),
	'managedRepositories.create': dbtcloudSchemaEntry(
		'managedRepositories.create',
	),
	'managedRepositories.download': dbtcloudSchemaEntry(
		'managedRepositories.download',
	),
	'migration.getEligibility': dbtcloudSchemaEntry('migration.getEligibility'),
	'migrationInventory.commitEnvironmentOverrides': dbtcloudSchemaEntry(
		'migrationInventory.commitEnvironmentOverrides',
	),
	'migrationInventory.disableEnvironmentOverrides': dbtcloudSchemaEntry(
		'migrationInventory.disableEnvironmentOverrides',
	),
	'migrationInventory.enableEnvironmentOverrides': dbtcloudSchemaEntry(
		'migrationInventory.enableEnvironmentOverrides',
	),
	'migrationInventory.getSummary': dbtcloudSchemaEntry(
		'migrationInventory.getSummary',
	),
	'migrationInventory.listEnvironments': dbtcloudSchemaEntry(
		'migrationInventory.listEnvironments',
	),
	'migrationInventory.listJobGroups': dbtcloudSchemaEntry(
		'migrationInventory.listJobGroups',
	),
	'notifications.create': dbtcloudSchemaEntry('notifications.create'),
	'notifications.delete': dbtcloudSchemaEntry('notifications.delete'),
	'notifications.get': dbtcloudSchemaEntry('notifications.get'),
	'notifications.list': dbtcloudSchemaEntry('notifications.list'),
	'notifications.unsubscribe': dbtcloudSchemaEntry('notifications.unsubscribe'),
	'notifications.update': dbtcloudSchemaEntry('notifications.update'),
	'oauthConfigurations.create': dbtcloudSchemaEntry(
		'oauthConfigurations.create',
	),
	'oauthConfigurations.delete': dbtcloudSchemaEntry(
		'oauthConfigurations.delete',
	),
	'oauthConfigurations.get': dbtcloudSchemaEntry('oauthConfigurations.get'),
	'oauthConfigurations.list': dbtcloudSchemaEntry('oauthConfigurations.list'),
	'oauthConfigurations.update': dbtcloudSchemaEntry(
		'oauthConfigurations.update',
	),
	'personalAccessTokens.create': dbtcloudSchemaEntry(
		'personalAccessTokens.create',
	),
	'personalAccessTokens.delete': dbtcloudSchemaEntry(
		'personalAccessTokens.delete',
	),
	'personalAccessTokens.get': dbtcloudSchemaEntry('personalAccessTokens.get'),
	'personalAccessTokens.list': dbtcloudSchemaEntry('personalAccessTokens.list'),
	'personalAccessTokens.rotate': dbtcloudSchemaEntry(
		'personalAccessTokens.rotate',
	),
	'privateEndpoints.create': dbtcloudSchemaEntry('privateEndpoints.create'),
	'privateEndpoints.delete': dbtcloudSchemaEntry('privateEndpoints.delete'),
	'privateEndpoints.get': dbtcloudSchemaEntry('privateEndpoints.get'),
	'privateEndpoints.list': dbtcloudSchemaEntry('privateEndpoints.list'),
	'privateEndpoints.update': dbtcloudSchemaEntry('privateEndpoints.update'),
	'profiles.create': dbtcloudSchemaEntry('profiles.create'),
	'profiles.delete': dbtcloudSchemaEntry('profiles.delete'),
	'profiles.get': dbtcloudSchemaEntry('profiles.get'),
	'profiles.list': dbtcloudSchemaEntry('profiles.list'),
	'profiles.update': dbtcloudSchemaEntry('profiles.update'),
	'projects.create': dbtcloudSchemaEntry('projects.create'),
	'projects.delete': dbtcloudSchemaEntry('projects.delete'),
	'projects.get': dbtcloudSchemaEntry('projects.get'),
	'projects.list': dbtcloudSchemaEntry('projects.list'),
	'projects.update': dbtcloudSchemaEntry('projects.update'),
	'repositories.create': dbtcloudSchemaEntry('repositories.create'),
	'repositories.delete': dbtcloudSchemaEntry('repositories.delete'),
	'repositories.get': dbtcloudSchemaEntry('repositories.get'),
	'repositories.list': dbtcloudSchemaEntry('repositories.list'),
	'repositories.update': dbtcloudSchemaEntry('repositories.update'),
	'runs.cancel': dbtcloudSchemaEntry('runs.cancel'),
	'runs.get': dbtcloudSchemaEntry('runs.get'),
	'runs.getArtifact': dbtcloudSchemaEntry('runs.getArtifact'),
	'runs.getFailureDetails': dbtcloudSchemaEntry('runs.getFailureDetails'),
	'runs.getStep': dbtcloudSchemaEntry('runs.getStep'),
	'runs.list': dbtcloudSchemaEntry('runs.list'),
	'runs.listArtifacts': dbtcloudSchemaEntry('runs.listArtifacts'),
	'runs.retry': dbtcloudSchemaEntry('runs.retry'),
	'scim.getResourceType': dbtcloudSchemaEntry('scim.getResourceType'),
	'scim.getSchema': dbtcloudSchemaEntry('scim.getSchema'),
	'scim.getServiceProviderConfig': dbtcloudSchemaEntry(
		'scim.getServiceProviderConfig',
	),
	'scim.groups.create': dbtcloudSchemaEntry('scim.groups.create'),
	'scim.groups.delete': dbtcloudSchemaEntry('scim.groups.delete'),
	'scim.groups.get': dbtcloudSchemaEntry('scim.groups.get'),
	'scim.groups.list': dbtcloudSchemaEntry('scim.groups.list'),
	'scim.groups.replace': dbtcloudSchemaEntry('scim.groups.replace'),
	'scim.groups.update': dbtcloudSchemaEntry('scim.groups.update'),
	'scim.listResourceTypes': dbtcloudSchemaEntry('scim.listResourceTypes'),
	'scim.listSchemas': dbtcloudSchemaEntry('scim.listSchemas'),
	'scim.users.create': dbtcloudSchemaEntry('scim.users.create'),
	'scim.users.delete': dbtcloudSchemaEntry('scim.users.delete'),
	'scim.users.get': dbtcloudSchemaEntry('scim.users.get'),
	'scim.users.list': dbtcloudSchemaEntry('scim.users.list'),
	'scim.users.replace': dbtcloudSchemaEntry('scim.users.replace'),
	'scim.users.update': dbtcloudSchemaEntry('scim.users.update'),
	'scimConfig.create': dbtcloudSchemaEntry('scimConfig.create'),
	'scimConfig.createToken': dbtcloudSchemaEntry('scimConfig.createToken'),
	'scimConfig.deleteToken': dbtcloudSchemaEntry('scimConfig.deleteToken'),
	'scimConfig.get': dbtcloudSchemaEntry('scimConfig.get'),
	'scimConfig.getToken': dbtcloudSchemaEntry('scimConfig.getToken'),
	'scimConfig.listTokens': dbtcloudSchemaEntry('scimConfig.listTokens'),
	'semanticLayerCredentials.list': dbtcloudSchemaEntry(
		'semanticLayerCredentials.list',
	),
	'serviceTokens.create': dbtcloudSchemaEntry('serviceTokens.create'),
	'serviceTokens.delete': dbtcloudSchemaEntry('serviceTokens.delete'),
	'serviceTokens.get': dbtcloudSchemaEntry('serviceTokens.get'),
	'serviceTokens.list': dbtcloudSchemaEntry('serviceTokens.list'),
	'serviceTokens.listPermissions': dbtcloudSchemaEntry(
		'serviceTokens.listPermissions',
	),
	'serviceTokens.update': dbtcloudSchemaEntry('serviceTokens.update'),
	'sshTunnels.create': dbtcloudSchemaEntry('sshTunnels.create'),
	'sshTunnels.delete': dbtcloudSchemaEntry('sshTunnels.delete'),
	'sshTunnels.get': dbtcloudSchemaEntry('sshTunnels.get'),
	'sshTunnels.list': dbtcloudSchemaEntry('sshTunnels.list'),
	'sshTunnels.update': dbtcloudSchemaEntry('sshTunnels.update'),
	'userCredentials.create': dbtcloudSchemaEntry('userCredentials.create'),
	'userCredentials.delete': dbtcloudSchemaEntry('userCredentials.delete'),
	'userCredentials.get': dbtcloudSchemaEntry('userCredentials.get'),
	'userCredentials.list': dbtcloudSchemaEntry('userCredentials.list'),
	'userCredentials.update': dbtcloudSchemaEntry('userCredentials.update'),
	'users.get': dbtcloudSchemaEntry('users.get'),
	'users.getProfile': dbtcloudSchemaEntry('users.getProfile'),
	'users.list': dbtcloudSchemaEntry('users.list'),
	'users.updateProfile': dbtcloudSchemaEntry('users.updateProfile'),
	'webhooks.create': dbtcloudSchemaEntry('webhooks.create'),
	'webhooks.delete': dbtcloudSchemaEntry('webhooks.delete'),
	'webhooks.get': dbtcloudSchemaEntry('webhooks.get'),
	'webhooks.list': dbtcloudSchemaEntry('webhooks.list'),
	'webhooks.listEventReceipts': dbtcloudSchemaEntry(
		'webhooks.listEventReceipts',
	),
	'webhooks.listEvents': dbtcloudSchemaEntry('webhooks.listEvents'),
	'webhooks.test': dbtcloudSchemaEntry('webhooks.test'),
	'webhooks.update': dbtcloudSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof dbtcloudEndpointsNested>;

export const dbtcloudEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieve an Account.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List the Accounts that your API Token is authorized to access.',
	},
	'accounts.patch': {
		riskLevel: 'destructive',
		description:
			"Update the account's name and the license type new users get when nothing else decides it (`default_license_type`). Needs approval: Sets the license every new SSO or SCIM user gets when nothing else decides it (`default_license_type`); `developer` makes each one a paid developer seat.",
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description:
			"Replace the account's name and the license type new users get when nothing else decides it (`default_license_type`). Needs approval: Sets the license every new SSO or SCIM user gets when nothing else decides it (`default_license_type`); `developer` makes each one a paid developer seat.",
	},
	'adapters.create': {
		riskLevel: 'write',
		description:
			'Create a new adapter for a project. The ID from this adapter can be used to create Connections or Credentials when necessary.',
	},
	'adapters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an adapter. Needs approval: Deletes the adapter.',
	},
	'adapters.get': {
		riskLevel: 'read',
		description: 'Get an adapter by ID.',
	},
	'adapters.getSchema': {
		riskLevel: 'read',
		description:
			'Get the settings schema of an adapter version: the fields its connections and credentials take. `salesforce_v0` is in beta and not on every account.',
	},
	'adapters.update': {
		riskLevel: 'destructive',
		description:
			"Update an adapter record (the warehouse type and its settings) on a project. Needs approval: Changes the warehouse settings the project's runs connect with.",
	},
	'analyticsCredentials.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Analytics Credentials. Needs approval: Stores warehouse credentials dbt uses to read query history.',
	},
	'analyticsCredentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing Analytics Credentials. Needs approval: Deletes the stored warehouse credentials.',
	},
	'analyticsCredentials.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific Analytics Credentials.',
	},
	'analyticsCredentials.list': {
		riskLevel: 'read',
		description: 'List all Analytics Credentials.',
	},
	'analyticsCredentials.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing Analytics Credentials. Needs approval: Changes stored warehouse credentials dbt uses to read query history.',
	},
	'auditLogs.createExport': {
		riskLevel: 'write',
		description:
			'Submit a bulk export request. Note: This API is only available to enterprise customers.',
	},
	'auditLogs.downloadCsv': {
		riskLevel: 'read',
		description:
			'Download recent audit log events as a CSV file (Enterprise accounts).',
	},
	'auditLogs.getExportDownload': {
		riskLevel: 'read',
		description:
			'Download a bulk export of audit log events. Note: This API is only available to enterprise customers. The plugin downloads the file from the signed link dbt answers with and returns it, so the link never reaches the caller.',
	},
	'auditLogs.getExportStatus': {
		riskLevel: 'read',
		description:
			'Check the status of a bulk export request. Note: This API is only available to enterprise customers.',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description:
			'Fetch paginated audit log events. Note: This API is only available to enterprise customers.',
	},
	'connections.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Account Connection. Needs approval: Adds a warehouse connection, with any OAuth client secret or key it holds.',
	},
	'connections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing account connection. Needs approval: Deletes the warehouse connection.',
	},
	'connections.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific Account Connection.',
	},
	'connections.list': {
		riskLevel: 'read',
		description: 'List all account connections.',
	},
	'connections.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing Account Connection. Needs approval: Changes the warehouse connection; a new host gets the credentials stored for it.',
	},
	'credentials.create': {
		riskLevel: 'destructive',
		description:
			'Create a new set of credentials to associate with a user or environment. For adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings. `state` 1 is active; 2 marks the credentials deleted. Needs approval: Stores warehouse credentials (password, key or token) for the project.',
	},
	'credentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a set of credentials. Needs approval: Deletes the stored warehouse credentials.',
	},
	'credentials.get': {
		riskLevel: 'read',
		description:
			'Fetch a specific set of credentials. For adapter credentials (`type: "adapter"`), this endpoint returns non-secret settings in `unencrypted_credential_details`. Non-adapter credential types omit this field. Other project credentials endpoints (List, Create, Update, and Partial Update) return `null` for `unencrypted_credential_details`.',
	},
	'credentials.list': {
		riskLevel: 'read',
		description:
			'List the credentials for a given project. For adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. To view non-secret settings in `unencrypted_credential_details`, call Get Credentials for a specific credential ID.',
	},
	'credentials.replace': {
		riskLevel: 'destructive',
		description:
			'Update a set of credentials. For adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings. `state: 2` deletes the credentials. Needs approval: Replaces stored warehouse credentials.',
	},
	'credentials.update': {
		riskLevel: 'destructive',
		description:
			'Partially update a set of credentials. For adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings. `state: 2` deletes the credentials. Needs approval: Changes stored warehouse credentials.',
	},
	'discovery.query': {
		riskLevel: 'read',
		description:
			"Run a GraphQL query against the dbt Discovery API: models, sources, tests, exposures, lineage and run results of an environment (`environment(id: ...) { applied { models(first: 10) { edges { node { name uniqueId executionInfo { lastRunStatus } } } } } }`). The schema is at https://docs.getdbt.com/docs/dbt-cloud-apis/discovery-schema-environment. The API is read-only (no mutations) and takes a personal access token or a service token with Metadata Only or Semantic Layer Only permission; it is sent to the account's metadata host (`metadata.cloud.getdbt.com`, `metadata.emea.dbt.com`, `ab123.metadata.us1.dbt.com`).",
	},
	'environmentVariables.create': {
		riskLevel: 'write',
		description:
			'Create a project environment variable (name starting `DBT_`) with its project-wide default value.',
	},
	'environmentVariables.createBulk': {
		riskLevel: 'destructive',
		description:
			"Create project environment variables: `env_var` is one variable or a list, each keyed by `new_name`, with its project default (`project`) and a value per environment name. Needs approval: A value of null or an empty string deletes the variable's override in that environment.",
	},
	'environmentVariables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a project environment variable. Needs approval: Deletes the environment variable.',
	},
	'environmentVariables.deleteBulk': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete several project environment variables at once, by id. Needs approval: Deletes the environment variables.',
	},
	'environmentVariables.listForEnvironments': {
		riskLevel: 'read',
		description:
			"List the project's environment variables with each environment's value and the project default. Values of `DBT_ENV_SECRET` variables come back masked.",
	},
	'environmentVariables.listForJob': {
		riskLevel: 'read',
		description:
			"List the environment variables a job runs with: the job's overrides, its environment's values and the project defaults.",
	},
	'environmentVariables.listForUser': {
		riskLevel: 'read',
		description:
			"List the environment variables a user's development credentials override.",
	},
	'environmentVariables.update': {
		riskLevel: 'write',
		description:
			"Update a project environment variable's name, default or per-environment values.",
	},
	'environmentVariables.updateBulk': {
		riskLevel: 'destructive',
		description:
			"Update one project environment variable (`env_vars`, keyed by its current `name`): rename it (`new_name`) or set its value per environment name or value id. Needs approval: A value of null or an empty string deletes the variable's override in that environment.",
	},
	'environments.clearSaoCache': {
		riskLevel: 'write',
		description:
			"Clear the environment SAO (State Aware Orchestration) cache in Redis for the given environment. The next run of the environment's jobs rebuilds every model, and each successful model built counts toward the plan's monthly models-built quota.",
	},
	'environments.create': {
		riskLevel: 'write',
		description: 'Create a new Environment.',
	},
	'environments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Environment. Needs approval: Deletes the environment and its jobs.',
	},
	'environments.get': {
		riskLevel: 'read',
		description: 'Retrieve an Environment.',
	},
	'environments.list': {
		riskLevel: 'read',
		description:
			"List the account's environments (development and deployment), filterable by project and type.",
	},
	'environments.update': {
		riskLevel: 'destructive',
		description:
			"Replace an Environment. This is a full replace operation — all fields must be provided. Any omitted fields will be reset to their default values (typically null), except enable_dbt_state and enable_dbt_state_model_lock, which keep their current values; send enable_dbt_state: false to turn dbt State off. To avoid unintentionally clearing fields such as credentials_id or connection_id, first retrieve the environment with a GET request and include all current values in the update payload. Needs approval: Can point the environment's runs at other warehouse credentials or another connection.",
	},
	'extendedAttributes.create': {
		riskLevel: 'write',
		description: 'Create a new Extended Attributes record.',
	},
	'extendedAttributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing Extended Attributes record. Needs approval: Deletes the extended attributes.',
	},
	'extendedAttributes.get': {
		riskLevel: 'read',
		description: 'Retrieve an existing Extended Attributes record.',
	},
	'extendedAttributes.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing Extended Attributes record. Needs approval: Changes the profile fields (host, user, schema and others) the environment's runs connect with.",
	},
	'favoriteAssets.list': {
		riskLevel: 'read',
		description: 'List all Favorite Asset Responses.',
	},
	'githubApplications.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Github Application. Needs approval: Registers a GitHub app with its private key and client secret.',
	},
	'githubApplications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing Github Application. Needs approval: Removes the GitHub app from the account.',
	},
	'githubApplications.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific Github Application.',
	},
	'githubApplications.list': {
		riskLevel: 'read',
		description: 'List all Github Applications.',
	},
	'githubApplications.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing Github Application. Needs approval: Changes a GitHub app's private key, client secret or URLs.",
	},
	'groups.assignPermissions': {
		riskLevel: 'destructive',
		description:
			"Replace a group's permission sets (each a permission set, optionally limited to projects and environment types). Needs approval: Replaces the group's permissions.",
	},
	'groups.assignUser': {
		riskLevel: 'destructive',
		description:
			"Set the permission groups of a user in the account. Needs approval: Changes the user's groups, and so their permissions.",
	},
	'groups.create': {
		riskLevel: 'destructive',
		description:
			'Create a permission group, optionally mapped to SSO groups and assigned to every new user. Needs approval: Creates a permission group; its SSO mappings and permissions decide who gets access.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Get a permission group with its permissions and SSO group mappings.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List the permission groups of the account.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			"Update a permission group's name, SSO mappings or default assignment. Needs approval: Changes who the group covers and what it allows; `state: 2` deletes the group.",
	},
	'invites.create': {
		riskLevel: 'destructive',
		description:
			'Send email invites to users who you wish to add to this account. Needs approval: Emails invitations that give people access to the account.',
	},
	'invites.get': {
		riskLevel: 'read',
		description: 'Get one invitation to the account.',
	},
	'invites.list': {
		riskLevel: 'read',
		description: 'List pending invitations to the account.',
	},
	'ipRestrictions.create': {
		riskLevel: 'destructive',
		description:
			'Save net-new ip restriction rule Note: As long as at least one cidr was successfully saved a 2XX will be returned. Check the `extra` key within the response for a list of cidrs that failed to save. Needs approval: Changes which IP addresses can reach the account.',
	},
	'ipRestrictions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an IP restriction rule. Needs approval: Removes the IP rule: addresses it covered may lose or gain access.',
	},
	'ipRestrictions.enable': {
		riskLevel: 'destructive',
		description:
			'Toggle the enablement of the IP restriction feature. Needs approval: Turns IP restrictions on or off for the account.',
	},
	'ipRestrictions.get': {
		riskLevel: 'read',
		description: 'Get one IP restriction rule with its CIDR ranges.',
	},
	'ipRestrictions.list': {
		riskLevel: 'read',
		description: 'List the IP restriction rules of the account.',
	},
	'ipRestrictions.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing ip restriction rule Note: As long as at least one cidr was successfully saved a 2XX will be returned. Check the `extra` key within the response for a list of cidrs that failed to save. Needs approval: Changes which IP addresses can reach the account.',
	},
	'ipRestrictions.validateClientIp': {
		riskLevel: 'read',
		description:
			'This endpoint returns whether the client ip is acceptable based on the configured ip restriction rules associated to the rule set.',
	},
	'ipRestrictions.validateClientIpWithout': {
		riskLevel: 'read',
		description:
			'This endpoint returns whether the client ip is acceptable based on the configured ip restriction rules associated to the rule set - excluding the ip rule id passed into the url.',
	},
	'jobs.create': {
		riskLevel: 'destructive',
		description:
			"Create a new job. Needs approval: Sets dbt commands the job runs on the warehouse, on a schedule or when triggered. Each successful model each run builds counts toward the plan's monthly models-built quota.",
	},
	'jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a job. Needs approval: Deletes the job.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a job.',
	},
	'jobs.getLatestArtifact': {
		riskLevel: 'read',
		description:
			"Download an artifact (such as `manifest.json`) of the job's latest run that matches the filters.",
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'List jobs for the given account.',
	},
	'jobs.listTimezones': {
		riskLevel: 'read',
		description: 'The IANA timezone names a job schedule may use.',
	},
	'jobs.rerun': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to retry a failed run for a job from the point of failure, if the run failed. Otherwise trigger a new run. When this endpoint returns a successful response, a new run will be enqueued for the account. Users can poll the Get run endpoint to poll the run until it completes. After the run has completed, users can use the Get run artifact endpoint to download artifacts generated by the run. Needs approval: Starts a run: the failed run again from its point of failure, else a new run. It rebuilds the job's models on the warehouse, sends the job's notifications and webhooks, and can start jobs that run when it completes. Each successful model the run builds counts toward the plan's monthly models-built quota.",
	},
	'jobs.run': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to kick off a run for a job. When this endpoint returns a successful response, a new run will be enqueued for the account. Users can poll the Get run endpoint to poll the run until it completes. After the run has completed, users can use the Get run artifact endpoint to download artifacts generated by the run. Needs approval: Runs the job's dbt commands on the warehouse; `steps_override` and `schema_override` can run any dbt command or write to another schema. It rebuilds the job's models on the warehouse, sends the job's notifications and webhooks, and can start jobs that run when it completes. Each successful model the run builds counts toward the plan's monthly models-built quota.",
	},
	'jobs.update': {
		riskLevel: 'destructive',
		description:
			"Update a job. Needs approval: Changes the dbt commands the job runs on the warehouse, or its schedule. Each successful model each run builds counts toward the plan's monthly models-built quota.",
	},
	'licenseMaps.create': {
		riskLevel: 'destructive',
		description:
			'Map SSO groups to a license type (developer, read_only, it or analyst). Needs approval: Maps an SSO group to a license type, which decides what its members can do.',
	},
	'licenseMaps.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a mapping from SSO groups to a license type. Needs approval: Removes the SSO group to license mapping.',
	},
	'licenseMaps.get': {
		riskLevel: 'read',
		description: 'Get one mapping from SSO groups to a license type.',
	},
	'licenseMaps.list': {
		riskLevel: 'read',
		description: 'List the mappings from SSO groups to license types.',
	},
	'licenseMaps.update': {
		riskLevel: 'destructive',
		description:
			'Update a mapping from SSO groups to a license type. Needs approval: Changes the license an SSO group maps to.',
	},
	'licenses.list': {
		riskLevel: 'read',
		description:
			'List how many licenses of each type the account has and has assigned.',
	},
	'licenses.updatePermissions': {
		riskLevel: 'destructive',
		description:
			"Change a user's license type and permissions in the account (`id` is the user's permission record). Needs approval: Changes the user's license and permissions in the account.",
	},
	'lineageIntegrations.create': {
		riskLevel: 'destructive',
		description:
			'Connect a BI tool (Tableau or Power BI) so dbt Explorer shows its dashboards in lineage. Needs approval: Connects a BI tool with its access token; dbt reads it.',
	},
	'lineageIntegrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a BI lineage integration. Needs approval: Deletes the BI tool integration.',
	},
	'lineageIntegrations.get': {
		riskLevel: 'read',
		description: 'Get one BI lineage integration with its settings.',
	},
	'lineageIntegrations.list': {
		riskLevel: 'read',
		description:
			"List the project's BI lineage integrations (Tableau, Power BI).",
	},
	'lineageIntegrations.listChildCollections': {
		riskLevel: 'read',
		description: 'List the collections inside one BI tool collection.',
	},
	'lineageIntegrations.listCollections': {
		riskLevel: 'read',
		description:
			'List the top-level collections (projects, workspaces) the BI tool holds, for choosing which to watch.',
	},
	'lineageIntegrations.update': {
		riskLevel: 'destructive',
		description:
			"Update a BI lineage integration's name or settings. Needs approval: Changes the BI tool's address or access token.",
	},
	'lineageIntegrations.updateSelections': {
		riskLevel: 'write',
		description:
			'Choose which BI tool collections dbt watches for lineage: add some, remove others by identifier.',
	},
	'managedRepositories.create': {
		riskLevel: 'write',
		description: 'Create a new dbt Cloud managed repository.',
	},
	'managedRepositories.download': {
		riskLevel: 'read',
		description: 'Download a dbt-managed repository as a ZIP archive.',
	},
	'migration.getEligibility': {
		riskLevel: 'read',
		description:
			'Return ordered eligibility results for 1-100 projects. Unavailable projects have no status.',
	},
	'migrationInventory.commitEnvironmentOverrides': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Save eligible settings to Latest and deactivate active trials, regardless of run outcomes. Explicit 1-100 environment IDs are atomic and require every environment to have an active trial. all:true with view selects only active Latest trials in bounded slices of up to 1000 environments; skips environments without write capability or Latest availability and returns a continuation cursor. Each slice is atomic. 409 means an explicit trial is inactive; 404 hides unavailable resources; 403 means insufficient token scope; 408 means the selection timed out and nothing changed. Needs approval: Makes the trial environment overrides permanent.',
	},
	'migrationInventory.disableEnvironmentOverrides': {
		riskLevel: 'write',
		description:
			'Revert environments to their configured versions without changing version pins. Each actual revert records a new migration change; already reverted or never upgraded environments are unchanged. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes. Invalid selections return 400.',
	},
	'migrationInventory.enableEnvironmentOverrides': {
		riskLevel: 'write',
		description:
			'Upgrade environments to latest. Each actual change records a new migration change; environments already on latest keep their current change. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction, skips environments the actor cannot change, and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes; 409 means an environment no longer has legacy workloads. Invalid selections or unsupported targets return 400.',
	},
	'migrationInventory.getSummary': {
		riskLevel: 'read',
		description:
			'Summarize readable inventory for an account or project. The view filters environment_count; compliance covers all readable resources in scope. Pagination and ordering parameters are rejected. include_action_counts adds advisory counts for all matching environments after optional deselections. Returns 404 for an unavailable account or project.',
	},
	'migrationInventory.listEnvironments': {
		riskLevel: 'read',
		description:
			'List readable environments with legacy workloads or a saved migration override, in ascending ID order. include_summary adds the same scoped summary as GET /summary/ under extra.migration_summary, using the same read permissions. Returns 400 for invalid pagination or ordering and 404 for an unavailable account or project. Write capabilities are advisory: insufficient_permissions blocks changes, and no_legacy_workloads blocks enabling an environment without legacy workloads.',
	},
	'migrationInventory.listJobGroups': {
		riskLevel: 'read',
		description:
			'Return independently paginated compliant and legacy jobs with all-history last runs and runs attributed to the current migration change.',
	},
	'notifications.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Job Notification configuration to trigger notifications for job successes, failures, or cancelations. Notifications can be sent to a dbt Cloud user, an external email address, or a Slack channel. Needs approval: Sends run results to the email address or Slack channel it names.',
	},
	'notifications.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a job notification. Needs approval: Stops the notification.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description: 'Fetch notification configurations.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'List notification configurations.',
	},
	'notifications.unsubscribe': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Clear out all email notification configurations for the user making the request. Needs approval: Removes every email notification set up for the token's user.",
	},
	'notifications.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing Job Notification configuration. Needs approval: Can change where run results go.',
	},
	'oauthConfigurations.create': {
		riskLevel: 'destructive',
		description:
			'Create a new OAuthConfiguration. Needs approval: Adds an OAuth app (client ID and secret) users sign in to the warehouse with.',
	},
	'oauthConfigurations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an OAuth Configuration. Needs approval: Deletes the OAuth app; users sign in to the warehouse another way.',
	},
	'oauthConfigurations.get': {
		riskLevel: 'read',
		description: 'Retrieve an OAuth Configuration.',
	},
	'oauthConfigurations.list': {
		riskLevel: 'read',
		description: 'List OAuthConfigurations.',
	},
	'oauthConfigurations.update': {
		riskLevel: 'destructive',
		description:
			'Update an OAuthConfiguration. Needs approval: Changes the OAuth app users sign in to the warehouse with.',
	},
	'personalAccessTokens.create': {
		riskLevel: 'destructive',
		description:
			'Create a personal access token for a user, scoped to the account. Needs approval: Creates a personal access token and returns it.',
	},
	'personalAccessTokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a personal access token. Needs approval: Deletes the personal access token; anything using it stops working.',
	},
	'personalAccessTokens.get': {
		riskLevel: 'read',
		description:
			'Get one personal access token of a user (its value is removed).',
	},
	'personalAccessTokens.list': {
		riskLevel: 'read',
		description:
			"List a user's personal access tokens for the account (names and dates; the token values are removed).",
	},
	'personalAccessTokens.rotate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Rotate a personal access token: dbt issues a new value and the old one stops working. Needs approval: Replaces the personal access token and returns the new one; the old one stops working.',
	},
	'privateEndpoints.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Private Endpoints List Alias View. Needs approval: Adds a private endpoint dbt connects through.',
	},
	'privateEndpoints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'. Needs approval: Deletes the private endpoint; connections through it stop working.',
	},
	'privateEndpoints.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific Private Endpoint.',
	},
	'privateEndpoints.list': {
		riskLevel: 'read',
		description: 'List all Private Endpoints.',
	},
	'privateEndpoints.update': {
		riskLevel: 'destructive',
		description:
			'. Needs approval: Changes a private endpoint dbt connects through.',
	},
	'profiles.create': {
		riskLevel: 'write',
		description:
			'Create a new profile. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
	},
	'profiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing profile. The profile must not be assigned to any deployment environments in order to be deleted. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs. Needs approval: Deletes the profile.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific profile. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description:
			'List profiles. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
	},
	'profiles.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing profile. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs. Needs approval: Can swap the connection or warehouse credentials the profile gives the environment's runs.",
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a new Project.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Project. Needs approval: Deletes the project with its environments, jobs and run history.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Get one project with its connection, repository and settings.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: "List the account's projects, with paging and name filters.",
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			"Update a project's name, description, repository, connection or other settings. Needs approval: Can point the project, and every job in it, at another warehouse connection or Git repository.",
	},
	'repositories.create': {
		riskLevel: 'write',
		description: 'Create a new repository for the given project.',
	},
	'repositories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a repository. Needs approval: Removes the project's repository.",
	},
	'repositories.get': {
		riskLevel: 'read',
		description: 'Get a repository by ID.',
	},
	'repositories.list': {
		riskLevel: 'read',
		description: 'List repositories for the given project.',
	},
	'repositories.update': {
		riskLevel: 'destructive',
		description:
			'Update a repository. Needs approval: Can point the project at another Git repository; its jobs then run that code.',
	},
	'runs.cancel': {
		riskLevel: 'write',
		description:
			'Cancel a queued or running job run. A run that already finished is left as it is.',
	},
	'runs.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a run.',
	},
	'runs.getArtifact': {
		riskLevel: 'read',
		description:
			'Download one artifact of a completed run, such as `manifest.json`, `run_results.json`, `catalog.json` or `sources.json` (`remainder` is its path; nested paths keep their slashes). Pass `step` for the artifacts of one step.',
	},
	'runs.getFailureDetails': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get details about a retryable run that has failed.',
	},
	'runs.getStep': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific step of a run.',
	},
	'runs.list': {
		riskLevel: 'read',
		description:
			'List runs for an account. Pass array query parameters, such as `finished_at__range`, `created_at__range`, and `status__in`, as a single URL-encoded JSON array string rather than repeated query parameters. For date ranges, pass two ISO 8601 UTC timestamps (`YYYY-MM-DDTHH:MM:SSZ`). For example, use `curl -G` with `--data-urlencode` to filter runs by `finished_at__range`: ``shell curl -G "https://YOUR_ACCESS_URL/api/v2/accounts/YOUR_ACCOUNT_ID/runs/" \\ --header "Authorization: Token YOUR_TOKEN" \\ --data-urlencode \'finished_at__range=["2026-11-01T00:00:00Z","2026-11-02T00:00:00Z"]\' ``',
	},
	'runs.listArtifacts': {
		riskLevel: 'read',
		description: 'Retrieve the list of artifacts generated for a run.',
	},
	'runs.retry': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to retry a failed run. When this endpoint returns a successful response, a new run will be enqueued. Users can poll the Get Run endpoint until it completes. After the run has completed, users can use the Get Run Artifact endpoint to download artifacts generated by the run. Needs approval: Starts the failed run again from its point of failure. It rebuilds the job's models on the warehouse, sends the job's notifications and webhooks, and can start jobs that run when it completes. Each successful model the run builds counts toward the plan's monthly models-built quota.",
	},
	'scim.getResourceType': {
		riskLevel: 'read',
		description: 'Get Supported SCIM Resource Type Details.',
	},
	'scim.getSchema': {
		riskLevel: 'read',
		description: 'Get Supported SCIM Schema Details.',
	},
	'scim.getServiceProviderConfig': {
		riskLevel: 'read',
		description: 'Get the SCIM Service Provider Config.',
	},
	'scim.groups.create': {
		riskLevel: 'destructive',
		description:
			'Create a group via SCIM. Needs approval: Provisions a group and its members.',
	},
	'scim.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group via SCIM. Needs approval: Deletes the group.',
	},
	'scim.groups.get': {
		riskLevel: 'read',
		description: 'Get a group via SCIM.',
	},
	'scim.groups.list': {
		riskLevel: 'read',
		description: 'List all groups via SCIM.',
	},
	'scim.groups.replace': {
		riskLevel: 'destructive',
		description:
			"Update a group via SCIM using PUT. Needs approval: Replaces the group's members.",
	},
	'scim.groups.update': {
		riskLevel: 'destructive',
		description:
			"Update a group via SCIM using PATCH. Needs approval: Changes the group's members.",
	},
	'scim.listResourceTypes': {
		riskLevel: 'read',
		description: 'Get Supported SCIM Resource Types.',
	},
	'scim.listSchemas': {
		riskLevel: 'read',
		description: 'Get Supported SCIM Schemas.',
	},
	'scim.users.create': {
		riskLevel: 'destructive',
		description:
			'Create a user via SCIM. SCIM create and replace user calls are limited to 20 every 5 seconds per account; dbt answers 429 with a Retry-After. Needs approval: Provisions a user into the account.',
	},
	'scim.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a user via SCIM. This endpoint will remove the users license from the account. Needs approval: Removes the user from the account.',
	},
	'scim.users.get': {
		riskLevel: 'read',
		description: 'Get a user via SCIM.',
	},
	'scim.users.list': {
		riskLevel: 'read',
		description: 'List all users via SCIM.',
	},
	'scim.users.replace': {
		riskLevel: 'destructive',
		description:
			"Replace a user via SCIM using PUT. SCIM create and replace user calls are limited to 20 every 5 seconds per account; dbt answers 429 with a Retry-After. Needs approval: Replaces the user's SCIM record, including whether they are active.",
	},
	'scim.users.update': {
		riskLevel: 'destructive',
		description:
			"Update a user attribute(s) via SCIM. Needs approval: Changes the user's SCIM record, including whether they are active.",
	},
	'scimConfig.create': {
		riskLevel: 'destructive',
		description:
			'Create SCIM configuration for the account. Needs approval: Turns on SCIM provisioning for the account.',
	},
	'scimConfig.createToken': {
		riskLevel: 'destructive',
		description:
			'Create a SCIM token. Needs approval: Creates a SCIM token and returns it.',
	},
	'scimConfig.deleteToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the specified SCIM token. Needs approval: Deletes the SCIM token; provisioning with it stops.',
	},
	'scimConfig.get': {
		riskLevel: 'read',
		description: 'Retrieve the SCIM configuration for the account.',
	},
	'scimConfig.getToken': {
		riskLevel: 'read',
		description: 'Retrieve the specified SCIM token.',
	},
	'scimConfig.listTokens': {
		riskLevel: 'read',
		description: 'Retrieve all SCIM tokens.',
	},
	'semanticLayerCredentials.list': {
		riskLevel: 'read',
		description:
			'List the Semantic Layer credentials of the account and the service tokens that use them.',
	},
	'serviceTokens.create': {
		riskLevel: 'destructive',
		description:
			"This endpoint is used to generate a new service token for the account. A personal access token can't create service tokens: dbt answers 400, so call this with a service token that has Account Admin permission. Needs approval: Creates a service token and returns it.",
	},
	'serviceTokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a service token. Needs approval: Deletes the service token; anything using it stops working.',
	},
	'serviceTokens.get': {
		riskLevel: 'read',
		description:
			'Get one service token with its permissions (its value is removed).',
	},
	'serviceTokens.list': {
		riskLevel: 'read',
		description:
			"Lists the tokens the caller can see. With `service_principal_id`, that principal's tokens, or none if the caller can't see it. Without it, a caller who can read service tokens gets the account's tokens as before; anyone else gets the tokens of every principal they can see.",
	},
	'serviceTokens.listPermissions': {
		riskLevel: 'read',
		description: 'List permissions of a given ServiceToken for an account.',
	},
	'serviceTokens.update': {
		riskLevel: 'destructive',
		description:
			"Update a service token's name, state or permission sets. Needs approval: Changes the token's name, state or permissions.",
	},
	'sshTunnels.create': {
		riskLevel: 'destructive',
		description:
			'Create a new SSH tunnel to encrypt traffic for a given connection. Needs approval: Adds an SSH tunnel the warehouse connection goes through.',
	},
	'sshTunnels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an SSH tunnel. Needs approval: Deletes the SSH tunnel; connections through it stop working.',
	},
	'sshTunnels.get': {
		riskLevel: 'read',
		description: 'Retrieve an SSH tunnel.',
	},
	'sshTunnels.list': {
		riskLevel: 'read',
		description:
			"List the account's SSH tunnels: host, port, user and the public key to install on the bastion.",
	},
	'sshTunnels.update': {
		riskLevel: 'destructive',
		description:
			'Update an SSH tunnel. Needs approval: Changes the SSH host the warehouse connection goes through.',
	},
	'userCredentials.create': {
		riskLevel: 'destructive',
		description:
			"Associate a set of development credentials with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials. Needs approval: Stores the user's warehouse credentials for a project.",
	},
	'userCredentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a development credentials / user association. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials. Needs approval: Deletes the user's stored warehouse credentials.",
	},
	'userCredentials.get': {
		riskLevel: 'read',
		description:
			"Get a development credentials association for a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
	},
	'userCredentials.list': {
		riskLevel: 'read',
		description:
			"List the development credentials associated with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
	},
	'userCredentials.update': {
		riskLevel: 'destructive',
		description:
			"Update which development credentials are associated with a specific user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials. Needs approval: Changes the user's stored warehouse credentials.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get one user of the account with their licenses and permissions.',
	},
	'users.getProfile': {
		riskLevel: 'read',
		description:
			"Get a user's profile (name, email, the accounts they belong to). Pass the token owner's own id.",
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users for a given account.',
	},
	'users.updateProfile': {
		riskLevel: 'write',
		description: "Update a user's first and last name.",
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Create a new webhook subscription. Needs approval: Sends run events to the URL it names and returns the webhook's signing secret (hmac_secret).",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific subscription. Needs approval: Deletes the webhook; its URL gets no more events.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get a specific subscription with a subscription id.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Given an account id list all webhook subscriptions.',
	},
	'webhooks.listEventReceipts': {
		riskLevel: 'read',
		description: 'Get the receipt for a given subscription id and event id.',
	},
	'webhooks.listEvents': {
		riskLevel: 'read',
		description: 'Get all events for a specific subscription.',
	},
	'webhooks.test': {
		riskLevel: 'write',
		description: 'Test the client endpoint for a given subscription.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Edit a subscription given a subscription id. Needs approval: Can change the URL run events go to.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dbtcloudEndpointsNested>;
