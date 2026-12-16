// Generated from Neon's OpenAPI v2 (neon.com/api_spec/release/v2.json). Run the Neon generator (corsair-brain kits/plugin-gen/neon) to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createNeonOperation as op } from '../operations';
export const neonGeneratedEndpointsNested = {
	aiGateway: {
		getProjectBranchAiGateway: op('aiGateway.getProjectBranchAiGateway'),
	},
	apiKeys: {
		createApiKey: op('apiKeys.createApiKey'),
		listApiKeys: op('apiKeys.listApiKeys'),
		revokeApiKey: op('apiKeys.revokeApiKey'),
	},
	auth: {
		addBranchNeonAuthOauthProvider: op('auth.addBranchNeonAuthOauthProvider'),
		addBranchNeonAuthTrustedDomain: op('auth.addBranchNeonAuthTrustedDomain'),
		createBranchNeonAuthNewUser: op('auth.createBranchNeonAuthNewUser'),
		createNeonAuth: op('auth.createNeonAuth'),
		createNeonAuthOAuthClient: op('auth.createNeonAuthOAuthClient'),
		createNeonAuthProviderSDKKeys: op('auth.createNeonAuthProviderSDKKeys'),
		deleteBranchNeonAuthOauthProvider: op(
			'auth.deleteBranchNeonAuthOauthProvider',
		),
		deleteBranchNeonAuthTrustedDomain: op(
			'auth.deleteBranchNeonAuthTrustedDomain',
		),
		deleteBranchNeonAuthUser: op('auth.deleteBranchNeonAuthUser'),
		deleteNeonAuthDomainFromRedirectURIWhitelist: op(
			'auth.deleteNeonAuthDomainFromRedirectURIWhitelist',
		),
		deleteNeonAuthOAuthClient: op('auth.deleteNeonAuthOAuthClient'),
		disableNeonAuth: op('auth.disableNeonAuth'),
		getAuthDetails: op('auth.getAuthDetails'),
		getNeonAuth: op('auth.getNeonAuth'),
		getNeonAuthAllowLocalhost: op('auth.getNeonAuthAllowLocalhost'),
		getNeonAuthEmailAndPasswordConfig: op(
			'auth.getNeonAuthEmailAndPasswordConfig',
		),
		getNeonAuthEmailProvider: op('auth.getNeonAuthEmailProvider'),
		getNeonAuthOAuthClient: op('auth.getNeonAuthOAuthClient'),
		getNeonAuthOAuthProviderPlugin: op('auth.getNeonAuthOAuthProviderPlugin'),
		getNeonAuthPhoneNumberPlugin: op('auth.getNeonAuthPhoneNumberPlugin'),
		getNeonAuthPluginConfigs: op('auth.getNeonAuthPluginConfigs'),
		getNeonAuthWebhookConfig: op('auth.getNeonAuthWebhookConfig'),
		listBranchNeonAuthOauthProviders: op(
			'auth.listBranchNeonAuthOauthProviders',
		),
		listBranchNeonAuthTrustedDomains: op(
			'auth.listBranchNeonAuthTrustedDomains',
		),
		listNeonAuthOAuthClients: op('auth.listNeonAuthOAuthClients'),
		listNeonAuthOauthProviders: op('auth.listNeonAuthOauthProviders'),
		rotateNeonAuthOAuthClientSecret: op('auth.rotateNeonAuthOAuthClientSecret'),
		sendNeonAuthEmailProviderTest: op('auth.sendNeonAuthEmailProviderTest'),
		sendNeonAuthTestEmail: op('auth.sendNeonAuthTestEmail'),
		transferNeonAuthProviderProject: op('auth.transferNeonAuthProviderProject'),
		updateBranchNeonAuthOauthProvider: op(
			'auth.updateBranchNeonAuthOauthProvider',
		),
		updateNeonAuthAllowLocalhost: op('auth.updateNeonAuthAllowLocalhost'),
		updateNeonAuthEmailAndPasswordConfig: op(
			'auth.updateNeonAuthEmailAndPasswordConfig',
		),
		updateNeonAuthEmailProvider: op('auth.updateNeonAuthEmailProvider'),
		updateNeonAuthMagicLinkPlugin: op('auth.updateNeonAuthMagicLinkPlugin'),
		updateNeonAuthOAuthClient: op('auth.updateNeonAuthOAuthClient'),
		updateNeonAuthOAuthProviderPlugin: op(
			'auth.updateNeonAuthOAuthProviderPlugin',
		),
		updateNeonAuthOauthProvider: op('auth.updateNeonAuthOauthProvider'),
		updateNeonAuthOrganizationPlugin: op(
			'auth.updateNeonAuthOrganizationPlugin',
		),
		updateNeonAuthPhoneNumberPlugin: op('auth.updateNeonAuthPhoneNumberPlugin'),
		updateNeonAuthUserRole: op('auth.updateNeonAuthUserRole'),
		updateNeonAuthWebhookConfig: op('auth.updateNeonAuthWebhookConfig'),
	},
	branches: {
		countProjectBranches: op('branches.countProjectBranches'),
		createProjectBranch: op('branches.createProjectBranch'),
		createProjectBranchAnonymized: op('branches.createProjectBranchAnonymized'),
		deleteProjectBranch: op('branches.deleteProjectBranch'),
		finalizeRestoreBranch: op('branches.finalizeRestoreBranch'),
		getAnonymizedBranchStatus: op('branches.getAnonymizedBranchStatus'),
		getMaskingRules: op('branches.getMaskingRules'),
		getProjectBranch: op('branches.getProjectBranch'),
		getProjectBranchSchema: op('branches.getProjectBranchSchema'),
		getProjectBranchSchemaComparison: op(
			'branches.getProjectBranchSchemaComparison',
		),
		listProjectBranchEndpoints: op('branches.listProjectBranchEndpoints'),
		listProjectBranches: op('branches.listProjectBranches'),
		restoreProjectBranch: op('branches.restoreProjectBranch'),
		setDefaultProjectBranch: op('branches.setDefaultProjectBranch'),
		startAnonymization: op('branches.startAnonymization'),
		updateMaskingRules: op('branches.updateMaskingRules'),
		updateProjectBranch: op('branches.updateProjectBranch'),
	},
	computeEndpoints: {
		createProjectEndpoint: op('computeEndpoints.createProjectEndpoint'),
		deleteProjectEndpoint: op('computeEndpoints.deleteProjectEndpoint'),
		getProjectEndpoint: op('computeEndpoints.getProjectEndpoint'),
		listProjectEndpoints: op('computeEndpoints.listProjectEndpoints'),
		restartProjectEndpoint: op('computeEndpoints.restartProjectEndpoint'),
		startProjectEndpoint: op('computeEndpoints.startProjectEndpoint'),
		suspendProjectEndpoint: op('computeEndpoints.suspendProjectEndpoint'),
		updateProjectEndpoint: op('computeEndpoints.updateProjectEndpoint'),
	},
	consumption: {
		getConsumptionHistoryPerBranchV2: op(
			'consumption.getConsumptionHistoryPerBranchV2',
		),
		getConsumptionHistoryPerProject: op(
			'consumption.getConsumptionHistoryPerProject',
		),
		getConsumptionHistoryPerProjectV2: op(
			'consumption.getConsumptionHistoryPerProjectV2',
		),
	},
	credentials: {
		createCredential: op('credentials.createCredential'),
		listCredentials: op('credentials.listCredentials'),
		revealCredential: op('credentials.revealCredential'),
		revokeCredential: op('credentials.revokeCredential'),
		rotateCredential: op('credentials.rotateCredential'),
	},
	customDomains: {
		deleteProjectBranchCustomDomain: op(
			'customDomains.deleteProjectBranchCustomDomain',
		),
		listProjectBranchCustomDomains: op(
			'customDomains.listProjectBranchCustomDomains',
		),
		registerProjectBranchCustomDomain: op(
			'customDomains.registerProjectBranchCustomDomain',
		),
	},
	dataApi: {
		createProjectBranchDataAPI: op('dataApi.createProjectBranchDataAPI'),
		deleteProjectBranchDataAPI: op('dataApi.deleteProjectBranchDataAPI'),
		getProjectBranchDataAPI: op('dataApi.getProjectBranchDataAPI'),
		updateProjectBranchDataAPI: op('dataApi.updateProjectBranchDataAPI'),
	},
	databases: {
		createProjectBranchDatabase: op('databases.createProjectBranchDatabase'),
		deleteProjectBranchDatabase: op('databases.deleteProjectBranchDatabase'),
		getProjectBranchDatabase: op('databases.getProjectBranchDatabase'),
		listProjectBranchDatabases: op('databases.listProjectBranchDatabases'),
		updateProjectBranchDatabase: op('databases.updateProjectBranchDatabase'),
	},
	functions: {
		createProjectBranchFunctionDeployment: op(
			'functions.createProjectBranchFunctionDeployment',
		),
		deleteProjectBranchFunction: op('functions.deleteProjectBranchFunction'),
		getProjectBranchFunction: op('functions.getProjectBranchFunction'),
		listProjectBranchFunctions: op('functions.listProjectBranchFunctions'),
		updateProjectBranchFunction: op('functions.updateProjectBranchFunction'),
	},
	logs: {
		listProjectBranchLogFieldValues: op('logs.listProjectBranchLogFieldValues'),
		listProjectBranchLogFields: op('logs.listProjectBranchLogFields'),
		queryProjectBranchLogs: op('logs.queryProjectBranchLogs'),
		updateNeonAuthLogsExport: op('logs.updateNeonAuthLogsExport'),
	},
	organizations: {
		createOrgApiKey: op('organizations.createOrgApiKey'),
		createOrganizationInvitations: op(
			'organizations.createOrganizationInvitations',
		),
		deleteOrganizationSpendingLimit: op(
			'organizations.deleteOrganizationSpendingLimit',
		),
		disableOrganizationSpendingLimit: op(
			'organizations.disableOrganizationSpendingLimit',
		),
		getOrganization: op('organizations.getOrganization'),
		getOrganizationInvitations: op('organizations.getOrganizationInvitations'),
		getOrganizationMember: op('organizations.getOrganizationMember'),
		getOrganizationMembers: op('organizations.getOrganizationMembers'),
		getOrganizationSpendingLimit: op(
			'organizations.getOrganizationSpendingLimit',
		),
		listOrgApiKeys: op('organizations.listOrgApiKeys'),
		removeOrganizationMember: op('organizations.removeOrganizationMember'),
		revokeOrgApiKey: op('organizations.revokeOrgApiKey'),
		setOrganizationSpendingLimit: op(
			'organizations.setOrganizationSpendingLimit',
		),
		transferProjectsFromOrgToOrg: op(
			'organizations.transferProjectsFromOrgToOrg',
		),
		transferProjectsFromUserToOrg: op(
			'organizations.transferProjectsFromUserToOrg',
		),
		updateOrganizationMember: op('organizations.updateOrganizationMember'),
	},
	projects: {
		acceptProjectTransferRequest: op('projects.acceptProjectTransferRequest'),
		addProjectJWKS: op('projects.addProjectJWKS'),
		countProjects: op('projects.countProjects'),
		createProject: op('projects.createProject'),
		createProjectTransferRequest: op('projects.createProjectTransferRequest'),
		deleteProject: op('projects.deleteProject'),
		deleteProjectJWKS: op('projects.deleteProjectJWKS'),
		getAvailablePreloadLibraries: op('projects.getAvailablePreloadLibraries'),
		getConnectionURI: op('projects.getConnectionURI'),
		getProject: op('projects.getProject'),
		getProjectAdvisorSecurityIssues: op(
			'projects.getProjectAdvisorSecurityIssues',
		),
		getProjectJWKS: op('projects.getProjectJWKS'),
		getProjectOperation: op('projects.getProjectOperation'),
		grantPermissionToProject: op('projects.grantPermissionToProject'),
		listProjectMembers: op('projects.listProjectMembers'),
		listProjectOperations: op('projects.listProjectOperations'),
		listProjectPermissions: op('projects.listProjectPermissions'),
		listProjects: op('projects.listProjects'),
		listSharedProjects: op('projects.listSharedProjects'),
		recoverProject: op('projects.recoverProject'),
		removeProjectMemberRole: op('projects.removeProjectMemberRole'),
		revokePermissionFromProject: op('projects.revokePermissionFromProject'),
		setProjectMemberRole: op('projects.setProjectMemberRole'),
		updateProject: op('projects.updateProject'),
	},
	realtime: {
		disableProjectBranchRealtime: op('realtime.disableProjectBranchRealtime'),
		enableProjectBranchRealtime: op('realtime.enableProjectBranchRealtime'),
		getProjectBranchRealtime: op('realtime.getProjectBranchRealtime'),
		getProjectBranchRealtimeSecret: op(
			'realtime.getProjectBranchRealtimeSecret',
		),
		rotateProjectBranchRealtimeSecret: op(
			'realtime.rotateProjectBranchRealtimeSecret',
		),
	},
	regions: {
		getActiveRegions: op('regions.getActiveRegions'),
	},
	roles: {
		createProjectBranchRole: op('roles.createProjectBranchRole'),
		deleteProjectBranchRole: op('roles.deleteProjectBranchRole'),
		getProjectBranchRole: op('roles.getProjectBranchRole'),
		getProjectBranchRolePassword: op('roles.getProjectBranchRolePassword'),
		listProjectBranchRoles: op('roles.listProjectBranchRoles'),
		resetProjectBranchRolePassword: op('roles.resetProjectBranchRolePassword'),
		updateProjectBranchRole: op('roles.updateProjectBranchRole'),
	},
	snapshots: {
		createSnapshot: op('snapshots.createSnapshot'),
		deleteSnapshot: op('snapshots.deleteSnapshot'),
		getSnapshotSchedule: op('snapshots.getSnapshotSchedule'),
		listSnapshots: op('snapshots.listSnapshots'),
		restoreSnapshot: op('snapshots.restoreSnapshot'),
		setSnapshotSchedule: op('snapshots.setSnapshotSchedule'),
		updateSnapshot: op('snapshots.updateSnapshot'),
	},
	storage: {
		createProjectBranchBucket: op('storage.createProjectBranchBucket'),
		deleteProjectBranchBucket: op('storage.deleteProjectBranchBucket'),
		deleteProjectBranchBucketObject: op(
			'storage.deleteProjectBranchBucketObject',
		),
		deleteProjectBranchBucketObjectsByPrefix: op(
			'storage.deleteProjectBranchBucketObjectsByPrefix',
		),
		getProjectBranchBucketObject: op('storage.getProjectBranchBucketObject'),
		getProjectBranchStorage: op('storage.getProjectBranchStorage'),
		listProjectBranchBucketObjects: op(
			'storage.listProjectBranchBucketObjects',
		),
		listProjectBranchBuckets: op('storage.listProjectBranchBuckets'),
		presignProjectBranchBucketObject: op(
			'storage.presignProjectBranchBucketObject',
		),
	},
	triggers: {
		createProjectBranchTrigger: op('triggers.createProjectBranchTrigger'),
		deleteProjectBranchTrigger: op('triggers.deleteProjectBranchTrigger'),
		getProjectBranchTrigger: op('triggers.getProjectBranchTrigger'),
		listProjectBranchTriggers: op('triggers.listProjectBranchTriggers'),
		updateProjectBranchTrigger: op('triggers.updateProjectBranchTrigger'),
	},
	users: {
		getCurrentUserInfo: op('users.getCurrentUserInfo'),
		getCurrentUserOrganizations: op('users.getCurrentUserOrganizations'),
	},
	vpc: {
		assignOrganizationVPCEndpoint: op('vpc.assignOrganizationVPCEndpoint'),
		assignProjectVPCEndpoint: op('vpc.assignProjectVPCEndpoint'),
		deleteOrganizationVPCEndpoint: op('vpc.deleteOrganizationVPCEndpoint'),
		deleteProjectVPCEndpoint: op('vpc.deleteProjectVPCEndpoint'),
		getOrganizationVPCEndpointDetails: op(
			'vpc.getOrganizationVPCEndpointDetails',
		),
		getRegionVPCEndpointServices: op('vpc.getRegionVPCEndpointServices'),
		listOrganizationVPCEndpoints: op('vpc.listOrganizationVPCEndpoints'),
		listOrganizationVPCEndpointsAllRegions: op(
			'vpc.listOrganizationVPCEndpointsAllRegions',
		),
		listProjectVPCEndpoints: op('vpc.listProjectVPCEndpoints'),
	},
} as const;
export const neonGeneratedEndpointSchemas = {
	'aiGateway.getProjectBranchAiGateway': schemaEntry(
		'aiGateway.getProjectBranchAiGateway',
	),
	'apiKeys.createApiKey': schemaEntry('apiKeys.createApiKey'),
	'apiKeys.listApiKeys': schemaEntry('apiKeys.listApiKeys'),
	'apiKeys.revokeApiKey': schemaEntry('apiKeys.revokeApiKey'),
	'auth.addBranchNeonAuthOauthProvider': schemaEntry(
		'auth.addBranchNeonAuthOauthProvider',
	),
	'auth.addBranchNeonAuthTrustedDomain': schemaEntry(
		'auth.addBranchNeonAuthTrustedDomain',
	),
	'auth.createBranchNeonAuthNewUser': schemaEntry(
		'auth.createBranchNeonAuthNewUser',
	),
	'auth.createNeonAuth': schemaEntry('auth.createNeonAuth'),
	'auth.createNeonAuthOAuthClient': schemaEntry(
		'auth.createNeonAuthOAuthClient',
	),
	'auth.createNeonAuthProviderSDKKeys': schemaEntry(
		'auth.createNeonAuthProviderSDKKeys',
	),
	'auth.deleteBranchNeonAuthOauthProvider': schemaEntry(
		'auth.deleteBranchNeonAuthOauthProvider',
	),
	'auth.deleteBranchNeonAuthTrustedDomain': schemaEntry(
		'auth.deleteBranchNeonAuthTrustedDomain',
	),
	'auth.deleteBranchNeonAuthUser': schemaEntry('auth.deleteBranchNeonAuthUser'),
	'auth.deleteNeonAuthDomainFromRedirectURIWhitelist': schemaEntry(
		'auth.deleteNeonAuthDomainFromRedirectURIWhitelist',
	),
	'auth.deleteNeonAuthOAuthClient': schemaEntry(
		'auth.deleteNeonAuthOAuthClient',
	),
	'auth.disableNeonAuth': schemaEntry('auth.disableNeonAuth'),
	'auth.getAuthDetails': schemaEntry('auth.getAuthDetails'),
	'auth.getNeonAuth': schemaEntry('auth.getNeonAuth'),
	'auth.getNeonAuthAllowLocalhost': schemaEntry(
		'auth.getNeonAuthAllowLocalhost',
	),
	'auth.getNeonAuthEmailAndPasswordConfig': schemaEntry(
		'auth.getNeonAuthEmailAndPasswordConfig',
	),
	'auth.getNeonAuthEmailProvider': schemaEntry('auth.getNeonAuthEmailProvider'),
	'auth.getNeonAuthOAuthClient': schemaEntry('auth.getNeonAuthOAuthClient'),
	'auth.getNeonAuthOAuthProviderPlugin': schemaEntry(
		'auth.getNeonAuthOAuthProviderPlugin',
	),
	'auth.getNeonAuthPhoneNumberPlugin': schemaEntry(
		'auth.getNeonAuthPhoneNumberPlugin',
	),
	'auth.getNeonAuthPluginConfigs': schemaEntry('auth.getNeonAuthPluginConfigs'),
	'auth.getNeonAuthWebhookConfig': schemaEntry('auth.getNeonAuthWebhookConfig'),
	'auth.listBranchNeonAuthOauthProviders': schemaEntry(
		'auth.listBranchNeonAuthOauthProviders',
	),
	'auth.listBranchNeonAuthTrustedDomains': schemaEntry(
		'auth.listBranchNeonAuthTrustedDomains',
	),
	'auth.listNeonAuthOAuthClients': schemaEntry('auth.listNeonAuthOAuthClients'),
	'auth.listNeonAuthOauthProviders': schemaEntry(
		'auth.listNeonAuthOauthProviders',
	),
	'auth.rotateNeonAuthOAuthClientSecret': schemaEntry(
		'auth.rotateNeonAuthOAuthClientSecret',
	),
	'auth.sendNeonAuthEmailProviderTest': schemaEntry(
		'auth.sendNeonAuthEmailProviderTest',
	),
	'auth.sendNeonAuthTestEmail': schemaEntry('auth.sendNeonAuthTestEmail'),
	'auth.transferNeonAuthProviderProject': schemaEntry(
		'auth.transferNeonAuthProviderProject',
	),
	'auth.updateBranchNeonAuthOauthProvider': schemaEntry(
		'auth.updateBranchNeonAuthOauthProvider',
	),
	'auth.updateNeonAuthAllowLocalhost': schemaEntry(
		'auth.updateNeonAuthAllowLocalhost',
	),
	'auth.updateNeonAuthEmailAndPasswordConfig': schemaEntry(
		'auth.updateNeonAuthEmailAndPasswordConfig',
	),
	'auth.updateNeonAuthEmailProvider': schemaEntry(
		'auth.updateNeonAuthEmailProvider',
	),
	'auth.updateNeonAuthMagicLinkPlugin': schemaEntry(
		'auth.updateNeonAuthMagicLinkPlugin',
	),
	'auth.updateNeonAuthOAuthClient': schemaEntry(
		'auth.updateNeonAuthOAuthClient',
	),
	'auth.updateNeonAuthOAuthProviderPlugin': schemaEntry(
		'auth.updateNeonAuthOAuthProviderPlugin',
	),
	'auth.updateNeonAuthOauthProvider': schemaEntry(
		'auth.updateNeonAuthOauthProvider',
	),
	'auth.updateNeonAuthOrganizationPlugin': schemaEntry(
		'auth.updateNeonAuthOrganizationPlugin',
	),
	'auth.updateNeonAuthPhoneNumberPlugin': schemaEntry(
		'auth.updateNeonAuthPhoneNumberPlugin',
	),
	'auth.updateNeonAuthUserRole': schemaEntry('auth.updateNeonAuthUserRole'),
	'auth.updateNeonAuthWebhookConfig': schemaEntry(
		'auth.updateNeonAuthWebhookConfig',
	),
	'branches.countProjectBranches': schemaEntry('branches.countProjectBranches'),
	'branches.createProjectBranch': schemaEntry('branches.createProjectBranch'),
	'branches.createProjectBranchAnonymized': schemaEntry(
		'branches.createProjectBranchAnonymized',
	),
	'branches.deleteProjectBranch': schemaEntry('branches.deleteProjectBranch'),
	'branches.finalizeRestoreBranch': schemaEntry(
		'branches.finalizeRestoreBranch',
	),
	'branches.getAnonymizedBranchStatus': schemaEntry(
		'branches.getAnonymizedBranchStatus',
	),
	'branches.getMaskingRules': schemaEntry('branches.getMaskingRules'),
	'branches.getProjectBranch': schemaEntry('branches.getProjectBranch'),
	'branches.getProjectBranchSchema': schemaEntry(
		'branches.getProjectBranchSchema',
	),
	'branches.getProjectBranchSchemaComparison': schemaEntry(
		'branches.getProjectBranchSchemaComparison',
	),
	'branches.listProjectBranchEndpoints': schemaEntry(
		'branches.listProjectBranchEndpoints',
	),
	'branches.listProjectBranches': schemaEntry('branches.listProjectBranches'),
	'branches.restoreProjectBranch': schemaEntry('branches.restoreProjectBranch'),
	'branches.setDefaultProjectBranch': schemaEntry(
		'branches.setDefaultProjectBranch',
	),
	'branches.startAnonymization': schemaEntry('branches.startAnonymization'),
	'branches.updateMaskingRules': schemaEntry('branches.updateMaskingRules'),
	'branches.updateProjectBranch': schemaEntry('branches.updateProjectBranch'),
	'computeEndpoints.createProjectEndpoint': schemaEntry(
		'computeEndpoints.createProjectEndpoint',
	),
	'computeEndpoints.deleteProjectEndpoint': schemaEntry(
		'computeEndpoints.deleteProjectEndpoint',
	),
	'computeEndpoints.getProjectEndpoint': schemaEntry(
		'computeEndpoints.getProjectEndpoint',
	),
	'computeEndpoints.listProjectEndpoints': schemaEntry(
		'computeEndpoints.listProjectEndpoints',
	),
	'computeEndpoints.restartProjectEndpoint': schemaEntry(
		'computeEndpoints.restartProjectEndpoint',
	),
	'computeEndpoints.startProjectEndpoint': schemaEntry(
		'computeEndpoints.startProjectEndpoint',
	),
	'computeEndpoints.suspendProjectEndpoint': schemaEntry(
		'computeEndpoints.suspendProjectEndpoint',
	),
	'computeEndpoints.updateProjectEndpoint': schemaEntry(
		'computeEndpoints.updateProjectEndpoint',
	),
	'consumption.getConsumptionHistoryPerBranchV2': schemaEntry(
		'consumption.getConsumptionHistoryPerBranchV2',
	),
	'consumption.getConsumptionHistoryPerProject': schemaEntry(
		'consumption.getConsumptionHistoryPerProject',
	),
	'consumption.getConsumptionHistoryPerProjectV2': schemaEntry(
		'consumption.getConsumptionHistoryPerProjectV2',
	),
	'credentials.createCredential': schemaEntry('credentials.createCredential'),
	'credentials.listCredentials': schemaEntry('credentials.listCredentials'),
	'credentials.revealCredential': schemaEntry('credentials.revealCredential'),
	'credentials.revokeCredential': schemaEntry('credentials.revokeCredential'),
	'credentials.rotateCredential': schemaEntry('credentials.rotateCredential'),
	'customDomains.deleteProjectBranchCustomDomain': schemaEntry(
		'customDomains.deleteProjectBranchCustomDomain',
	),
	'customDomains.listProjectBranchCustomDomains': schemaEntry(
		'customDomains.listProjectBranchCustomDomains',
	),
	'customDomains.registerProjectBranchCustomDomain': schemaEntry(
		'customDomains.registerProjectBranchCustomDomain',
	),
	'dataApi.createProjectBranchDataAPI': schemaEntry(
		'dataApi.createProjectBranchDataAPI',
	),
	'dataApi.deleteProjectBranchDataAPI': schemaEntry(
		'dataApi.deleteProjectBranchDataAPI',
	),
	'dataApi.getProjectBranchDataAPI': schemaEntry(
		'dataApi.getProjectBranchDataAPI',
	),
	'dataApi.updateProjectBranchDataAPI': schemaEntry(
		'dataApi.updateProjectBranchDataAPI',
	),
	'databases.createProjectBranchDatabase': schemaEntry(
		'databases.createProjectBranchDatabase',
	),
	'databases.deleteProjectBranchDatabase': schemaEntry(
		'databases.deleteProjectBranchDatabase',
	),
	'databases.getProjectBranchDatabase': schemaEntry(
		'databases.getProjectBranchDatabase',
	),
	'databases.listProjectBranchDatabases': schemaEntry(
		'databases.listProjectBranchDatabases',
	),
	'databases.updateProjectBranchDatabase': schemaEntry(
		'databases.updateProjectBranchDatabase',
	),
	'functions.createProjectBranchFunctionDeployment': schemaEntry(
		'functions.createProjectBranchFunctionDeployment',
	),
	'functions.deleteProjectBranchFunction': schemaEntry(
		'functions.deleteProjectBranchFunction',
	),
	'functions.getProjectBranchFunction': schemaEntry(
		'functions.getProjectBranchFunction',
	),
	'functions.listProjectBranchFunctions': schemaEntry(
		'functions.listProjectBranchFunctions',
	),
	'functions.updateProjectBranchFunction': schemaEntry(
		'functions.updateProjectBranchFunction',
	),
	'logs.listProjectBranchLogFieldValues': schemaEntry(
		'logs.listProjectBranchLogFieldValues',
	),
	'logs.listProjectBranchLogFields': schemaEntry(
		'logs.listProjectBranchLogFields',
	),
	'logs.queryProjectBranchLogs': schemaEntry('logs.queryProjectBranchLogs'),
	'logs.updateNeonAuthLogsExport': schemaEntry('logs.updateNeonAuthLogsExport'),
	'organizations.createOrgApiKey': schemaEntry('organizations.createOrgApiKey'),
	'organizations.createOrganizationInvitations': schemaEntry(
		'organizations.createOrganizationInvitations',
	),
	'organizations.deleteOrganizationSpendingLimit': schemaEntry(
		'organizations.deleteOrganizationSpendingLimit',
	),
	'organizations.disableOrganizationSpendingLimit': schemaEntry(
		'organizations.disableOrganizationSpendingLimit',
	),
	'organizations.getOrganization': schemaEntry('organizations.getOrganization'),
	'organizations.getOrganizationInvitations': schemaEntry(
		'organizations.getOrganizationInvitations',
	),
	'organizations.getOrganizationMember': schemaEntry(
		'organizations.getOrganizationMember',
	),
	'organizations.getOrganizationMembers': schemaEntry(
		'organizations.getOrganizationMembers',
	),
	'organizations.getOrganizationSpendingLimit': schemaEntry(
		'organizations.getOrganizationSpendingLimit',
	),
	'organizations.listOrgApiKeys': schemaEntry('organizations.listOrgApiKeys'),
	'organizations.removeOrganizationMember': schemaEntry(
		'organizations.removeOrganizationMember',
	),
	'organizations.revokeOrgApiKey': schemaEntry('organizations.revokeOrgApiKey'),
	'organizations.setOrganizationSpendingLimit': schemaEntry(
		'organizations.setOrganizationSpendingLimit',
	),
	'organizations.transferProjectsFromOrgToOrg': schemaEntry(
		'organizations.transferProjectsFromOrgToOrg',
	),
	'organizations.transferProjectsFromUserToOrg': schemaEntry(
		'organizations.transferProjectsFromUserToOrg',
	),
	'organizations.updateOrganizationMember': schemaEntry(
		'organizations.updateOrganizationMember',
	),
	'projects.acceptProjectTransferRequest': schemaEntry(
		'projects.acceptProjectTransferRequest',
	),
	'projects.addProjectJWKS': schemaEntry('projects.addProjectJWKS'),
	'projects.countProjects': schemaEntry('projects.countProjects'),
	'projects.createProject': schemaEntry('projects.createProject'),
	'projects.createProjectTransferRequest': schemaEntry(
		'projects.createProjectTransferRequest',
	),
	'projects.deleteProject': schemaEntry('projects.deleteProject'),
	'projects.deleteProjectJWKS': schemaEntry('projects.deleteProjectJWKS'),
	'projects.getAvailablePreloadLibraries': schemaEntry(
		'projects.getAvailablePreloadLibraries',
	),
	'projects.getConnectionURI': schemaEntry('projects.getConnectionURI'),
	'projects.getProject': schemaEntry('projects.getProject'),
	'projects.getProjectAdvisorSecurityIssues': schemaEntry(
		'projects.getProjectAdvisorSecurityIssues',
	),
	'projects.getProjectJWKS': schemaEntry('projects.getProjectJWKS'),
	'projects.getProjectOperation': schemaEntry('projects.getProjectOperation'),
	'projects.grantPermissionToProject': schemaEntry(
		'projects.grantPermissionToProject',
	),
	'projects.listProjectMembers': schemaEntry('projects.listProjectMembers'),
	'projects.listProjectOperations': schemaEntry(
		'projects.listProjectOperations',
	),
	'projects.listProjectPermissions': schemaEntry(
		'projects.listProjectPermissions',
	),
	'projects.listProjects': schemaEntry('projects.listProjects'),
	'projects.listSharedProjects': schemaEntry('projects.listSharedProjects'),
	'projects.recoverProject': schemaEntry('projects.recoverProject'),
	'projects.removeProjectMemberRole': schemaEntry(
		'projects.removeProjectMemberRole',
	),
	'projects.revokePermissionFromProject': schemaEntry(
		'projects.revokePermissionFromProject',
	),
	'projects.setProjectMemberRole': schemaEntry('projects.setProjectMemberRole'),
	'projects.updateProject': schemaEntry('projects.updateProject'),
	'realtime.disableProjectBranchRealtime': schemaEntry(
		'realtime.disableProjectBranchRealtime',
	),
	'realtime.enableProjectBranchRealtime': schemaEntry(
		'realtime.enableProjectBranchRealtime',
	),
	'realtime.getProjectBranchRealtime': schemaEntry(
		'realtime.getProjectBranchRealtime',
	),
	'realtime.getProjectBranchRealtimeSecret': schemaEntry(
		'realtime.getProjectBranchRealtimeSecret',
	),
	'realtime.rotateProjectBranchRealtimeSecret': schemaEntry(
		'realtime.rotateProjectBranchRealtimeSecret',
	),
	'regions.getActiveRegions': schemaEntry('regions.getActiveRegions'),
	'roles.createProjectBranchRole': schemaEntry('roles.createProjectBranchRole'),
	'roles.deleteProjectBranchRole': schemaEntry('roles.deleteProjectBranchRole'),
	'roles.getProjectBranchRole': schemaEntry('roles.getProjectBranchRole'),
	'roles.getProjectBranchRolePassword': schemaEntry(
		'roles.getProjectBranchRolePassword',
	),
	'roles.listProjectBranchRoles': schemaEntry('roles.listProjectBranchRoles'),
	'roles.resetProjectBranchRolePassword': schemaEntry(
		'roles.resetProjectBranchRolePassword',
	),
	'roles.updateProjectBranchRole': schemaEntry('roles.updateProjectBranchRole'),
	'snapshots.createSnapshot': schemaEntry('snapshots.createSnapshot'),
	'snapshots.deleteSnapshot': schemaEntry('snapshots.deleteSnapshot'),
	'snapshots.getSnapshotSchedule': schemaEntry('snapshots.getSnapshotSchedule'),
	'snapshots.listSnapshots': schemaEntry('snapshots.listSnapshots'),
	'snapshots.restoreSnapshot': schemaEntry('snapshots.restoreSnapshot'),
	'snapshots.setSnapshotSchedule': schemaEntry('snapshots.setSnapshotSchedule'),
	'snapshots.updateSnapshot': schemaEntry('snapshots.updateSnapshot'),
	'storage.createProjectBranchBucket': schemaEntry(
		'storage.createProjectBranchBucket',
	),
	'storage.deleteProjectBranchBucket': schemaEntry(
		'storage.deleteProjectBranchBucket',
	),
	'storage.deleteProjectBranchBucketObject': schemaEntry(
		'storage.deleteProjectBranchBucketObject',
	),
	'storage.deleteProjectBranchBucketObjectsByPrefix': schemaEntry(
		'storage.deleteProjectBranchBucketObjectsByPrefix',
	),
	'storage.getProjectBranchBucketObject': schemaEntry(
		'storage.getProjectBranchBucketObject',
	),
	'storage.getProjectBranchStorage': schemaEntry(
		'storage.getProjectBranchStorage',
	),
	'storage.listProjectBranchBucketObjects': schemaEntry(
		'storage.listProjectBranchBucketObjects',
	),
	'storage.listProjectBranchBuckets': schemaEntry(
		'storage.listProjectBranchBuckets',
	),
	'storage.presignProjectBranchBucketObject': schemaEntry(
		'storage.presignProjectBranchBucketObject',
	),
	'triggers.createProjectBranchTrigger': schemaEntry(
		'triggers.createProjectBranchTrigger',
	),
	'triggers.deleteProjectBranchTrigger': schemaEntry(
		'triggers.deleteProjectBranchTrigger',
	),
	'triggers.getProjectBranchTrigger': schemaEntry(
		'triggers.getProjectBranchTrigger',
	),
	'triggers.listProjectBranchTriggers': schemaEntry(
		'triggers.listProjectBranchTriggers',
	),
	'triggers.updateProjectBranchTrigger': schemaEntry(
		'triggers.updateProjectBranchTrigger',
	),
	'users.getCurrentUserInfo': schemaEntry('users.getCurrentUserInfo'),
	'users.getCurrentUserOrganizations': schemaEntry(
		'users.getCurrentUserOrganizations',
	),
	'vpc.assignOrganizationVPCEndpoint': schemaEntry(
		'vpc.assignOrganizationVPCEndpoint',
	),
	'vpc.assignProjectVPCEndpoint': schemaEntry('vpc.assignProjectVPCEndpoint'),
	'vpc.deleteOrganizationVPCEndpoint': schemaEntry(
		'vpc.deleteOrganizationVPCEndpoint',
	),
	'vpc.deleteProjectVPCEndpoint': schemaEntry('vpc.deleteProjectVPCEndpoint'),
	'vpc.getOrganizationVPCEndpointDetails': schemaEntry(
		'vpc.getOrganizationVPCEndpointDetails',
	),
	'vpc.getRegionVPCEndpointServices': schemaEntry(
		'vpc.getRegionVPCEndpointServices',
	),
	'vpc.listOrganizationVPCEndpoints': schemaEntry(
		'vpc.listOrganizationVPCEndpoints',
	),
	'vpc.listOrganizationVPCEndpointsAllRegions': schemaEntry(
		'vpc.listOrganizationVPCEndpointsAllRegions',
	),
	'vpc.listProjectVPCEndpoints': schemaEntry('vpc.listProjectVPCEndpoints'),
} satisfies RequiredPluginEndpointSchemas<typeof neonGeneratedEndpointsNested>;
export const neonGeneratedEndpointMeta = {
	'aiGateway.getProjectBranchAiGateway': {
		description:
			'Get branch AI Gateway endpoint. Returns the AI Gateway endpoint host for the specified branch, used to render code-snippet base URLs. A 200 response means the branch is registered and this region serves the AI gateway. A 404 response includes a `reason` field indicating why the gateway is unavailable. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'apiKeys.createApiKey': {
		description:
			'Create API key. Creates an API key. The `key_name` is a user-specified name for the key. Returns an `id` and `key`; the `key` is a randomly generated, 64-bit token required to access the Neon API. Store the key securely — it is only returned once. API keys can also be managed in the Neon Console. See [Manage API keys](https://neon.com/docs/manage/api-keys/).',
		riskLevel: 'write',
	},
	'apiKeys.listApiKeys': {
		description:
			'List API keys. Retrieves the API keys for your Neon account. The response does not include API key tokens. A token is only provided when creating an API key. API keys can also be managed in the Neon Console. For more information, see [Manage API keys](https://neon.com/docs/manage/api-keys/).',
		riskLevel: 'read',
	},
	'apiKeys.revokeApiKey': {
		description:
			'Revoke API key. Revokes the specified API key. An API key that is no longer needed can be revoked. This action cannot be reversed. API keys can also be managed in the Neon Console. See [Manage API keys](https://neon.com/docs/manage/api-keys/).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'auth.addBranchNeonAuthOauthProvider': {
		description:
			"Add an OAuth provider. Adds an OAuth provider configuration to the specified branch's Neon Auth integration. After adding, users can authenticate using the configured provider.",
		riskLevel: 'write',
	},
	'auth.addBranchNeonAuthTrustedDomain': {
		description:
			'Add domain to redirect_uri whitelist. Adds a domain to the redirect URI whitelist for the specified branch. Only domains in this list are permitted as redirect targets after authentication.',
		riskLevel: 'write',
	},
	'auth.createBranchNeonAuthNewUser': {
		description:
			"Create new auth user. Creates a new user in the Neon Auth user directory for the specified branch. The user is created in the `neon_auth.users_sync` table and can immediately authenticate using the branch's configured auth providers.",
		riskLevel: 'write',
	},
	'auth.createNeonAuth': {
		description:
			'Enable Neon Auth for the branch. Enables Neon Auth for the specified branch by connecting it to an authentication provider. Creating the integration provisions the `neon_auth` schema in the branch database, which stores user identity data synchronized from the provider.',
		riskLevel: 'write',
	},
	'auth.createNeonAuthOAuthClient': {
		description:
			"Create an OAuth client. Registers an OAuth client with the branch's Neon Auth OAuth provider. For `confidential` clients the response includes the `client_secret`, which is shown only once. Every entry in `resources` must be configured on the OAuth provider plugin.",
		riskLevel: 'write',
	},
	'auth.createNeonAuthProviderSDKKeys': {
		description:
			"Create Auth Provider SDK keys. Generates SDK or API Keys for the auth provider. These might be called different things depending on the auth provider you're using, but are generally used for setting up the frontend and backend SDKs.",
		riskLevel: 'write',
	},
	'auth.deleteBranchNeonAuthOauthProvider': {
		description:
			'Delete OAuth provider. Deletes an OAuth provider from the specified project.',
		riskLevel: 'destructive',
	},
	'auth.deleteBranchNeonAuthTrustedDomain': {
		description:
			'Delete domain from redirect_uri whitelist. Removes a domain from the redirect URI whitelist for the specified branch. After removal, the domain can no longer be used as a redirect target after authentication.',
		riskLevel: 'destructive',
	},
	'auth.deleteBranchNeonAuthUser': {
		description:
			'Delete auth user. Deletes the specified user from the Neon Auth user directory for the specified branch. Removes the user record from `neon_auth.users_sync`. This action cannot be undone.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'auth.deleteNeonAuthDomainFromRedirectURIWhitelist': {
		description:
			'Deprecated by Neon (sunset 2026-03-01). Delete trusted redirect URI domain. Deprecated. Use `/projects/{project_id}/branches/{branch_id}/auth/domains` instead. Removal scheduled for March 1, 2026.',
		riskLevel: 'destructive',
	},
	'auth.deleteNeonAuthOAuthClient': {
		description:
			'Delete an OAuth client. Deletes an OAuth client. Tokens already issued to the client are not revoked.',
		riskLevel: 'destructive',
	},
	'auth.disableNeonAuth': {
		description:
			'Disable Neon Auth for the branch. Disables the Neon Auth integration for the specified branch, removing the connection to the authentication provider. If `delete_data` is `true`, also deletes the `neon_auth` schema and all associated tables from the branch database. The integration can be re-enabled by calling `POST /projects/{project_id}/branches/{branch_id}/auth`.',
		riskLevel: 'destructive',
	},
	'auth.getAuthDetails': {
		description:
			'Retrieve request authentication details. Returns authentication details for the credentials used in the request, including the credential type (API key, Bearer token, or OAuth session) and the associated identity.',
		riskLevel: 'read',
	},
	'auth.getNeonAuth': {
		description:
			'Retrieve Neon Auth details for the branch. Retrieves the Neon Auth integration details for the specified branch, including the auth provider type and integration status.',
		riskLevel: 'read',
	},
	'auth.getNeonAuthAllowLocalhost': {
		description:
			"Retrieve localhost allow setting. Retrieves the localhost allow setting for the specified branch's Neon Auth integration. When enabled, authentication flows work from `localhost` without adding it to the redirect URI whitelist.",
		riskLevel: 'read',
	},
	'auth.getNeonAuthEmailAndPasswordConfig': {
		description:
			"Retrieve email and password configuration. Retrieves the email and password authentication configuration for the specified branch's Neon Auth integration, including whether it is enabled and the email verification method.",
		riskLevel: 'read',
	},
	'auth.getNeonAuthEmailProvider': {
		description:
			"Retrieve email provider configuration. Retrieves the email provider configuration for the specified branch's Neon Auth integration, including the provider type and server settings.",
		riskLevel: 'read',
	},
	'auth.getNeonAuthOAuthClient': {
		description:
			"Retrieve an OAuth client. Returns an OAuth client registered with the branch's Neon Auth OAuth provider. The client secret is never returned.",
		riskLevel: 'read',
	},
	'auth.getNeonAuthOAuthProviderPlugin': {
		description:
			'Retrieve OAuth provider plugin configuration. Returns the OAuth provider plugin configuration for Neon Auth. The OAuth provider plugin lets Neon Auth act as an OAuth 2.1 authorization server for your own clients, such as MCP clients.',
		riskLevel: 'read',
	},
	'auth.getNeonAuthPhoneNumberPlugin': {
		description:
			'Retrieve phone number plugin configuration. Returns the phone number plugin configuration for Neon Auth. The phone number plugin enables phone-based OTP authentication.',
		riskLevel: 'read',
	},
	'auth.getNeonAuthPluginConfigs': {
		description:
			'Retrieve Neon Auth plugin configurations. Returns all plugin configurations for Neon Auth in a single response. This endpoint aggregates organization, email provider, email and password, OAuth providers, and localhost settings.',
		riskLevel: 'read',
	},
	'auth.getNeonAuthWebhookConfig': {
		description:
			"Retrieve Neon Auth webhook configuration. Returns the webhook configuration for the specified branch's Neon Auth integration, including the endpoint URL and the events that trigger it.",
		riskLevel: 'read',
	},
	'auth.listBranchNeonAuthOauthProviders': {
		description:
			"List OAuth providers for the branch. Lists the OAuth providers configured for the specified branch's Neon Auth integration.",
		riskLevel: 'read',
	},
	'auth.listBranchNeonAuthTrustedDomains': {
		description:
			'List domains in redirect_uri whitelist. Lists the trusted domains in the redirect URI whitelist for the specified branch. Only domains in this list are permitted as redirect targets after authentication.',
		riskLevel: 'read',
	},
	'auth.listNeonAuthOAuthClients': {
		description:
			"List OAuth clients. Lists the OAuth clients registered for the branch's Neon Auth OAuth provider. Client secrets are never returned.",
		riskLevel: 'read',
	},
	'auth.listNeonAuthOauthProviders': {
		description:
			'Deprecated by Neon (sunset 2026-03-01). List OAuth providers. Deprecated. Use `/projects/{project_id}/branches/{branch_id}/auth/oauth_providers` instead. Removal scheduled for March 1, 2026.',
		riskLevel: 'read',
	},
	'auth.rotateNeonAuthOAuthClientSecret': {
		description:
			'Rotate an OAuth client secret. Generates a new secret for a confidential OAuth client and invalidates the previous one. The new secret is shown only once.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'auth.sendNeonAuthEmailProviderTest': {
		description:
			"Send test email using the saved email provider. Sends a test email using the branch's already-saved custom SMTP configuration. Only the `recipient_email` is provided — the stored SMTP settings and password are used server-side, so the caller does not need to re-supply (or be able to read) the password. This avoids the GET response's masked password being sent back, which would fail SMTP authentication. Requires a configured custom SMTP provider on a Better Auth integration. A shared provider, a missing configuration, or a non-Better-Auth integration is rejected.",
		riskLevel: 'write',
	},
	'auth.sendNeonAuthTestEmail': {
		description:
			"Deprecated by Neon (sunset 2027-02-28). Send test email. Sends a test email using the SMTP server settings supplied in the request body to verify connectivity and credentials. The request body must include the full SMTP server settings (`host`, `port`, `username`, `password`, `sender_email`, `sender_name`) and the `recipient_email` address. Deprecated: to test a branch's already-saved configuration, use `sendNeonAuthEmailProviderTest`, which reuses the stored SMTP password server-side so the caller never has to re-supply (or be able to read) it. This endpoint remains available for testing an unsaved full configuration and for non-Better-Auth providers.",
		riskLevel: 'write',
	},
	'auth.transferNeonAuthProviderProject': {
		description:
			'Transfer Neon-managed auth project to your own account. Transfers ownership of your Neon-managed auth project to your own auth provider account.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'auth.updateBranchNeonAuthOauthProvider': {
		description:
			'Update OAuth provider. Updates an OAuth provider for the specified project.',
		riskLevel: 'write',
	},
	'auth.updateNeonAuthAllowLocalhost': {
		description:
			"Update localhost allow setting. Updates the localhost allow setting for the specified branch's Neon Auth integration. When enabled, authentication flows work from `localhost` without adding it to the redirect URI whitelist.",
		riskLevel: 'write',
	},
	'auth.updateNeonAuthEmailAndPasswordConfig': {
		description:
			"Update email and password configuration. Updates the email and password authentication configuration for the specified branch's Neon Auth integration. Only the fields provided in the request body are updated.",
		riskLevel: 'write',
	},
	'auth.updateNeonAuthEmailProvider': {
		description:
			"Update email provider configuration. Updates the email provider configuration for the specified branch's Neon Auth integration. The email provider handles transactional messages such as verification emails and password reset links. Partial `standard` updates — omitting fields to keep their stored values — are supported only for Better Auth integrations, which merge omitted fields server-side. Legacy Stack Auth integrations do not merge and require all six `standard` fields (`host`, `port`, `username`, `password`, `sender_email`, `sender_name`) on every update; a partial `standard` body is rejected with 400.",
		riskLevel: 'write',
	},
	'auth.updateNeonAuthMagicLinkPlugin': {
		description:
			'Update magic link plugin configuration. Updates the magic link plugin configuration for Neon Auth. The magic link plugin enables passwordless authentication via email magic links.',
		riskLevel: 'write',
	},
	'auth.updateNeonAuthOAuthClient': {
		description:
			"Update an OAuth client. Updates an OAuth client. Only the fields provided in the request body are updated. A provided `resources` list replaces the client's stored list. The client `type` cannot be changed.",
		riskLevel: 'write',
	},
	'auth.updateNeonAuthOAuthProviderPlugin': {
		description:
			"Update OAuth provider plugin configuration. Updates the OAuth provider plugin configuration for Neon Auth. Only the fields provided in the request body are updated; omitted fields retain their current values. A provided `resources` list replaces the stored list. A provided `mcp` object replaces the stored MCP configuration and must include `resource`. The plugin can only be enabled on the project's root branch.",
		riskLevel: 'write',
	},
	'auth.updateNeonAuthOauthProvider': {
		description:
			'Deprecated by Neon (sunset 2026-03-01). Update OAuth provider. Deprecated. Use `/projects/{project_id}/branches/{branch_id}/auth/oauth_providers/{oauth_provider_id}` instead. Removal scheduled for March 1, 2026.',
		riskLevel: 'write',
	},
	'auth.updateNeonAuthOrganizationPlugin': {
		description:
			'Update organization plugin configuration. Updates the organization plugin configuration for Neon Auth. The organization plugin enables multi-tenant organization support.',
		riskLevel: 'write',
	},
	'auth.updateNeonAuthPhoneNumberPlugin': {
		description:
			'Update phone number plugin configuration. Updates the phone number plugin configuration for Neon Auth. Only the fields provided in the request body are updated; omitted fields retain their current values. The phone number plugin enables phone-based OTP authentication. OTP codes are delivered via the `send.otp` webhook event with `delivery_preference: "sms"`. A webhook must be configured with the `send.otp` event enabled for SMS delivery to work.',
		riskLevel: 'write',
	},
	'auth.updateNeonAuthUserRole': {
		description:
			"Update auth user role. Updates the role of a user in the Neon Auth user directory for the specified branch. The role controls the user's level of access within the Neon Auth integration.",
		riskLevel: 'write',
	},
	'auth.updateNeonAuthWebhookConfig': {
		description:
			"Update Neon Auth webhook configuration. Updates the webhook configuration for the specified branch's Neon Auth integration. Webhooks notify an external endpoint when auth events occur, such as user creation or sign-in.",
		riskLevel: 'write',
	},
	'branches.countProjectBranches': {
		description:
			'Retrieve number of branches. Retrieves the total number of branches in the specified project. Supports an optional `search` parameter to count branches matching a name filter.',
		riskLevel: 'read',
	},
	'branches.createProjectBranch': {
		description:
			"Create branch. Creates a branch in the specified project. No request body is required, but you can specify one to create a compute endpoint or select a non-default parent branch. By default, the branch is created from the project's default branch with no compute endpoint, and the branch name is auto-generated. To access the branch, add a `read_write` endpoint. Each branch supports one read-write endpoint and multiple read-only endpoints. For related information, see [Manage branches](https://neon.com/docs/manage/branches/).",
		riskLevel: 'write',
	},
	'branches.createProjectBranchAnonymized': {
		description:
			'Create anonymized branch. Creates a new branch with anonymized data using PostgreSQL Anonymizer for static masking. This allows developers to work with masked production data. Optionally, provide `masking_rules` to set initial masking rules for the branch and `start_anonymization` to automatically start anonymization after creation. This combines functionality of updating masking rules and starting anonymization into the branch creation request. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'write',
	},
	'branches.deleteProjectBranch': {
		description:
			"Delete branch. Deletes the specified branch from a project and places all compute endpoints into an idle state, breaking existing client connections. The deletion completes after all operations finish. You cannot delete a project's root or default branch, or a branch that has a child branch. A project must have at least one branch. For related information, see [Manage branches](https://neon.com/docs/manage/branches/).",
		riskLevel: 'destructive',
	},
	'branches.finalizeRestoreBranch': {
		description:
			"Finalize branch restore from snapshot. Finalize the restore operation for a branch created from a snapshot. This operation updates the branch so it functions as the original branch it replaced. This includes: - Reassigning any computes from the original branch to the restored branch (this will restart the computes) - Renaming the restored branch to the original branch's name - Renaming the original branch so it no longer uses the original name This operation only applies to branches created using the `restoreSnapshot` endpoint with `finalize_restore: false`.",
		riskLevel: 'write',
	},
	'branches.getAnonymizedBranchStatus': {
		description:
			'Retrieve anonymized branch status. Retrieves the current status of an anonymized branch, including its state and progress information. This endpoint allows you to monitor the anonymization process from initialization through completion. Only anonymized branches will have status information available. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'branches.getMaskingRules': {
		description:
			'Retrieve masking rules. Retrieves the masking rules for the specified anonymized branch. Masking rules define how sensitive data should be anonymized using PostgreSQL Anonymizer. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'branches.getProjectBranch': {
		description:
			'Retrieve branch details. Retrieves information about the specified branch. A `branch_id` value has a `br-` prefix. Each Neon project is initially created with a root and default branch named `main`. A project can contain one or more branches. A parent branch is identified by a `parent_id` value, which is the `id` of the parent branch. For related information, see [Manage branches](https://neon.com/docs/manage/branches/). The usage metrics are not intended for billing or metering. For billing, use `/consumption_history/v2/branches`.',
		riskLevel: 'read',
	},
	'branches.getProjectBranchSchema': {
		description:
			"Retrieve database schema. Retrieves the database schema. Specify `lsn` or `timestamp` (not both) to read at a point in time; omit both to read from the database's head.",
		riskLevel: 'read',
	},
	'branches.getProjectBranchSchemaComparison': {
		description:
			"Compare database schema. Compares the schema from the specified database with another branch's schema.",
		riskLevel: 'read',
	},
	'branches.listProjectBranchEndpoints': {
		description:
			'List branch endpoints. Retrieves a list of compute endpoints for the specified branch. Neon permits only one read-write compute endpoint per branch. A branch can have multiple read-only compute endpoints.',
		riskLevel: 'read',
	},
	'branches.listProjectBranches': {
		description:
			'List branches. Retrieves a list of branches for the specified project. Each Neon project has a root branch named `main`. A `branch_id` value has a `br-` prefix. A project may contain child branches that were branched from `main` or from another branch. A parent branch is identified by the `parent_id` value, which is the `id` of the parent branch. For related information, see [Manage branches](https://neon.com/docs/manage/branches/).',
		riskLevel: 'read',
	},
	'branches.restoreProjectBranch': {
		description:
			"Restore branch to a historical state. Restores a branch to an earlier state in its own or another branch's history by specifying an LSN or timestamp. Creates a new branch from the historical state.",
		riskLevel: 'write',
	},
	'branches.setDefaultProjectBranch': {
		description:
			"Set branch as default. Sets the specified branch as the project's default branch. The default designation is automatically removed from the previous default branch. For more information, see [Manage branches](https://neon.com/docs/manage/branches/).",
		riskLevel: 'write',
	},
	'branches.startAnonymization': {
		description:
			'Start anonymization. Starts the anonymization process for an anonymized branch that is in the initialized, error, or anonymized state. This will apply all defined masking rules to anonymize sensitive data in the branch databases. The branch must be an anonymized branch to start anonymization. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'write',
	},
	'branches.updateMaskingRules': {
		description:
			'Update masking rules. Updates the masking rules for the specified anonymized branch. Masking rules define how sensitive data should be anonymized using PostgreSQL Anonymizer. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'write',
	},
	'branches.updateProjectBranch': {
		description:
			'Update branch. Updates the specified branch. For more information, see [Manage branches](https://neon.com/docs/manage/branches/).',
		riskLevel: 'write',
	},
	'computeEndpoints.createProjectEndpoint': {
		description:
			'Create compute endpoint. Creates a compute endpoint for the specified branch. A compute endpoint is a Neon compute instance. There is a maximum of one read-write compute endpoint per branch. If the specified branch already has a read-write compute endpoint, the operation fails. A branch can have multiple read-only compute endpoints. For more information about compute endpoints, see [Manage computes](https://neon.com/docs/manage/endpoints/).',
		riskLevel: 'write',
	},
	'computeEndpoints.deleteProjectEndpoint': {
		description:
			'Delete compute endpoint. Deletes the specified compute endpoint. A compute endpoint is a Neon compute instance. Deleting a compute endpoint drops existing network connections to the compute endpoint. The deletion is completed when the last operation in the chain finishes successfully. An `endpoint_id` has an `ep-` prefix. For information about compute endpoints, see [Manage computes](https://neon.com/docs/manage/endpoints/).',
		riskLevel: 'destructive',
	},
	'computeEndpoints.getProjectEndpoint': {
		description:
			'Retrieve compute endpoint details. Retrieves information about the specified compute endpoint. A compute endpoint is a Neon compute instance. An `endpoint_id` has an `ep-` prefix. For information about compute endpoints, see [Manage computes](https://neon.com/docs/manage/endpoints/).',
		riskLevel: 'read',
	},
	'computeEndpoints.listProjectEndpoints': {
		description:
			'List compute endpoints. Retrieves a list of compute endpoints for the specified project. A compute endpoint is a Neon compute instance. For information about compute endpoints, see [Manage computes](https://neon.com/docs/manage/endpoints/).',
		riskLevel: 'read',
	},
	'computeEndpoints.restartProjectEndpoint': {
		description:
			'Restart compute endpoint. Restarts the specified compute endpoint by immediately suspending it and then starting it again. An `endpoint_id` has an `ep-` prefix. For information about compute endpoints, see [Manage computes](https://neon.com/docs/manage/endpoints/).',
		riskLevel: 'write',
	},
	'computeEndpoints.startProjectEndpoint': {
		description:
			'Start compute endpoint. Starts a compute endpoint. The compute endpoint is ready to use after the last operation in the chain finishes successfully. An `endpoint_id` has an `ep-` prefix. For information about compute endpoints, see [Manage computes](https://neon.com/docs/manage/endpoints/).',
		riskLevel: 'write',
	},
	'computeEndpoints.suspendProjectEndpoint': {
		description:
			'Suspend compute endpoint. Suspends the specified compute endpoint. An `endpoint_id` has an `ep-` prefix. For information about compute endpoints, see [Manage computes](https://neon.com/docs/manage/endpoints/).',
		riskLevel: 'write',
	},
	'computeEndpoints.updateProjectEndpoint': {
		description:
			'Update compute endpoint. Updates the specified compute endpoint. An `endpoint_id` has an `ep-` prefix. A `branch_id` has a `br-` prefix. For more information about compute endpoints, see [Manage computes](https://neon.com/docs/manage/endpoints/). If the returned list of operations is not empty, the compute endpoint is not ready to use. The client must wait for the last operation to finish before using the compute endpoint. If the compute endpoint was idle before the update, it becomes active for a short period of time, and the control plane suspends it again after the update.',
		riskLevel: 'write',
	},
	'consumption.getConsumptionHistoryPerBranchV2': {
		description:
			'Retrieve branch consumption metrics. Returns consumption metrics for each branch across one or more projects listed in `project_ids` (1 to 100 projects). Available for accounts on paid usage-based Launch, Scale, Agent, and Enterprise plans. History starts when the account first ingests branch-level consumption data. The `metrics` query parameter is required. These values are supported on this endpoint: `compute_unit_seconds`, `root_branch_bytes_month`, `child_branch_bytes_month`, `instant_restore_bytes_month`, `public_network_transfer_bytes`, `private_network_transfer_bytes`, `functions_active_capacity_microseconds`, `functions_waiting_capacity_microseconds`, `functions_invocations`, `functions_egress_bytes`, `ai_gateway_input_tokens`, `ai_gateway_output_tokens`, `ai_gateway_total_tokens`, `ai_gateway_cached_input_tokens`, `ai_gateway_cache_creation_tokens`, `ai_gateway_reasoning_tokens`,...',
		riskLevel: 'read',
	},
	'consumption.getConsumptionHistoryPerProject': {
		description:
			"Retrieve project consumption metrics (legacy plans). Retrieves consumption metrics for Scale, Business, and Enterprise plan projects. History begins at the time of upgrade. Results are ordered by time in ascending order (oldest to newest). Issuing a call to this API does not wake a project's compute endpoint.",
		riskLevel: 'read',
	},
	'consumption.getConsumptionHistoryPerProjectV2': {
		description:
			'Retrieve project consumption metrics. Returns consumption metrics for up to `limit` projects per page. If `project_ids` is omitted, projects in the organization are included across pages (use `cursor`). If `project_ids` is provided, the response is limited to those projects (up to 100). Available for accounts on Launch, Scale, Agent, Business, and Enterprise plans. History starts when the account upgrades to an eligible plan. The `metrics` query parameter is required. Supported values: `compute_unit_seconds`, `root_branch_bytes_month`, `child_branch_bytes_month`, `instant_restore_bytes_month`, `public_network_transfer_bytes`, `private_network_transfer_bytes`, `extra_branches_month`, `snapshot_storage_bytes_month`, `functions_active_capacity_microseconds`, `functions_waiting_capacity_microseconds`, `functions_invocations`, `functions_egress_bytes`, `ai_gateway_input_tokens`, `ai_gateway_output_tokens`,...',
		riskLevel: 'read',
	},
	'credentials.createCredential': {
		description:
			'Issue a scoped credential on the branch. Issues a new scoped service credential anchored to the specified branch. The response carries `api_token` and `s3_secret_access_key` exactly once — they are not stored server-side. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'write',
	},
	'credentials.listCredentials': {
		description:
			'List credentials on the branch. Returns metadata for customer-issued credentials on the branch. Secrets are never included. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'credentials.revealCredential': {
		description:
			"Reveal a credential's secrets. Returns the live `api_token` and `s3_secret_access_key` of an existing credential, so a credential whose issuance response was lost can be recovered without minting a new one. This is a POST with an explicit `/reveal` verb so the secrets never ride a GET, where they would land in access logs, browser history and proxy caches. Revoked and expired credentials return 404, as does a `token_id` that does not belong to this project. A credential issued before secret retrieval was supported has no recoverable secret and returns 409 — rotate it to obtain one. A credential whose AI Gateway policy is managed by Neon can't be revealed and returns 403 with code `AIGW_CREDENTIAL_NEON_MANAGED`. **Note**: This endpoint is currently in Beta.",
		riskLevel: 'destructive',
	},
	'credentials.revokeCredential': {
		description:
			'Revoke a credential. Soft-deletes the credential. Idempotent. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'credentials.rotateCredential': {
		description:
			"Rotate a credential's secrets. Replaces the secret material on an existing scoped credential in place. `token_id` is preserved — it is the `AWS_ACCESS_KEY_ID` for S3-compatible clients, so the access key id your application already holds keeps working and only the secret changes. This is the analog of resetting a Postgres password, not of issuing a second credential. The response carries the new `api_token` and `s3_secret_access_key` exactly once. Rotation is **not** idempotent: retrying after an ambiguous timeout mints another secret and supersedes the previous replacement, so a retry does not recover a lost response — it only invalidates the secret you did not receive. If you lose the response, issue a replacement credential and revoke this one. The old secret stops authenticating as soon as the rotation commits.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'customDomains.deleteProjectBranchCustomDomain': {
		description:
			'Delete a custom domain from a branch. Removes a custom domain registered on the branch and stops routing it. For organizations on the per-project role model, deleting a custom domain requires the project Admin role. Other callers receive `403` with code `CUSTOM_DOMAIN_ADMIN_REQUIRED`. Organization API keys keep write-level access. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'destructive',
	},
	'customDomains.listProjectBranchCustomDomains': {
		description:
			'List the custom domains on a branch. Lists all custom domains registered on the branch, across every target entity. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'customDomains.registerProjectBranchCustomDomain': {
		description:
			'Register a custom domain on a branch. Registers a customer-owned domain (for example `dashboard.acme.com`) on the branch and points it at a target entity, chosen by `entity_type` + `entity_id`. In v1 only `entity_type: function` is supported (an unsupported type is rejected with `400`), where `entity_id` is the function slug and the function must already exist on the branch (else `404`). The response includes the `cname_target` the customer must point their domain at with a CNAME record; the domain goes live only once that DNS resolves and a certificate is issued on the first request. A domain already registered to another resource is rejected with `409` and no detail about the owner. Re-registering the same domain for the same entity is idempotent. For organizations on the per-project role model, registering a custom domain requires the project Admin role.',
		riskLevel: 'write',
	},
	'dataApi.createProjectBranchDataAPI': {
		description:
			'Create Neon Data API. Creates a new instance of Neon Data API in the specified branch. The Data API exposes a REST interface over the branch database. The `database_name` path parameter determines which database the API serves.',
		riskLevel: 'write',
	},
	'dataApi.deleteProjectBranchDataAPI': {
		description:
			'Delete Neon Data API. Deletes the Neon Data API for the specified branch. Existing connections using the Data API endpoint will fail after deletion.',
		riskLevel: 'destructive',
	},
	'dataApi.getProjectBranchDataAPI': {
		description:
			'Retrieve Neon Data API configuration. Retrieves the Neon Data API configuration for the specified branch, including endpoint URL, enabled state, and database settings.',
		riskLevel: 'read',
	},
	'dataApi.updateProjectBranchDataAPI': {
		description:
			'Update Neon Data API. Updates the Neon Data API configuration for the specified branch. You can optionally provide settings to update the Data API configuration. The schema cache is always refreshed as part of this operation.',
		riskLevel: 'write',
	},
	'databases.createProjectBranchDatabase': {
		description:
			'Create database. Creates a database in the specified branch. A branch can have multiple databases. For related information, see [Manage databases](https://neon.com/docs/manage/databases/).',
		riskLevel: 'write',
	},
	'databases.deleteProjectBranchDatabase': {
		description:
			'Delete database. Deletes the specified database from the branch. For related information, see [Manage databases](https://neon.com/docs/manage/databases/).',
		riskLevel: 'destructive',
	},
	'databases.getProjectBranchDatabase': {
		description:
			'Retrieve database details. Retrieves information about the specified database. For related information, see [Manage databases](https://neon.com/docs/manage/databases/).',
		riskLevel: 'read',
	},
	'databases.listProjectBranchDatabases': {
		description:
			'List databases. Retrieves a list of databases for the specified branch. A branch can have multiple databases. For related information, see [Manage databases](https://neon.com/docs/manage/databases/).',
		riskLevel: 'read',
	},
	'databases.updateProjectBranchDatabase': {
		description:
			'Update database. Updates the specified database in the branch. For related information, see [Manage databases](https://neon.com/docs/manage/databases/).',
		riskLevel: 'write',
	},
	'functions.createProjectBranchFunctionDeployment': {
		description:
			"Deploy code to a function. Creates a deployment for the function. Supply any subset of zip, environment, config, runtime, and concurrency; omitted fields inherit the function's latest successful deployment. A deployment whose build failed is never inherited from, so resend its changes with the next deployment. At least one field must be supplied. The first deployment of a function must include zip. The newest deployment becomes active. A deployment that changes only concurrency reuses the latest successful deployment's bundle. Environment variables are classified per name as either a **secret** (write-only; set through `environment`) or **config** (readable; set through `config`). A name is in exactly one class. A secret can never be reclassified as config (`409`); a config variable can be made a secret by setting it through `environment`. **Note**: This endpoint is currently in Beta.",
		riskLevel: 'write',
	},
	'functions.deleteProjectBranchFunction': {
		description:
			'Delete a function on the branch. Deletes the function identified by its slug. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'functions.getProjectBranchFunction': {
		description:
			'Get function details. Returns the function identified by its slug. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'functions.listProjectBranchFunctions': {
		description:
			'List functions on the branch. Lists functions on the specified branch. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'functions.updateProjectBranchFunction': {
		description:
			"Update a function. Updates the function's mutable metadata — currently only the display `name`. A string sets the display name; `null` clears it, after which the function's `name` falls back to its slug. Leading and trailing whitespace is trimmed; a whitespace-only name is rejected. Acts only on a function owned by the branch: a slug that is only inherited from an ancestor branch returns 404 — rename it on the branch that owns it. Like every other change on a branch, a rename is isolated per branch: a branch forked before the rename keeps the name it had at fork time. **Note**: This endpoint is currently in Beta.",
		riskLevel: 'write',
	},
	'logs.listProjectBranchLogFieldValues': {
		description:
			'List branch log field values. Lists the distinct values observed for a low-cardinality stream label in the requested time range. Read the `fields` array from the log fields endpoint to discover names available for lookup. An unadvertised name is rejected with `unknown_field`; an advertised label with no values in the requested window returns an empty list. Give the window either as `since` or as an explicit `start_time`; supplying both is rejected. If neither is given, the previous six hours are used. The maximum supported time range is seven days. **Note**: This endpoint is currently in Private Beta.',
		riskLevel: 'read',
	},
	'logs.listProjectBranchLogFields': {
		description:
			"List branch log fields. The `fields` array currently contains `service_name`, `severity_text`, `scope_name`, and `entity_type`, matching the names returned by the Console telemetry Loki route `GET /telemetry/v1/projects/{project_id}/branches/{branch_id}/loki/api/v1/labels`. Read `fields` in this response to discover names available for value lookup; it does not list every stored log attribute. For Loki's `status`/`data` response shape, use the telemetry route `GET /telemetry/v1/projects/{project_id}/branches/{branch_id}/loki/api/v1/label/{name}/values`. The API v2 field-values route returns `values` and `is_truncated`; Loki returns `data` and may include `warnings` when results are capped. Neither route has cursor pagination. API v2 returns `unknown_field` for an unadvertised name; Loki returns an empty `data` list for an unsupported label name. **Note**: This endpoint is currently in Private Beta.",
		riskLevel: 'read',
	},
	'logs.queryProjectBranchLogs': {
		description:
			'Query branch logs. Returns logs emitted by services running on the specified branch, ordered by timestamp according to `sort_order`. All supplied filters are combined with `AND`: a record is returned only when it matches every filter. `minimum_severity` and `severity_text` are independent filters, so setting both requires a record to clear the severity floor *and* match the exact severity text. Supply `logql` instead of the structured filters to run a raw LogQL expression. Combining it with any structured filter is rejected rather than silently ignored; `limit`, `sort_order`, and the time window still apply, because those bound the query rather than form part of the expression. `source=neon_auth` returns a 404 `telemetry_not_enabled` response when Neon Auth logs are not enabled for this project.',
		riskLevel: 'read',
	},
	'logs.updateNeonAuthLogsExport': {
		description:
			'Update Neon Auth logs export setting. Enables or disables exporting Neon Auth events for the branch to Neon Platform logs. Only supported for Neon Auth (`better_auth`) integrations. When logs export is not available for the project, only disabling is accepted.',
		riskLevel: 'write',
	},
	'organizations.createOrgApiKey': {
		description:
			'Create organization API key. Creates an API key for the specified organization. The `key_name` is a user-specified name for the key. Returns an `id` and `key`; the `key` is a randomly generated, 64-bit token required to access the Neon API. Store the key securely — it is only returned once. API keys can also be managed in the Neon Console. See [Manage API keys](https://neon.com/docs/manage/api-keys/).',
		riskLevel: 'write',
	},
	'organizations.createOrganizationInvitations': {
		description:
			"Create organization invitations. Creates invitations for a specific organization. If the invited user has an existing account, they automatically join as a member. If they don't yet have an account, they are invited to create one, after which they become a member. Each invited user receives an email notification.",
		riskLevel: 'write',
	},
	'organizations.deleteOrganizationSpendingLimit': {
		description:
			'Remove organization spending notification threshold. Removes the configured monthly spending limit for the specified organization. Idempotent — removing an already-unset limit still succeeds. Available to organization admins on non-free plans, including during rollout rollback. Free plans return `422`.',
		riskLevel: 'destructive',
	},
	'organizations.disableOrganizationSpendingLimit': {
		description:
			"Disable organization spending limit enforcement. Disables service suspension without changing the spending notification threshold or emails. This operation takes no request body and changes only `spending_limit_enabled` to false. It preserves concurrent changes to the amount and does not recreate an unset or deleted limit. Idempotent: disabling an already-disabled or unset limit succeeds. No current-invoice observation is required, and recovery remains available when the organization's enforcement feature is disabled. Spending notifications must be available. A successful response acknowledges the configuration update; service recovery is asynchronous. Available to organization admins on non-free plans. Other plans return `422`.",
		riskLevel: 'destructive',
	},
	'organizations.getOrganization': {
		description:
			'Retrieve organization details. Retrieves details for the specified organization, including its name, plan, and configuration.',
		riskLevel: 'read',
	},
	'organizations.getOrganizationInvitations': {
		description:
			'List organization invitations. Retrieves pending and accepted invitations for the specified organization.',
		riskLevel: 'read',
	},
	'organizations.getOrganizationMember': {
		description:
			'Retrieve organization member details. Retrieves information about the specified organization member.',
		riskLevel: 'read',
	},
	'organizations.getOrganizationMembers': {
		description:
			'List organization members. Retrieves a paginated list of members for the specified organization.',
		riskLevel: 'read',
	},
	'organizations.getOrganizationSpendingLimit': {
		description:
			"Retrieve organization spending notification threshold. Returns the organization's monthly spending notification threshold, in cents, and spending limit status. Neon emails organization admins when monthly charges reach 80% and 100% of the threshold. Service suspension follows the saved `spending_limit_enabled` setting. `spending_limit_cents: null` indicates that no limit is currently set. Available to organization members with read access on Launch V3 and Scale V3. Other paid plans require the organization spending-limit rollout. Free plans and paid plans outside their required rollout return `422`.",
		riskLevel: 'read',
	},
	'organizations.listOrgApiKeys': {
		description:
			'List organization API keys. Retrieves the API keys for the specified organization. The response does not include API key tokens. A token is only provided when creating an API key. API keys can also be managed in the Neon Console. For more information, see [Manage API keys](https://neon.com/docs/manage/api-keys/).',
		riskLevel: 'read',
	},
	'organizations.removeOrganizationMember': {
		description:
			'Remove organization member. Removes the specified member from the organization. Only organization admins can perform this action. The last admin in an organization cannot be removed.',
		riskLevel: 'destructive',
	},
	'organizations.revokeOrgApiKey': {
		description:
			'Revoke organization API key. Revokes the specified organization API key. An API key that is no longer needed can be revoked. This action cannot be reversed. API keys can also be managed in the Neon Console. See [Manage API keys](https://neon.com/docs/manage/api-keys/).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'organizations.setOrganizationSpendingLimit': {
		description:
			'Set organization spending notification threshold. Sets the monthly spending limit for the specified organization. To remove a previously configured limit, send a DELETE request to this endpoint. When a limit is configured, email notifications are sent at 80% and 100% of the limit. New limits default to suspension when service suspension is available for the organization. Set `spending_limit_enabled` to false to create a notification-only limit. When `spending_limit_enabled` is true, reaching the observed current-invoice limit suspends eligible services. Amount-only updates to existing limits preserve the current enforcement setting. Configuration is saved even before current-invoice usage is available. An enabled limit awaiting evaluation returns null usage and observation time, with status and enforcement_status pending.',
		riskLevel: 'write',
	},
	'organizations.transferProjectsFromOrgToOrg': {
		description:
			'Transfer projects between organizations. Transfers selected projects, identified by their IDs, from your organization to another specified organization.',
		riskLevel: 'write',
	},
	'organizations.transferProjectsFromUserToOrg': {
		description:
			'Deprecated by Neon (sunset 2026-07-01). Transfer projects from personal account to organization. Deprecated. Personal accounts have been migrated to organizations, so this operation no longer applies. Removal scheduled for July 1, 2026.',
		riskLevel: 'write',
	},
	'organizations.updateOrganizationMember': {
		description:
			'Update role for organization member. Updates the role of an existing member in the specified organization. The requested role must be valid for the organization. Only organization admins can call this endpoint.',
		riskLevel: 'write',
	},
	'projects.acceptProjectTransferRequest': {
		description:
			'Accept a project transfer request. Accepts a transfer request for the specified project, transferring it to the specified organization or user. If org_id is not passed, the project will be transferred to the current user or organization account.',
		riskLevel: 'write',
	},
	'projects.addProjectJWKS': {
		description:
			"Add JWKS URL. Adds a JWKS URL to the specified project for verifying JWTs used as the authentication mechanism. The URL must be a valid HTTPS URL that returns a JSON Web Key Set. The `provider_name` field allows you to specify which authentication provider you're using (e.g., Clerk, Auth0, AWS Cognito). The `branch_id` scopes the JWKS URL to specific branches; if not specified, it applies to all branches. The `role_names` scopes the URL to specific roles; if not specified, default roles are used (`authenticator`, `authenticated`, `anonymous`). The `jwt_audience` specifies which `aud` values are accepted in JWTs.",
		riskLevel: 'write',
	},
	'projects.countProjects': {
		description:
			'Retrieve projects count. Retrieves the number of active projects you can access in the specified organization, without paging through the list of projects. Projects that are being created or deleted are not counted. If using a personal API key, include the `org_id` parameter to specify which organization to work with. If using an org API key, `org_id` is automatically inferred from the key.',
		riskLevel: 'read',
	},
	'projects.createProject': {
		description:
			'Create project. Creates a Neon project within an organization. If using a personal API key, include the `org_id` parameter to specify which organization to create the project in. If using an org API key, `org_id` is automatically inferred from the key. Plan limits define how many projects you can create. For more information, see [Manage projects](https://neon.com/docs/manage/projects/). You can specify a region and Postgres version in the request body. Neon supports Postgres 14 through 18, with 19 rolling out to enabled regions. For supported regions and `region_id` values, see [Regions](https://neon.com/docs/introduction/regions/).',
		riskLevel: 'write',
	},
	'projects.createProjectTransferRequest': {
		description:
			'Create a project transfer request. Creates a transfer request for the specified project. The request expires after a set period. To accept the request, the recipient calls `PUT /projects/{project_id}/transfer_requests/{request_id}` or uses the Neon Console claim link. The optional `ru` parameter redirects the recipient after acceptance.',
		riskLevel: 'write',
	},
	'projects.deleteProject': {
		description:
			'Delete project. Deletes the specified project and all its endpoints, branches, databases, and users. Deleted projects can be recovered within 7 days using `POST /projects/{project_id}/recover`. To list recoverable projects, use `GET /projects?recoverable=true`.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'projects.deleteProjectJWKS': {
		description:
			"Delete JWKS URL. Removes the specified JWKS URL from the project. JWTs signed by keys from the removed URL can no longer authenticate to the project's endpoints.",
		riskLevel: 'destructive',
	},
	'projects.getAvailablePreloadLibraries': {
		description:
			"List available shared preload libraries. Returns the shared preload libraries available for the specified project's Postgres version. Shared preload libraries are Postgres extensions that require the `shared_preload_libraries` setting and a compute restart to activate. Use this list to determine which libraries can be enabled in the project's `settings.preload_libraries` configuration.",
		riskLevel: 'read',
	},
	'projects.getConnectionURI': {
		description:
			'Retrieve connection URI. Retrieves a connection URI for the specified database. The URI uses the standard PostgreSQL connection string format. Set `pooled=true` to include the `-pooler` suffix for a connection pooler URI.',
		riskLevel: 'read',
	},
	'projects.getProject': {
		description:
			'Retrieve project details. Retrieves information about the specified project. Returned details include the project settings, compute configuration, history retention, owner information, and current usage metrics. The usage metrics are not intended for billing or metering. For billing, use `/consumption_history/v2/projects`.',
		riskLevel: 'read',
	},
	'projects.getProjectAdvisorSecurityIssues': {
		description:
			'Get advisor issues. Analyzes the database for security and performance issues. Returns a list of issues categorized by severity (ERROR, WARN, INFO). Requires read access to the project and Data API enabled.',
		riskLevel: 'read',
	},
	'projects.getProjectJWKS': {
		description:
			'List JWKS URLs. Returns the JWKS URLs available for verifying JWTs used as the authentication mechanism for the specified project.',
		riskLevel: 'read',
	},
	'projects.getProjectOperation': {
		description:
			'Retrieve operation details. Retrieves details for the specified operation. An operation is an action performed on a Neon project resource.',
		riskLevel: 'read',
	},
	'projects.grantPermissionToProject': {
		description:
			'Grant project access. Grants project access to the account associated with the specified email address.',
		riskLevel: 'write',
	},
	'projects.listProjectMembers': {
		description:
			'List org members and their project roles. Lists organization members and their per-project roles for an org-owned project. Returns 404 when the project is not org-owned, per-project role management is disabled, or the caller has no access. Callers with VIEWER or EDITOR see members with effective project access. Callers with ADMIN also see unassigned org members.',
		riskLevel: 'read',
	},
	'projects.listProjectOperations': {
		description:
			'List operations. Retrieves a list of operations for the specified Neon project. The number of operations returned can be large. To paginate the response, issue an initial request with a `limit` value. Then, add the `cursor` value that was returned in the response to the next request. Operations older than 6 months may be deleted from our systems. If you need more history than that, you should store your own history.',
		riskLevel: 'read',
	},
	'projects.listProjectPermissions': {
		description:
			'List project access. Retrieves details about users who have access to the project, including the permission `id`, the granted-to email address, and the date project access was granted.',
		riskLevel: 'read',
	},
	'projects.listProjects': {
		description:
			'List projects. Retrieves a list of projects for the specified organization. If using a personal API key, include the `org_id` parameter to specify which organization to work with. If using an org API key, `org_id` is automatically inferred from the key. For more information, see [Manage organizations using the Neon API](https://neon.com/docs/manage/orgs-api) and [Manage projects](https://neon.com/docs/manage/projects/).',
		riskLevel: 'read',
	},
	'projects.listSharedProjects': {
		description:
			'List shared projects. Retrieves a list of projects shared with your Neon account. For more information, see [Manage projects](https://neon.com/docs/manage/projects/).',
		riskLevel: 'read',
	},
	'projects.recoverProject': {
		description:
			'Recover a deleted project. Recovers a deleted project within the 7-day deletion recovery period. Restores branches, endpoints, settings, and connection strings. Some integrations require manual reconfiguration after recovery. To list recoverable projects, use `GET /projects?recoverable=true`.',
		riskLevel: 'write',
	},
	'projects.removeProjectMemberRole': {
		description:
			"Remove an org member's role on a project. Idempotently removes the explicit project grant. The member's organization-role default project permission still applies. Self-DELETE requires `confirm_self_lockout=true` when effective manage access would be lost.",
		riskLevel: 'destructive',
	},
	'projects.revokePermissionFromProject': {
		description:
			"Revoke project access. Revokes project access from the user associated with the specified permission `id`. You can retrieve a user's permission `id` by listing project access.",
		riskLevel: 'destructive',
	},
	'projects.setProjectMemberRole': {
		description:
			"Set an org member's role on a project. Idempotently sets or updates the explicit project grant of the specified org member. Self-demotion requires `confirm_self_demotion=true`.",
		riskLevel: 'write',
	},
	'projects.updateProject': {
		description:
			'Update project. Updates the specified project. Configurable properties include the project name, default compute settings, history retention period, and IP allowlist.',
		riskLevel: 'write',
	},
	'realtime.disableProjectBranchRealtime': {
		description:
			'Disable Realtime. Disables Realtime for the branch and discards its shared secret. Deprovisioning is asynchronous.',
		riskLevel: 'destructive',
	},
	'realtime.enableProjectBranchRealtime': {
		description:
			'Enable Realtime. Enables Realtime for the branch, or applies new options to an enabled branch. Provisioning is asynchronous; poll the Realtime state until it is no longer pending.',
		riskLevel: 'write',
	},
	'realtime.getProjectBranchRealtime': {
		description:
			'Retrieve Realtime state. Retrieves whether Realtime is enabled for the branch, whether a change is still being applied, and, once provisioned, its invocation URL and allowed origins. The shared secret is returned by `GET /projects/{project_id}/branches/{branch_id}/realtime/secret`.',
		riskLevel: 'read',
	},
	'realtime.getProjectBranchRealtimeSecret': {
		description:
			"Retrieve the Realtime shared secret. Retrieves the secret the application backend issues Realtime tokens with. Requires permission to read the project's credentials. Returns 404 while Realtime is disabled or before the secret is provisioned. After a rotation, this returns the previous secret until `pending` is false.",
		riskLevel: 'write',
	},
	'realtime.rotateProjectBranchRealtimeSecret': {
		description:
			"Rotate the Realtime shared secret. Replaces the branch's Realtime shared secret. Rotation is asynchronous: once the Realtime state is no longer pending, the previous secret stops working and `GET /projects/{project_id}/branches/{branch_id}/realtime/secret` returns the new one.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'regions.getActiveRegions': {
		description:
			'List supported regions. Lists supported Neon regions. **Note:** Not all regions are available to all organizations. Pass the `org_id` parameter to get an accurate list of regions available to your organization.',
		riskLevel: 'read',
	},
	'roles.createProjectBranchRole': {
		description:
			'Create role. Creates a Postgres role in the specified branch. For related information, see [Manage roles](https://neon.com/docs/manage/roles/). Connections established to the active compute endpoint will be dropped. If the compute endpoint is idle, the endpoint becomes active for a short period of time and is suspended afterward.',
		riskLevel: 'write',
	},
	'roles.deleteProjectBranchRole': {
		description:
			'Delete role. Deletes the specified Postgres role from the branch. For related information, see [Manage roles](https://neon.com/docs/manage/roles/).',
		riskLevel: 'destructive',
	},
	'roles.getProjectBranchRole': {
		description:
			'Retrieve role details. Retrieves details about the specified role. In Neon, the terms "role" and "user" are synonymous. For related information, see [Manage roles](https://neon.com/docs/manage/roles/).',
		riskLevel: 'read',
	},
	'roles.getProjectBranchRolePassword': {
		description:
			'Retrieve role password. Retrieves the password for the specified Postgres role, if possible. For related information, see [Manage roles](https://neon.com/docs/manage/roles/).',
		riskLevel: 'read',
	},
	'roles.listProjectBranchRoles': {
		description:
			'List roles. Retrieves a list of Postgres roles from the specified branch. For related information, see [Manage roles](https://neon.com/docs/manage/roles/).',
		riskLevel: 'read',
	},
	'roles.resetProjectBranchRolePassword': {
		description:
			'Reset role password. Resets the password for the specified Postgres role. Returns a new password and operations. The new password is ready to use when the last operation finishes. The old password remains valid until last operation finishes. Connections to the compute endpoint are dropped. If idle, the compute endpoint becomes active for a short period of time. For related information, see [Manage roles](https://neon.com/docs/manage/roles/).',
		riskLevel: 'write',
	},
	'roles.updateProjectBranchRole': {
		description:
			'Switch role authentication. Switches an existing role between password and OIDC authentication without changing its ownership or grants. Requires project write access. Authentication switching must be enabled for the owning organization and project cell; otherwise, this endpoint returns 404. Switching to OIDC removes the password. Switching to password returns a new password, not the old one. Wait for the returned operations to complete before reconnecting. Only password-to-OIDC and OIDC-to-password transitions are supported; same-mode requests, OAuth/no-login roles, and updates to existing OIDC configuration are rejected. OIDC is available only for projects linked to an active Vercel Marketplace installation. Console derives the issuer, signing-key endpoint, and audience; callers cannot supply OIDC trust configuration.',
		riskLevel: 'write',
	},
	'snapshots.createSnapshot': {
		description:
			'Create snapshot. Creates a snapshot from the specified branch. This operation may initiate an asynchronous process.',
		riskLevel: 'write',
	},
	'snapshots.deleteSnapshot': {
		description: 'Delete snapshot. Deletes the specified snapshot.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'snapshots.getSnapshotSchedule': {
		description:
			'Retrieve backup schedule. Returns the backup schedule for the specified branch, including the configured snapshot frequencies.',
		riskLevel: 'read',
	},
	'snapshots.listSnapshots': {
		description:
			'List project snapshots. Lists the snapshots for the specified project. Each snapshot represents a point-in-time backup of the project data.',
		riskLevel: 'read',
	},
	'snapshots.restoreSnapshot': {
		description:
			'Restore snapshot. Restores the specified snapshot to a new branch, and optionally finalizes the restore operation to replace the original branch.',
		riskLevel: 'write',
	},
	'snapshots.setSnapshotSchedule': {
		description:
			'Update backup schedule. Updates the backup schedule for the specified branch. The schedule defines how often automatic snapshots are created (for example, `daily` or `weekly`). Requires a paid plan.',
		riskLevel: 'write',
	},
	'snapshots.updateSnapshot': {
		description: 'Update snapshot. Updates the specified snapshot.',
		riskLevel: 'write',
	},
	'storage.createProjectBranchBucket': {
		description:
			'Create a bucket on the branch. Creates a new branchable object storage bucket on the specified branch. Buckets are managed by the Neon Platform branchable object storage service. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'write',
	},
	'storage.deleteProjectBranchBucket': {
		description:
			'Delete a bucket on the branch. Deletes the named bucket from the specified branch. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'storage.deleteProjectBranchBucketObject': {
		description:
			"Delete an object in a bucket. Deletes the named object from the bucket on the specified branch. Served by the user's session (no customer S3 credentials required). **Note**: This endpoint is currently in Beta.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'storage.deleteProjectBranchBucketObjectsByPrefix': {
		description:
			'Delete every object under a key prefix (folder) in a bucket. Soft-deletes every object on the specified branch whose key starts with `prefix`, in a single call. Intended to back a "delete folder" action in an object browser: a `prefix` of `app/avatars/` removes every object beneath that folder. Served by the user\'s session (no customer S3 credentials required). `prefix` must be non-empty, end with `/`, be at most 1024 bytes, and contain no control characters - a partial-segment prefix cannot accidentally delete sibling keys. Returns the number of objects soft-deleted (`deleted`), which may be 0 when no live object matched the prefix on this branch. Only objects physically present on this branch are tombstoned; objects inherited from an ancestor branch via copy-on-write (not materialized on this branch) are out of scope. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'storage.getProjectBranchBucketObject': {
		description:
			"Download an object's bytes. Streams the raw bytes of the named object from the bucket on the specified branch, including objects inherited from ancestor branches. Served by the user's session (no customer S3 credentials required). For organizations on the per-project role model, downloading object bytes requires the Editor role or higher. Viewers can list objects but not download them. The body is returned as `application/octet-stream` so a browser treats it as a download; the `Content-Length` and `ETag` response headers echo the stored object metadata. BINARY-STREAM EXCEPTION TO THE BUILD-GENERATED-TYPES RULE (#7029): the successful 200 body is the raw object stream, proxied verbatim from the platform object storage admin endpoint. It is modeled as an `application/octet-stream` binary body (not a JSON response schema) and is streamed without buffering the whole object in memory.",
		riskLevel: 'read',
	},
	'storage.getProjectBranchStorage': {
		description:
			'Get branch object storage state. Returns whether branchable object storage is usable for the specified branch. A 200 response means the branch is registered in the object storage service and the S3 data plane will accept requests for it. A 404 response includes a `reason` field indicating why object storage is unavailable. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'storage.listProjectBranchBucketObjects': {
		description:
			"List objects in a bucket. Lists objects visible in the named bucket on the specified branch, including those inherited from ancestor branches. Listing is served by the user's session (no customer S3 credentials required). When `delimiter` is supplied (typically `/`), keys are collapsed into common prefixes (`folders`) so callers can render a folder-style browser; keys that do not contain the delimiter after `prefix` are returned as `objects`. **Note**: This endpoint is currently in Beta.",
		riskLevel: 'read',
	},
	'storage.listProjectBranchBuckets': {
		description:
			'List buckets on the branch. Lists branchable object storage buckets visible on the specified branch, including those inherited from ancestor branches. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'storage.presignProjectBranchBucketObject': {
		description:
			"Presign an upload or download for an object in a bucket. Returns a presigned URL that transfers bytes directly to or from the object's bucket on the specified branch, without the caller ever handling S3 credentials. The `operation` field selects the direction: - `upload` returns a presigned `PUT` URL (the caller `PUT`s the file bytes straight to `url` with the returned `headers`). Authorized with project write access. - `download` returns a presigned `GET` URL (the caller `GET`s the bytes straight from `url`). Authorized with project read access. For organizations on the per-project role model, it also requires the Editor role or higher, because the URL grants access to the object's bytes. The platform mints a short-lived credential and builds the SigV4-signed URL against the branch's S3 data-plane host, returning it together with the HTTP method, any headers the caller must echo, and the URL's expiry.",
		riskLevel: 'write',
	},
	'triggers.createProjectBranchTrigger': {
		description:
			'Create a trigger. Creates a trigger for a Function visible on the branch. The required `type` discriminator selects the trigger-specific configuration. The supported types are `schedule` and `storage_object_created`. A schedule trigger uses a numeric five-field cron expression interpreted in UTC. A storage-object-created trigger fires only after a successful upload to one exact bucket and may narrow matches to an object-key prefix. The name must be unique among triggers visible on the branch, including inherited triggers. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'write',
	},
	'triggers.deleteProjectBranchTrigger': {
		description:
			'Delete a trigger. Deletes a branch-local trigger or writes a branch-local tombstone for an inherited trigger so it does not reappear. Deletion stops future scheduling or storage-event matching but does not cancel invocations already committed for delivery. The supported trigger types are `schedule` and `storage_object_created`. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'destructive',
	},
	'triggers.getProjectBranchTrigger': {
		description:
			'Get a trigger. Returns the trigger visible on the branch. The supported trigger types are `schedule` and `storage_object_created`. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'triggers.listProjectBranchTriggers': {
		description:
			'List triggers on the branch. Lists the complete project-bounded set of triggers visible on the branch, ordered by `trigger_id`. An inherited trigger keeps its project-wide ID and configuration, and is disabled on the child until explicitly enabled there. The supported trigger types are `schedule` and `storage_object_created`. A storage-object-created trigger watches one exact bucket and fires only after an object upload succeeds. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'read',
	},
	'triggers.updateProjectBranchTrigger': {
		description:
			'Update a trigger. Applies a partial update. The required `type` discriminator must identify the existing trigger kind. The supported types are `schedule` and `storage_object_created`. Editing an inherited trigger creates a child-local shadow with the same `trigger_id`; it remains disabled unless this request explicitly enables it. For a schedule trigger, updating the schedule or enabled state increments `version` and recomputes `next_run_at`. Disabling stops future scheduling but does not cancel occurrences already committed for delivery. For `storage_object_created`, the configuration selects one exact bucket. An omitted object-key prefix matches every key in that bucket; a present prefix is matched byte-for-byte and case-sensitively against the full key, without path normalization or a path-segment boundary. **Note**: This endpoint is currently in Beta.',
		riskLevel: 'write',
	},
	'users.getCurrentUserInfo': {
		description:
			'Retrieve current user details. Retrieves information about the currently authenticated Neon user, including account identifiers, plan details, and linked auth accounts.',
		riskLevel: 'read',
	},
	'users.getCurrentUserOrganizations': {
		description:
			'List organizations for the current user. Retrieves the organizations that the currently authenticated user belongs to. When called with an organization- or project-scoped API key (which is not tied to a user), this returns the single organization that owns the key.',
		riskLevel: 'read',
	},
	'vpc.assignOrganizationVPCEndpoint': {
		description:
			'Assign or update VPC endpoint. Assigns a VPC endpoint to a Neon organization or updates its existing assignment.',
		riskLevel: 'write',
	},
	'vpc.assignProjectVPCEndpoint': {
		description:
			"Set VPC endpoint restriction. Restricts the project to private connections from the given VPC endpoint (adds it to the project's allowed endpoints). Public connections are still accepted until you also set block_public_connections in the project settings (projects.updateProject). Neon Scale and Business plans; the VPC endpoint must be assigned to the organization first.",
		riskLevel: 'write',
	},
	'vpc.deleteOrganizationVPCEndpoint': {
		description:
			'Delete VPC endpoint. Deletes the VPC endpoint from the specified Neon organization. If you delete a VPC endpoint from a Neon organization, that VPC endpoint cannot be added back to the Neon organization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'vpc.deleteProjectVPCEndpoint': {
		description:
			'Delete VPC endpoint restriction. Removes the specified VPC endpoint restriction from a Neon project.',
		riskLevel: 'destructive',
	},
	'vpc.getOrganizationVPCEndpointDetails': {
		description:
			'Retrieve VPC endpoint details. Retrieves the current state and configuration details of a specified VPC endpoint.',
		riskLevel: 'read',
	},
	'vpc.getRegionVPCEndpointServices': {
		description:
			'List VPC endpoint service names for a region. Lists the AWS VPC endpoint service names Neon currently offers in the given region, for PrivateLink / Neon Private Networking. Add every name returned for your region when configuring your VPC endpoint. The list is always empty for non-AWS regions, and for AWS regions without PrivateLink. **Note:** Not all regions are available to all organizations. Pass the `org_id` parameter to check region availability for your organization. Unknown regions, and regions not available to the caller, return 404.',
		riskLevel: 'read',
	},
	'vpc.listOrganizationVPCEndpoints': {
		description:
			'List VPC endpoints. Retrieves the list of VPC endpoints for the specified Neon organization.',
		riskLevel: 'read',
	},
	'vpc.listOrganizationVPCEndpointsAllRegions': {
		description:
			'List VPC endpoints across all regions. Retrieves the list of VPC endpoints for the specified Neon organization across all regions.',
		riskLevel: 'read',
	},
	'vpc.listProjectVPCEndpoints': {
		description:
			'List VPC endpoint restrictions. Lists VPC endpoint restrictions for the specified Neon project.',
		riskLevel: 'read',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof neonGeneratedEndpointsNested
>;
